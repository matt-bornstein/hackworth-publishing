import {
  BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Float32BufferAttribute,
  MeshPhysicalMaterial, Vector3, type Group,
} from 'three'
import type { Stage } from '../../../world/stage'
import { group, mesh } from '../../../world/workshop'
import { stock } from '../materials'

const length = 1.27
const { abs, sin, cos, sqrt, min, max } = Math
const sat = (x: number) => min(1, max(0, x))

// A paper cutter's pattern, in mm from the heels. A little uneven at the
// fringe: a fringe of skeleton leaves, one knee out, one thumb up, the
// profile caught with the chin very much in the air. No rectangular card.
type XY = [number, number]
const edge: XY[] = [
  [39, 0], [83, 0], [103, 5], [125, 10], [128, 20], [114, 30], [85, 45],
  [77, 65], [80, 110], [95, 165], [92, 215], [84, 255], [93, 295], [98, 325],
  [95, 360], [102, 435], [110, 485],
  [127, 455], [132, 490], [123, 525], [154, 485], [142, 545], [105, 600],
  [146, 575], [124, 625], [99, 650], [129, 645], [103, 680], [130, 705],
  [99, 700], [90, 750], [98, 785], [118, 835], [122, 875], [153, 850],
  [140, 895], [181, 915], [206, 940], [198, 915], [236, 940], [263, 970],
  [291, 985], [319, 1000], [341, 1015], [373, 1030], [390, 1030],
  [413, 1045], [439, 1050], [445, 1055], [440, 1060], [413, 1060],
  [450, 1070], [453, 1075], [448, 1080], [408, 1075], [445, 1090],
  [442, 1095], [434, 1095], [403, 1090], [427, 1105], [421, 1110],
  [377, 1095], [363, 1095], [370, 1115], [365, 1120], [358, 1115],
  [344, 1085], [340, 1060], [285, 1045], [238, 1020], [214, 1015],
  [186, 1020], [201, 1040], [150, 1025], [157, 1045], [121, 1030],
  [94, 1025], [52, 1040], [42, 1060],
  [77, 1070], [82, 1090], [92, 1095], [87, 1105], [93, 1110], [90, 1120],
  [107, 1125], [87, 1150], [91, 1170], [83, 1195], [104, 1185], [94, 1210],
  [71, 1230], [97, 1230], [60, 1250], [27, 1250], [45, 1265],
  [5, 1255], [-19, 1270], [-12, 1255], [-44, 1265], [-65, 1260],
  [-47, 1250], [-78, 1245], [-96, 1230], [-78, 1230], [-107, 1205],
  [-91, 1210], [-99, 1185], [-114, 1180], [-97, 1170], [-89, 1145],
  [-104, 1125], [-85, 1130], [-89, 1105], [-65, 1115], [-49, 1095],
  [-45, 1055], [-73, 1035],
  [-132, 1030], [-146, 1045], [-151, 1020], [-192, 1020], [-179, 1000],
  [-226, 985], [-264, 970], [-293, 960], [-359, 925], [-382, 920],
  [-411, 935], [-421, 935], [-412, 920], [-405, 915], [-447, 900],
  [-450, 895], [-443, 890], [-415, 895], [-451, 875], [-450, 870],
  [-441, 870], [-406, 885], [-436, 860], [-431, 855], [-424, 855],
  [-398, 875], [-413, 850], [-405, 850], [-375, 880], [-344, 895],
  [-296, 905], [-262, 920], [-226, 915], [-180, 925], [-181, 900],
  [-144, 920], [-161, 885], [-127, 905], [-120, 870], [-102, 805],
  [-94, 750], [-103, 710], [-140, 690], [-118, 680], [-156, 650],
  [-121, 660], [-158, 590], [-138, 595], [-165, 535], [-165, 480],
  [-136, 515], [-146, 450], [-120, 485], [-115, 440], [-140, 385],
  [-165, 355], [-170, 330], [-157, 300], [-142, 265], [-142, 225],
  [-118, 165], [-78, 75], [-76, 55], [-99, 35], [-138, 20], [-134, 10],
  [-101, 5], [-81, 0], [-42, 0], [-35, 25], [-44, 75], [-57, 145],
  [-70, 215], [-94, 300], [-90, 320], [-52, 360], [-23, 415],
  [-19, 480], [-5, 450], [8, 505], [27, 465], [20, 395], [27, 335],
  [22, 305], [28, 260], [23, 195], [34, 95], [39, 45], [33, 20],
]

