/**
 * Shared palette rules for every Exo theme.
 *
 * Each theme brings its own ground hue, accent and syntax colors (IThemeSpec).
 * Lightness is fixed per role across the family, so every theme keeps the same
 * text hierarchy: line numbers 0.47 < comments 0.62 < syntax 0.74-0.87 <
 * foreground 0.88 < bright foreground 0.95.
 */

import { oklch, type Oklch } from '@/utils'

export enum TVariant {
  Standard = 'standard',
  Darker = 'darker',
}

/** The editor ground: one hue and chroma, a lightness per variant. */
export interface IGround {
  hue: number
  chroma: number
  lightness: number
  darkerLightness: number
}

/** The accent and syntax roles each theme picks for itself. */
interface ISyntaxRoles<TColor> {
  primary: TColor
  keyword: TColor
  function: TColor
  string: TColor
  type: TColor
  number: TColor
  constant: TColor
}

export interface IThemeSpec extends ISyntaxRoles<Oklch> {
  name: string
  ground: IGround
}

export interface IPalette extends ISyntaxRoles<string> {
  name: string
  // Ground
  background: string
  surface: string
  surfaceDark: string
  surfaceLight: string
  border: string
  overlay: string
  panelBackground: string
  // Text
  foreground: string
  foregroundBright: string
  foregroundDim: string
  comment: string
  lineNumber: string
  operator: string
  // Status
  error: string
  warning: string
  added: string
  deleted: string
  modified: string
  conflicting: string
  debugStatusBar: string
  // Terminal
  red: string
  green: string
  yellow: string
  blue: string
  magenta: string
  cyan: string
}

/** Status and terminal colors keep their usual meaning in every theme. */
const STATUS = {
  error: [0.7, 0.14, 25],
  warning: [0.82, 0.12, 82],
  added: [0.76, 0.11, 150],
  modified: [0.75, 0.09, 245],
  debug: [0.45, 0.09, 245],
  magenta: [0.74, 0.11, 330],
  cyan: [0.8, 0.08, 200],
} as const satisfies Record<string, Oklch>

const NEUTRAL_CHROMA = {
  foreground: 0.012,
  foregroundBright: 0.01,
  foregroundDim: 0.02,
  comment: 0.035,
  lineNumber: 0.025,
  operator: 0.03,
} as const

export function createPalette(spec: IThemeSpec, variant: TVariant): IPalette {
  const { hue, chroma } = spec.ground
  const lightness = variant === TVariant.Darker ? spec.ground.darkerLightness : spec.ground.lightness
  const tinted = (l: number, maxChroma: number, extra = 0) => oklch([l, Math.min(maxChroma, chroma + extra), hue])

  const background = oklch([lightness, chroma, hue])
  const surfaceLight = oklch([lightness + 0.035, chroma * 1.1, hue])
  const error = oklch(STATUS.error)
  const warning = oklch(STATUS.warning)
  const added = oklch(STATUS.added)
  const modified = oklch(STATUS.modified)

  return {
    name: variant === TVariant.Darker ? `Exo ${spec.name} - Darker` : `Exo ${spec.name}`,
    background,
    surface: background,
    surfaceDark: oklch([lightness - 0.025, chroma, hue]),
    surfaceLight,
    border: oklch([lightness - 0.045, chroma, hue]),
    overlay: surfaceLight,
    panelBackground: background,
    foreground: tinted(0.88, NEUTRAL_CHROMA.foreground),
    foregroundBright: tinted(0.95, NEUTRAL_CHROMA.foregroundBright),
    foregroundDim: tinted(0.73, NEUTRAL_CHROMA.foregroundDim),
    comment: tinted(0.62, NEUTRAL_CHROMA.comment, 0.01),
    lineNumber: tinted(0.47, NEUTRAL_CHROMA.lineNumber),
    operator: tinted(0.76, NEUTRAL_CHROMA.operator, 0.005),
    primary: oklch(spec.primary),
    keyword: oklch(spec.keyword),
    function: oklch(spec.function),
    string: oklch(spec.string),
    type: oklch(spec.type),
    number: oklch(spec.number),
    constant: oklch(spec.constant),
    error,
    warning,
    added,
    deleted: error,
    modified,
    conflicting: warning,
    debugStatusBar: oklch(STATUS.debug),
    red: error,
    green: added,
    yellow: warning,
    blue: modified,
    magenta: oklch(STATUS.magenta),
    cyan: oklch(STATUS.cyan),
  } satisfies IPalette
}
