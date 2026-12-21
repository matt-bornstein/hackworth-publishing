import * as T from 'three'
import { brass, bronze, gilt, ivory, lit, paint, tone, type Paint } from '../../furniture/finishes'
import { leaf, rosette, screw } from '../../furniture/ornament'
import { model, oval, radial, sequence, signs, tau, Workshop, type P, type XY } from '../../furniture/workshop'
import { half, put, spark } from '../workshop'

const { cos, sin } = Math
export const iron = paint('metal', 0x37423f)
export const patina = paint('metal', 0x52736a)
export const goldLeaf = paint('metal', 0xdcb468)

export function mount(x: number, y = 0, z = 0, yaw = 0) {
  return new T.Matrix4().makeRotationY(yaw).setPosition(x, y, z)
}

// Draw the pattern once per finish. Explicit instances keep the joinery
// out of the static merger, even when less than 8,000 triangles per casting.
export function cast(parent: T.Object3D, name: string, placements: T.Matrix4[], draw: (m: Workshop) => void) {
  if (!placements.length) return
  const m = new Workshop()
  draw(m)
  for (const [finish, batch] of m.batches) {
    const part = batch.mesh(finish)
    const copies = new T.InstancedMesh(part.geometry, part.material, placements.length)
    copies.name = name
    copies.castShadow = part.castShadow
    copies.receiveShadow = true
    placements.forEach((frame, i) => copies.setMatrixAt(i, frame))
    parent.add(copies)
  }
}

// A flat bar hot-bent in the XY plane. Keep the broad worked faces and
// eased arrises as it curls, drawing down the iron towards the scroll end.
export function scroll(m: Workshop, p: Paint, path: XY[], z: number, w: number, d: number, steps = 28) {
  const curve = new T.CatmullRomCurve3(path.map(([x, y]) => new T.Vector3(x, y, z)))
  const points = curve.getSpacedPoints(steps)
  const profile = oval(w, d, Math.min(w, d) * .21, 1)
  const normals = points.map((_pt, i) => {
    const a = points[Math.max(i - 1, 0)], b = points[Math.min(i + 1, steps)]
    return new T.Vector2(b.y - a.y, a.x - b.x).normalize()
  })
  m.patch(p, profile.length, steps, (_u, v, i, j) => {
    const [a, b] = profile[i % profile.length], n = normals[j], pt = points[j]
    const breadth = a * (1 - .44 * v ** 3)
    return [pt.x + breadth*n.x, pt.y + breadth*n.y, z + b, .8 + .2 * v]
  }, true)
  const tip = points[steps]
  m.bead(p, [tip.x, tip.y, z], [w * .54, w * .54, d * .55], 10, 5)
}

// A cast octagonal lantern. In daylight the burner and the fluted glass
// chimney are visible through the bowed panes, after dark the mantle glows.
export function lantern(parent: T.Object3D, x: number, y: number, z: number, on = true) {
  const lamp = model(`Carriage lantern · ${on ? 'lit' : 'cold'}`, m => {
    const glass = paint('glass', 0xffeac3)
    m.turn(iron, [0, 0, 0], [
      [-.294,.099], [-.288,.113], [-.272,.114], [-.266,.087], [-.251,.069], [-.242,.064],
      [-.229,.07], [-.219,.113], [-.206,.129], [-.194,.131], [-.19,.144], [-.172,.144], [-.165,.132],
    ], 48)
    m.hoop(brass, [0,-.263,0], .086, .006, 40, 8)
    m.hoop(goldLeaf, [0,-.187,0], .142, .004, 48, 7)
    m.turn(bronze, [0,0,0], [[-.167,.081],[-.146,.077],[-.121,.042],[-.108,.05],[-.098,.05]], 32)
    m.turn(on ? lit : ivory, [0,0,0], [
      [-.099,.041],[-.068,.056],[-.021,.063],[.027,.052],[.059,.034],[.124,.029],[.137,.032],
    ], 32)
    m.flutes(glass, [0,0,0], 18, [
      [-.111,.069,0],[-.075,.082,.004],[-.012,.082,.006],[.093,.057,.004],[.141,.057,0],
    ])
    radial(8, a => m.at([0,0,0], [0,a,0], () => {
      m.rod(iron, [0,-.18,.139], [0,.205,.189], .009, .012, 12)
      m.rod(brass, [0,-.17,.146], [0,.202,.197], .003, .004, 8)
      m.bead(gilt, [0,.202,.193], .017, 12, 6)
      m.at([0,0,0], [0,tau/16,0], () => {
        m.patch(glass, 8, 5, (u,v) => {
          const r = .139 + .05 * v
          return [r*(u-.5)*.765, -.172 + v*.379, r*.924 + .003*sin(u*Math.PI)*sin(v*Math.PI)]
        })
        for (const k of signs) {
          m.tube(bronze, [[k*.064,.169,.17],[k*.041,.146,.169],[0,.128,.164]], .0046, 8)
        }
        m.bead(goldLeaf, [0,.128,.164], [.009,.014,.006], 10, 5)
      })
    }))
    m.turn(iron, [0,0,0], [[.188,.193],[.202,.216],[.219,.219],[.226,.201]], 8)
    m.turn(patina, [0,0,0], [[.225,.203],[.238,.167],[.263,.134],[.299,.107],[.319,.092]], 8)
    radial(8, a => m.at([0,0,0], [0,a,0], () => {
      m.tube(brass, [[0,.226,.206],[0,.241,.163],[0,.267,.135],[0,.299,.111],[0,.323,.092]], .005, 8)
      m.block(iron, [0,.348,.071], [.019,.055,.011], .002)
    }))
    m.turn(bronze, [0,0,0], [
      [.31,.095],[.321,.101],[.329,.093],[.329,.049],[.365,.049],[.369,.099],
      [.379,.104],[.388,.096],[.401,.058],[.404,.037],
    ], 32)
    m.turn(goldLeaf, [0,0,0], [[.4,.03],[.418,.024],[.439,.034],[.463,.02],[.485,0]], 24)
    m.hoop(goldLeaf, [0,.384,0], .095, .006, 32)
  })
  put(parent, lamp, x, y, z)
  if (on) spark(lamp, 0, .01, .13, 0xffac55, 1.48, .54)
  return lamp
}

