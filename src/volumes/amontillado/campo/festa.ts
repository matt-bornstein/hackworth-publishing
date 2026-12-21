import * as T from 'three'
import { brass, bronze, ebony, gilt, ivory } from '../../../furniture/finishes'
import { leaf } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { scroll } from '../../../world/grounds/forge'
import type { Stage } from '../../../world/stage'
import { group, half, random, spark } from '../../../world/workshop'
import { candlelight, carve, copper, dye, frame, glass, hemp, indigo, iron, linen, station, velvet, zero } from './stonework'

const { cos,sin } = Math

/** A little six-light cage. The wick, socket, wax pool and rivets can
 * still be read through the bowed panes when looking back into a stall. */
function cage(m: Workshop) {
  m.turn(copper,zero,[[-.327,.009],[-.316,.029],[-.294,.039],[-.278,.026],[-.271,.047],
    [-.259,.092],[-.251,.135],[-.237,.158],[-.226,.155],[-.214,.141]],36)
  m.flutes(brass,zero,20,[[-.307,.035,.005],[-.288,.041,.008],[-.271,.027,.002]])
  m.turn(iron,zero,[[-.233,.163],[-.211,.171],[-.201,.162],[-.184,.164]],6)
  m.turn(brass,zero,[[-.19,.095],[-.177,.101],[-.157,.061],[-.13,.04],[-.112,.048]],32)
  m.turn(ivory,zero,[[-.113,.037],[-.038,.036],[-.023,.038],[-.017,.03],[-.026,.017]],28)
  m.tube(ebony,[[0,-.025,0],[0,-.01,.002],[.001,.003,.005]],.003)
  for (let j=0;j<3;j++) {
    const a = tau*j/3
    m.bead(ivory,[.036*sin(a),-.045,.036*cos(a)],[.004,.024+.011*j,.005])
  }
  m.patch(candlelight,18,11,(u,v)=>{
    const r = .019*Math.sin(v*pi)**.65*(1.24-v)
    return [.011*v*v+r*sin(tau*u),-.005+.088*v,r*cos(tau*u),.78+3.1*(1-v)]
  },true)
  radial(6,a=>m.at(zero,[0,a,0],()=>{
    m.rod(iron,[0,-.203,.152],[0,.215,.203],.009,.013,10)
    m.rod(brass,[0,-.191,.161],[0,.211,.215],.0034)
    m.bead(gilt,[0,.207,.207],.017)
    m.at(zero,[0,pi/6,0],()=>{
      m.patch(glass,8,5,(u,v)=>{
        const r = .152+.051*v
        return [r*(u-.5),-.197+.41*v,r*.866+.004*sin(pi*u)*sin(pi*v)]
      })
      for (const k of signs) {
        m.tube(brass,[[.092*k,.172,.175],[.058*k,.11,.164],[.023*k,.123,.166],[0,.159,.176]],.003,6,12)
        m.tube(bronze,[[.075*k,-.149,.137],[.042*k,-.115,.14],[0,-.163,.136]],.004,6,8)
      }
      leaf(m,brass,[0,.126,.167],.079,.017)
    })
    m.tube(brass,[[0,.217,.224],[0,.24,.235],[0,.266,.18],[0,.311,.113],[0,.35,.085]],.004,7,12)
    m.block(iron,[0,.367,.067],[.012,.055,.014],.002)
  }))
  m.turn(iron,zero,[[.193,.204],[.208,.218],[.221,.24],[.244,.233]],6)
  m.turn(copper,zero,[[.242,.232],[.27,.16],[.308,.111],[.349,.078]],6)
  m.turn(brass,zero,[[.344,.081],[.354,.09],[.363,.061],[.386,.062],[.398,.098],[.407,.092],
    [.419,.055],[.434,.048],[.45,.013]],24)
  m.at([0,.466,0],front,()=>m.hoop(iron,zero,.04,.006))
}

const key: P = [-1.6,3.15,1.65]

function chain(m: Workshop, x: number, top: number, z: number, h: number) {
  const len = top-h, n = Math.max(1,Math.round(len/.077))
  for (let i=0;i<n;i++) {
    m.at([x,h+len*(i+.5)/n,z],[0,i*half,0],()=>{
      m.tube(iron,sequence(16,j=>[.018*sin(j*pi/8),(.57*len/n+.003)*cos(j*pi/8),0]),.0042,5,0,true)
    })
  }
}

/** Four riggers' lines. Lowest point on the first is above and just left
 * of Montresor, out of the opening shot. The central knot takes the lamp. */
