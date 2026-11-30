# Changelog

All notable changes to DeepSeekHarnessX are documented here.

## [1.3.2] - 2026-11-30

### Added

- A confirmation dialog appears when a manual update check finds a newer release; confirming installs it through the plugin manager.

## [1.3.1] - 2026-11-30

### Fixed

- Tuned the composer glow path's corner radius for a cleaner fit around the input card.

## [1.3.0] - 2026-11-30

### Added

- GitHub Release update checks with configurable **check automatically** and **update automatically** options in the HarnessX settings page.
- Release workflow that packs the plugin and publishes a GitHub Release with the `.tgz` asset when a `v*` tag is pushed.
- English and Chinese README and this changelog.

### Changed

- The plugin package now lives at the repository root.
- Settings are stored in `$DSH_HOME/deepseek-harness-x/settings.json`; the legacy `sidebar-balance` file is migrated automatically.
- Settings entry and page title use the short name **HarnessX**; the plugin list keeps **DeepSeekHarnessX**.

### Removed

- The experimental usage display is hidden until the private Platform usage endpoints work with the account session.

## [1.2.0] - 2026-11-30

### Added

- Optional today/week spend and token usage (currently hidden).
- Settings file migration and a dedicated usage route.

### Changed

- Renamed the package to `@local/deepseek-harness-x` and moved the package to the repository root.
- Display name changed to **DeepSeekHarnessX**.

## [1.1.1] - 2026-11-30

### Fixed

- Composer glow now travels at a uniform perimeter speed instead of a constant angular speed.

## [1.1.0] - 2026-11-30

### Added

- Native HarnessX settings page: balance card visibility, glow toggle, rotation speed, and four palettes.
- Composer glow while the AI is working, with fade-out when idle and reduced-motion support.

## [1.0.0] - 2026-11-30

### Added

- Sidebar balance card above Settings, refreshed on focus, every minute, and when the account changes.
- Localized metadata for eight languages.