/** Fluted gas standards on the drive and the footpath. */
export function standard(parent: T.Object3D, x: number, z: number, light: boolean, triple: boolean) {
  const h = triple ? 2.533 : 2
  const post = model(triple ? 'Three-light drive standard' : 'Path lamp', m => {
    m.turn(iron,[0,0,0],[
      [0,.211],[.035,.222],[.059,.218],[.077,.204],[.087,.184],[.11,.18],
      [.134,.166],[.169,.152],[.201,.127],[.215,.129],[.238,.117],[.26,.096],
    ],40)
    m.flutes(iron,[0,0,0],16,[[.259,.096,0],[.294,.117,.014],[.493,.111,.014],[.539,.1,0]])
    m.turn(iron,[0,0,0],[
      [.537,.103],[.572,.131],[.59,.148],[.611,.143],[.63,.118],[.65,.113],[.697,.093],
      [.729,.071],[h-.414,.058],[h-.4,.08],[h-.382,.08],[h-.354,.062],[h-.322,.085],[h-.28,.095],
    ],36)
    radial(12,a=>m.at([0,0,0],[0,a,0],()=>{
      leaf(m,iron,[0,.641,.098],.18,.019)
      m.rod(iron,[0,.79,.069],[0,h-.409,.057],.007,.005,8)
    }))
    for (const [y,r] of [[.16,.151],[.539,.104],[.617,.126],[h-.379,.077]]) {
      m.hoop(goldLeaf,[0,y,0],r,.011,32,8)
    }
    if (!triple) return
    for(const k of signs) {
      scroll(m,iron,[[0,1.661],[k*.143,1.704],[k*.227,1.909],[k*.375,2.069],
        [k*.498,2.117],[k*.564,2.036],[k*.498,1.951],[k*.436,1.974],[k*.456,2.036]],0,.047,.056,42)
      scroll(m,brass,[[0,2.038],[k*.183,2.027],[k*.305,2.093],[k*.278,2.186],[k*.21,2.151]],0,.026,.036)
      m.turn(iron,[k*.487,2.093,0],[[0,.038],[.052,.04],[.087,.084],[.117,.088]],28)
      for(const side of signs) {
        m.at([k*.221,1.946,side*.03],[0,side<0 ? Math.PI : 0,0],()=>rosette(m,[0,0,0],.056))
      }
    }
  })
  put(parent,post,x,0,z)
  lantern(post,0,h,0,light)
  if (triple) for(const k of signs) lantern(post,k*.487,2.429,0,light).scale.setScalar(.754)
  return post
}

export function poolLadders(parent: T.Object3D) {
  const chrome = paint('metal',0xc3cad1)
  cast(parent,'Rolled pool rails and flanged steps',[mount(3.689),mount(-3.689,0,0,Math.PI)],m=>{
    for(const k of signs) {
      const x=k*.311
      m.tube(chrome,[[x,.022,3.64],[x,.351,3.631],[x,.479,3.561],[x,.598,3.201],
        [x,.501,2.881],[x,.312,2.803],[x,.032,2.801],[x,-.613,2.801]],.027,24,52)
      m.turn(chrome,[x,0,3.64],[[.003,.077],[.018,.079],[.023,.074],[.025,.049],
        [.046,.042],[.051,.038],[.051,.027]],32)
      radial(4,a=>screw(m,[x+.062*sin(a),.024,3.64+.062*cos(a)],.006,iron))
    }
    for(let j=0;j<3;j++) {
      const y=-.154-j*.207
      m.block(chrome,[0,y,2.802],[.617,.039,.123],.008)
      for (let i=-3;i<=3;i++) m.rod(iron,[-.261,y+.02,2.802+.013*i],[.261,y+.02,2.802+.013*i],.0028)
      for (const k of signs) m.disc(chrome,[.311*k,y,2.802],.039,.068)
    }
  })
}

/** Crossed S-scrolls and a rolled bead at the springing line of a bay. */
export function grille(m: Workshop, w: number, h: number, finish = iron) {
  for (const k of signs) {
    const sweep: XY[] = [[0,0],[-.14,.096],[-.39,.16],[-.42,.246],[-.307,.286],[-.23,.249],[-.284,.22]]
    for (const side of signs) {
      scroll(m, finish, sweep.map(([x,y]) => [x*w*k, (y-.5)*h*side]), k*.012, .016, .021, 20)
    }
  }
  const loops = sequence<P>(32, i => {
    const a = i*tau/32
    return [.382*w*sin(a), .27*h*cos(a), 0]
  })
  m.tube(tone(finish,.75), loops, .014, 8, 0, true)
  m.at([0,0,0], [half,0,0], () => {
    m.hoop(brass, [0,0,0], w*.172, .008, 24, 8)
    for (const k of signs) m.rod(brass, [w*.17*k,0,0], [w*.382*k,0,0], .006)
  })
}