function bunting(s: Stage, root: T.Group, lamps: T.Matrix4[]) {
  const placements: T.Matrix4[][] = [[],[],[],[]]
  const colors = [velvet,indigo,dye(velvet,0xc88b39),linen]
  const rng = random(1778)
  carve(root,'Cordage · hanging lanterns and standards',m=>{
    for (const [i,[lo,z,level,sag]] of [[-1.6,1.65,3.99,3.04],[1.2,-5.24,4.88,2.35],
      [3.6,7.51,4.69,2.4],[11.8,-17.34,7.09,2.7]].entries()) {
      const point = (x: number): P => [x,level+sag*((x-lo)/(x<lo?13+lo:23.4-lo))**2,z]
      const path = sequence(121,j=>point(-13.17+36.77*j/120))
      m.tube(hemp,path,.019,12,360,false,.39)
      for (const x of [-12.95,23.22]) {
        m.at(point(x),[0,0,x<0?half:-half],()=>{
          m.disc(bronze,zero,.105,.18)
          m.hoop(brass,[0,-.086,0],.089,.009)
        })
      }
      if (!i) chain(m,key[0],level,key[2],key[1]+.49)
      const pendant = i===1 ? [-7.2,4.3,18.8] : i===2 ? [-8.33,1.64,10.44] : [8.55,15.44]
      for (const x of pendant) {
        const [u,h,v] = point(x)
        lamps.push(frame(u,h-.74,v).scale(new T.Vector3(.78,.78,.78)))
        chain(m,u,h,v,h-.357)
      }
      for (let j=0;j<38;j++) {
        const x = -12.2+.935*j
        if ((!i && Math.abs(x-lo)<.54) || pendant.some(q=>Math.abs(q-x)<.61)) continue
        const [u,h,v] = point(x), slope = (point(x+.2)[1]-point(x-.2)[1])/.4
        const tr = frame(u,h,v,0,0,Math.atan(slope))
        placements[(j+2*i+Math.floor(rng()*2))%4].push(tr.scale(new T.Vector3(.8+.24*rng(),.72+.46*rng(),1)))
      }
    }
  })
  const roll = new T.Matrix4(), pose = new T.Matrix4()
  for (const [i,places] of placements.entries()) {
    const rig = group(s.live)
    rig.name = 'Silk guidons · pivots sewn to cord'
    const point = (u: number,v: number): P => {
      const h = .56+.23*Math.abs(2*u-1)
      return [.565*(u-.5),-v*h,.068*sin(5*u+v*4)*v+.084*v*v]
    }
    carve(rig,'Festa · fork-tailed guidons',m=>{
      m.patch(colors[i],16,10,(u,v)=>[...point(u,v),.94+.08*cos(13*u),u,v])
      for (const d of [.952,.99]) m.tube(brass,sequence(25,j=>point(j/24,d)),.003,5)
      for (const u of [.08,.92]) {
        m.at(point(u,0),[0,0,half],()=>m.hoop(linen,zero,.024,.007,12))
        m.tube(gilt,sequence(10,j=>point(u,j/9)),.0027,4)
      }
      m.tube(gilt,sequence(30,j=>point(.5+.145*cos(tau*j/30),.45+.17*sin(tau*j/30))),.005,5,0,true)
    },places)
    const flags = rig.children as T.InstancedMesh[]
    s.ticks.push(t=>{
      places.forEach((tr,j)=>{
        const phase = .6*tr.elements[12]+.35*tr.elements[14]-1.92*t
        pose.multiplyMatrices(tr,roll.makeRotationX(.132+.16*sin(phase)+.078*sin(2.83*phase+t)))
        for (const part of flags) part.setMatrixAt(j,pose)
      })
      for (const part of flags) part.instanceMatrix.needsUpdate = true
    })
  }
}

function wallBrackets(root: T.Group, lamps: T.Matrix4[]) {
  // Coordinates are at the face of the supporting wall.
  const mounts: T.Matrix4[] = []
  for (const [x,z,yaw] of [[-13,-5.17,half],[-13,-.43,half],[-13,4.91,half],
    [-10.706,11.72,pi],[-3.77,11.72,pi],[4.18,11.72,pi],
    [23.4,-8.33,-half],[23.4,6.17,-half],[23.4,-16.4,-half],
    [9,13.12,half],[16,-22.92,-half],
    [-2.73,-21.5,0],[2.73,-21.5,0]]) {
    mounts.push(frame(x,2.63,z,yaw))
    lamps.push(frame(x+.568*sin(yaw),2.63,z+.568*cos(yaw),yaw))
  }
  carve(root,'Candle brackets · scrolled iron and fire gilt',m=>{
    m.block(iron,[0,.38,.046],[.117,.88,.114],.016)
    m.at([0,0,.01],[0,-half,0],()=>{
      scroll(m,iron,[[0,.13],[.13,.22],[.28,.51],[.43,.61],[.57,.59],[.57,.497]],0,.029,.035)
      scroll(m,brass,[[.01,.56],[.134,.61],[.271,.55],[.3,.45],[.19,.41],[.21,.48]],0,.018,.022)
    })
    for (const h of [.026,.742]) m.bead(brass,[0,h,.101],.022)
  },mounts)
}

