/** Host half of the sidebar balance bundle: persists the plugin's settings in the DSH home. */
import { readFileSync } from 'node:fs'
import { mkdir, readFile, rename, rmdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const ROUTE = '/deepseek-harness-x/settings'
const USAGE_ROUTE = '/deepseek-harness-x/usage'
const UPDATE_ROUTE = '/deepseek-harness-x/update'
const RELEASES_API = 'https://api.github.com/repos/lic2050/DeepSeekHarnessX/releases/latest'
const UPDATE_TTL_MS = 10 * 60_000
const PACKAGE_VERSION = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')).version
let updateCache = { at: 0, value: null }
const MAX_BODY_BYTES = 16 * 1024
const USAGE_TTL_MS = 55_000
const DEFAULT_SETTINGS = { card: true, glow: true, speed: 1, palette: 'stellar', checkUpdates: true, autoUpdate: false }
const PALETTES = new Set(['stellar', 'glacier', 'sunset', 'cyber'])

/** @param {unknown} raw @returns {typeof DEFAULT_SETTINGS} */
function normalize(raw) {
  const source = raw !== null && typeof raw === 'object' ? raw : {}
  const speed = Number(source.speed)
  return {
    card: typeof source.card === 'boolean' ? source.card : true,
    glow: typeof source.glow === 'boolean' ? source.glow : true,
    speed: Number.isFinite(speed) ? Math.min(2.5, Math.max(0.3, Math.round(speed * 10) / 10)) : 1,
    palette: PALETTES.has(source.palette) ? source.palette : 'stellar',
    checkUpdates: typeof source.checkUpdates === 'boolean' ? source.checkUpdates : true,
    autoUpdate: typeof source.autoUpdate === 'boolean' ? source.autoUpdate : false,
  }
}

function newerVersion(latest, current) {
  const parse = value => String(value).replace(/^v/i, '').split('.').map(part => Number.parseInt(part, 10) || 0)
  const left = parse(latest)
  const right = parse(current)
  for (let index = 0; index < 3; index++) {
    if ((left[index] ?? 0) > (right[index] ?? 0)) return true
    if ((left[index] ?? 0) < (right[index] ?? 0)) return false
  }
  return false
}

/**
 * Read the latest GitHub Release and compare it with this installed package.
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {boolean} force bypass the short cache
 */
async function checkUpdate(ctx, force = false) {
  const now = Date.now()
  if (!force && updateCache.value !== null && now - updateCache.at < UPDATE_TTL_MS) return updateCache.value
  let release
  try {
    const response = await fetch(RELEASES_API, {
      headers: { accept: 'application/vnd.github+json', 'user-agent': 'DeepSeekHarnessX' },
    })
    if (!response.ok) return { current: PACKAGE_VERSION, error: 'network' }
    release = await response.json()
  } catch { return { current: PACKAGE_VERSION, error: 'network' } }
  const latest = String(release?.tag_name ?? '').replace(/^v/i, '')
  if (latest === '') return { current: PACKAGE_VERSION, error: 'release' }
  const asset = (release.assets ?? []).find(item => String(item?.name ?? '').endsWith('.tgz'))
  const value = {
    current: PACKAGE_VERSION,
    latest,
    available: newerVersion(latest, PACKAGE_VERSION),
    releaseUrl: release.html_url ?? null,
    publishedAt: release.published_at ?? null,
    notes: release.body ?? '',
    installUrl: asset?.browser_download_url ?? null,
  }
  updateCache = { at: now, value }
  return value
}

/**
 * Start installing the latest release through the plugin manager. The HTTP response leaves first so
 * the manager may stop this plugin without aborting the request.
 * @param {import('@deepseek-ai/cordis').Context} ctx
 */
async function startUpdate(ctx) {
  const info = await checkUpdate(ctx, true)
  if (info.error !== undefined) return { started: false, reason: 'error' }
  if (!info.available) return { started: false, reason: 'current', current: info.current }
  if (info.installUrl === null) return { started: false, reason: 'manual', releaseUrl: info.releaseUrl }
  const manager = ctx.get('pluginManager')
  if (manager === undefined) return { started: false, reason: 'manual', releaseUrl: info.releaseUrl }
  updateCache = { at: 0, value: null }
  setTimeout(() => {
    manager.installBundle(info.installUrl, { saveExact: true }).catch(() => {})
  }, 100)
  return { started: true, latest: info.latest }
}

/** @param {import('node:http').ServerResponse} response */
function sendJson(response, status, body) {
  response.statusCode = status
  response.setHeader('content-type', 'application/json; charset=utf-8')
  response.setHeader('cache-control', 'no-store')
  response.end(JSON.stringify(body))
}

/** @param {import('node:http').IncomingMessage} request */
async function readBody(request) {
  let size = 0
  const chunks = []
  for await (const chunk of request) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) throw new Error('body too large')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks).toString('utf8')
}

