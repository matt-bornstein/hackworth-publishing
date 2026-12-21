import {
  BufferAttribute, BufferGeometry, Color, DynamicDrawUsage, Mesh, MeshPhysicalMaterial, Sphere,
  SphereGeometry, Vector3, type Group, type Object3D,
} from 'three'
import { refract } from '../../amontillado/objects/glass'
import { clamp, ease, mix, phase, ramp } from '../time'
import { pouring } from './phial'

const { cos, sin, sqrt, exp, hypot, PI } = Math
export const ledge = new Vector3(4.12,1.095,-.68)
const water = .026, radius = .0403
const gravity = 9.81

// A warm reflection of the lamp, a cold one from the moonlit roof. Keep
// the reflected lobe at full intensity even where the lens is transparent.
// The same material, without the amber, is used on Peter's tears.
export function bead(parent: Group, name: string, amber = false) {
  const liquid = refract(new MeshPhysicalMaterial({
    name: amber?'Sulphur yellow':'Brine', color:amber?0xffc229:0xb5e4ef,
    ior:1.348, roughness:.066, clearcoat:1, clearcoatRoughness:.078,
    specularIntensity:1, envMapIntensity:2.4, transparent:true,
    opacity:amber?.81:.48, depthWrite:false,
  }))
  const drop = new Mesh(new SphereGeometry(1,32,20),liquid)
  drop.name = name
  drop.renderOrder = 3
  drop.receiveShadow = true
  parent.add(drop)
  return drop
}

// Seconds relative to “Five”. Give each a different size and fall, and
// take a little of the shaking hand's velocity at the instant it lets go.
export const drops = [.025,.512,1.114,1.723,2.48].map((leave,i)=>{
  const r = [.00438,.0041,.00425,.00383,.00451][i]
  const at = pouring(leave).spout
  const velocity = pouring(leave+.001).spout.sub(pouring(leave-.001).spout).multiplyScalar(174)
  velocity.y = 0
  const flight = sqrt(2*(at.y-2*r*1.41-ledge.y-water)/gravity)
  const land = at.clone().addScaledVector(velocity,flight).sub(ledge)
  return {
    at, velocity, r, leave, hit:leave+flight, flight,
    // The handle faces -Z. The ripples are in the cup's own coordinates.
    x:-land.z, z:land.x,
  }
})

function fall(drop: Mesh, i: number, spout: Vector3, clock: number) {
  const {at,velocity,r,leave,hit,flight} = drops[i]
  const grow = ease(clock,leave-.286,leave)
  const u = ramp(clock,leave,hit)
  const join = ease(clock,hit,hit+.054)
  const stretch = mix(.83,1.41,grow)-.42*sin(PI*u)-1.19*join
  const width = r*grow/sqrt(stretch), height = r*grow*stretch
  // Volume is constant between pinch-off and first contact. In flight
  // the centre of mass, not either end of the ellipse, falls as t².
  if (clock<leave) {
    drop.position.copy(spout)
    drop.position.y-=height
  } else {
    drop.position.copy(at).addScaledVector(velocity,u*flight)
    drop.position.y-=1.41*r+.5*gravity*(u*flight)**2+1.68*r*join
  }
  drop.visible=grow>0 && join<1
  drop.scale.set(width,height,width)
  return grow**3
}

