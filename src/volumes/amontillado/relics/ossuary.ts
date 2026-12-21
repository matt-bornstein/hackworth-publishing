import { Color, Euler, Group, Matrix4, Vector3 } from 'three'
import { pi, sequence, Workshop, type P } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { impression, size, type Bone } from './bones'
import { cast, clamp, distances, impress, master, type Detail } from './carving'
import { ashlar, lime, weathered } from './stone'

type Run = { frames: Matrix4[], tints: Color[] }
type Deposit = { kind: Bone, age: number } & Run

// A wet, dark joint bed and two independent cuts of limestone. Only the
// projecting plinth and cap have a continuous horizontal surface.
function lining(parent: Group, width: number, height: number, sill: number, cap: number, rng: ()=>number) {
  const material = weathered('limestone',1.32,.79)
  const cuts = master(material,'spalled backing',()=>sequence(3,i=>{
    const m = new Workshop()
    if (i===2) m.block(lime,[0,0,0],[.47,.2,.068])
    else ashlar(m,lime,[0,0,0],[.47,.2,.068],i ? 1796 : 1624)
    return { material, geometry:cast(m,lime,i===2 ? 'Ossuary · joint bed' : 'Ossuary · salt-eaten limestone') }
  }))
  const runs = sequence<Run>(3,()=>({ frames:[], tints:[] }))
  function slab(x: number,y: number,w: number,h: number,d: number,shade: number,bed = false) {
    const {frames,tints} = runs[bed ? 2 : rng()>.5 ? 1 : 0]
    frames.push(new Matrix4().makeScale(w/.47,h/.2,d/.068).setPosition(x,y,d*.5+.001))
    tints.push(new Color(shade,shade*.94,shade*.83))
  }
  slab(0,height/2,width,height,.017,.23,true)
  const courses = Math.max(1,Math.round((height-sill-cap)/.176)), rise = (height-sill-cap)/courses
  for (let j=-1;j<=courses;j++) {
    const footing = j===-1, coping = j===courses
    const h = footing ? sill : coping ? cap : rise, y = footing ? h/2 : coping ? height-h/2 : sill+(j+.5)*h
    let x = -width/2
    while (x<width/2-.001) {
      const left = width/2-x
      let length = Math.min(left,(x===-width/2 && j%2 ? .175 : .36)+.239*rng())
      if (left-length<.162) length = left
      const d = footing ? .324 : coping ? .257 : .038+.021*rng()
      const value = (footing || coping ? .85 : .47)+.15*rng()
      slab(x+length*.5,y,length*.991,h*.968,d,value)
      x += length
    }
  }
  runs.forEach(({frames,tints},i)=>{ if (frames.length) impress(parent,cuts[i],frames,tints) })
}

/** Stack across the full width first. The culling grid must never introduce
 * a seam in the deposits, nor a new master for every length of gallery. */
