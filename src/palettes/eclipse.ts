/**
 * Exo Eclipse: near-monochrome with a burning corona.
 * Almost colorless charcoal ground and low-chroma syntax; only the accent
 * and keywords carry the corona's orange; numbers take the rose of its prominences.
 */

import type { IThemeSpec } from '@/palettes/shared'

export const ECLIPSE_SPEC: IThemeSpec = {
  name: 'Eclipse',
  ground: { hue: 60, chroma: 0.005, lightness: 0.19, darkerLightness: 0.145 },
  primary: [0.72, 0.14, 48],
  keyword: [0.74, 0.13, 48],
  function: [0.87, 0.06, 90],
  string: [0.8, 0.035, 130],
  type: [0.79, 0.03, 240],
  number: [0.8, 0.07, 5],
  constant: [0.89, 0.04, 60],
}
