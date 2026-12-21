import { disk, ease, fade, mix, Piece, sides, tau, v, type Field, type Pin } from '../../../cast/fitting/pattern'
import type { PortraitFit } from '../../../cast/portrait'
import { gold, ivory, stitch } from './loom'
import { headForm, mask, type Form, type Mask } from './masks'

const { cos, sin, max, min, PI } = Math
type Style = 'tricorne' | 'slouch' | 'calotte' | 'berretto' | 'coif' | 'bergere' | 'coiffure' | 'hood'
export type Hat = {
  style: Style
  dye: number
  ribbon: number
  cant: number
  plume?: number
  veil?: number
  visor?: Mask
}

function feather(silk: Piece, at: Pin, colour: number, angle: number, length: number) {
  // The rachis curls backwards under the weight of the last third. Two
  // rows of separated barbs follow its bend, not a flat leaf texture.
  const strand = (u: number, offset: number): Pin => {
    const stem = .016 * sin(u * PI) + .087 * u * u
    const p = at.p.clone().add(v(length * u * sin(angle), length * u * cos(angle) - .109 * u ** 4, -stem))
    p.x += offset * cos(angle)
    p.y -= offset * sin(angle)
    p.z -= 4.6 * offset * offset
    return { p, bind: 'head' }
  }
  silk.cord(ivory, 1.86, u => strand(u, 0), 29, 6)
  for (const k of sides) for (let i = 0; i < 42; ++i) {
    const h = .112 + .836 * i / 42, r = .028 * (.13 + sin(PI * h) ** .7) * (1 + .16 * sin(i * 17))
    silk.patch(2, 5, (w, t) => {
      const width = (.014 - .009 * t ** 3) * (2 * w - 1)
      const arm = strand(h + width + .071 * sin(t * PI * .57), k * (r * t + .0038 * sin(t * tau)))
      arm.p.y -= .022 * t ** 3 * (1 + .22 * sin(i * 7))
      arm.p.z += .002 * sin(PI * w) + .006 * sin(.57 * i + t * 4) * t
      return [arm, fade(colour, .76 + .151 * sin(i * 6.71) + .14 * sin(PI * w))]
    })
  }
}

function cockade(silk: Piece, metal: Piece, pin: Pin, colour: number, size: number) {
  for (let j = 0; j < 2; ++j) {
    silk.patch(64, 7, (u, t) => {
      const a = tau * u, scallop = sin(13 * a + j * PI)
      const r = size * (.087 + (.86 - .274 * j + .051 * scallop) * t)
      const p = pin.p.clone().add(v(r * cos(a), r * sin(a), .005 * j + .007 * scallop * t - .003 * t * t))
      return [{ p, bind: 'head' }, fade(j ? ivory : colour, .76 + .22 * scallop)]
    })
  }
  metal.stud({ p: pin.p.clone().add(v(0, 0, .0073)), bind: 'head' }, v(0, .01, 1), size * 198, gold, 3.43)
}

// Cinch the long queues just above the collar. Short cuts and pinned
// chignons have no loose locks at this level and get no trailing bow.
function queueBow(f: PortraitFit, silk: Piece, colour: number) {
  const p = f.hair.geometry.attributes.position
  const y = f.p.eyeL.y - .068
  let left = Infinity, right = -Infinity, back = Infinity, front = -Infinity
  for (let i = 0; i < p.count; i++) {
    if (Math.abs(p.getY(i) - y) > .008 || p.getZ(i) > f.p.head.z - .094) continue
    left = min(left, p.getX(i))
    right = max(right, p.getX(i))
    back = min(back, p.getZ(i))
    front = max(front, p.getZ(i))
  }
  if (left >= right) return
  const x = (left + right) / 2, z = (back + front) / 2
  silk.patch(36, 7, (u, t) => {
    const r = 1 + .077 * sin(3 * PI * t)
    const point = v(x + .522 * (right - left) * sin(u * tau) * r, y + .015 * (t - .5),
      z + .53 * (front - back) * cos(u * tau) * r)
    return [{ p: point, bind: 'head' }, fade(colour, .81 + .141 * r)]
  })
  for (const k of sides) {
    silk.patch(18, 7, (u, t) => {
      const d = sin(PI * u), w = t - .5
      const pin = v(x + .041 * k * d, y + (.012 + .014 * d) * w + .012 * d,
        back - .006 + .009 * sin(tau * u) + .0026 * cos(11 * t))
      return [{ p: pin, bind: 'head' }, fade(colour, .863 + .128 * sin(13 * t + u))]
    })
    silk.patch(7, 16, (u, t) => {
      const pin = v(x + .014 * (u - .5) + k * .024 * t, y - .061 * t - .007 * k * u * t,
        back - .005 - .05 * t + .008 * sin(t * tau))
      return [{ p: pin, bind: 'head' }, fade(colour, .86 + .12 * cos(u * 9 + t))]
    })
  }
}

