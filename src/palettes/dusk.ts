/**
 * Exo Dusk: purple twilight.
 * Violet-ink ground, lavender accent and keywords, ripe-peach functions,
 * sage strings, sky types, rose numbers.
 */

import type { IThemeSpec } from '@/palettes/shared'

export const DUSK_SPEC: IThemeSpec = {
  name: 'Dusk',
  ground: { hue: 295, chroma: 0.026, lightness: 0.215, darkerLightness: 0.165 },
  primary: [0.72, 0.12, 300],
  keyword: [0.76, 0.11, 310],
  function: [0.83, 0.08, 65],
  string: [0.8, 0.08, 150],
  type: [0.79, 0.08, 225],
  number: [0.77, 0.1, 15],
  constant: [0.85, 0.06, 300],
}
