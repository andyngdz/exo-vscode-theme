import { DAWN_SPEC } from '@/palettes/dawn'
import { DUSK_SPEC } from '@/palettes/dusk'
import { ECLIPSE_SPEC } from '@/palettes/eclipse'
import { FOREST_SPEC } from '@/palettes/forest'
import { MIDNIGHT_SPEC } from '@/palettes/midnight'
import { createPalette, type IPalette, TVariant } from '@/palettes/shared'

export type { IPalette } from '@/palettes/shared'

const THEME_SPECS = [DUSK_SPEC, DAWN_SPEC, MIDNIGHT_SPEC, ECLIPSE_SPEC, FOREST_SPEC]

/** Every shipped palette: each theme in its Standard and Darker variant. */
export const PALETTES: IPalette[] = THEME_SPECS.flatMap((spec) => [
  createPalette(spec, TVariant.Standard),
  createPalette(spec, TVariant.Darker),
])
