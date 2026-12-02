/**
 * Exo Dawn: warm first light.
 * Rosewood ground, coral accent and keywords, honey functions,
 * teal strings, periwinkle types, dusty-pink numbers.
 */

import type { IThemeSpec } from '@/palettes/shared'

export const DAWN_SPEC: IThemeSpec = {
  name: 'Dawn',
  ground: { hue: 40, chroma: 0.02, lightness: 0.215, darkerLightness: 0.165 },
  primary: [0.73, 0.12, 38],
  keyword: [0.75, 0.12, 35],
  function: [0.84, 0.1, 85],
  string: [0.8, 0.08, 175],
  type: [0.78, 0.08, 275],
  number: [0.78, 0.09, 345],
  constant: [0.86, 0.07, 65],
}
