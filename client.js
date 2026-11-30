window.__ModuleLoader__.load({
  id: '@local/deepseek-harness-x',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'sidebar-balance'
    const REFRESH_MS = 60_000
    // The Platform usage endpoints are private and not yet usable; keep the client code for a later re-enable.
    const SHOW_USAGE = false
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
        usageToday: '今日', usageWeek: '本周', unitTokens: 'tokens', usageUnavailable: '用量不可用',
        updateSection: '更新', updateCheck: '检查更新', updateAutoCheck: '自动检查更新', updateAutoUpdate: '自动更新', updateAutoUpdateDesc: '自动更新会通过插件管理器安装 Release 包。', updateUpToDate: '已是最新版本', updateAvailable: '有新版本', updateStarted: '正在更新，完成后会自动重载', updateError: '检查更新失败', updateManual: '无法自动更新，请打开 Release 手动更新', updateOpenRelease: '打开 Release', updateConfirm: '更新', updateCancel: '取消',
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
        usageToday: 'Today', usageWeek: 'This week', unitTokens: 'tokens', usageUnavailable: 'Usage unavailable',
        updateSection: 'Updates', updateCheck: 'Check for updates', updateAutoCheck: 'Check automatically', updateAutoUpdate: 'Update automatically', updateAutoUpdateDesc: 'Automatic updates install the release package through the plugin manager.', updateUpToDate: 'Up to date', updateAvailable: 'Update available', updateStarted: 'Updating; the page reloads when done', updateError: 'Update check failed', updateManual: 'Automatic update unavailable; open the release page', updateOpenRelease: 'Open release', updateConfirm: 'Update', updateCancel: 'Cancel',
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
        usageToday: '今日', usageWeek: '今週', unitTokens: 'トークン', usageUnavailable: '用量を取得できません',
        updateSection: '更新', updateCheck: '更新を確認', updateAutoCheck: '自動で確認', updateAutoUpdate: '自動更新', updateAutoUpdateDesc: '自動更新はプラグインマネージャー経由で Release パッケージをインストールします。', updateUpToDate: '最新です', updateAvailable: '新しいバージョンがあります', updateStarted: '更新中です。完了すると自動で再読み込みします', updateError: '更新の確認に失敗しました', updateManual: '自動更新できません。Release ページから更新してください', updateOpenRelease: 'Release を開く', updateConfirm: '更新', updateCancel: 'キャンセル',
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
        usageToday: 'Hoy', usageWeek: 'Esta semana', unitTokens: 'tokens', usageUnavailable: 'Uso no disponible',
        updateSection: 'Actualizaciones', updateCheck: 'Buscar actualizaciones', updateAutoCheck: 'Comprobar automáticamente', updateAutoUpdate: 'Actualizar automáticamente', updateAutoUpdateDesc: 'La actualización automática instala el paquete del release mediante el gestor de plugins.', updateUpToDate: 'Actualizado', updateAvailable: 'Actualización disponible', updateStarted: 'Actualizando; la página se recargará al terminar', updateError: 'Error al buscar actualizaciones', updateManual: 'Actualización automática no disponible; abre la página del release', updateOpenRelease: 'Abrir release', updateConfirm: 'Actualizar', updateCancel: 'Cancelar',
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
        usageToday: "Aujourd'hui", usageWeek: 'Cette semaine', unitTokens: 'tokens', usageUnavailable: 'Usage indisponible',
        updateSection: 'Mises à jour', updateCheck: 'Vérifier les mises à jour', updateAutoCheck: 'Vérifier automatiquement', updateAutoUpdate: 'Mettre à jour automatiquement', updateAutoUpdateDesc: 'La mise à jour automatique installe le paquet de version via le gestionnaire de plugins.', updateUpToDate: 'À jour', updateAvailable: 'Mise à jour disponible', updateStarted: 'Mise à jour en cours ; la page se rechargera', updateError: 'Échec de la vérification', updateManual: 'Mise à jour automatique indisponible ; ouvrez la page de version', updateOpenRelease: 'Ouvrir la version', updateConfirm: 'Mettre à jour', updateCancel: 'Annuler',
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
        usageToday: 'Heute', usageWeek: 'Diese Woche', unitTokens: 'Tokens', usageUnavailable: 'Nutzung nicht verfügbar',
        updateSection: 'Updates', updateCheck: 'Nach Updates suchen', updateAutoCheck: 'Automatisch prüfen', updateAutoUpdate: 'Automatisch aktualisieren', updateAutoUpdateDesc: 'Automatische Updates installieren das Release-Paket über den Plugin-Manager.', updateUpToDate: 'Aktuell', updateAvailable: 'Update verfügbar', updateStarted: 'Aktualisierung läuft; die Seite wird neu geladen', updateError: 'Update-Prüfung fehlgeschlagen', updateManual: 'Automatische Aktualisierung nicht verfügbar; Release-Seite öffnen', updateOpenRelease: 'Release öffnen', updateConfirm: 'Aktualisieren', updateCancel: 'Abbrechen',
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
        usageToday: 'Сегодня', usageWeek: 'На этой неделе', unitTokens: 'токенов', usageUnavailable: 'Данные об использовании недоступны',
        updateSection: 'Обновления', updateCheck: 'Проверить обновления', updateAutoCheck: 'Проверять автоматически', updateAutoUpdate: 'Обновлять автоматически', updateAutoUpdateDesc: 'Автообновление устанавливает пакет релиза через менеджер плагинов.', updateUpToDate: 'Актуально', updateAvailable: 'Доступно обновление', updateStarted: 'Обновление; страница перезагрузится', updateError: 'Не удалось проверить обновления', updateManual: 'Автообновление недоступно; откройте страницу релиза', updateOpenRelease: 'Открыть релиз', updateConfirm: 'Обновить', updateCancel: 'Отмена',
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
        usageToday: 'Hoje', usageWeek: 'Esta semana', unitTokens: 'tokens', usageUnavailable: 'Uso indisponível',
        updateSection: 'Atualizações', updateCheck: 'Verificar atualizações', updateAutoCheck: 'Verificar automaticamente', updateAutoUpdate: 'Atualizar automaticamente', updateAutoUpdateDesc: 'A atualização automática instala o pacote do release pelo gerenciador de plugins.', updateUpToDate: 'Atualizado', updateAvailable: 'Atualização disponível', updateStarted: 'Atualizando; a página recarregará', updateError: 'Falha ao verificar atualizações', updateManual: 'Atualização automática indisponível; abra a página do release', updateOpenRelease: 'Abrir release', updateConfirm: 'Atualizar', updateCancel: 'Cancelar',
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
.sb-button { flex: none; height: 28px; padding: 0 12px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 999px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; cursor: pointer; }
.sb-button:disabled { opacity: 0.5; cursor: default; }
.sb-link { color: var(--dsw-alias-label-secondary); font-size: 12px; text-decoration: underline; text-underline-offset: 3px; }
.sb-button-primary { border-color: transparent; background: var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); color: var(--dsw-alias-label-primary-foreground, #fff); }
.sb-modal-backdrop { position: fixed; inset: 0; z-index: 1200; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: 24px; background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.32)); backdrop-filter: var(--dsw-mask-blur, blur(2px)); }
.sb-modal { width: 380px; max-width: 100%; max-height: 70vh; overflow: auto; box-sizing: border-box; padding: 18px 20px; border-radius: var(--dsw-radius-xl, 12px); background: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-2)); color: var(--dsw-alias-label-primary); box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.24)); }
.sb-modal-title { margin: 0 0 8px; font-size: 16px; line-height: 24px; font-weight: 500; }
.sb-modal-body { margin: 0 0 10px; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }
.sb-modal-notes { margin: 0 0 14px; max-height: 140px; overflow: auto; white-space: pre-wrap; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
.sb-modal-actions { display: flex; justify-content: flex-end; gap: 8px; }
.sb-modal .sb-link { display: inline-block; margin-bottom: 14px; }
@media (hover: hover) { .sb-button:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); } }
@media (hover: hover) { .sb-palette:hover:not(:disabled) { color: var(--dsw-alias-label-primary); } }
`

    function clampSpeed(value) {
      const number = Number(value)
      if (!Number.isFinite(number)) return 1
      return Math.min(2.5, Math.max(0.3, Math.round(number * 10) / 10))
    }

    /** Point at fraction t of a rounded rectangle's perimeter, starting at the top-left and going clockwise. */
    function pointOnRoundedRect(width, height, radius, t) {
      const straightW = Math.max(0, width - radius * 2)
      const straightH = Math.max(0, height - radius * 2)
      const arc = (Math.PI * radius) / 2
      const total = 2 * straightW + 2 * straightH + 4 * arc
      let distance = (((t % 1) + 1) % 1) * total
      if (distance < straightW) return [radius + distance, 0]
      distance -= straightW
      if (distance < arc) {
        const angle = -Math.PI / 2 + (distance / arc) * (Math.PI / 2)
        return [width - radius + Math.cos(angle) * radius, radius + Math.sin(angle) * radius]
      }
      distance -= arc
      if (distance < straightH) return [width, radius + distance]
      distance -= straightH
      if (distance < arc) {
        const angle = (distance / arc) * (Math.PI / 2)
        return [width - radius + Math.cos(angle) * radius, height - radius + Math.sin(angle) * radius]
      }
      distance -= arc
      if (distance < straightW) return [width - radius - distance, height]
      distance -= straightW
      if (distance < arc) {
        const angle = Math.PI / 2 + (distance / arc) * (Math.PI / 2)
        return [radius + Math.cos(angle) * radius, height - radius + Math.sin(angle) * radius]
      }
      distance -= arc
      if (distance < straightH) return [0, height - radius - distance]
      distance -= straightH
      const angle = Math.PI + (distance / arc) * (Math.PI / 2)
      return [radius + Math.cos(angle) * radius, radius + Math.sin(angle) * radius]
    }

    function hexToRgb(hex) {
      return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)]
    }

    function sampleRgb(colors, u) {
      if (colors.length === 1) return colors[0]
      const scaled = Math.max(0, Math.min(1, u)) * (colors.length - 1)
      const index = Math.min(colors.length - 2, Math.floor(scaled))
      const fraction = scaled - index
      const one = colors[index]
      const two = colors[index + 1]
      return [
        Math.round(one[0] + (two[0] - one[0]) * fraction),
        Math.round(one[1] + (two[1] - one[1]) * fraction),
        Math.round(one[2] + (two[2] - one[2]) * fraction),
      ]
    }

    /**
     * Conic gradient whose stops follow equal perimeter distances. Rotating its start
     * by the phase keeps the long and short edges visually at the same linear speed.
     */
    function beamGradient(ctx, width, height, radius, phase, rgb, alpha, span) {
      const centerX = width / 2
      const centerY = height / 2
      const [headX, headY] = pointOnRoundedRect(width, height, radius, phase)
      const start = Math.atan2(headY - centerY, headX - centerX)
      const gradient = ctx.createConicGradient(start, centerX, centerY)
      const TWO_PI = Math.PI * 2
      const samples = 24
      let last = -1
      for (let index = 0; index <= samples; index++) {
        const u = index / samples
        const [pointX, pointY] = pointOnRoundedRect(width, height, radius, phase + u * span)
        const angle = Math.atan2(pointY - centerY, pointX - centerX)
        let stop = ((((angle - start) % TWO_PI) + TWO_PI) % TWO_PI) / TWO_PI
        if (index === 0) stop = 0
        else if (stop <= last) stop = Math.min(0.98, last + 0.001)
        last = stop
        const [r, g, b] = sampleRgb(rgb, u)
        const fade = Math.sin(Math.PI * u)
        gradient.addColorStop(stop, `rgba(${r},${g},${b},${(alpha * fade).toFixed(3)})`)
      }
      gradient.addColorStop(Math.min(0.995, last + 0.002), 'rgba(0,0,0,0)')
      gradient.addColorStop(1, 'rgba(0,0,0,0)')
      return gradient
    }

    const paletteRgb = new Map()
    function paletteColors(palette) {
      let value = paletteRgb.get(palette.id)
      if (value === undefined) {
        value = palette.colors.map(hexToRgb)
        paletteRgb.set(palette.id, value)
      }
      return value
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

    function formatCost(value, symbol) {
      const number = Number(value) || 0
      if (number <= 0) return `${symbol}0.00`
      if (number < 0.01) return `<${symbol}0.01`
      return `${symbol}${number.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`
    }

    function formatTokens(value) {
      return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 1,
      }).format(Number(value) || 0)
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.account', 'accountUi'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, DICTIONARIES), 'sidebar-balance: dictionaries')

        let settings = { card: true, glow: true, speed: 1, palette: 'stellar', checkUpdates: true, autoUpdate: false }
        let dirty = false
        const listeners = new Set()
        const notify = () => { for (const listener of [...listeners]) listener() }
        let saveQueue = Promise.resolve()
        const save = (value) => {
          saveQueue = saveQueue.then(async () => {
            try {
              await fetch('deepseek-harness-x/settings', {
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
            const response = await fetch('deepseek-harness-x/settings', { cache: 'no-store' })
            if (!response.ok || dirty) return
            const stored = await response.json()
            if (dirty || stored === null || typeof stored !== 'object') return
            settings = {
              card: typeof stored.card === 'boolean' ? stored.card : true,
              glow: typeof stored.glow === 'boolean' ? stored.glow : true,
              speed: clampSpeed(stored.speed ?? 1),
              palette: PALETTES.some(palette => palette.id === stored.palette) ? stored.palette : 'stellar',
              checkUpdates: typeof stored.checkUpdates === 'boolean' ? stored.checkUpdates : true,
              autoUpdate: typeof stored.autoUpdate === 'boolean' ? stored.autoUpdate : false,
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
          const [update, setUpdate] = React.useState(null)
          const [updateBusy, setUpdateBusy] = React.useState(false)
          const [prompt, setPrompt] = React.useState(null)
          const autoStarted = React.useRef(false)
          const autoUpdateRef = React.useRef(current.autoUpdate)
          autoUpdateRef.current = current.autoUpdate

          const checkUpdate = React.useCallback(async force => {
            setUpdateBusy(true)
            try {
              const response = await fetch(`deepseek-harness-x/update${force ? '?refresh=1' : ''}`, { cache: 'no-store' })
              if (!response.ok) throw new Error('update check failed')
              const info = await response.json()
              setUpdate(info)
              if (force === true && info?.available === true && autoUpdateRef.current !== true) setPrompt(info)
            } catch {
              setUpdate({ error: true })
            } finally {
              setUpdateBusy(false)
            }
          }, [])

          React.useEffect(() => {
            if (!current.checkUpdates) return
            void checkUpdate(false)
            const timer = window.setInterval(() => { void checkUpdate(false) }, 6 * 60 * 60_000)
            return () => { window.clearInterval(timer) }
          }, [current.checkUpdates, checkUpdate])

          React.useEffect(() => {
            if (!current.autoUpdate || autoStarted.current) return
            if (update === null || update.available !== true || typeof update.installUrl !== 'string') return
            autoStarted.current = true
            void (async () => {
              setUpdateBusy(true)
              try {
                const response = await fetch('deepseek-harness-x/update', { method: 'POST' })
                if (!response.ok) throw new Error('update failed')
                const result = await response.json()
                setUpdate(previous => previous === null ? previous : {
                  ...previous,
                  updating: result?.started === true,
                  manual: result?.started !== true,
                })
              } catch {
                setUpdate(previous => previous === null ? previous : { ...previous, manual: true })
              } finally {
                setUpdateBusy(false)
              }
            })()
          }, [current.autoUpdate, update])

          const updateStatus = update === null
            ? '—'
            : update.error !== undefined
              ? t('updateError')
              : update.updating === true
                ? t('updateStarted')
                : update.available === true
                  ? `${t('updateAvailable')} v${update.latest}`
                  : `${t('updateUpToDate')}${update.current ? ` · v${update.current}` : ''}`
          const manualHint = update?.available === true
            && (update.installUrl === null || update.installUrl === undefined || update.manual === true)
            ? t('updateManual')
            : null

          const confirmUpdate = async () => {
            if (prompt === null) return
            setUpdateBusy(true)
            try {
              const response = await fetch('deepseek-harness-x/update', { method: 'POST' })
              if (!response.ok) throw new Error('update failed')
              const result = await response.json()
              setUpdate(previous => previous === null ? previous : {
                ...previous,
                updating: result?.started === true,
                manual: result?.started !== true,
              })
              setPrompt(null)
            } catch {
              setUpdate(previous => previous === null ? previous : { ...previous, manual: true })
              setPrompt(null)
            } finally {
              setUpdateBusy(false)
            }
          }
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
                  ]))))),
              h('section', { className: 'sb-group' },
                h('h3', { className: 'sb-group-title' }, t('updateSection')),
                h('div', { className: 'sb-row' },
                  h('div', { className: 'sb-copy' },
                    h('div', { className: 'sb-label' }, updateStatus),
                    update?.releaseUrl ? h('a', {
                      className: 'sb-link',
                      href: update.releaseUrl,
                      target: '_blank',
                      rel: 'noreferrer',
                    }, t('updateOpenRelease')) : null,
                    manualHint === null ? null : h('div', { className: 'sb-desc' }, manualHint)),
                  h('div', { className: 'sb-control' },
                    h('button', {
                      className: 'sb-button',
                      type: 'button',
                      disabled: updateBusy || update?.updating === true,
                      onClick: () => { void checkUpdate(true) },
                    }, t('updateCheck')))),
                h('div', { className: 'sb-row' },
                  h('div', { className: 'sb-copy' },
                    h('div', { className: 'sb-label' }, t('updateAutoCheck'))),
                  h(Switch, {
                    checked: current.checkUpdates,
                    label: t('updateAutoCheck'),
                    onChange: value => { settingsStore.update({ checkUpdates: value }) },
                  })),
                h('div', { className: 'sb-row' },
                  h('div', { className: 'sb-copy' },
                    h('div', { className: 'sb-label' }, t('updateAutoUpdate')),
                    h('div', { className: 'sb-desc' }, t('updateAutoUpdateDesc'))),
                  h(Switch, {
                    checked: current.autoUpdate,
                    label: t('updateAutoUpdate'),
                    onChange: value => { settingsStore.update({ autoUpdate: value }) },
                  }))),
                        prompt === null ? null : h('div', {
              className: 'sb-modal-backdrop',
              role: 'presentation',
              onClick: () => { setPrompt(null) },
              onKeyDown: event => {
                if (event.key === 'Escape') {
                  event.stopPropagation()
                  setPrompt(null)
                }
              },
            }, h('div', {
              className: 'sb-modal',
              role: 'dialog',
              'aria-modal': true,
              'aria-labelledby': 'sidebar-balance-update-title',
              onClick: event => { event.stopPropagation() },
            }, [
              h('h2', {
                key: 'title',
                className: 'sb-modal-title',
                id: 'sidebar-balance-update-title',
              }, t('updateAvailable')),
              h('p', { key: 'version', className: 'sb-modal-body' }, `v${prompt.current} → v${prompt.latest}`),
              h('p', { key: 'hint', className: 'sb-modal-body' }, t('updateAutoUpdateDesc')),
              prompt.notes ? h('div', {
                key: 'notes',
                className: 'sb-modal-notes',
              }, String(prompt.notes).slice(0, 2000)) : null,
              prompt.releaseUrl ? h('a', {
                key: 'release',
                className: 'sb-link',
                href: prompt.releaseUrl,
                target: '_blank',
                rel: 'noreferrer',
              }, t('updateOpenRelease')) : null,
              h('div', { key: 'actions', className: 'sb-modal-actions' }, [
                h('button', {
                  key: 'cancel',
                  className: 'sb-button',
                  type: 'button',
                  onClick: () => { setPrompt(null) },
                }, t('updateCancel')),
                h('button', {
                  key: 'confirm',
                  className: 'sb-button sb-button-primary',
                  type: 'button',
                  autoFocus: true,
                  disabled: updateBusy,
                  onClick: () => { void confirmUpdate() },
                }, t('updateConfirm')),
              ]),
            ]))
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
          const [usage, setUsage] = React.useState(null)

          React.useEffect(() => {
            if (!current.card) {
              setState({ phase: 'hidden' })
              return
            }
            let live = true
            const readUsage = async () => {
              try {
                const response = await fetch('deepseek-harness-x/usage', { cache: 'no-store' })
                if (!response.ok) return
                const payload = await response.json()
                if (!live) return
                if (payload === null || typeof payload !== 'object' || payload.unavailable !== undefined) {
                  setUsage({ unavailable: true })
                } else if (payload.today !== undefined && payload.week !== undefined) {
                  setUsage(payload)
                }
              } catch {
                if (live) setUsage({ unavailable: true })
              }
            }
            const read = async () => {
              if (ctx.accountUi.getSnapshot().view?.status !== 'credential-stored') {
                if (live) { setState({ phase: 'hidden' }); setUsage(null) }
                return
              }
              if (SHOW_USAGE) void readUsage()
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

          const usageRows = !SHOW_USAGE || usage === null ? [] : usage.unavailable !== undefined
            ? [h('div', {
              key: 'usage',
              style: { color: 'var(--dsw-alias-label-tertiary)', fontSize: '11px', lineHeight: '14px' },
            }, t('usageUnavailable'))]
            : (() => {
              const symbol = usage.currency === 'USD' ? '$' : '¥'
              return ['today', 'week'].map(key => {
                const reading = usage[key]
                return h('div', {
                  key,
                  style: { display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 },
                }, [
                  h('span', {
                    key: 'label',
                    style: {
                      flex: 'none',
                      color: 'var(--dsw-alias-label-secondary)',
                      fontSize: '11px',
                      lineHeight: '14px',
                    },
                  }, key === 'today' ? t('usageToday') : t('usageWeek')),
                  h('span', {
                    key: 'value',
                    style: {
                      minWidth: 0,
                      marginLeft: 'auto',
                      overflow: 'hidden',
                      color: 'var(--dsw-alias-label-secondary)',
                      fontSize: '11px',
                      lineHeight: '14px',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      fontVariantNumeric: 'tabular-nums',
                    },
                  }, `${formatCost(reading.cost, symbol)} · ${formatTokens(reading.tokens)} ${t('unitTokens')}`),
                ])
              })
            })()

          return h('div', {
            title,
            style: {
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
              boxSizing: 'border-box',
              width: '100%',
              minWidth: 0,
              minHeight: '42px',
              justifyContent: 'center',
              margin: '4px 0 0',
              padding: '6px 12px',
            },
          }, [
            h('div', {
              key: 'balance',
              style: { display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 },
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
            ]),
            ...usageRows,
          ])
        }

        // 光晕与线宽会溢出卡片边缘，画布四周留出余量；blur(4px) 的尾巴约 12px，
        // 余量不够时拐角外侧的光会被画布削掉，看起来就像光弧的圆角变小了。
        const GLOW_BLEED = 20

        function GlowLayer({ sessionId, useSessionStatus }) {
          const current = useSettings()
          const running = useSessionStatus(map => sessionId !== undefined && map.get(sessionId)?.running === true)
          const canvasRef = React.useRef(null)
          const surfaceRef = React.useRef({ width: 0, height: 0, dpr: 1, radius: 16 })
          const phaseRef = React.useRef(0)
          const settingsRef = React.useRef(current)
          settingsRef.current = current
          const drawRef = React.useRef(() => {})

          const draw = () => {
            const canvas = canvasRef.current
            const surface = surfaceRef.current
            if (canvas === null || surface.width === 0) return
            const ctx = canvas.getContext('2d')
            if (ctx === null) return
            const { width, height, dpr, radius } = surface
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            ctx.clearRect(0, 0, width + GLOW_BLEED * 2, height + GLOW_BLEED * 2)
            const settings = settingsRef.current
            if (!settings.glow) return
            const palette = PALETTES.find(candidate => candidate.id === settings.palette) ?? PALETTES[0]
            const rgb = paletteColors(palette)
            const rw = width
            const rh = height
            if (rw <= 0 || rh <= 0) return
            const corner = Math.max(2, Math.min(radius - 12, rw / 2, rh / 2))
            const span = 0.36
            ctx.save()
            ctx.translate(GLOW_BLEED, GLOW_BLEED)
            ctx.beginPath()
            ctx.roundRect(0, 0, rw, rh, corner)
            ctx.filter = 'blur(4px)'
            ctx.lineWidth = 6
            ctx.strokeStyle = beamGradient(ctx, rw, rh, corner, phaseRef.current, rgb, 0.5, span)
            ctx.stroke()
            ctx.filter = 'none'
            ctx.lineWidth = 2
            ctx.strokeStyle = beamGradient(ctx, rw, rh, corner, phaseRef.current, rgb, 0.95, span)
            ctx.stroke()
            ctx.restore()
          }
          drawRef.current = draw

          React.useEffect(() => {
            if (!current.glow) return
            const canvas = canvasRef.current
            const card = canvas?.closest('[data-composer-card]')
            if (!canvas || !card) return
            const measure = () => {
              const width = card.offsetWidth
              const height = card.offsetHeight
              if (width === 0 || height === 0) return
              const dpr = Math.min(2, window.devicePixelRatio || 1)
              const radius = parseFloat(window.getComputedStyle(card).borderTopLeftRadius) || 16
              surfaceRef.current = { width, height, dpr, radius }
              canvas.width = Math.round((width + GLOW_BLEED * 2) * dpr)
              canvas.height = Math.round((height + GLOW_BLEED * 2) * dpr)
              canvas.style.width = `${width + GLOW_BLEED * 2}px`
              canvas.style.height = `${height + GLOW_BLEED * 2}px`
              drawRef.current()
            }
            measure()
            const observer = new ResizeObserver(measure)
            observer.observe(card)
            window.addEventListener('resize', measure)
            return () => {
              observer.disconnect()
              window.removeEventListener('resize', measure)
            }
          }, [current.glow])

          React.useEffect(() => {
            if (!current.glow || !running) return
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              drawRef.current()
              return
            }
            let raf = 0
            let last = 0
            const step = (timestamp) => {
              const dt = last === 0 ? 0.016 : Math.min(0.05, (timestamp - last) / 1000)
              last = timestamp
              phaseRef.current = (phaseRef.current + dt * 0.25 * current.speed) % 1
              drawRef.current()
              raf = window.requestAnimationFrame(step)
            }
            raf = window.requestAnimationFrame(step)
            return () => { window.cancelAnimationFrame(raf) }
          }, [running, current.glow, current.speed, current.palette])

          if (!current.glow) return null
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          return h('canvas', {
            ref: canvasRef,
            'aria-hidden': true,
            style: {
              position: 'absolute',
              top: -GLOW_BLEED,
              left: -GLOW_BLEED,
              display: 'block',
              pointerEvents: 'none',
              zIndex: 1,
              opacity: running ? 1 : 0,
              transition: reduced ? 'none' : 'opacity 240ms ease',
            },
          })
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
