import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { type IPalette, PALETTES } from '@/palettes'
import { createTheme } from '@/theme'
import { contrastRatio, toOklch } from '@/utils'

/** Minimum WCAG contrast against the editor background, per text role. */
const MIN_CONTRAST = {
  foreground: 4.5,
  foregroundDim: 4.5,
  operator: 4.5,
  keyword: 4.5,
  function: 4.5,
  string: 4.5,
  type: 4.5,
  number: 4.5,
  constant: 4.5,
  error: 4.5,
  warning: 4.5,
  added: 4.5,
  modified: 4.5,
  comment: 3,
} as const satisfies Partial<Record<keyof IPalette, number>>

/** Syntax roles stay muted: OKLCH chroma at or under this limit. */
const MAX_SYNTAX_CHROMA = 0.14
const SYNTAX_ROLES = ['keyword', 'function', 'string', 'type', 'number'] as const

/** Syntax hues must sit at least this far apart on the OKLCH hue circle. */
const MIN_SYNTAX_HUE_DISTANCE = 35

/** Buttons put background-colored text on the accent. */
const MIN_BUTTON_CONTRAST = 4.5

const hueDistance = (a: number, b: number) => {
  const delta = Math.abs(a - b) % 360
  return Math.min(delta, 360 - delta)
}

const validatePalette = (palette: IPalette) => {
  const problems: string[] = []

  for (const [role, minimum] of Object.entries(MIN_CONTRAST)) {
    const ratio = contrastRatio(palette[role as keyof typeof MIN_CONTRAST], palette.background)
    if (ratio < minimum) {
      problems.push(`${role} contrast ${ratio.toFixed(2)} is under ${minimum}`)
    }
  }

  const buttonContrast = contrastRatio(palette.background, palette.primary)
  if (buttonContrast < MIN_BUTTON_CONTRAST) {
    problems.push(`button text contrast ${buttonContrast.toFixed(2)} is under ${MIN_BUTTON_CONTRAST}`)
  }

  const syntax = SYNTAX_ROLES.map((role) => ({ role, color: toOklch(palette[role]) }))
  for (const { role, color } of syntax) {
    if (color[1] > MAX_SYNTAX_CHROMA + 0.005) {
      problems.push(`${role} chroma ${color[1].toFixed(3)} is over ${MAX_SYNTAX_CHROMA}`)
    }
  }
  syntax.forEach((first, index) => {
    for (const second of syntax.slice(index + 1)) {
      const distance = hueDistance(first.color[2], second.color[2])
      if (distance < MIN_SYNTAX_HUE_DISTANCE) {
        problems.push(`${first.role}/${second.role} hues are ${distance.toFixed(0)}° apart, under ${MIN_SYNTAX_HUE_DISTANCE}°`)
      }
    }
  })

  if (problems.length > 0) {
    throw new Error(`Palette "${palette.name}" breaks the design rules:\n  ${problems.join('\n  ')}`)
  }
}

for (const palette of PALETTES) {
  validatePalette(palette)

  const theme = createTheme(palette)
  const outputPath = resolve(__dirname, `../themes/${palette.name}-color-theme.json`)

  writeFileSync(outputPath, JSON.stringify(theme, null, 2))

  console.log(`✓ ${palette.name} generated`)
}
