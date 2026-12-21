import { type Skin, type V, type Workshop } from './workshop.ts'

// Small raised foundry lettering for the registration tags, taxi lantern
// and yacht transom. Pen strokes on a four-by-six grid, no font or canvas.
const alphabet: Record<string, string> = {
  A: '06 20 46,14 34',
  C: '41 30 10 01 05 16 36 45',
  E: '40 00 06 46,03 33',
  F: '40 00 06,03 33',
  G: '41 30 10 01 05 16 36 45 43 23',
  H: '00 06,03 43,40 46',
  I: '00 40,20 26,06 46',
  J: '10 40,30 35 26 16 05',
  L: '00 06 46',
  M: '06 00 24 40 46',
  N: '06 00 46 40',
  O: '10 30 41 45 36 16 05 01 10',
  P: '06 00 30 41 42 33 03',
  S: '40 10 01 02 13 33 44 45 36 06',
  T: '00 40,20 26',
  U: '00 05 16 36 45 40',
  X: '00 46,06 40',
  Y: '00 23 40,23 26',
  '0': '10 30 41 45 36 16 05 01 10',
  '1': '02 20 26,06 46',
  '2': '01 10 30 41 42 06 46',
  '3': '00 40 23 33 44 45 36 06',
  '4': '36 30 04 44',
  '5': '40 00 03 33 44 45 36 06',
  '6': '40 20 02 05 16 36 45 44 33 03',
  '7': '00 40 16',
  '8': '13 02 01 10 30 41 42 33 13 04 05 16 36 45 44 33',
  '9': '43 13 02 01 10 30 41 44 26 06',
  '-': '13 33',
}

export function letters(m: Workshop, skin: Skin, text: string, [x, y, z]: V, height: number, facing: number | V = 1) {
  const u = height / 6
  const right: V = typeof facing === 'number' ? [facing, 0, 0] : facing
  for (let i = 0; i < text.length; i++) {
    if (text[i] === ' ') continue
    const offset = (i - (text.length - 1) / 2) * 6
    for (const path of alphabet[text[i]].split(',')) {
      let last: V | undefined
      for (const p of path.split(' ')) {
        const dx = (offset + Number(p[0]) - 2) * u
        const point: V = [x + right[0] * dx, y + (3 - Number(p[1])) * u + right[1] * dx, z + right[2] * dx]
        if (last) m.rod(skin, last, point, u * .48, 5, u * .48, false)
        last = point
      }
    }
  }
}
