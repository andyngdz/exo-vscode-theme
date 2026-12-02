/**
 * Color utilities
 */

import { colord } from 'colord'

/** An OKLCH color: lightness 0-1, chroma 0-0.4, hue in degrees. */
export type Oklch = readonly [lightness: number, chroma: number, hue: number]

const CHROMA_STEP = 0.002
const GAMUT_EPSILON = 1e-4

const oklchToLinearRgb = ([lightness, chroma, hue]: Oklch) => {
  const radians = (hue * Math.PI) / 180
  const a = chroma * Math.cos(radians)
  const b = chroma * Math.sin(radians)

  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3

  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
}

const isInGamut = (rgb: readonly number[]) => {
  return rgb.every((channel) => channel >= -GAMUT_EPSILON && channel <= 1 + GAMUT_EPSILON)
}

const encodeSrgb = (channel: number) => {
  const clamped = Math.min(1, Math.max(0, channel))
  return clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * clamped ** (1 / 2.4) - 0.055
}

const decodeSrgb = (channel: number) => {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
}

/**
 * Converts OKLCH to an sRGB hex string. Colors outside sRGB keep their
 * lightness and hue and lose chroma until they fit.
 */
export function oklch(color: Oklch): string {
  const [lightness, chroma, hue] = color
  let fittedChroma = chroma
  let rgb = oklchToLinearRgb(color)

  while (!isInGamut(rgb) && fittedChroma > 0) {
    fittedChroma = Math.max(0, fittedChroma - CHROMA_STEP)
    rgb = oklchToLinearRgb([lightness, fittedChroma, hue])
  }

  return colord({
    r: Math.round(encodeSrgb(rgb[0]) * 255),
    g: Math.round(encodeSrgb(rgb[1]) * 255),
    b: Math.round(encodeSrgb(rgb[2]) * 255),
  }).toHex()
}

/** Converts an sRGB hex string to OKLCH. */
export function toOklch(hex: string): Oklch {
  const { r, g, b } = colord(hex).toRgb()
  const [lr, lg, lb] = [r, g, b].map((channel) => decodeSrgb(channel / 255))

  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)

  const lightness = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const bAxis = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const hue = ((Math.atan2(bAxis, a) * 180) / Math.PI + 360) % 360

  return [lightness, Math.hypot(a, bAxis), hue]
}

/** WCAG 2 contrast ratio between two opaque colors. */
export function contrastRatio(foreground: string, background: string): number {
  const luminance = (hex: string) => {
    const { r, g, b } = colord(hex).toRgb()
    const [lr, lg, lb] = [r, g, b].map((channel) => decodeSrgb(channel / 255))
    return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb
  }

  const [lighter, darker] = [luminance(foreground), luminance(background)].sort((x, y) => y - x)
  return (lighter + 0.05) / (darker + 0.05)
}

export function withOpacity(hex: string, opacity: number): string {
  return colord(hex).alpha(opacity).toHex()
}

export function lighten(hex: string, amount: number): string {
  return colord(hex).lighten(amount).toHex()
}

export const TRANSPARENT = '#00000000'
