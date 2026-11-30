window.__ModuleLoader__.load({
  id: '@local/sidebar-balance',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'sidebar-balance'
    const REFRESH_MS = 60_000
    const PALETTES = [
      { id: 'stellar', label: 'paletteStellar', colors: ['#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'] },
      { id: 'glacier', label: 'paletteGlacier', colors: ['#38bdf8', '#0ea5e9', '#67e8f9', '#818cf8'] },
      { id: 'sunset', label: 'paletteSunset', colors: ['#fb923c', '#f43f5e', '#d946ef', '#8b5cf6'] },
      { id: 'cyber', label: 'paletteCyber', colors: ['#00f5d4', '#00bbf9', '#9b5de5', '#f15bb5'] },
    ]
    const DICTIONARIES = {
      zh: {
        label: '余额',
        unavailable: '余额不可用',
        settingsLabel: 'HarnessX',
        cardSection: '余额卡片',
        cardShow: '显示余额卡片',
        cardShowDesc: '在侧边栏底部显示已登录账户的剩余余额。',
        pageIntro: '管理侧边栏余额卡片与 AI 工作时的输入框流光。',
        glowSection: '输入框流光',
        glowShow: '启用流光',
        glowShowDesc: 'AI 工作时沿输入框外框旋转渐变光环，空闲时淡出。',
        glowSpeed: '旋转速度',
        glowSpeedDesc: '调节光环绕输入框一周的速度。',
        glowPalette: '流光配色',
        glowPaletteDesc: '选择光环使用的色板。',
        glowOffHint: '启用流光后可调整。',
        paletteStellar: '星途',
        paletteGlacier: '冰川',
        paletteSunset: '暮霞',
        paletteCyber: '赛博',
      },
      en: {
        label: 'Balance',
        unavailable: 'Balance unavailable',
        settingsLabel: 'HarnessX',
        cardSection: 'Balance card',
        cardShow: 'Show balance card',
        cardShowDesc: 'Show the signed-in account balance at the sidebar foot.',
        pageIntro: 'Manage the sidebar balance card and the composer glow while the AI works.',
        glowSection: 'Composer glow',
        glowShow: 'Enable glow',
        glowShowDesc: 'Rotate a gradient ring around the composer while the AI works, and fade it out when idle.',
        glowSpeed: 'Rotation speed',
        glowSpeedDesc: 'Adjust how fast the ring travels around the composer.',
        glowPalette: 'Glow palette',
        glowPaletteDesc: 'Choose the palette the ring uses.',
        glowOffHint: 'Enable the glow to adjust this.',
        paletteStellar: 'Stellar',
        paletteGlacier: 'Glacier',
        paletteSunset: 'Sunset',
        paletteCyber: 'Cyber',
      },
      ja: {
        label: '残高',
        unavailable: '残高を取得できません',
        settingsLabel: 'HarnessX',
        cardSection: '残高カード',
        cardShow: '残高カードを表示',
        cardShowDesc: 'サイドバー下部にログイン中のアカウントの残高を表示します。',
        pageIntro: 'サイドバーの残高カードと、AI 動作中の入力欄グローを管理します。',
        glowSection: '入力欄のグロー',
        glowShow: 'グローを有効にする',
        glowShowDesc: 'AI の動作中に入力欄の外枠へグラデーションの光を回転させ、待機中はフェードアウトします。',
        glowSpeed: '回転速度',
        glowSpeedDesc: '入力欄の周りを回るリングの速さを調整します。',
        glowPalette: 'グローの配色',
        glowPaletteDesc: 'リングに使う配色を選びます。',
        glowOffHint: 'グローを有効にすると調整できます。',
        paletteStellar: 'ステラ',
        paletteGlacier: 'グレイシャー',
        paletteSunset: 'サンセット',
        paletteCyber: 'サイバー',
      },
      es: {
        label: 'Saldo',
        unavailable: 'Saldo no disponible',
        settingsLabel: 'HarnessX',
        cardSection: 'Tarjeta de saldo',
        cardShow: 'Mostrar tarjeta de saldo',
        cardShowDesc: 'Muestra el saldo de la cuenta conectada al pie de la barra lateral.',
        pageIntro: 'Gestiona la tarjeta de saldo lateral y el brillo del compositor mientras trabaja la IA.',
        glowSection: 'Brillo del compositor',
        glowShow: 'Activar brillo',
        glowShowDesc: 'Gira un anillo degradado alrededor del compositor mientras la IA trabaja y se desvanece al quedar inactiva.',
        glowSpeed: 'Velocidad de giro',
        glowSpeedDesc: 'Ajusta la velocidad con la que el anillo recorre el compositor.',
        glowPalette: 'Paleta del brillo',
        glowPaletteDesc: 'Elige la paleta que usa el anillo.',
        glowOffHint: 'Activa el brillo para ajustarlo.',
        paletteStellar: 'Estelar',
        paletteGlacier: 'Glaciar',
        paletteSunset: 'Atardecer',
        paletteCyber: 'Ciber',
      },
      fr: {
        label: 'Solde',
        unavailable: 'Solde indisponible',
        settingsLabel: 'HarnessX',
        cardSection: 'Carte de solde',
        cardShow: 'Afficher la carte de solde',
        cardShowDesc: 'Affiche le solde du compte connecté au bas de la barre latérale.',
        pageIntro: "Gérez la carte de solde latérale et le halo du compositeur pendant le travail de l'IA.",
        glowSection: 'Halo du compositeur',
        glowShow: 'Activer le halo',
        glowShowDesc: "Fait tourner un anneau dégradé autour du compositeur pendant le travail de l'IA, puis l'estompe au repos.",
        glowSpeed: 'Vitesse de rotation',
        glowSpeedDesc: "Réglez la vitesse à laquelle l'anneau parcourt le compositeur.",
        glowPalette: 'Palette du halo',
        glowPaletteDesc: "Choisissez la palette utilisée par l'anneau.",
        glowOffHint: 'Activez le halo pour le régler.',
        paletteStellar: 'Stellaire',
        paletteGlacier: 'Glacier',
        paletteSunset: 'Crépuscule',
        paletteCyber: 'Cyber',
      },
      de: {
        label: 'Guthaben',
        unavailable: 'Guthaben nicht verfügbar',
        settingsLabel: 'HarnessX',
        cardSection: 'Guthabenkarte',
        cardShow: 'Guthabenkarte anzeigen',
        cardShowDesc: 'Zeigt das Guthaben des angemeldeten Kontos am Seitenleistenfuß.',
        pageIntro: 'Verwaltet die Guthabenkarte der Seitenleiste und das Eingabefeld-Glühen während der KI-Arbeit.',
        glowSection: 'Eingabefeld-Glühen',
        glowShow: 'Glühen aktivieren',
        glowShowDesc: 'Lässt während der KI-Arbeit einen Farbverlaufsring um das Eingabefeld kreisen und blendet ihn im Leerlauf aus.',
        glowSpeed: 'Drehgeschwindigkeit',
        glowSpeedDesc: 'Stellt ein, wie schnell der Ring das Eingabefeld umläuft.',
        glowPalette: 'Glühpalette',
        glowPaletteDesc: 'Wählt die Farbpalette des Rings.',
        glowOffHint: 'Aktiviert das Glühen, um dies anzupassen.',
        paletteStellar: 'Stellar',
        paletteGlacier: 'Gletscher',
        paletteSunset: 'Abendrot',
        paletteCyber: 'Cyber',
      },
      ru: {
        label: 'Баланс',
        unavailable: 'Баланс недоступен',
        settingsLabel: 'HarnessX',
        cardSection: 'Карточка баланса',
        cardShow: 'Показывать карточку баланса',
        cardShowDesc: 'Показывает баланс аккаунта внизу боковой панели.',
        pageIntro: 'Управление карточкой баланса в боковой панели и свечением поля ввода во время работы ИИ.',
        glowSection: 'Свечение поля ввода',
        glowShow: 'Включить свечение',
        glowShowDesc: 'Во время работы ИИ вокруг поля ввода вращается градиентное кольцо, а в простое оно плавно исчезает.',
        glowSpeed: 'Скорость вращения',
        glowSpeedDesc: 'Скорость, с которой кольцо обходит поле ввода.',
        glowPalette: 'Палитра свечения',
        glowPaletteDesc: 'Выберите палитру кольца.',
        glowOffHint: 'Включите свечение, чтобы изменить это.',
        paletteStellar: 'Звёздная',
        paletteGlacier: 'Ледниковая',
        paletteSunset: 'Закатная',
        paletteCyber: 'Кибер',
      },
      pt: {
        label: 'Saldo',
        unavailable: 'Saldo indisponível',
        settingsLabel: 'HarnessX',
        cardSection: 'Cartão de saldo',
        cardShow: 'Mostrar cartão de saldo',
        cardShowDesc: 'Mostra o saldo da conta conectada no rodapé da barra lateral.',
        pageIntro: 'Gerencia o cartão de saldo lateral e o brilho do compositor enquanto a IA trabalha.',
        glowSection: 'Brilho do compositor',
        glowShow: 'Ativar brilho',
        glowShowDesc: 'Gira um anel em degradê ao redor do compositor enquanto a IA trabalha e o esmaece quando ociosa.',
        glowSpeed: 'Velocidade de rotação',
        glowSpeedDesc: 'Ajusta a velocidade com que o anel percorre o compositor.',
        glowPalette: 'Paleta do brilho',
        glowPaletteDesc: 'Escolha a paleta usada pelo anel.',
        glowOffHint: 'Ative o brilho para ajustar isto.',
        paletteStellar: 'Estelar',
        paletteGlacier: 'Geleira',
        paletteSunset: 'Crepúsculo',
        paletteCyber: 'Ciber',
      },
    }
    const SETTINGS_CSS = `
.sb-settings { display: flex; flex-direction: column; gap: 16px; max-width: 720px; padding: 8px 0 0; color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 22px; }
.sb-head { display: flex; flex-direction: column; gap: 4px; }
.sb-title { margin: 0; font-size: 16px; line-height: 24px; font-weight: 500; }
.sb-intro { margin: 0; font-size: 14px; line-height: 22px; color: var(--dsw-alias-label-tertiary); }
.sb-group { display: flex; flex-direction: column; padding: 12px 16px; border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2)); border-radius: var(--dsw-radius-xl, 12px); background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-1)); }
.sb-group-title { margin: 0 0 4px; font-size: 13px; font-weight: 500; line-height: 22px; }
.sb-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 10px 0; }
.sb-row + .sb-row { border-top: 0.5px solid var(--dsw-alias-border-l2); }
.sb-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.sb-desc { color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px; }
.sb-row[data-disabled='true'] .sb-copy { opacity: 0.5; }
.sb-control { flex: none; display: flex; align-items: center; gap: 8px; }
.sb-switch { position: relative; flex: none; width: 36px; height: 20px; padding: 0; border: 0; border-radius: 10px; background: var(--dsw-alias-border-l2); cursor: pointer; transition: background-color 120ms var(--ds-ease-in-out); }
.sb-switch[aria-checked='true'] { background: var(--dsw-alias-state-business-primary); }
.sb-switch::after { content: ''; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: var(--dsw-alias-bg-layer-1); transition: transform 120ms var(--ds-ease-in-out); }
.sb-switch[aria-checked='true']::after { transform: translateX(16px); }
.sb-switch:focus-visible, .sb-palette:focus-visible, .sb-range:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 2px; }
.sb-range { width: 120px; accent-color: var(--dsw-alias-state-business-primary); }
.sb-range:disabled { opacity: 0.5; }
.sb-speed { min-width: 34px; text-align: right; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.sb-palettes { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }
.sb-palette { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 999px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer; }
.sb-palette[aria-pressed='true'] { border-color: var(--dsw-alias-state-business-primary); background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.sb-palette:disabled { opacity: 0.5; cursor: default; }
.sb-dot { flex: none; width: 12px; height: 12px; border-radius: 50%; }
@media (hover: hover) { .sb-palette:hover:not(:disabled) { color: var(--dsw-alias-label-primary); } }
`

    function clampSpeed(value) {
      const number = Number(value)
      if (!Number.isFinite(number)) return 1
      return Math.min(2.5, Math.max(0.3, Math.round(number * 10) / 10))
    }

    /** Glow ring geometry lives on the card so it follows the composer's own radius and size. */
    function glowCss(colors, speed) {
      const step = 180 / Math.max(1, colors.length - 1)
      const stops = colors.map((color, index) => `${color} ${20 + Math.round(index * step)}deg`).join(', ')
      return `
@property --sidebar-balance-glow-angle { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
@keyframes sidebar-balance-glow-spin { from { --sidebar-balance-glow-angle: 0deg; } to { --sidebar-balance-glow-angle: 360deg; } }
[data-composer-card]:has([data-sb-glow])::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
  box-sizing: border-box;
  padding: 2px;
  border-radius: inherit;
  background: conic-gradient(from var(--sidebar-balance-glow-angle), transparent 0deg, ${stops}, transparent 240deg, transparent 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  opacity: 0;
  pointer-events: none;
  transition: opacity 240ms ease;
  animation: sidebar-balance-glow-spin ${(4 / speed).toFixed(2)}s linear infinite;
  animation-play-state: paused;
}
[data-composer-card]:has([data-sb-glow='on'])::before {
  opacity: 1;
  animation-play-state: running;
}
@media (prefers-reduced-motion: reduce) {
  [data-composer-card]:has([data-sb-glow])::before { animation: none; }
}
`
    }

    function formatWallet({ balance, currency }) {
      const value = Number(balance)
      const symbol = currency === 'CNY' ? '¥' : '$'
      if (!Number.isFinite(value)) return `${symbol}${balance}`
      const magnitude = Math.abs(value)
      if (magnitude === 0) return `${symbol}0.00`
      // Sub-cent and negative remainders follow the account settings display.
      if (magnitude < 0.01) return value < 0 ? `-${symbol}0.01` : `<${symbol}0.01`
      const rounded = Math.floor(magnitude * 100) / 100
      return `${value < 0 ? '-' : ''}${symbol}${rounded.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`
    }

    /** Rail copy is at most 32px of text, so decimals collapse; the title keeps the exact value. */
    function compactWallet(wallet) {
      const value = Number(wallet.balance)
      const symbol = wallet.currency === 'CNY' ? '¥' : '$'
      if (!Number.isFinite(value)) return formatWallet(wallet)
      return `${value < 0 ? '-' : ''}${symbol}${new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 1,
      }).format(Math.abs(value))}`
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.account', 'accountUi'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, DICTIONARIES), 'sidebar-balance: dictionaries')

        let settings = { card: true, glow: true, speed: 1, palette: 'stellar' }
        let dirty = false
        const listeners = new Set()
        const notify = () => { for (const listener of [...listeners]) listener() }
        let saveQueue = Promise.resolve()
        const save = (value) => {
          saveQueue = saveQueue.then(async () => {
            try {
              await fetch('sidebar-balance/settings', {
                method: 'PUT',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(value),
              })
            } catch {}
          })
        }
        const settingsStore = {
          get: () => settings,
          subscribe: (listener) => {
            listeners.add(listener)
            return () => { listeners.delete(listener) }
          },
          update: (patch) => {
            dirty = true
            settings = { ...settings, ...patch }
            notify()
            save(settings)
          },
        }
        void (async () => {
          try {
            const response = await fetch('sidebar-balance/settings', { cache: 'no-store' })
            if (!response.ok || dirty) return
            const stored = await response.json()
            if (dirty || stored === null || typeof stored !== 'object') return
            settings = {
              card: typeof stored.card === 'boolean' ? stored.card : true,
              glow: typeof stored.glow === 'boolean' ? stored.glow : true,
              speed: clampSpeed(stored.speed ?? 1),
              palette: PALETTES.some(palette => palette.id === stored.palette) ? stored.palette : 'stellar',
            }
            notify()
          } catch {}
        })()
        const useSettings = () => React.useSyncExternalStore(settingsStore.subscribe, settingsStore.get)

        function Switch({ checked, label, describedBy, onChange }) {
          return h('button', {
            type: 'button',
            role: 'switch',
            className: 'sb-switch',
            'aria-checked': checked,
            'aria-label': label,
            'aria-describedby': describedBy,
            onClick: () => { onChange(!checked) },
          })
        }

        function SettingsPage({ t }) {
          const current = useSettings()
          const glowOff = !current.glow
          return h(React.Fragment, null,
            h('style', null, SETTINGS_CSS),
            h('div', { className: 'sb-settings' },
              h('header', { className: 'sb-head' },
                h('h2', { className: 'sb-title' }, t('settingsLabel')),
                h('p', { className: 'sb-intro' }, t('pageIntro'))),
              h('section', { className: 'sb-group' },
                h('h3', { className: 'sb-group-title' }, t('cardSection')),
                h('div', { className: 'sb-row' },
                  h('div', { className: 'sb-copy' },
                    h('div', { className: 'sb-label' }, t('cardShow')),
                    h('div', { className: 'sb-desc', id: 'sidebar-balance-card-desc' }, t('cardShowDesc'))),
                  h(Switch, {
                    checked: current.card,
                    label: t('cardShow'),
                    describedBy: 'sidebar-balance-card-desc',
                    onChange: value => { settingsStore.update({ card: value }) },
                  }))),
              h('section', { className: 'sb-group' },
                h('h3', { className: 'sb-group-title' }, t('glowSection')),
                h('div', { className: 'sb-row' },
                  h('div', { className: 'sb-copy' },
                    h('div', { className: 'sb-label' }, t('glowShow')),
                    h('div', { className: 'sb-desc', id: 'sidebar-balance-glow-desc' }, t('glowShowDesc'))),
                  h(Switch, {
                    checked: current.glow,
                    label: t('glowShow'),
                    describedBy: 'sidebar-balance-glow-desc',
                    onChange: value => { settingsStore.update({ glow: value }) },
                  })),
                h('div', { className: 'sb-row', 'data-disabled': glowOff || undefined },
                  h('div', { className: 'sb-copy' },
                    h('div', { className: 'sb-label' }, t('glowSpeed')),
                    h('div', { className: 'sb-desc', id: 'sidebar-balance-speed-desc' },
                      glowOff ? t('glowOffHint') : t('glowSpeedDesc'))),
                  h('div', { className: 'sb-control' },
                    h('input', {
                      type: 'range',
                      className: 'sb-range',
                      min: 0.3,
                      max: 2.5,
                      step: 0.1,
                      value: current.speed,
                      disabled: glowOff,
                      'aria-label': t('glowSpeed'),
                      'aria-describedby': 'sidebar-balance-speed-desc',
                      'aria-valuetext': `${current.speed.toFixed(1)}×`,
                      onChange: event => {
                        settingsStore.update({ speed: clampSpeed(event.target.value) })
                      },
                    }),
                    h('span', { className: 'sb-speed' }, `${current.speed.toFixed(1)}×`))),
                h('div', { className: 'sb-row', 'data-disabled': glowOff || undefined },
                  h('div', { className: 'sb-copy' },
                    h('div', { className: 'sb-label' }, t('glowPalette')),
                    h('div', { className: 'sb-desc', id: 'sidebar-balance-palette-desc' },
                      glowOff ? t('glowOffHint') : t('glowPaletteDesc'))),
                  h('div', {
                    className: 'sb-palettes',
                    role: 'group',
                    'aria-label': t('glowPalette'),
                    'aria-describedby': 'sidebar-balance-palette-desc',
                  }, PALETTES.map(palette => h('button', {
                    key: palette.id,
                    type: 'button',
                    className: 'sb-palette',
                    'aria-pressed': current.palette === palette.id,
                    disabled: glowOff,
                    onClick: () => { settingsStore.update({ palette: palette.id }) },
                  }, [
                    h('span', {
                      key: 'dot',
                      className: 'sb-dot',
                      'aria-hidden': true,
                      style: { background: `conic-gradient(${palette.colors.join(',')})` },
                    }),
                    t(palette.label),
                  ])))))
            ))
        }

        function SectionIcon({ size }) {
          return h('svg', {
            width: size,
            height: size,
            viewBox: '0 0 36 36',
            fill: 'none',
            'aria-hidden': true,
            focusable: false,
            style: { display: 'block' },
          }, h('path', {
            d: 'M18 6l3.2 8.8L30 18l-8.8 3.2L18 30l-3.2-8.8L6 18l8.8-3.2z',
            fill: 'currentColor',
          }))
        }

        function Balance({ wide, t }) {
          const current = useSettings()
          const [state, setState] = React.useState({ phase: 'hidden' })

          React.useEffect(() => {
            if (!current.card) {
              setState({ phase: 'hidden' })
              return
            }
            let live = true
            const read = async () => {
              if (ctx.accountUi.getSnapshot().view?.status !== 'credential-stored') {
                if (live) setState({ phase: 'hidden' })
                return
              }
              try {
                const result = await ctx.remote.account.getBalance(
                  ctx.accountUi.clientMetadata(ctx.locale.getSnapshot().active),
                )
                // A response that outlives sign-out must not repaint the old balance.
                if (!live || ctx.accountUi.getSnapshot().view?.status !== 'credential-stored') return
                const balance = result.ok ? result.value : null
                if (balance?.status === 'ready' && balance.value.length > 0) {
                  setState({ phase: 'ready', wallets: balance.value })
                } else {
                  setState({ phase: 'unavailable' })
                }
              } catch {
                if (live) setState({ phase: 'unavailable' })
              }
            }
            const offChange = ctx.on('account-ui/change', read)
            window.addEventListener('focus', read)
            const timer = window.setInterval(read, REFRESH_MS)
            void read()
            return () => {
              live = false
              offChange()
              window.removeEventListener('focus', read)
              window.clearInterval(timer)
            }
          }, [current.card])

          if (!current.card || state.phase === 'hidden') return null

          const ready = state.phase === 'ready'
          const full = ready ? state.wallets.map(formatWallet).join(' · ') : t('unavailable')
          const title = `${t('label')} ${full}`

          if (!wide) {
            return h('span', {
              title,
              'aria-label': title,
              style: {
                display: 'block',
                boxSizing: 'border-box',
                width: '36px',
                margin: '8px 0 0',
                padding: '0 2px',
                overflow: 'hidden',
                color: 'var(--dsw-alias-label-secondary)',
                fontSize: '11px',
                lineHeight: '16px',
                textAlign: 'center',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                fontVariantNumeric: 'tabular-nums',
              },
            }, ready ? compactWallet(state.wallets[0]) : '—')
          }

          return h('div', {
            title,
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxSizing: 'border-box',
              width: '100%',
              minWidth: 0,
              height: '42px',
              margin: '4px 0 0',
              padding: '0 12px',
            },
          }, [
            h('span', {
              key: 'label',
              style: {
                flex: 'none',
                color: 'var(--dsw-alias-label-secondary)',
                fontSize: '14px',
                lineHeight: '22px',
              },
            }, t('label')),
            h('span', {
              key: 'amount',
              style: {
                minWidth: 0,
                marginLeft: 'auto',
                overflow: 'hidden',
                color: ready ? 'var(--dsw-alias-label-primary)' : 'var(--dsw-alias-label-secondary)',
                fontSize: '14px',
                lineHeight: '22px',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                fontVariantNumeric: 'tabular-nums',
              },
            }, full),
          ])
        }

        function GlowLayer({ sessionId, useSessionStatus }) {
          const current = useSettings()
          const running = useSessionStatus(map => sessionId !== undefined && map.get(sessionId)?.running === true)
          if (!current.glow) return null
          const palette = PALETTES.find(candidate => candidate.id === current.palette) ?? PALETTES[0]
          return h(React.Fragment, null,
            h('style', null, glowCss(palette.colors, current.speed)),
            h('span', {
              'data-sb-glow': running ? 'on' : 'off',
              style: { display: 'none' },
            }))
        }

        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'sidebar-balance',
          order: 10,
          locale: NS,
        }, Balance))

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'sidebar-balance',
          order: 30,
          locale: NS,
          label: () => ctx.locale.bind(NS)('settingsLabel'),
        }, SettingsPage))

        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon',
          id: 'sidebar-balance',
          locale: NS,
        }, SectionIcon))

        ctx.slots.inject('conversation.input.overlay', () => ctx.slots.register({
          name: 'conversation.input.overlay',
          id: 'sidebar-balance-glow',
          order: 5,
        }, GlowLayer))
      },
    }
  },
})
