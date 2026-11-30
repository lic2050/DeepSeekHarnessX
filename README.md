# DeepSeekHarnessX

[English](README.md) | [简体中文](README.zh-CN.md)

A DeepSeek Harness (DSH) plugin that shows the signed-in DeepSeek account balance above Settings at the sidebar foot, adds a native **HarnessX** settings page, and draws a composer glow while the AI works.

## Features

- **Sidebar balance** — remaining balance for the signed-in DeepSeek account, refreshed every minute, on window focus, and when the account changes.
- **HarnessX settings page** — show or hide the balance card, enable the composer glow, set its speed, and pick one of four palettes.
- **Composer glow** — a gradient ring travels around the input card at a uniform perimeter speed while a turn runs; it fades out when idle and stays static with reduced motion enabled.
- **Update checks** — reads GitHub Releases, can check automatically, and can install a newer release through DSH's plugin manager when auto-update is enabled.

## Requirements

- DeepSeek Harness Desktop or Web with plugin support.
- A signed-in DeepSeek account for the balance.

## Install

1. Open **Settings → Plugins** in DSH.
2. Add this repository's directory as a local plugin (or add `lic2050/DeepSeekHarnessX` through your plugin source).
3. Enable **DeepSeekHarnessX**.
4. Open **Settings → HarnessX** to configure it.

The plugin stores its settings in `$DSH_HOME/deepseek-harness-x/settings.json`.

## Usage

- The sidebar foot shows `Balance` plus the account amount; it hides itself while signed out.
- In **HarnessX**, toggle the balance card, toggle the glow, adjust the rotation speed (0.3×–2.5×), and choose **Stellar**, **Glacier**, **Sunset**, or **Cyber**.
- Start a turn and the glow follows the composer border at a constant linear speed; it disappears when the turn settles.

## Updates

**Settings → HarnessX → Updates** shows the current and latest release versions. Both **check automatically** and **update automatically** are configurable.

Auto-update installs the `.tgz` release asset through DSH's plugin manager. It may replace the current installation source (for example a local checkout); keep it off while developing the plugin. When an install cannot be updated through the manager, the settings page links to the release page instead.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Development

The repository root is the plugin package:

```sh
git clone https://github.com/lic2050/DeepSeekHarnessX.git
```

Install it from **Settings → Plugins → Add plugin**, then edit `client.js` or `index.js`; the Web client hot-reloads client changes.
