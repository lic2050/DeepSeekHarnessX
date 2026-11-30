/** Host half of the sidebar balance bundle: persists the plugin's settings in the DSH home. */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const ROUTE = '/sidebar-balance/settings'
const MAX_BODY_BYTES = 16 * 1024
const DEFAULT_SETTINGS = { card: true, glow: true, speed: 1, palette: 'stellar' }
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
  }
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

export const inject = ['webServer', 'connection']

/**
 * Register the settings route the Client half reads and writes.
 * @param {import('@deepseek-ai/cordis').Context} ctx
 */
export function apply(ctx) {
  // The app boot provides this home helper on every surface; without it the route stays off and settings remain session-only.
  const homePath = ctx.dshHomePath
  if (typeof homePath !== 'function') return
  const file = homePath('sidebar-balance', 'settings.json')

  const read = async () => {
    try { return normalize(JSON.parse(await readFile(file, 'utf8'))) } catch { return { ...DEFAULT_SETTINGS } }
  }
  const write = async (value) => {
    await mkdir(dirname(file), { recursive: true })
    const temporary = `${file}.${process.pid}.tmp`
    await writeFile(temporary, JSON.stringify(value), 'utf8')
    await rename(temporary, file)
  }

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
  }), 'sidebar-balance: settings route')
}
