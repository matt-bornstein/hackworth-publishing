import * as T from 'three'
import { brass, bronze, gilt, ivory, lit, paint, rosewood, satinwood, tone } from '../../furniture/finishes'
import { oval, pi, radial, ring, signs, type Workshop, type XY } from '../../furniture/workshop'
import { levels } from '../botany/growth'
import { castings, dressed, type Mount } from '../interiors/relief'
import type { Scheme } from '../interiors/schemes'
import { craft, darkWood, fabric, iron, moulding, parget } from '../interiors/studio'
import type { Stage } from '../stage'
import { box, canvasMap, group, half, material, plane, random, surface } from '../workshop'

const { sin, cos } = Math

// A jacquard repeat for the wall frieze and the bands on the runners. The
// pinstripes and broken threads are on the same scale in every room.
function weave(q: Scheme) {
  return material(`Fleuron · ${q.style}`, () => {
    const ground = q.plain ? '#526e62' : q.dark ? '#4d2e25' : '#' + q.silk.color.getHexString()
    const map = canvasMap(512, 256, c => {
      c.fillStyle = ground
      c.fillRect(0, 0, 512, 256)
      for (const y of [4, 17, 24, 228, 235, 248]) {
        c.fillStyle = y % 2 ? '#b98754' : '#e4c18a'
        c.fillRect(0, y, 512, 4)
      }
      for (let i = 0; i <= 4; i++) {
        c.save()
        c.translate(128 * i, 128)
        c.rotate(i % 2 ? pi : 0)
        c.lineWidth = 3
        c.strokeStyle = '#b28655'
        c.beginPath()
        c.moveTo(-64, 0)
        c.bezierCurveTo(-39, -59, 27, -21, 0, -94)
        c.bezierCurveTo(-27, -21, 39, -59, 64, 0)
        c.stroke()
        for (let j = -3; j <= 3; j++) {
          c.save()
          c.rotate(j * .402)
          c.beginPath()
          c.moveTo(0, 18)
          c.quadraticCurveTo(-21, -18, 0, j ? -44 + j*j*1.47 : -64)
          c.quadraticCurveTo(21, -18, 0, 18)
          c.fillStyle = j % 2 ? '#c78f54' : '#f1d594'
          c.fill()
          c.restore()
        }
        for (let j = 0; j < 7; j++) {
          c.fillStyle = j % 2 ? '#f8e2b5' : '#cfa770'
          c.beginPath()
          c.arc(0, 17 + j * 10, 7 - j * .7, 0, 2 * pi)
          c.fill()
        }
        c.restore()
      }
      const rand = random(716)
      for (let i = 0; i < 2400; i++) {
        c.fillStyle = i % 2 ? 'rgba(64,34,12,.12)' : 'rgba(255,244,192,.14)'
        c.fillRect(Math.floor(rand()*512), Math.floor(rand()*256), 1 + rand()*37, 1)
      }
    })
    map.wrapS = T.RepeatWrapping
    return new T.MeshStandardMaterial({
      name: 'Fleuron · hand blocked repeat', map, roughness: .81, bumpMap: map, bumpScale: .0018,
    })
  })
}

function braid(parent: T.Object3D, q: Scheme, w: number, h: number, x: number, y: number, z: number) {
  const strip = plane(parent, weave(q), w, h, x, y, z)
  const uv = (strip.geometry = strip.geometry.clone()).getAttribute('uv')
  for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * Math.max(1, Math.round(w / (h*2))))
  return strip
}

export function frieze(parent: T.Group, q: Scheme, w: number) {
  if (!q.plain && !['cellar', 'office'].includes(q.style)) braid(parent, q, w, .231, 0, q.height-.391, .009)
}

export function runner(parent: T.Group, q: Scheme, x: number, z: number, w: number, d: number, yaw = 0) {
  const g = group(parent, x, 0, z, yaw)
  g.name = 'Wilton carpet · bound edge and knotted fringe'
  plane(g, surface('rug', q.gilded ? 0xffddd1 : 0xb3c6bb), w, d, 0, .008, 0, true)
  const ends: Mount[] = []
  for (const k of signs) {
    const edge = braid(g, q, w, .122, 0, .009, k*(d/2-.06))
    edge.rotation.set(-half, 0, k > 0 ? 0 : pi)
    for (let i = -d/2; i < d/2; i += .029) ends.push({ at: [k*w/2, 0, i], yaw: k*half })
  }
  castings(g, 'Knotted wool', ends, m => {
    for (const k of signs) m.tube(fabric(0xe0c696), [[k*.006,.008,-.011],[0,.008,.021],[k*.008,.002,.074]], [.006,.007,.003], 5)
  }, false)
}