function localDay(seconds, tz) {
  return new Date((seconds + tz) * 1000).toISOString().slice(0, 10)
}

function todayKey(date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 10)
}

function costSpend(block) {
  return (block?.series ?? []).reduce((total, series) => total
    + (series.buckets ?? []).reduce((sum, bucket) => sum + (Number(bucket?.cost?.value) || 0), 0), 0)
}

function bucketTokens(usage) {
  let tokens = 0
  for (const [type, scalar] of Object.entries(usage ?? {})) {
    if (type === 'REQUEST') continue
    tokens += Number(scalar?.value) || 0
  }
  return tokens
}

function payloadFailure(payload) {
  const code = payload?.code
  if (typeof code === 'number' && code !== 0) return code === 40002 || code === 40003 ? 'auth' : 'api'
  const biz = payload?.data?.biz_code
  if (typeof biz === 'number' && biz !== 0) return biz === 40002 || biz === 40003 ? 'auth' : 'api'
  return null
}

let usageCache = { at: 0, value: null }

/**
 * Read today's and this week's Platform spend and token usage.
 * These are the same private dashboard endpoints the Platform usage page calls, authenticated by
 * the stored account session; a rejected session or endpoint change reports `unavailable`.
 * @param {import('@deepseek-ai/cordis').Context} ctx
 */
async function readUsage(ctx) {
  const now = Date.now()
  if (usageCache.value !== null && now - usageCache.at < USAGE_TTL_MS) return usageCache.value
  const account = ctx.get('deepseekAccount')
  if (account === undefined) return { unavailable: 'account' }
  let session
  try { session = await account.getPlatformSession() } catch { return { unavailable: 'account' } }
  if (session === null) return { unavailable: 'signed-out' }
  const date = new Date(now)
  const startOfToday = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const monday = new Date(startOfToday)
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
  const end = new Date(startOfToday)
  end.setDate(end.getDate() + 1)
  const tz = -date.getTimezoneOffset() * 60
  const query = `start=${Math.floor(monday.getTime() / 1000)}&end=${Math.floor(end.getTime() / 1000)}&tz=${tz}`
  const headers = {
    ...session.requestHeaders,
    authorization: `Bearer ${session.token}`,
    accept: 'application/json',
    'x-client-platform': 'web',
  }
  let amount
  let cost
  try {
    const [amountResponse, costResponse] = await Promise.all([
      fetch(`${session.origin}/api/v0/usage/by_api_key/amount?${query}`, { headers }),
      fetch(`${session.origin}/api/v0/usage/by_api_key/cost?${query}`, { headers }),
    ])
    if (!amountResponse.ok || !costResponse.ok) {
      const rejected = [amountResponse.status, costResponse.status].some(status => status === 401 || status === 403)
      return { unavailable: rejected ? 'auth' : 'network' }
    }
    amount = await amountResponse.json()
    cost = await costResponse.json()
  } catch { return { unavailable: 'network' } }
  const failure = payloadFailure(amount) ?? payloadFailure(cost)
  if (failure !== null) return { unavailable: failure }
  const amountSeries = amount?.data?.biz_data?.series ?? []
  const costBlocks = cost?.data?.biz_data?.data ?? []
  const block = costBlocks.find(item => item?.currency === 'CNY' && costSpend(item) > 0)
    ?? costBlocks.find(item => costSpend(item) > 0)
    ?? costBlocks.find(item => item?.currency === 'USD')
    ?? costBlocks[0]
  const currency = block?.currency === 'USD' ? 'USD' : 'CNY'
  const windowStart = Math.floor(monday.getTime() / 1000)
  const windowEnd = Math.floor(end.getTime() / 1000)
  const today = todayKey(date)
  const tokenDays = new Map()
  const costDays = new Map()
  for (const series of amountSeries) {
    for (const bucket of series?.buckets ?? []) {
      const time = Number(bucket?.time) || 0
      if (time < windowStart || time >= windowEnd) continue
      const day = localDay(time, tz)
      tokenDays.set(day, (tokenDays.get(day) ?? 0) + bucketTokens(bucket?.usage))
    }
  }
  for (const series of block?.series ?? []) {
    for (const bucket of series?.buckets ?? []) {
      const time = Number(bucket?.time) || 0
      if (time < windowStart || time >= windowEnd) continue
      const day = localDay(time, tz)
      costDays.set(day, (costDays.get(day) ?? 0) + (Number(bucket?.cost?.value) || 0))
    }
  }
  const total = map => [...map.values()].reduce((sum, value) => sum + value, 0)
  const result = {
    currency,
    today: { cost: costDays.get(today) ?? 0, tokens: tokenDays.get(today) ?? 0 },
    week: { cost: total(costDays), tokens: total(tokenDays) },
    updatedAt: now,
  }
  usageCache = { at: now, value: result }
  return result
}

