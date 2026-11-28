# Changelog

## Unreleased

## 0.2.1 = 2-26-11-29

### Fixed 

- Updated `@ulubit/ui` to `0.1.7` to resolve peer dependency compatibility with `@ulubit/foundations` 0.2.x.

## 0.2.0 - 2026-11-28

### Changed

- Updated `@ulubit/foundations` to `0.2.0`, adopting its shared reset, base styles, and default design system.
- Updated `@ulubit/ui` to `0.1.6`.
- Updated Astro to `7.4.13` and `@astrojs/sitemap` to `3.7.6`.

### Fixed

- Adjusted home page hero spacing to maintain consistent vertical padding across viewport heights.

## 0.1.7 - 2026-22-11

### Changed

- Added a default value for the page description in `BaseHead.astro`.
- Updated `BaseHead.astro` to use the configured site URL (`Astro.site`) in place of the current page URL (`Astro.url`).
- Removed the leading `+` from the phone value in `site.config.ts`.
- Updated `astro` to 7.4.12
- Updated `@astrojs/sitemap` to 3.7.5
- Updated `@astrojs/check` to 0.9.12
- Updated `@ulubit/ui` to 0.1.4
- Updated `sass-embedded` to 1.108.2

## 0.1.6 - 2026-11-11

### Changed

- Updated Astro to 7.3.5
- Updated `@ulubit/ui` to 0.1.3

### Fixed

- Corrected font weight configuration in the Astro font provider.

## 0.1.5 - 2026-09-27

### Changed

- Updated Astro to 7.3.3.
- Updated `@astrojs/sitemap` to 3.7.4
- Updated `sass-embedded` to 1.104.1

## 0.1.4 - 2026-09-15

### Changed

- Updated `@ulubit/foundations` to 0.1.5.
- Updated `@ulubit/ui` to 0.1.2.

## 0.1.3 - 2026-09-12

### Added

- Added typed environment variables for Umami analytics configuration.
- Added `.env.example` documenting the available analytics variables.

### Changed

- Moved Umami analytics configuration from `site.config.ts` to deployment environment variables.
- Updated Astro to 7.3.1.

## 0.1.2 - 2026-09-10

### Changed

- Updated `@ulubit/foundations` to 0.1.4.
- Updated `@ulubit/ui` to 0.1.1.
- Updated Astro to 7.2.10.

## 0.1.1 - 2026-09-03

### Changed

- Updated Astro to 7.2.8.

### Fixed

- Replaced outdated web manifest defaults with neutral UluBit starter values.

## 0.1.0 - 2026-08-08

### Added

- UluBit foundations and UI package integration.
- Typed site configuration and shared metadata setup.
- Sitemap and dynamic robots.txt support.
- Base layout and starter site shell.
- Responsive primary site navigation.
- Minimal homepage example using `@ulubit/ui`.

### Changed

- Structured site navigation around `SiteNavigation`, `Navigation`, and `NavToggle`.
- Standardized internal navigation URLs with trailing slashes.

### Fixed

- Navigation state and accessibility behavior across mobile and desktop layouts.