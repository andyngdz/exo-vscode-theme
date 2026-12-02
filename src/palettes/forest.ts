/**
 * Exo Forest: deep woodland.
 * Moss-black ground, fern accent and keywords, bark functions,
 * creek strings, berry-clay types, heather numbers.
 */

import type { IThemeSpec } from '@/palettes/shared'

export const FOREST_SPEC: IThemeSpec = {
  name: 'Forest',
  ground: { hue: 165, chroma: 0.02, lightness: 0.215, darkerLightness: 0.165 },
  primary: [0.7, 0.1, 145],
  keyword: [0.77, 0.1, 145],
  function: [0.82, 0.07, 70],
  string: [0.8, 0.07, 205],
  type: [0.77, 0.08, 20],
  number: [0.79, 0.08, 320],
  constant: [0.86, 0.06, 110],
}
