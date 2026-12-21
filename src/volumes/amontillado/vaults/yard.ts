import { Color, Group, InstancedMesh, Matrix4, Mesh, Vector3, type MeshStandardMaterial } from 'three'
import { paint, type Paint } from '../../../furniture/finishes'
import type { P } from '../../../furniture/workshop'
import { Detail } from '../../../world/boroughs/detail'
import type { Stage } from '../../../world/stage'
import { group } from '../../../world/workshop'
import { stock } from '../materials'

// Pigment and joint shadows travel on the vertices. Give the workshop's
// finish batches the cellar scans, without changing anybody else's stock.
export const lime = paint('satin', 0xfff7e8)
export const ash = paint('lacquer', 0xe7e6dd)
export const cotto = paint('bindings', 0xffe5d4)
export const bed = paint('lotus', 0x75695c)
export const flag = paint('batiste', 0xefe9db)
export const verde = paint('alabaster', 0x8dafa5)
export const ivory = paint('alabaster', 0xffefcb)
export const iron = paint('enamel', 0x9b8876)
export const oak = paint('veneer', 0xe9c391)
export const salt = paint('prism', 0xfffdf3)
export const zero: P = [0,0,0]

type Coatings = Partial<Record<Paint['finish'], MeshStandardMaterial>>
type Draw = (m: Detail) => void
type Die = { parts: Group; placements: Matrix4[]; stains: Color[] }

function coatings(): Coatings {
  const dye = (kind: Parameters<typeof stock>[0], repeat: number, wet: number) => {
    const mat = stock(kind,0xffffff,repeat,wet).clone()
    mat.vertexColors = true
    return mat
  }
  const nitre = dye('plaster',.29,.24)
  nitre.name = 'Crystalline salt on stone'
  nitre.color.setRGB(1.56,1.62,1.67)
  nitre.roughness = .71
  return {
    satin: dye('limestone',1.54,.43),
    lacquer: dye('granite',1.36,.7),
    bindings: dye('brick',1.24,.38),
    lotus: dye('plaster',1.3,.56),
    batiste: dye('paving',1.55,.82),
    alabaster: dye('marble',1.78,.39),
    enamel: dye('iron',.54,.37),
    veneer: dye('timber',1.38,.28),
    prism: nitre,
  }
}

export function footprint(s: Stage, x: number, z: number, yaw: number, w: number, d: number) {
  const c = Math.abs(Math.cos(yaw)), a = Math.abs(Math.sin(yaw))
  s.block(x,z,w*c+d*a,d*c+w*a)
}

export function place([x,y,z]: P, yaw = 0, pitch = 0) {
  const frame = new Matrix4().makeRotationY(yaw)
  if (pitch) frame.multiply(new Matrix4().makeRotationX(pitch))
  return frame.setPosition(x,y,z)
}

/** A single set's reusable carvings and negative moulds. Cut each variant
 * once, not one mesh per brick, salt crystal or dentil. */
export class Yard {
  readonly s: Stage
  private readonly dies = new Map<string,Die>()
  private readonly finishes = coatings()

  constructor(stage: Stage) { this.s = stage }

  // Only the local clones participate in the last fifty years. A reverse
  // seek restores the same starting pigment, including the white bloom.
  weathering() {
    const changes = Object.entries(this.finishes).map(([key,m])=>{
      const from = m.color.clone()
      const to = key==='prism' ? from.clone().multiplyScalar(1.18)
        : new Color(key==='enamel' ? 0xae6846 : key==='veneer' ? 0x929184 : 0xd6d8bb)
      return (years: number) => m.color.lerpColors(from,to,years)
    })
    return (years: number) => { for (const sample of changes) sample(years) }
  }

  private carve(name: string, draw: Draw) {
    const art = new Group()
    art.name = name
    const m = new Detail()
    draw(m)
    m.mount(art,name,this.finishes)
    for (const part of art.children) {
      part.name = name
      // The workshop normally reserves 'bindings' for thin printed
      // ephemera. Here it holds opaque brick, including the soffits.
      part.castShadow = part.receiveShadow = true
    }
    return art
  }

  piece(name: string, at: P, yaw: number, draw: Draw, w = 0, d = 0) {
    const mark = group(this.s.fixed,...at,yaw)
    mark.name = name
    mark.add(this.carve(name,draw))
    if (w && d) footprint(this.s,at[0],at[2],yaw,w,d)
  }

  stamp(name: string, matrix: Matrix4, draw: Draw, stain: number | Color = 1, scale?: P) {
    let die = this.dies.get(name)
    if (!die) {
      die = { parts:this.carve(name,draw), placements: [], stains: [] }
      this.dies.set(name,die)
    }
    if (scale) matrix.scale(new Vector3(...scale))
    die.placements.push(matrix)
    die.stains.push(typeof stain === 'number' ? new Color(stain,stain,stain) : stain)
  }

  fire() {
    for (const [name,{ parts,placements,stains }] of this.dies) {
      // Keep the cells behind the reader out of the colour and shadow
      // passes. A tile still has just one buffer, even across galleries.
      const large = parts.children.some(p=>p instanceof Mesh && p.geometry.index.count*placements.length>240000)
      const cells = new Map<number,number[]>()
      placements.forEach(({elements:e},i)=>{
        const cell = large ? Math.floor((e[12]+3.5)/7)+32*Math.floor((e[14]+2)/6) : 0
        if (!cells.has(cell)) cells.set(cell,[])
        cells.get(cell)!.push(i)
      })
      for (const part of parts.children) {
        if (!(part instanceof Mesh)) continue
        for (const ids of cells.values()) {
          const casts = new InstancedMesh(part.geometry,part.material,ids.length)
          casts.name = name
          casts.castShadow = part.castShadow
          casts.receiveShadow = part.receiveShadow
          ids.forEach((i,k) => {
            casts.setMatrixAt(k,placements[i])
            casts.setColorAt(k,stains[i])
          })
          this.s.fixed.add(casts)
        }
      }
    }
    this.dies.clear()
  }
}
