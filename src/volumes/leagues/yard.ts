import { InstancedMesh, Matrix4, Mesh, Quaternion, Vector3, type Group, type Object3D } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, rosewood, silver, tone, walnut, type Paint } from '../../furniture/finishes'
import { front, model, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import { dialFace, garland, screw, shell } from '../../furniture/ornament'
import type { Stage } from '../../world/stage'
import { ball, contact, group, lit, put, spark } from '../../world/workshop'

// The same foundry supplies the ship, the divers and the clockwork shop.
export const ink = paint('lacquer', 0x132839), iron = paint('metal', 0x384e5d)
export const steel = paint('metal', 0x91a4aa), copper = paint('metal', 0xec9057)
export const rope = paint('batiste', 0xbe9463), oak = paint('veneer', 0xb27340)
export const sable = paint('veneer', 0x3e262a), leather = paint('damask', 0x8a4128)
export const green = paint('lacquer', 0x20777b), pane = paint('glass', 0xb7f9f4)
export const zero: P = [0,0,0]
const { cos, sin, abs } = Math

export function form(name: string, draw: (m: Workshop) => void) {
  return model(`Nautilus · ${name}`, draw)
}

// Stamp entire indexed drawings, without making thousands of temporary
// transform nodes. A separate instancer per bed/railing keeps them cullable.
export class Impressions {
  private masters = new Map<string, { source: Group, matrices: Matrix4[] }>()

  add(source: Group, x: number, y: number, z: number, yaw = 0, scale: number | P = 1) {
    const key = source.name
    if (!this.masters.has(key)) this.masters.set(key, { source, matrices: [] })
    this.masters.get(key)!.matrices.push(new Matrix4().compose(
      new Vector3(x,y,z), new Quaternion().setFromAxisAngle(new Vector3(0,1,0),yaw),
      typeof scale==='number' ? new Vector3(scale,scale,scale) : new Vector3(...scale),
    ))
  }

  mount(parent: Object3D) {
    for (const [name,{source, matrices}] of this.masters) {
      source.updateMatrixWorld()
      source.traverse(mesh => {
        if (!(mesh instanceof Mesh)) return
        const stamps = new InstancedMesh(mesh.geometry, mesh.material, matrices.length)
        stamps.name = name
        stamps.castShadow = mesh.castShadow
        stamps.receiveShadow = mesh.receiveShadow
        matrices.forEach((a,i) => stamps.setMatrixAt(i,new Matrix4().multiplyMatrices(a,mesh.matrixWorld)))
        parent.add(stamps)
      })
    }
    this.masters.clear()
  }
}

export function solid(s: Stage, x: number, z: number, w: number, d: number, yaw=0) {
  const c = abs(cos(yaw)), a = abs(sin(yaw))
  s.block(x,z,w*c+d*a,d*c+w*a)
}

// Keep the inventory label on both the location and the artwork. Room
// dressing remains addressable after the meshes are batched by material.
export function fixture(s: Stage, piece: Group, x: number, y: number, z: number, yaw=0, w=0, d=0) {
  const mount = group(s.fixed,x,y,z,yaw)
  mount.name = piece.name
  mount.add(piece)
  if (w && d) {
    solid(s,x,z,w,d,yaw)
    contact(mount,0,0,0,1.34*w,1.32*d)
  }
  return mount
}

export function stud(m: Workshop, p: Paint, pos: P, r: number, h=.24*r) {
  m.at(pos,front,()=>m.turn(p,zero,[[-h,r*.96],[-h*.83,r],[h*.61,r],[h,r*.86]],26))
}

export function ring(m: Workshop, p: Paint, pos: P, radius: number, wire: number, n=44) {
  m.at(pos,front,()=>m.hoop(p,zero,radius,wire,n,8))
}

/** A face toward +Z with engraved divisions and a reflecting bezel. */
export function gauge(m: Workshop, at: P, r: number, phase: number, tile: 0|1|2=0) {
  m.at(at, front, () => {
    m.turn(bronze,zero,[[-r*.4,r*.9],[-r*.3,r],[0,r],[r*.05,r*.94],[r*.1,r*.8]],44)
    for (const a of [.82,.94,1]) m.hoop(a===.94?copper:gilt,[0,r*(1-a)*.71,0],a*r,.024*r,52,7)
    dialFace(m,[0,.108*r,0],r*.82,tile)
    radial(60,(a,i)=>m.at(zero,[0,a,0],()=>{
      m.block(i%5?ink:bronze,[0,r*.118,r*.758],[r*(i%5?.009:.018),r*.009,r*(i%5?.045:.087)])
      if (!(i%10)) screw(m,[0,r*.057,r*.89],r*.026)
    }))
    m.at(zero,[0,phase,0],()=>{
      m.rod(ebony,[0,.125*r,.23*r],[0,.125*r,-.69*r],.037*r,.009*r)
      m.bead(brass,[0,.125*r,.17*r],[.052*r,.016*r,.085*r])
    })
    m.disc(gilt,[0,r*.13,0],.052*r,.033*r)
    m.bead(pane,[0,.133*r,0],[.81*r,.063*r,.81*r],32,10)
  })
}

export function wheel(m: Workshop, r: number, timber=true) {
  const p = timber ? rosewood : iron
  radial(8,a=>m.at(zero,[0,0,a],()=>{
    const y = .83*r
    m.turn(p,zero,[[.11*r,.074*r],[.18*r,.06*r],[.29*r,.071*r],[.54*r,.035*r],
      [.65*r,.046*r],[y,.049*r],[.86*r,.036*r],[.96*r,.048*r],[r,.034*r]],16)
    for(const h of [.19,.29,.57,.86]) m.hoop(brass,[0,h*r,0],r*(h<.5?.067:.042),.009*r,16,6)
    stud(m,gilt,[0,.738*r,.053*r],.022*r)
  }))
  ring(m,p,zero,r*.74,r*.061,60)
  for (const k of signs) ring(m,brass,[0,0,k*.047*r],r*.74,.015*r)
  stud(m,brass,zero,.174*r,.111*r)
  stud(m,p,[0,0,.116*r],.11*r)
  stud(m,gilt,[0,0,.146*r],.056*r)
}

export function sextant(m: Workshop) {
  for (const a of [-.72,0,.72]) m.at(zero,[0,0,a],()=>{
    m.rod(brass,zero,[0,-.192,0],.008)
    stud(m,gilt,[0,-.145,.003],.013)
  })
  for(const r of [.095,.182,.196]) {
    m.tube(r<.1?bronze:gilt,sequence(35,i=>[r*sin(-.74+i*.0435),-r*cos(-.74+i*.0435),0]),.005,8)
  }
  for(let i=0;i<49;i++) m.at(zero,[0,0,-.72+i*.03],()=>{
    m.block(i%4?brass:ivory,[0,-.189,.002],[.002,.012,.003])
  })
  m.at(zero,[0,0,.31],()=>m.block(ink,[0,-.105,.01],[.014,.22,.009],.002))
  stud(m,bronze,[0,0,.01],.022)
  stud(m,gilt,[0,0,.018],.014)
  for (const k of signs) {
    m.block(brass,[k*.056,-.061,0],[.029,.047,.016],.004)
    m.block(green,[k*.056,-.061,.011],[.023,.038,.005])
  }
  m.at([0,-.063,.027],[0,0,pi/2],()=>{
    m.turn(ink,zero,[[-.151,.018],[-.12,.017],[-.117,.012],[-.04,.012]])
    for(const t of [.046,.101,.121,.15]) m.hoop(gilt,[0,-t,0],t>.11?.018:.013,.003)
  })
}

export function book(m: Workshop, p=green, open=false) {
  const sides = open ? signs : [1]
  for(const k of sides) m.at([open?k*.094:0,0,0],[0,0,open?k*.11:0],()=>{
    m.block(p,[0,.005,0],[.191,.01,.252],.002)
    m.block(ivory,[0,.024,0],[.18,.03,.24],.004)
    for (let i=0;i<5;i++) m.block(tone(ivory,.52+.042*i),[0,.0115+i*.005,0],[.181,.001,.241])
    if(open) {
      for(let i=0;i<19;i++) m.block(ink,[0,.0392,-.092+i*.01],[.114+.025*sin(i*5.6),.0005,i?.0013:.004])
      m.block(copper,[.036*k,.04,.051],[.008,.001,.207])
    } else {
      m.block(p,[0,.043,0],[.191,.008,.252],.002)
      m.outline(gilt,[0,.047,0],oval(.169,.23,.01),.001)
      m.hoop(gilt,[0,.047,0],.044,.0018)
      m.rod(p,[-.09,.021,-.126],[-.09,.021,.126],.024)
      for (const z of [-.1,-.083,.083,.1]) m.rod(brass,[-.09,.021,z],[-.09,.021,z+.007],.025)
    }
  })
}

export function trunk(m: Workshop, cargo=false, treasure=false) {
  const wood = cargo ? oak : leather
  m.block(wood,[0,.253,0],[.844,.49,.55],.021,.032)
  for(const k of signs) {
    for (const j of signs) {
      m.block(walnut,[k*.382,.252,j*.268],[.067,.5,.061],.009)
      for(const y of [.053,.447]) {
        m.block(cargo?iron:brass,[k*.38,y,j*.272],[.101,.072,.061],.018)
        for(const x of [-.023,.023]) m.bead(gilt,[k*.38+x,y,.304*j],.007)
      }
      if (cargo) m.at([0,.26,j*.289],[0,0,.46*k],()=>m.block(rosewood,zero,[.84,.061,.023],.003))
    }
    for(let i=0;i<7;i++) m.block(cargo?sable:brass,[0,.068+i*.06,k*.276],[.71,.003,.006])
    m.outline(bronze,[0,.254+k*.209,0],oval(.873,.586,.028),.009)
    if(!cargo) {
      m.block(sable,[k*.253,.26,0],[.059,.506,.562],.004)
      for(const x of [-.022,.022]) for(let i=0;i<17;i++) m.bead(ivory,[k*.253+x,.029+i*.027,.282],.002)
      m.at([k*.253,.345,.287],front,()=>m.outline(gilt,zero,oval(.076,.064,.01),.0045))
    }
  }
  if(!cargo) {
    m.block(brass,[0,.34,.283],[.102,.074,.017],.008)
    stud(m,ebony,[0,.347,.299],.009)
    m.tube(sable,[[-.106,.25,.286],[-.066,.203,.334],[.066,.203,.334],[.106,.25,.286]],.012,11,16)
  }
  if(treasure) for(let j=0;j<3;j++)for(let i=-2;i<=2;i++) for(const z of signs) {
    m.block((i+j)%4===0?silver:gilt,[i*.127,.525+j*.05,z*.11],[.115,.049,.194],.008)
    m.hoop(brass,[i*.127,.549+j*.05,z*.11],.019,.0018)
  }
}

export function barrel(m: Workshop) {
  const profile = [[0,.286],[.106,.312],[.41,.346],[.685,.311],[.82,.286]]
  radial(24,(a,i)=>{
    m.patch(tone(oak,.81+.17*sin(i*7)),4,4,(u,v,_j,k)=>{
      const r = profile[k][1], t = a+u*.257
      return [r*sin(t),profile[k][0],r*cos(t),.71+.23*sin(pi*u),.33*t,v]
    })
  })
  for (const [y,r] of profile) {
    m.hoop(iron,[0,y,0],r,.012,44,7)
    m.hoop(steel,[0,y+.011,0],r+.001,.004,44,6)
  }
  m.disc(walnut,[0,.802,0],.29,.021,44)
  for(let i=-3;i<=3;i++) m.block(sable,[i*.071,.813,0],[.004,.003,2*Math.sqrt(.284**2-(i*.071)**2)])
  m.disc(brass,[.129,.814,.096],.034,.019)
}

export function coil(m: Workshop, r=.35, turns=5) {
  m.tube(rope, sequence(60*turns+1,i=>{
    const a = tau*i/60, l = r*(.31+.69*i/(60*turns))
    return [l*cos(a),.019+.004*sin(4*a),l*sin(a)]
  }), r*.061,10,0,false,.076)
}

export function stanchion(m: Workshop, x: number, z: number, h=1) {
  m.turn(iron,[x,0,z],[[0,.105],[.043,.11],[.07,.065],[.129,.044],[h-.14,.028],[h-.029,.038],[h,.029]],24)
  for (const [y,r] of [[.06,.073],[.127,.045],[h-.12,.032],[h-.042,.039]]) m.hoop(brass,[x,y,z],r,.006,22)
  radial(4,a=>screw(m,[x+.08*sin(a),.048,z+.08*cos(a)],.011))
}

export function rail(wood=false) {
  return form(wood?'Mahogany bulwark':'Stanchion and double cable',m=>{
    stanchion(m,-.75,0)
    m.bead(brass,[-.75,1,0],.048,18,8)
    if (wood) {
      m.block(walnut,[0,.99,0],[1.501,.092,.146],.012)
      m.block(rosewood,[0,.089,0],[1.504,.137,.126],.008)
      for (let i=1;i<=7;i++) {
        const x=-.75+i*.1875
        m.turn(oak,[x,0,0],[[.13,.049],[.175,.05],[.184,.043],[.31,.027],[.442,.042],[.547,.028],
          [.56,.041],[.595,.045],[.63,.038],[.65,.029],[.899,.048],[.95,.046]],15)
        for(const y of [.189,.564,.624,.895]) m.hoop(brass,[x,y,0],.041,.003)
      }
    } else for(const y of [.39,.706,1]) {
      m.tube(y===1?steel:rope,sequence(46,i=>[-.75+i/30,y-(y===1?0:.084)*sin(pi*i/45),0]),
        y===1?.024:.015,10,0,false,y===1?0:.107)
      m.bead(brass,[-.75,y,0],.037,13,6)
    }
  })
}

export function lantern(m: Workshop) {
  m.turn(brass,zero,[[-.22,.065],[-.195,.107],[-.166,.108],[-.144,.088],[-.105,.104]],32)
  m.turn(copper,zero,[[.095,.107],[.141,.14],[.147,.136],[.156,.093],[.216,.054],[.233,.034]],40)
  m.bead(pane,zero,[.115,.157,.115],36,17)
  for(const y of [-.125,.115]) m.hoop(gilt,[0,y,0],.116,.006,40,7)
  radial(8,a=>m.at(zero,[0,a,0],()=>{
    m.tube(iron,[[0,-.167,.086],[0,0,.125],[0,.13,.112]],.005,7,9)
    screw(m,[0,.157,.097],.008)
  }))
  ring(m,bronze,[0,.27,0],.051,.009)
}

export function globe(parent: Object3D, x: number, y: number, z: number, color: number) {
  put(parent,form('Caged lantern',lantern),x,y,z)
  ball(parent,lit(color,2.67),.087,.126,.087,x,y,z)
  spark(parent,x,y,z,color,1.07,.32)
}

export function keyLight(s: Stage, label: string, hanging=false, blue=false) {
  // A high rail light keeps the beam through the tallest sailor on the
  // metal deck, instead of overshooting the gunwale into open water.
  const [x,y,z] = hanging ? [-.68,2.81,1.23] : [-2.72,3.73,.923]
  const color = blue ? 0x9eefff : 0xffdb9c
  const bracket = form(hanging?'Scrolled ceiling drop':'Rail of the boat lantern',m=>{
    if (hanging) {
      m.turn(rosewood,zero,[[.312,.025],[.397,.041],[.51,.051],[.594,.173],[.65,.21],[.72,.185]],36)
      for (const k of signs) garland(m,[0,.515,.05*k],.54,brass)
      m.hoop(gilt,[0,.61,0],.19,.019,44)
      shell(m,[0,.392,.051],.117,copper)
    } else {
      stanchion(m,0,0,y-.2)
      for(const a of signs) m.tube(brass,[[0,y-.67,0],[a*.176,y-.47,0],[a*.168,y-.311,0],[0,y-.219,0]],.015,10,22)
    }
  })
  if (hanging) fixture(s,bracket,x,y,z)
  else fixture(s,bracket,x,0,z,0,.36,.3)
  globe(s.fixed,x,y,z,color)
  s.practical(label,{at:[x,y,z],aim:[0,.82,-.63],near:.37,color,intensity:hanging?23:74,range:14,angle:1.28})
}
