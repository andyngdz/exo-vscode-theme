![Exo Theme](screenshots/exo_theme_banner.jpg)

# Exo Theme

A muted, eye-friendly dark theme family for VS Code. Five themes designed for long coding sessions without eye strain.

## Themes

| Theme            | Ground     | Accent        | Syntax                                         |
| ---------------- | ---------- | ------------- | ---------------------------------------------- |
| **Exo Dusk**     | Violet ink | Lavender      | Lavender, ripe peach, sage, sky, rose          |
| **Exo Dawn**     | Rosewood   | Coral         | Coral, honey, teal, periwinkle, dusty pink     |
| **Exo Midnight** | Blue ink   | Ice blue      | Periwinkle, cyan, mint, moon sand, salmon      |
| **Exo Eclipse**  | Charcoal   | Corona orange | Near monochrome, orange keywords, rose numbers |
| **Exo Forest**   | Moss black | Fern          | Fern, bark, creek blue, berry clay, heather    |

Each theme also ships a **Darker** variant with the same colors on a deeper ground.

## Features

- **Eye comfort first** - Muted, low-chroma colors that don't cause fatigue
- **Distinct personalities** - Each theme has its own ground, text tint, accent, and syntax colors
- **Semantic highlighting** - Colors follow coding conventions (red errors, green additions, etc.)
- **Full UI coverage** - Editor, terminal, git, debug, minimap, and more
- **Dark backgrounds** - Easy on the eyes for long coding sessions

## Theme Previews

### Dusk (Evening)

A violet-ink ground with lavender keywords, peach functions, and sage strings, like the last light of a purple twilight.

![Exo Dusk](screenshots/dusk.png)

### Dawn (Morning)

A warm rosewood ground with coral keywords, honey functions, and teal strings, like the first warm light of the day.

![Exo Dawn](screenshots/dawn.png)

### Midnight (Night)

A blue-ink ground with periwinkle keywords, cyan functions, and mint strings, with sand-colored types for a touch of moonlight.

![Exo Midnight](screenshots/midnight.png)

### Eclipse (Solar)

An almost colorless charcoal ground with quiet, low-chroma syntax. Only the keywords and accent carry the corona's orange, and numbers take the rose of its prominences.

![Exo Eclipse](screenshots/eclipse.png)

### Forest (Woodland)

A moss-black ground with fern keywords, bark functions, and creek-blue strings, grounded like an old forest.

![Exo Forest](screenshots/forest.png)

## Installation

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Search for "Exo Theme"
4. Click Install
5. Go to Preferences > Color Theme and select your preferred Exo theme

## Development

The themes are built from TypeScript source files:

```bash
pnpm install
pnpm run build
```

### Project Structure

```
src/
├── palettes/       # One spec per theme, plus the shared palette rules
│   ├── shared.ts   # Lightness per role, status colors, createPalette()
│   ├── dusk.ts
│   ├── dawn.ts
│   ├── midnight.ts
│   ├── eclipse.ts
│   └── forest.ts
├── theme.ts        # Maps a palette to VS Code colors and tokens
├── utils.ts        # OKLCH conversion, contrast, opacity helpers
└── build.ts        # Checks every palette against the design rules, writes themes/
```

Colors are defined in OKLCH. A theme picks its ground hue, accent, and syntax colors;
`createPalette()` derives the rest at a fixed lightness per role, so every theme keeps the
same text hierarchy. `pnpm build` fails when a palette breaks a rule: text under 4.5:1
contrast (comments under 3:1), button text under 4.5:1, syntax chroma over 0.14, or two
syntax hues closer than 35°.

## Design Principles

1. **Eye comfort** - Muted colors that don't strain your eyes
2. **Beautiful aesthetics** - "Wow, this looks good" feeling
3. **Theme identity** - Colors match each theme's name and concept
4. **Clear hierarchy** - Important elements stand out appropriately
5. **Semantic meaning** - Colors follow universal coding conventions

## License

MIT