// Solid topology all the way to the centre: no collapsed ring or split
// seam to catch the lamp as a crest passes it. Between strikes there are
// both the advancing front and the reflected wave running back in.
function film(cup: Group) {
  const n=96, rings=36, count=1+n*rings
  const g=new BufferGeometry()
  const positions=new BufferAttribute(new Float32Array(count*3),3).setUsage(DynamicDrawUsage)
  const shades=new BufferAttribute(new Float32Array(count*3),3).setUsage(DynamicDrawUsage)
  const uv=new BufferAttribute(new Float32Array(count*2),2)
  const triangles:number[]=[]
  for (let j=0;j<rings;j++) for (let i=0;i<n;i++) {
    const angle=2*PI*i/n, r=radius*(j+1)/rings
    const a=1+n*j+i, b=1+n*j+(i+1)%n
    const x=r*sin(angle), z=r*cos(angle)
    positions.setXYZ(a,x,water,z)
    uv.setXY(a,x,z)
    if (!j) triangles.push(0,a,b)
    else triangles.push(a-n,a,b, a-n,b,b-n)
  }
  g.setAttribute('position',positions)
  g.setAttribute('uv',uv)
  g.setAttribute('color',shades)
  g.setIndex(triangles)
  g.boundingSphere=new Sphere(new Vector3(0,water,0),radius+.005)
  const finish=refract(new MeshPhysicalMaterial({
    name:'Draught · water', vertexColors:true, ior:1.34, roughness:.098, clearcoat:.82,
    clearcoatRoughness:.067, transparent:true, opacity:.79, envMapIntensity:1.45,
  }))
  const sheet=new Mesh(g,finish)
  sheet.name='Draught · capillary waves'
  sheet.receiveShadow=true
  cup.add(sheet)

  const clear=new Color(0xc6e7e7), dye=new Color(0xeeb343), hue=new Color()
  let previous=NaN
  return (clock:number)=>{
    const t=clamp(clock,0,8)
    if (t===previous) return
    previous=t
    const active=drops.filter(d=>t>=d.hit && t<d.hit+5)
    let rise=0, dissolved=0
    for (const {r,hit} of drops) {
      rise+=4*r**3/(3*radius**2)*ease(t,hit,hit+.081)
      dissolved+=.047*ease(t,hit+.21,hit+3.81)
    }
    for (let i=0;i<count;i++) {
      const x=positions.getX(i), z=positions.getZ(i), edge=hypot(x,z)
      const rim=(edge/radius)**21
      let y=water+.00113*rim+rise, stain=dissolved
      for (const drop of active) {
        const dt=t-drop.hit, dx=x-drop.x, dz=z-drop.z
        const distance=hypot(dx,dz)
        const front=distance-.222*dt, back=radius*2-distance-.222*dt
        const depression=-.0041*exp(-distance*distance/.000036-22*dt)
        const height=.0036*exp(-4.24*dt)
        y+=ease(dt,0,.023)*(1-.91*rim)*(depression+height*(
          cos(front*362)*exp(-front*front/.000125)+.47*cos(back*318)*exp(-back*back/.000184)))
        // The dye goes down in a tight curl before dispersing, instead
        // of turning the whole dose yellow in a single frame.
        const curl=.007*ease(dt,0,.45), a=2.8*dt+drop.leave
        const q=hypot(dx-curl*sin(a),dz-curl*cos(a))/(.004+.016*dt)
        stain+=.91*exp(-q*q-.93*dt)
      }
      positions.setY(i,y)
      hue.copy(clear).lerp(dye,clamp(stain)).multiplyScalar(1+.32*rim)
      shades.setXYZ(i,hue.r,hue.g,hue.b)
    }
    positions.needsUpdate=shades.needsUpdate=true
    g.computeVertexNormals()
  }
}

/** The stationary cup in XIII:18. The usual level fill takes over in
 * the next scene, including all the tilts on the way to Peter's lips. */
export function addPoison(parent: Group, cup: Group, mouth: Object3D) {
  cup.getObjectByName('liquid')!.visible=false
  const waves=film(cup)
  const beads=drops.map((_,i)=>bead(parent,`Drop ${i+1} of five`,true))
  const origin=phase(13,18)
  return (t:number)=>{
    const bore=mouth.getWorldPosition(new Vector3())
    const elapsed=t-origin
    let out=0
    for (const [i,b] of beads.entries()) out+=fall(b,i,bore,elapsed)*drops[i].r**3
    waves(elapsed)
    // 4πr³/3 per bead; approx. 62 ml in the drawn phial.
    return .647-(4*PI/3)*out/.000062
  }
}
