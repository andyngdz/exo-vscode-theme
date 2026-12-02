/**
 * Exo Midnight: ink-blue night.
 * Blue-ink ground, ice-blue accent, periwinkle keywords, cyan functions,
 * mint strings, moon-sand types, salmon numbers.
 */

import type { IThemeSpec } from '@/palettes/shared'

export const MIDNIGHT_SPEC: IThemeSpec = {
  name: 'Midnight',
  ground: { hue: 258, chroma: 0.035, lightness: 0.215, darkerLightness: 0.165 },
  primary: [0.74, 0.1, 235],
  keyword: [0.76, 0.1, 280],
  function: [0.81, 0.09, 210],
  string: [0.81, 0.08, 155],
  type: [0.84, 0.07, 85],
  number: [0.78, 0.09, 30],
  constant: [0.86, 0.06, 235],
}
