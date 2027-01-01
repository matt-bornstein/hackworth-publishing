import { MeshStandardMaterial, Vector2, type Group } from 'three'
import { paint, tone, type Paint } from '../../../furniture/finishes'
import { front, pi, radial, ring, signs, type P, type Workshop } from '../../../furniture/workshop'
import { contact, material, texture } from '../../../world/workshop'
import { Palace as Home, carve, origin, type Draw } from '../../amontillado/palazzo/shop'

// The same indexed carving and instance press as the nursery at No. 14.
// Here the children's willow, linen, slipped earthenware and the exposed
// faces of the sandbank all have their own drawing colours.
export { Home, carve, origin }
export const half = pi / 2
export const ink = paint('satin', 0x563631), burnt = paint('satin', 0x9e633a)
export const cane = paint('veneer', 0xffcb77), birch = paint('veneer', 0xffe3a5)
export const oak = paint('veneer', 0xc47b43), knot = paint('veneer', 0x905434)
export const leaf = paint('satin', 0x8fa353), olive = paint('satin', 0x546c41)
export const sage = paint('veneer', 0xa8ca99), teal = paint('veneer', 0x588c82)
export const gold = paint('metal', 0xf4bb61), copper = paint('metal', 0xdc8150)
export const iron = paint('metal', 0x5d5351), pewter = paint('metal', 0xe3dacf)
export const poppy = paint('batiste', 0xe45f54), rose = paint('batiste', 0xf2a5a0)
export const cream = paint('batiste', 0xfff6db), milk = paint('lacquer', 0xfff9ef)
export const madder = paint('lacquer', 0xd65e59), cornflower = paint('batiste', 0x7b9db5)
export const honey = paint('satin', 0xf6b338)

/** Metre UVs follow the shoulders of the arches. A cool print underneath
 * the ochre picks up the white of the paper along each cut in the bank. */
export function sand() {
  return material('Warren · sand', () => new MeshStandardMaterial({
    name: 'Silver sand · scuffed and tamped', vertexColors: true,
    map: texture('plaster'), color: 0xfff8ed, roughness: .89,
    normalMap: texture('beach-n', true), normalScale: new Vector2(.37, .37),
    roughnessMap: texture('beach-arm', true),
  })) as MeshStandardMaterial
}

export function furnish(h: Home, name: string, x: number, z: number, yaw: number, w: number, d: number, draw: Draw) {
  const root = h.place(name, [x, 0, z], yaw, w, d)
  contact(root, 0, .002, 0, 1.32*w, 1.48*d)
  carve(root, draw)
  return root
}

export function working(h: Home, name: string, draw: Draw, at: P = origin) {
  const root = h.live(name, at)
  carve(root, draw)
  return root
}

/** A double ring of heart-shaped petals: repeated as incised decoration in
 * milk glaze, on the bed rail and as real camomile flowers round the cup. */
export function daisy(m: Workshop, at: P, r: number, p = milk, middle = honey) {
  m.at(at, front, () => {
    radial(12, (a, i) => m.at(origin, [0, a, 0], () => {
      m.bead(i % 2 ? p : tone(p, .89), [0, r*(i%2)*.056, .61*r],
        [.151*r, .073*r, .411*r], 10, 4)
    }))
    m.bead(middle, [0, .047*r, 0], [.35*r, .223*r, .35*r], 14, 6)
    radial(7, a => m.bead(tone(middle, .75), [.19*r*Math.sin(a), .218*r, .19*r*Math.cos(a)], .053*r))
  })
}

/** Backplates, wear rings and pins are deliberately different metals. */
export function pull(m: Workshop, at: P, p: Paint = oak) {
  m.at(at, front, () => {
    m.turn(iron, origin, [[-.003,.028],[.002,.031],[.005,.029],[.007,.022],[.013,.012]], 20)
    m.hoop(gold, [0,.005,0], .025, .002, 20)
    m.turn(p, origin, [[.008,.009],[.027,.013],[.035,.028],[.051,.026],[.057,.014]], 20)
    m.bead(gold, [0,.057,0], [.007,.003,.007])
    for (const k of signs) m.bead(copper, [k*.021,.006,0], .003)
  })
}

export function chain(h: Home, parent: Group, x: number, y: number, z: number, length: number) {
  const n = Math.round(length/.042)
  for (let i=0; i<n; ++i) {
    h.stamp(parent, 'Twisted links · lamp and kettle', [x,y+i*length/n,z], [half,i%2*half,0],
      m => m.outline(iron, origin, ring(.014, 22, .025), .0038, 8))
  }
}