// Cut scan strips rather than triangulating the outline as a fan: long
// diagonals across the body would take shortcuts through the rolled layers.
// At a fork (the legs, a finger, a lock) both strips share the same row.
function pattern() {
  const g = new BufferGeometry()
  const uv: number[] = [], dye: number[] = [], triangles: number[] = []
  const rows: Map<number, number>[] = Array.from({ length: 255 }, () => new Map())
  const ink = new Color(0x141426), selvage = new Color(0x706683)
  const grad = new Color()
  function vertex(y: number, x: number, border: boolean) {
    const row = rows[y / 5]
    x = Math.round(x * 1000) / 1000
    let id = row.get(x)
    if (id === undefined) {
      id = uv.length / 2
      row.set(x, id)
      uv.push(x / 1000, y / 1000)
      const warp = .5 + .25 * cos(x * .227 + y * .05) + .25 * sin(.153 * y)
      grad.copy(ink).lerp(selvage, border ? .38 + warp * .13 : warp * .043)
      dye.push(grad.r, grad.g, grad.b)
    }
    return id
  }
  for (let y = 0; y <= 1270; y += 5) {
    edge.forEach(([a, b], i) => {
      const [c, d] = edge[(i + 1) % edge.length]
      if (y === b) vertex(y, a, true)
      if (min(b, d) < y && y < max(b, d)) vertex(y, a + (c - a) * ((y - b) / (d - b)), true)
    })
  }
  function line(y: number, a: number, b: number) {
    for (let x = Math.ceil(a / 7) * 7; x < b; x += 7) vertex(y, x, false)
    return [...rows[y / 5]].filter(([x]) => x >= a - .001 && x <= b + .001).sort(([x], [u]) => x - u)
  }
  for (let y = 0; y < 1270; y += 5) {
    const sides: XY[] = []
    edge.forEach(([a, b], i) => {
      const [c, d] = edge[(i + 1) % edge.length]
      if (y >= min(b, d) && y < max(b, d)) {
        const slope = (c - a) / (d - b)
        sides.push([a + slope * (y - b), a + slope * (y + 5 - b)])
      }
    })
    sides.sort(([a, b], [c, d]) => a + b - c - d)
    for (let k = 0; k < sides.length; k += 2) {
      const [a, b] = sides[k], [c, d] = sides[k + 1]
      const lo = line(y, a, c), hi = line(y + 5, b, d)
      let i = 0, j = 0
      while (i + 1 < lo.length || j + 1 < hi.length) {
        const join = j + 1 === hi.length || i + 1 < lo.length &&
          abs(lo[i + 1][0] - hi[j][0]) < abs(hi[j + 1][0] - lo[i][0])
        const u = lo[i][1], v = hi[j][1]
        triangles.push(u, join ? lo[++i][1] : hi[++j][1], v)
      }
    }
  }
  g.setAttribute('position', new Float32BufferAttribute(new Float32Array(dye.length), 3).setUsage(DynamicDrawUsage))
  g.setAttribute('color', new Float32BufferAttribute(dye, 3))
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  g.setIndex(triangles)
  return g
}

/** The same piece of stuff under the casement, over the sill, in the
 * drawer and under Wendy's needle. Geometry, light response and sockets
 * travel together. `root` belongs to the director, never to this sampler. */
export function shadow(s: Stage) {
  const root = group(s.live)
  root.name = 'Peter’s shadow'
  const cloth = stock('linen', 0xffffff, .21)
  const silk = new MeshPhysicalMaterial({
    name: 'Violet shot silk', vertexColors: true, side: DoubleSide, roughness: .82,
    normalMap: cloth.normalMap, roughnessMap: cloth.roughnessMap,
    sheen: .46, sheenColor: 0x43375c, sheenRoughness: .53,
  })
  silk.normalScale.setScalar(.32)
  const g = pattern()
  mesh(root, g, silk, 0, 0, 0).name = 'The frayed edge'
  const { position, uv } = g.attributes
  function pin(name: string): Group {
    const p = group(root)
    p.name = name
    return p
  }
  const right = pin('heelR'), left = pin('heelL'), forehead = pin('forehead'), fold = pin('fold')
  const finger = pin('shadow finger')
  const at = new Vector3()
  function sample(roll: number, crumple: number, phase: number) {
    const winding = sat(roll), crease = sat(crumple) * (1 - winding)
    // Arc length along a spiral: radius squared varies linearly with the
    // remaining sheet. The first curl is tiny; the last catches the heels.
    const seam = length * (1 - winding), pitch = .00064
    const radius = sqrt(.019 ** 2 + 2 * pitch * (length - seam))
    function cut(x: number, h: number) {
      const free = sat((seam - h) * 8), lift = sat(h * 4) * free
      const wrist = sat((abs(x) - .145) * 3.45) * free
      const pulse = phase * 2.3 - h * 7 + x * 2
      const tuck = sat((abs(x) - .09) * 4.7)
      const u = x * (1 - tuck * (.47 * winding + .31 * crease)) +
        lift * (.003 * sin(pulse) + .031 * crease * cos(16 * h + x * 9))
      const shift = wrist * .021 * sin(pulse + phase)
      const ridge = abs(sin(27 * h + sin(13 * x) + .32 * sin(pulse)))
      const flap = lift * (.0012 * (1 + cos(23 * h + pulse)) +
        crease * (.042 * ridge + .022 * (1 + cos(33 * x + 9 * h + .45 * sin(pulse)))))
      const shortened = 1 - .17 * crease
      const r = sqrt(.019 ** 2 + 2 * pitch * (length - max(h, seam)))
      const angle = (radius - r) / pitch
      return at.set(u, .001 + flap + radius - r * cos(angle),
        -(min(h, seam) + shift) * shortened - r * sin(angle))
    }
    for (let i = 0; i < uv.count; i++) {
      const p = cut(uv.getX(i), uv.getY(i))
      position.setXYZ(i, p.x, p.y, p.z)
    }
    position.needsUpdate = true
    g.computeVertexNormals()
    g.computeBoundingBox()
    g.computeBoundingSphere()
    right.position.copy(cut(-.055, 0))
    left.position.copy(cut(.055, 0))
    forehead.position.copy(cut(.055, 1.19))
    finger.position.copy(cut(-.434, .874))
    fold.position.copy(cut(0, seam))
    fold.position.y += radius * sat(winding * 12)
  }
  sample(0, 0, 0)
  return { root, sample }
}