export const inject = ['webServer', 'connection']

/**
 * Register the settings route the Client half reads and writes.
 * @param {import('@deepseek-ai/cordis').Context} ctx
 */
export function apply(ctx) {
  // The app boot provides this home helper on every surface; without it the route stays off and settings remain session-only.
  const homePath = ctx.dshHomePath
  if (typeof homePath !== 'function') return
  const legacyFile = homePath('sidebar-balance', 'settings.json')
  const file = homePath('deepseek-harness-x', 'settings.json')

  // Move the pre-rename settings file once; a valid new file always wins.
  const migrate = async () => {
    try {
      const legacy = await readFile(legacyFile, 'utf8')
      await mkdir(dirname(file), { recursive: true })
      await rename(legacyFile, file)
      try { await rmdir(dirname(legacyFile)) } catch {}
      return legacy
    } catch { return null }
  }
  let migration
  const migrateLegacy = () => (migration ??= migrate())
  const read = async () => {
    try { return normalize(JSON.parse(await readFile(file, 'utf8'))) } catch {}
    const legacy = await migrateLegacy()
    if (legacy === null) return { ...DEFAULT_SETTINGS }
    try { return normalize(JSON.parse(legacy)) } catch { return { ...DEFAULT_SETTINGS } }
  }
  const write = async (value) => {
    await mkdir(dirname(file), { recursive: true })
    const temporary = `${file}.${process.pid}.tmp`
    await writeFile(temporary, JSON.stringify(value), 'utf8')
    await rename(temporary, file)
  }

  // Migrate eagerly so the move does not depend on the first Client read.
  void migrateLegacy()

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: ROUTE,
    handler: async (request, response) => {
      const rejection = ctx.connection.requestRejection(request)
      if (rejection !== undefined) { response.statusCode = rejection; response.end(); return }
      if (request.method === 'GET') { sendJson(response, 200, await read()); return }
      if (request.method !== 'PUT') {
        response.statusCode = 405
        response.setHeader('allow', 'GET, PUT')
        response.end()
        return
      }
      if (String(request.headers['content-type'] ?? '').split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
        sendJson(response, 415, { error: 'unsupported-media-type' })
        return
      }
      try {
        const value = normalize(JSON.parse(await readBody(request)))
        await write(value)
        sendJson(response, 200, value)
      } catch {
        sendJson(response, 400, { error: 'invalid-settings' })
      }
    },
  }), 'deepseek-harness-x: settings route')

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: USAGE_ROUTE,
    handler: async (request, response) => {
      const rejection = ctx.connection.requestRejection(request)
      if (rejection !== undefined) { response.statusCode = rejection; response.end(); return }
      if (request.method !== 'GET') {
        response.statusCode = 405
        response.setHeader('allow', 'GET')
        response.end()
        return
      }
      sendJson(response, 200, await readUsage(ctx))
    },
  }), 'deepseek-harness-x: usage route')

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: UPDATE_ROUTE,
    handler: async (request, response) => {
      const rejection = ctx.connection.requestRejection(request)
      if (rejection !== undefined) { response.statusCode = rejection; response.end(); return }
      if (request.method === 'GET') {
        const url = new URL(String(request.url), 'http://localhost')
        sendJson(response, 200, await checkUpdate(ctx, url.searchParams.get('refresh') === '1'))
        return
      }
      if (request.method !== 'POST') {
        response.statusCode = 405
        response.setHeader('allow', 'GET, POST')
        response.end()
        return
      }
      sendJson(response, 200, await startUpdate(ctx))
    },
  }), 'deepseek-harness-x: update route')
}
