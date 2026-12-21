export const clamp = (n: number, lo = 0, hi = 1) => Math.max(lo, Math.min(n, hi))
export const mix = (a: number, b: number, u: number) => a + (b - a) * u
export const ramp = (p: number, a: number, b: number) => a === b ? Number(p >= a) : clamp((p - a) / (b - a))
export function ease(p: number, a: number, b: number) {
  const u = ramp(p, a, b)
  return u * u * (3 - 2 * u)
}
export const hold = (p: number, a: number, b: number, c: number, d: number) => ease(p, a, b) * (1 - ease(p, c, d))
export const peak = (p: number, a: number, b: number, c: number) => hold(p, a, b, b, c)
export const turn = (a: number, b: number, t: number) => a + Math.atan2(Math.sin(b-a), Math.cos(b-a)) * t
