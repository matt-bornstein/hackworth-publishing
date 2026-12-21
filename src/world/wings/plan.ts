import type { Scheme, Style } from '../interiors/schemes'
import type { Stage } from '../stage'

// The original parquet, hearth, windows onto the Sound and all of the
// principal actors retain their datums. Beyond the crossband there is now
// another whole bay of the room, with doors to both returns of the house.
export const crossband = 4.71
export const extension = 3.4
export const rear = crossband + extension
export const passage = (crossband + rear) / 2
export const reveal = .18
export const partyWall = 5.81 + reveal / 2

export type Opening = { center: number; width: number }
type Return = { width: number; division: number; door?: Opening }

// The second, more private doors make a circuit. Keep them away from
// fitted dressers, book stacks, mantelpieces, galleries and the bar.
const doors: Partial<Record<Style, [side: number, z: number, width: number]>> = {
  rose: [1, -2.18, 1.76],
  grand: [1, -.94, 1.84],
  gothic: [1, 0, 1.41],
  flat: [-1, -1.39, 1.75],
  moderne: [-1, -1.66, 1.98],
  worn: [-1, -1.29, 1.54],
  cottage: [-1, -1.83, 1.56],
  bridal: [-1, -1.28, 1.81],
  boudoir: [1, -2.12, 1.56],
  office: [-1, -2.71, 1.49],
  hotel: [-1, -1.43, 1.97],
  club: [-1, -2.99, 1.54],
  cellar: [-1, -3, 1.5],
  palms: [1, 0, 1.68],
}

// Clear width in metres, then the two cross-wall positions. The shallow
// dressing rooms in the house, for example, leave space for deeper bedrooms.
const spans: Record<Style, [number, number, number, number]> = {
  rose: [9.1, 9.1, 1.42, 1.85],
  grand: [8.8, 8.5, 1.81, 1.44],
  gothic: [9.4, 9.1, 1.76, 1.28],
  cottage: [8.7, 8.6, 1.33, 1.89],
  kitchen: [9.2, 9.2, 1.78, 1.41],
  hotel: [9.2, 9.6, 1.76, 1.92],
  flat: [9, 9.1, 1.52, 1.83],
  moderne: [9.9, 10.1, 1.51, 1.9],
  worn: [10, 10, 1.55, 1.73],
  office: [9.2, 9.2, 1.79, 1.41],
  club: [8.6, 8.7, 1.48, 1.84],
  cellar: [9.1, 9, 1.41, 1.79],
  palms: [8.6, 8.5, 1.86, 1.52],
  bridal: [9.1, 9.1, 1.78, 1.94],
  boudoir: [9.4, 9.4, 1.26, 1.92],
}

export function floorPlan(s: Stage, q: Scheme) {
  const [west, east, a, b] = spans[q.style]
  const port = doors[q.style]
  const inner = partyWall + reveal / 2
  const rooms = (side: number, { width, division, door }: Return) => {
    const x = side * (inner + width / 2)
    const bay = (low: number, high: number) => ({
      s, q, x, z: (low + high) / 2, side, width, depth: high - low, outer: side * (inner + width),
    })
    return {
      door, side, division,
      north: bay(-crossband, division - reveal / 2),
      south: bay(division + reveal / 2, rear),
    }
  }
  const entrance = (side: number) => port?.[0] === side ? { center: port[1], width: port[2] } : undefined
  const left = rooms(-1, { width: west, division: a, door: entrance(-1) })
  const right = rooms(1, { width: east, division: b, door: entrance(1) })
  return { left, right }
}

export type Wing = ReturnType<typeof floorPlan>['left']
export type Bay = Wing['north']