export function rampart(parent: Group, width: number, height: number, seed: number) {
  const rng = random(seed), between = (a: number,b: number)=>a+rng()*(b-a)
  const cols = Math.ceil(width/1.82), rows = Math.ceil(height/1.64)
  const cells = sequence(cols*rows,()=>new Map<string,Deposit>())
  const dx = width/cols, dy = height/rows
  const sill = Math.min(.074,.066*height), cap = Math.min(.042,.04*height)
  const variants = Math.max(1,Math.min(4,Math.floor(width*height*1.14)))
  lining(parent,width,height,sill,cap,rng)
  if (height<.087 || width<.073) return

  function lay(kind: Bone, x: number, y: number, z: number, rotation: P, scale: P, age = 0) {
    const frame = new Matrix4().makeRotationFromEuler(new Euler(...rotation,'YXZ')).scale(new Vector3(...scale))
    const e = frame.elements, [w,h,d] = size[kind]
    // Respect the back plane and the half-openings of the neighbouring
    // arches even for a canted skull or a long bone turned end-on.
    const span = (i: number)=>Math.abs(e[i])*w+Math.abs(e[i+4])*h+Math.abs(e[i+8])*d
    const a = span(0), b = span(1), c = span(2)
    const k = Math.min(1,width/a,height/b,.348/c)
    if (k<1) frame.scale(new Vector3(k,k,k))
    x = Math.max((a*k-width)*.5,Math.min((width-a*k)*.5,x))
    y = Math.max(.5*b*k,Math.min(height-.5*b*k,y))
    z = Math.max(.5*c*k+.001,Math.min(.349-.5*c*k,z))
    const i = Math.floor((x+width/2)/dx), j = Math.floor(y/dy)
    const cell = cells[i+j*cols], key = `${kind}:${age}`
    let run = cell.get(key)
    if (!run) { run = { kind,age,frames:[],tints:[] }; cell.set(key,run) }
    frame.setPosition(x+width/2-(i+.5)*dx,y-(j+.5)*dy,z-.175)
    run.frames.push(frame)
    const stain = rng(), wet = .62+.38*clamp(y*1.8)
    const shade = wet*between(.78,1.12)*(.64+.36*clamp(z/.2))
    run.tints.push(new Color(1-.23*stain,1-.38*stain,.98-.49*stain).multiplyScalar(shade))
  }

  function ends(center: number,y: number,w: number,h: number) {
    const count = Math.max(1,Math.round(w/.062)), pitch = w/count
    for (let i=0;i<count;i++) {
      const x = center-w*.5+pitch*(i+.5)+between(-.003,.003)
      const tilt = (rng()>.27 ? 1 : -1)*pi*.5+between(-.053,.053)
      lay('tibia',x,y+between(-.004,.004),between(.169,.193),
        [rng()*pi,tilt,between(-.052,.052)],[between(.82,1),h/.067,between(.91,1.11)])
    }
  }

  function longBones(y: number,z: number,layer: number) {
    const n = Math.max(1,Math.round(width/.43)), pitch = width/n
    for (let i=0;i<n;i++) {
      const forward = (i+layer)%2
      const x = (i+.5)*pitch-width/2
      const yaw = pi*forward+between(-.093,.093)
      const twist = between(.83,2.28)+(rng()>.5 ? pi : 0)
      lay('femur',x,y+between(-.008,.008),z+between(-.009,.009),
        [twist,yaw,between(-.082,.082)],[Math.min(1.15,pitch/.448),between(.86,1),between(.9,1)],
        variants===4 ? forward : 0)
    }
  }

  const clear = height-sill-cap, tiers = Math.max(1,Math.round(clear/.486)), rise = clear/tiers
  for (let tier=0;tier<tiers;tier++) {
    const floor = sill+tier*rise
    const skulls = rise>.197 && width>.165
    const bed = rise-(skulls ? Math.min(.224,rise*.83) : 0)
    const cross = Math.max(0,Math.min(2,Math.floor((bed-.097)/.062)))
    for (let i=0;i<cross;i++) ends(0,floor+.031+i*.062,width,.065)
    const bottom = floor+.062*cross, long = Math.max(1,Math.round((bed-cross*.062)/.076))
    const step = (bed-cross*.062)/long
    for (let j=0;j<long;j++) {
      const y = bottom+(j+.5)*step
      if (width<.305) ends(0,y,width,.06)
      else for (let i=0;i<3;i++) longBones(y,.086+.085*i,tier+j+i)
      if (width<.224) continue
      for (let x=-width/2+.117;x<width/2-.083;x+=between(.216,.343)) {
        if (rng()<.24) continue
        lay('rib',x,y+between(-.026,.027),.301,
          [between(-.72,.72),between(-.12,.12),between(-.44,.44)],[.96,.96,.89])
      }
    }
    if (!skulls) continue
    // Wedge a second, recessed rank under the occiputs. Occasional panels
    // of exposed tibial plateaux interrupt the ribbons of crania.
    const ledge = floor+bed
    if (width>.31) longBones(ledge+.032,.084,tier)
    const n = Math.max(1,Math.round(width/between(.194,.217))), pitch = width/n
    for (let i=0;i<n;i++) {
      const x = (i+.5)*pitch-width/2, sag = .009*Math.sin(4*x+tier)
      if (n>3 && i && rng()<.103) {
        for (let j=0;j<3;j++) ends(x,ledge+(j+.53)*.071,pitch,.071)
        continue
      }
      const yaw = (rng()<.14 ? 1.08 : .43)*between(-1,1)
      const swivel = i===0 || i===n-1 ? yaw*.47 : yaw
      const scale = Math.min(1.04,(rise-bed)/.214)
      const age = Math.floor(rng()*variants)
      lay('skull',x+between(-.006,.006),ledge+.101*scale+sag,between(.174,.217),
        [between(-.19,.071),swivel,between(-.147,.147)],
        [scale*between(.895,1.022),scale*between(.92,1),scale*between(.89,1.04)],age)
    }
  }
  cells.forEach((cell,index)=>{
    if (!cell.size) return
    const x = (index%cols+.5)*dx-width/2, y = (Math.floor(index/cols)+.5)*dy
    const levels = distances(parent,x,y,.175,2.36,6.12)
    const distant = new Map<Bone,Run>()
    for (const {kind,age,frames,tints} of cell.values()) {
      for (let d=0;d<2;d++) impress(levels[d],impression(kind,age,d as Detail),frames,tints)
      // Past six metres retain the individual poses, stains and scale,
      // but batch the silhouettes irrespective of dental attrition.
      let run = distant.get(kind)
      if (!run) { run = { frames:[],tints:[] }; distant.set(kind,run) }
      run.frames.push(...frames)
      run.tints.push(...tints)
    }
    for (const [kind,{frames,tints}] of distant) impress(levels[2],impression(kind,0,2),frames,tints)
  })
}