function crown(form: Form, style: Hat, silk: Piece, metal: Piece) {
  const { at, pin, top } = form, { dye, cant, ribbon } = style
  const cap = style.style === 'berretto', mob = style.style === 'coif', straw = style.style === 'bergere'
  const tucked = style.style === 'tricorne' || style.style === 'slouch'
  const edge = (a: number) => 29 + 13 * cos(a) + 10 * sin(a + cant * 2) - (mob ? 13 : 0)
  const block: Field = (a, t, lift = 0) => {
    const base = edge(a)
    const rib = (cap || mob ? .0044 : .0019) * cos((mob ? 17 : 9) * a + sin(3 * t))
    const r = max(at(a, base), at(a)) + .006 + rib + lift * .001
    const crown = mix(base, top * 1000 + (cap ? 64 : mob ? 17 : 23), t)
    const full = (mob ? .021 : .003) * sin(PI * t)
    const mark = pin(a, crown, r * (1 - (cap ? .53 : .227) * t ** 3) + full)
    if (cap) {
      mark.p.x += .081 * cant * t ** 2
      mark.p.z -= .073 * t ** 2
    }
    return mark
  }
  silk.patch(80, 4, (u, t) => {
    const a = u * tau, edgePoint = block(a, 0)
    edgePoint.p.lerp(pin(a, edge(a), at(a, edge(a)) - .0047).p, 1 - t)
    return [edgePoint, fade(dye, .28 + .51 * t)]
  })
  silk.patch(80, 17, (u, t) => {
    const light = .85 + .088 * sin(u * 11 * tau - .7 * t)
    return [block(u * tau, t), fade(dye, light - .101 * cos(u * 3 * tau))]
  })
  const middle = block(0, 1).p.lerp(block(PI, 1).p, .5)
  silk.patch(20, 20, (u, t) => {
    const { a, r } = disk(u, t), k = block(a, 1)
    k.p.lerp(middle, 1 - r)
    k.p.y += (1 - r * r) * (cap || mob ? .021 : .0082)
    return [k, fade(dye, .934 + .04 * sin(13 * a) * r)]
  })
  silk.patch(80, 6, (u, t) => [block(u * tau, .046 + t * .197, 1.2 + 2.2 * sin(t * PI)),
    fade(ribbon, .87 + .105 * sin(t * 3 * PI))])
  if (tucked || straw) {
    const brim: Field = (a, t, lift = 0) => {
      const pin = block(a, .066), roll = .5 + .5 * cos(3 * (a - cant))
      const slack = style.style === 'slouch' ? .061 * (.5 + .5 * sin(a + .14)) ** 4 : 0
      const width = straw ? .149 + .027 * sin(2 * a) : .021 + .099 * roll ** 1.7 + slack
      const rise = straw ? -.033 + .026 * sin(2 * a + cant) : .103 - .088 * roll - slack
      const length = t * width + .012 * sin(PI * t)
      pin.p.add(v(length * sin(a), rise * t ** 1.72 + lift * .001, length * cos(a)))
      return pin
    }
    silk.patch(112, 12, (u, t) => [brim(u * tau, t), fade(dye, .76 + .196 * t)])
    for (const t of [.863, 1]) silk.cord(ribbon, t === 1 ? 3.6 : 1.48, u => brim(u * tau, t, .35), 112)
    if (straw) {
      for (let j = 1; j < 11; j++)
        silk.cord(fade(dye, j % 2 ? .7 : 1.34), 1.2, u => brim(u * tau, j * .076, .68), 80, 5)
    } else {
      metal.cord(gold, 1.16, u => brim(u * tau, .944, .96), 112, 5)
    }
    return brim(1.019 + .64 * cant, .817)
  }
  if (mob) {
    const ruffle: Field = (a, t) => {
      const scallop = cos(24 * a + t)
      const mark = block(a, .073, 4 + t * (19 + 7 * scallop))
      mark.p.y -= .025 * t + .007 * scallop * t
      return mark
    }
    silk.patch(120, 6, (u, t) => [ruffle(tau * u, t), fade(ivory, .77 + .187 * cos(24 * u * tau))])
    silk.cord(ribbon, 1.68, u => ruffle(u * tau, 1), 120)
  }
  return block(.756, .22, 3)
}