export type Paving = 'basket' | 'boards' | 'mosaic'

// Even the distant tier has the correct colour, seams and highlights. The
// eased arrises, nail heads and inset lozenges are cut only at walk-up range.
export function paving(parent: T.Group, q: Scheme, w: number, d: number, kind: Paving) {
  const rng = random((d * 223 + w * 471) | 0)
  const stone = kind === 'mosaic'
  const shade = q.style === 'worn' ? 0xa59074 : q.dark ? 0x986441 : 0xca9161
  const oak = paint('veneer', shade)
  const line = stone ? paint('alabaster', q.style === 'cellar' ? 0x80483b : 0x304844) : darkWood
  const base = stone ? paint('alabaster', 0xffecd4) : oak
  plane(parent, surface(stone ? 'tile' : 'oak', stone ? 0x65594e : 0x644832), w, d, 0, -.0054, 0, true)
  const n = Math.max(1, Math.round(w/(kind === 'boards' ? 1.48 : stone ? .412 : .54)))
  const rows = Math.max(1, Math.round(d/(kind === 'boards' ? .161 : stone ? .412 : .54)))
  const a = w/n, b = d/rows
  const mounts: Mount[] = []
  for (let j = 0; j < rows; j++) {
    const shift = kind === 'boards' && j%2 ? .5 : 0
    for (let i = 0; i < n + shift; i++) {
      const left = Math.max(0, i-shift), right = Math.min(n, i+1-shift)
      const cross = kind === 'basket' && (i+j)%2
      mounts.push({
        at: [a*((left+right)/2-n/2), -.00038*rng(), (j+.5-rows/2)*b],
        yaw: cross ? half : 0, scale: cross ? [b/a, 1, a/b] : [right-left, 1, 1],
        light: .8 + rng()*.22 + (cross ? .058 : 0),
      })
    }
  }
  const clipped: XY[] = oval(a-.003, b-.003, .061, 1)
  // Straight clipped corners leave a socket for the matching contrasting key.
  for (const [tier, g] of levels(parent, 0, 0, 9.7).entries()) {
    castings(g, stone ? 'Cabochon tiles' : 'Quarter-sawn oak', mounts, m => {
      function piece(plan: XY[], key = false) {
        const finish = key ? line : base
        if (tier) m.face(finish, [0,0,0], plan)
        else dressed(m, finish, plan, 0, .006, .0024)
      }
      if (stone) {
        piece(clipped)
        for (const x of signs) for (const z of signs) {
          const p = -x*z
          m.at([x*a/2, 0, z*b/2], [0, x < 0 ? z < 0 ? 0 : half : z < 0 ? -half : pi, 0], () => {
            piece([[.001,.001],[.001,.059],[.059,.001]], true)
            if (!tier && p > 0) m.face(brass,[.014,.0005,.014],ring(.008, 4))
          })
        }
      } else if (kind === 'basket') {
        for (let i = -1; i <= 1; i++) m.at([0,0,i*b/3], [0, i < 0 ? pi : 0, 0],
          () => piece(oval(a-.002, b/3-.002, 0)))
      } else {
        piece(oval(a-.003,b-.002,0))
        if (!tier) for (const x of signs) for (const z of signs)
          m.disc(line, [x*(a/2-.041),0,z*b*.28], .004, .0007, 8)
      }
    }, false)
  }
}

/** Pressed ceiling fields, mitred returning trim and an opaline pendant.
 * The music room has just one light; spill in its wings comes from the hall. */