function confetti(s: Stage, root: T.Group) {
  const rng = random(1846), palette = [0xc77642,0xf1ddb4,0x842d2c,0xdfaf53,0x597878]
  // Little curls from the mask maker and thrown paper; none in the entry
  // sightline. A few turns per gust, gathering in the lees of the stalls.
  const g = new T.PlaneGeometry(.032,.014,4,1)
  const p = g.attributes.position
  for (let j=0;j<p.count;j++) p.setZ(j,17*p.getX(j)**2)
  g.computeVertexNormals()
  const paper = new T.MeshStandardMaterial({name:'Painted paper',roughness:.84,side:T.DoubleSide})
  const airborne = new T.InstancedMesh(g,paper,92), fallen = new T.InstancedMesh(g,paper,973)
  airborne.name = 'Confetti · from the balconies'
  fallen.name = 'Paper swept into the joints'
  s.live.add(airborne)
  root.add(fallen)
  for (const pile of [airborne,fallen]) {
    pile.receiveShadow = true
    for (let i=0;i<pile.count;i++) pile.setColorAt(i,new T.Color(palette[i%palette.length]))
  }
  const chip = new T.Object3D()
  for (let j=0;j<fallen.count;j++) {
    const [cx,cz] = [[-5.6,-1.8],[4.5,-2.3],[-10.94,-4],[5.7,-6.8],[1.1,6.8]][j%5]
    chip.position.set(cx+1.9*(rng()+rng()-1),.004+rng()*.003,cz+2.2*(rng()+rng()-1))
    chip.rotation.set(-half,0,tau*rng())
    chip.scale.setScalar(.36+rng())
    chip.updateMatrix()
    fallen.setMatrixAt(j,chip.matrix)
  }
  const seeds = sequence(airborne.count,i=>({x:i%2?3.7+rng()*3:-4.3-6*rng(),z:rng()*8.5-7,
    speed:.063+rng()*.044,phase:rng()}))
  airborne.boundingSphere = new T.Sphere(new T.Vector3(-1.6,3,-2.8),12)
  s.ticks.push(t=>{
    seeds.forEach(({x,z,speed,phase},j)=>{
      const u = (speed*t+phase)%1, turn = 54*u+8*phase
      chip.position.set(x+.55*sin(turn*.38)+.31*u,.015+6*(1-u),z+.55*cos(turn*.25))
      chip.rotation.set(turn,turn*.79,turn*.67)
      chip.scale.setScalar(Math.max(.001,.9*Math.min(1,14*(1-u),10*u)))
      chip.updateMatrix()
      airborne.setMatrixAt(j,chip.matrix)
    })
    airborne.instanceMatrix.needsUpdate = true
  })
}

export function festa(s: Stage) {
  const rig = station(s.fixed,'Festa · chandlery and streamers')
  const lamps = [frame(...key)]
  const small = new T.Vector3(.67,.67,.67)
  for (const [x,z] of [[-5.92,-3.35],[-5.92,-.65],[4.04,-6.92],[6.67,-6.92]]) {
    lamps.push(frame(x,2.02,z).scale(small))
  }
  for (const x of [-8.4,-4.2,0,4.2]) lamps.push(frame(x,3.28,-11.95))
  for (const z of [2.11,-10.91]) lamps.push(frame(12.5,3.67,z))
  carve(rig,'Lantern chains',m=>{
    for (const x of [-8.4,-4.2,0,4.2]) chain(m,x,4.76,-11.95,3.77)
    for (const [x,z] of [[-5.92,-3.35],[-5.92,-.65],[4.04,-6.92],[6.67,-6.92]]) chain(m,x,2.67,z,2.35)
  })
  wallBrackets(rig,lamps)
  bunting(s,rig,lamps)
  carve(rig,'Six panes · wax, wick and pierced hood',cage,lamps)
  for (const m of lamps) {
    const [x,y,z] = m.elements.slice(12)
    spark(rig,x,y+.02,z,0xffae53,.93*m.getMaxScaleOnAxis(),.27)
  }
  const main = s.practical('The great candle above the campo',{
    at:key,aim:[.05,1,-.46],near:.46,color:0xffcd89,intensity:36,range:10.8,angle:1.13,
  })
  const points = [[-5.92,2.02,-3.35,8],[4.04,2.02,-6.92,10],[-12.432,2.63,-5.17,11],
    [0,3.28,-11.95,17],[12.5,3.67,2.11,17]].map(([x,y,z,power])=>{
    const light = s.lightAt(x,y,z,0xffbf73,power,6.7)
    return {light,power}
  })
  s.ticks.push(t=>{
    main.intensity = 36+.57*sin(15.45*t)+.38*cos(8.3*t)
    points.forEach(({light,power},j)=>{
      light.intensity = power*(1+.042*sin(t*9.3+j*9)+.03*cos(t*12.6+j))
    })
  })
  confetti(s,rig)
}