function mantilla(form: Form, cloth: Piece, hue: number, long: boolean) {
  const { centre, at, top } = form
  const veil: Field = (u, t) => {
    const a = mix(.967, tau - .967, u)
    const edge = cos(20 * a + .71 * sin(t * 5))
    const flare = sin(PI * u) ** 2
    const h = .816 * top - ((long ? .467 : .323) + .067 * flare) * t - .009 * edge * t
    const r = max(at(a, min(92, h * 1000)), at(a)) + (long ? .016 : .006) + .007 * edge
    const pin = form.pin(a, h * 1000, r)
    pin.p.x += sin(a) * (.139 * ease(.27, .946, t) + .013 * t * edge)
    pin.p.z -= (.044 + .089 * flare) * ease(.36, 1, t)
    if (t < .3) pin.p.lerp(centre, .142 * (1 - t / .3))
    pin.bind = ['head', 'chest', ease(.3, .867, t) * .966]
    return pin
  }
  cloth.patch(96, 33, (u, t) => [veil(u, t), fade(hue, .86 + .103 * sin(16 * tau * u + t))])
  cloth.cord(hue, 2.32, u => veil(u, 1), 112)
  for (const k of [0, 1]) cloth.cord(hue, 2.6, u => veil(k, u), 34)
}

export function millinery(f: PortraitFit, hat: Hat) {
  const form = headForm(f)
  const silk = new Piece(), metal = new Piece()
  if (hat.visor) mask(f, form, hat.visor, metal)
  const high = hat.style === 'coiffure', hood = hat.style === 'hood'
  const cap = (a: number, r: number) => {
    const folded = .011 + .0022 * cos(15 * a)
    const y = 773 * form.top + (1 - r ** 3) * (227 * form.top + 19)
    return form.pin(a, y, (form.at(a) + folded) * r)
  }
  const ornaments = hood ? cap(hat.cant, 1) : high
    ? form.pin(hat.cant, form.top * 731, form.at(hat.cant, form.top * 731) + .003)
    : crown(form, hat, silk, metal)
  if (high) {
    const wreath: Field = (a, t, lift = 0) => {
      const h = 46 + 21 * cos(a) + 18 * t + 3 * sin(5 * a)
      return form.pin(a, h, form.at(a, h) + .0011 * lift)
    }
    silk.patch(80, 6, (u, t) => [wreath(u * tau, t, 1 + 3 * sin(PI * t)), hat.dye])
    for (let j = -7; j <= 7; j++) {
      const a = .166 * j
      metal.stud(wreath(a, .5, 5.8), v(sin(a), .42, cos(a)), 4.57, j % 2 ? ivory : gold)
    }
  }
  if (hat.plume) feather(silk, ornaments, hat.plume, hat.cant * .446, .195 + .067 * cos(hat.cant))
  cockade(silk, metal, ornaments, hat.ribbon, high ? .041 : .032)
  queueBow(f, silk, hat.dye)
  stitch(f, `Millinery · ${hat.style}`, silk, hat.style === 'bergere' ? 'rib' : 'linen', high ? .35 : .18)
  if (hat.veil) {
    const gossamer = new Piece()
    mantilla(form, gossamer, hat.veil, hood || hat.style === 'bergere')
    stitch(f, 'Mantilla · open net', gossamer, 'lace', .31)
  }
  // A hood is opaque above the face; the light net is worn over it.
  if (hood) {
    const lining = new Piece()
    lining.patch(24, 24, (u, t) => {
      const { a, r } = disk(u, t)
      return [cap(a, r), fade(hat.dye, .871 + r * .096 * cos(15 * a))]
    })
    lining.cord(hat.ribbon, 2.3, u => cap(u * tau, 1), 96)
    lining.patch(72, 21, (u, t) => {
      const a = 1 + (tau - 2) * u, c = cos(a)
      const h = mix(form.top * 773, -240 + 34 * c, t)
      const p = form.pin(a, h, form.at(a) + .011 + .0022 * cos(15 * a) + .059 * t ** 1.8)
      p.bind = ['head', 'chest', ease(.39, .97, t)]
      return [p, fade(hat.dye, .81 + .128 * cos(18 * a + t))]
    })
    stitch(f, 'Zendale · folded hood', lining, 'vine')
  }
  f.stitch('Gold leaf and nacre', metal, { metalness: .62, roughness: .31, clearcoat: .121 })
}