export function soffit(s: Stage, q: Scheme, g: T.Group, w: number, d: number, hall = false) {
  const h = q.height
  box(g, surface(q.plain ? 'weathered' : 'plaster', q.dark ? 0xa88262 : 0xfff3de), w, .12, d, 0, h+.06, 0)
  const nx = Math.ceil(w / 2.9), nz = Math.max(1, Math.round(d / 2.4))
  const a = (w-.31)/nx, b = (d-.31)/nz
  const bays: Mount[] = []
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++)
    bays.push({ at: [(i+.5-nx/2)*a, h, (j+.5-nz/2)*b] })
  castings(g, 'Ceiling coffers', bays, m => {
    m.at([0,-.012,0], [half,0,0], () => {
      if (q.gilded || q.dark) m.patch(tone(parget, q.dark ? .48 : .95), 1, 1,
        (u,v) => [(u-.5)*(a-.23),(v-.5)*(b-.23),0,1,u,v])
      moulding(m,q.trim,[0,0,.001],a-.214,b-.214,.093,true)
      if (!q.plain) moulding(m,q.metal,[0,0,.05],a-.084,b-.084,.018)
    })
  })
  const spread = Math.min(3.26, w*.32)
  const points = hall ? [-spread, spread] : [0]
  const shadeY = Math.min(h-.386, q.gilded ? 3.17 : 2.79)
  const on = q.lit || hall
  craft(g, 'Ceiling beams and hanging bowls', m => {
    for (const k of signs) {
      m.block(q.trim, [0,h-.057,k*(d/2-.076)], [w,.111,.149], .009)
      m.block(q.trim, [k*(w/2-.076),h-.057,0], [.149,.111,d-.304], .009)
    }
    if (hall) {
      m.block(q.trim,[0,h-.183,-d/2],[w,.367,.218],.009)
      m.block(q.metal,[0,h-.329,-d/2],[w,.015,.23])
    }
    for (const x of points) m.at([x,0,0],[0,0,0], () => bowl(m, q, h, shadeY, on))
  })
  if (on) for (const x of points) {
    const pos = g.localToWorld(new T.Vector3(x, shadeY-.119, 0))
    const fill = s.lightAt(pos.x, pos.y, pos.z, q.plain ? 0xffdfac : 0xffcd8a, hall ? 4.6 : s.late ? 10.8 : 8.9, hall ? 4.8 : 6.2)
    fill.name = hall ? 'Hall pendant' : 'Wing pendant'
  }
}

function bowl(m: Workshop, q: Scheme, h: number, y: number, on: boolean) {
  const metal = q.plain ? iron : bronze
  const shade = on ? lit : ivory
  const r = q.plain ? .185 : .332
  m.turn(metal, [0,h-.147,0], [[0,.039],[.021,.068],[.043,.051],[.089,.116],[.116,.127],[.147,.157]], 24)
  m.rod(brass,[0,h-.136,0],[0,y+.021,0],.013)
  m.turn(shade,[0,y,0],[[-.216,.018],[-.19,.321*r],[-.165,.58*r],[-.11,.864*r],[-.032,.988*r],[0,r],[.051,.66*r]],32)
  for (const dy of [0,-.032]) m.hoop(brass,[0,y+dy,0],r,.011,36)
  m.turn(metal,[0,y,0],[[-.262,0],[-.239,.039],[-.217,.031],[-.187,.102]],18)
  if (q.plain) return
  radial(18,(angle,j) => {
    const v = sin(angle), u = cos(angle)
    m.bead(gilt, [r*v,y-.022,r*u], .014)
    if (j%6 === 0) m.rod(brass,[.038*v,h-.142,.038*u],[r*v,y,r*u],.006)
    m.at([0,y,0],[0,angle,0], () => m.tube(j%2 ? bronze : brass,
      [[0,-.202,.048],[0,-.175,.18],[0,-.11,.297],[0,-.022,.336]],.005,5,10))
  })
}

export function stringing(parent: T.Group, q: Scheme, width: number, depth: number) {
  craft(parent, 'Mitred strings and inner crossband', m => {
    const dark = q.wood ? rosewood : darkWood
    for (const [edge, r] of [[.12,.022],[.182,.008],[.211,.011],[.26,.024],[.299,.006]]) {
      m.outline(r > .02 ? dark : q.plain ? satinwood : q.metal,
        [0,.002-r*.91,0],oval(width-edge*2, depth-edge*2,.068),r,8)
    }
  })
}
