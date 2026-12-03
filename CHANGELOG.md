# Changelog

All notable changes to Exo Theme will be documented in this file.

## [0.4.0] - 2026-12-03

### Changed

- Redesigned all five themes in OKLCH. Each theme now has its own ground, text tint, accent, and syntax colors instead of sharing one background and foreground.
- Syntax colors are muted (chroma 0.14 or less) and sit at an even lightness, so no hue glares brighter than another.
- Comments step back from 6.8:1 to about 4.8:1 contrast; every text role still meets WCAG AA.
- Sidebar, activity bar, title bar, tab strip, and status bar sit one step darker than the editor.
- Buttons and the remote status item use dark text on a solid accent (6.8-8.5:1, up from 2.4:1 on Midnight).
- List, menu, and command palette selections use the theme accent instead of a fixed blue-grey.
- Warnings use a shared amber, git modifications a shared blue, and terminal magenta and cyan keep their meaning in every theme.
- The build now checks contrast, chroma, and syntax hue spacing for every palette.
- New logo, banner, and screenshots for every theme.

### Fixed

- Dawn used the same color for functions and strings.
- Line numbers were drawn at 30% opacity and were hard to read.

## [0.1.0] - 2025-12-19

### Added

- **Exo - Midnight** theme - Night sky inspired with cool blues and silver tones
- **Exo - Eclipse** theme - Solar eclipse inspired with deep crimson and burnt gold
- **Exo - Forest** theme - Woodland inspired with moss greens and earthy amber

### Changed

- Renamed project from "Exo - Dusk" to "Exo Theme" (theme family)
- Revised syntax colors across all themes for better distinction and eye comfort
- Updated color palettes to match each theme's identity (Dusk=evening, Dawn=morning, etc.)

### Fixed

- Replaced deprecated `editorIndentGuide.background` with `editorIndentGuide.background1`
- Replaced deprecated `editorIndentGuide.activeBackground` with `editorIndentGuide.activeBackground1`

## [0.0.1] - 2024

### Added

- Initial release with Exo - Dusk and Exo - Dawn themes
- Dark themes with muted, eye-friendly colors
- Full syntax highlighting for major languages
- Terminal ANSI color support
- Complete UI coverage (minimap, peek view, debug, merge conflicts)
- TypeScript build system for theme generation
