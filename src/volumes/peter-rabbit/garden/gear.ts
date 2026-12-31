import { paint, tone } from '../../../furniture/finishes'
import { radial, sequence, signs, tau } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import type { Stage } from '../../../world/stage'
import { contact, half } from '../../../world/workshop'
import { ash, brass, draw, frame, impressions, iron, joint, lake, oak, origin } from '../wood/ink'

const { cos, sin } = Math
const chalk = paint('veneer',0xeee3c6), pine = paint('veneer',0xc09467)
const zinc = paint('metal',0x8c8779), glass = paint('glass',0xb8d3d2)

export const spade = { x: -7.68, z: -10.7, handle: 1.49, yaw: .236 }
export const barrow = { x: 0, z: 3.95, floor: .692, lip: 1.201 }

function screw(m: Detail, x:number, y:number, z:number, r:number) {
  m.bead(iron,[x,y,z],[r,r,.43*r],13,7)
  m.rod(zinc,[x-.61*r,y-.25*r,z+r*.43],[x+.61*r,y+.25*r,z+r*.43],.095*r)
}

/** The robin lands on the same turned grip from either side of the row.
 * The blade bows into the earth; polished edges step back into a socket. */
export function spadeHandle(s:Stage) {
  const {x,z,handle:y} = spade
  const perch = draw(s.fixed,'D-handled spade',m=>{
    m.patch(zinc,38,27,(u,v)=>{
      const t = u*2-1, b = t*t
      return [t*(.224-.038*v),-.29+.466*v+.11*b*(1-v),.045*b+.049*v*v,1-.36*v+.27*b]
    })
    m.rod(iron,[-.19,.162,.095],[.19,.162,.095],.021,.021,19)
    m.turn(ash,origin,[[.158,.043],[.338,.049],[.799,.046],[1.096,.052],[1.16,.069],[1.184,.061]],38)
    m.turn(iron,origin,[[.051,.079],[.103,.091],[.132,.061],[.268,.057],[.319,.057]],34)
    for (const h of [.199,.293,1.134]) m.hoop(brass,[0,h,0],h>1 ? .066 : .055,.004,32,7)
    for (const k of signs) {
      m.tube(pine,[[0,1.145,0],[k*.118,1.236,0],[k*.159,1.422,0],[k*.14,1.443,0]],
        [.061,.037,.041,.031],18,25)
      screw(m,k*.157,1.417,.038,.014)
    }
    m.at([0,y-.046,0],[0,0,half],()=>{
      m.turn(ash,origin,[[-.174,.048],[-.154,.051],[-.105,.041],[-.029,.046],[.092,.044],
        [.145,.038],[.162,.046],[.176,.047]],36)
      for (let i=0;i<13;i++) {
        const t = tau*i/13
        m.tube(oak,sequence(15,j=>[(.045+.002*cos(j))*cos(t),-.14+j*.02,.044*sin(t)]),.0009,5)
      }
    })
  },[x,0,z],spade.yaw)
  perch.name='The robin’s perch'
  s.block(x,z,.34,.23)
}

/** Individual cloches on the hotbed. One sash remains propped open:
 * the triangular cheek is real, with no invisible wall above it. */
export function cucumberFrame(s: Stage) {
  const root = joint(s.fixed,'Cucumber frame',[-13.5,0,-6.65])
  const slope = .173
  draw(root,'Chalked boards and corner keys',m=>{
    for (const k of signs) {
      const count = k>0 ? 4 : 6
      for (let i=0;i<count;i++) {
        const y = .113+i*.216
        m.block(tone(chalk,.91+.06*cos(9*i)),[0,y,1.224*k],[4.413,.212,.115],.012)
        for (const x of [-2.04,-.685,.685,2.04]) screw(m,x,y,1.281*k,.016)
      }
      for (let i=0;i<4;i++) m.block(chalk,[k*2.136,.113+i*.216,0],[.111,.211,2.34],.012)
      m.at([k*2.139,.849,0],[0,half,0],()=>{
        for (const side of signs) m.patch(chalk,8,2,(u,v)=>{
          const a = side>0 ? u : 1-u
          return [(a-.5)*2.37,(.031+a*.413)*v,.056*side]
        })
      })
      for (const j of signs) {
        m.block(ash,[2.061*k,.665,1.116*j],[.136,1.33,.141],.012)
        m.block(chalk,[2.226*k,.407,1.155*j],[.063,.803,.159],.011)
        for (const y of [.107,.732]) m.bead(iron,[2.261*k,y,j*1.154],.019,13,5)
      }
      m.at([2.17*k,1.108,0],[slope,0,0],()=>m.block(chalk,origin,[.17,.067,2.621],.011))
    }
    for (const x of [-.727,.727]) m.at([x,1.116,0],[slope,0,0],()=>m.block(ash,origin,[.123,.069,2.616],.011))
    for (const x of [-1.452,0,1.452]) {
      m.block(iron,[x,.791,1.307],[.228,.073,.01],.003)
      for (const k of signs) screw(m,x+.084*k,.791,1.318,.011)
    }
  })
  const raised = slope-.41
  impressions(root,'Crown glass, six lights to the sash',m=>{
    for (const side of signs) {
      m.block(chalk,[side*.672,0,0],[.094,.088,2.666],.009)
      for (const i of signs) screw(m,side*.67,.027,i*1.323,.014)
      m.block(chalk,[0,0,side*1.266],[1.304,.098,.115],.012)
      m.block(ash,[0,-.009,side*.41],[1.32,.069,.041],.006)
      for (const z of [-.813,0,.813]) {
        m.block(glass,[.321*side,.012,z],[.622,.013,.809])
        m.block(chalk,[.321*side,.006,z+.391],[.63,.064,.023],.004)
      }
      m.block(iron,[side*.497,.058,-1.277],[.103,.03,.188],.006)
      m.rod(brass,[side*.497-.071,.056,-1.326],[side*.497+.071,.056,-1.326],.023,.023,18)
    }
    m.block(chalk,origin,[.052,.078,2.535],.009)
    m.tube(zinc,[[-.118,.043,1.279],[-.104,.104,1.279],[0,.119,1.279],[.104,.104,1.279],[.118,.043,1.279]],.013,9,21)
  },[-1.454,0,1.454].map((x,i)=>{
    const angle = i===1 ? raised : slope
    return frame([x,1.413-1.311*sin(angle),1.311*cos(angle)-1.28],[angle,0,0])
  }))
  draw(root,'Two sash props',m=>{
    for(const k of signs) m.beam(oak,[k*.63,.914,1.02],[k*.634,1.951,.913],.065,.044,.009)
  })
  s.block(-13.5,-6.65,4.51,2.64)
  contact(root,0,0,0,5.9,3.74)
}

function wheel(m: Detail) {
  // Axle along X. The felloe is cut from a ring of ash, not a disk.
  m.at(origin,[0,0,half],()=>{
    m.turn(oak,origin,[[-.049,.319],[-.049,.397],[-.043,.407],[.042,.407],[.049,.398],
      [.049,.319],[.043,.313],[-.042,.313],[-.049,.319]],84,1,false)
    m.turn(iron,origin,[[-.054,.398],[-.054,.424],[-.048,.432],[.048,.432],[.054,.424],
      [.054,.398]],94,1,false)
    m.turn(ash,origin,[[-.124,.055],[-.109,.083],[-.076,.101],[-.049,.123],
      [.049,.123],[.076,.101],[.109,.083],[.124,.055]],39)
    for (const k of signs) {
      m.hoop(zinc,[0,k*.076,0],.103,.009,42,9)
      m.hoop(pine,[0,k*.052,0],.345,.011,68,8)
    }
    radial(14,a=>m.at(origin,[0,a,0],()=>{
      m.rod(ash,[0,0,.111],[0,0,.341],.028,.016,18)
      m.rod(oak,[0,0,.119],[0,0,.147],.031,.027,18)
      m.rod(oak,[0,0,.315],[0,0,.293],.022,.017,15)
      for (const k of signs) m.bead(brass,[0,k*.054,.378],.014,13,7)
    }))
    radial(32,a=>m.at(origin,[0,a,0],()=>{
      m.rod(zinc,[0,-.034,.433],[0,.034,.433],.0018)
    }))
  })
}

/** The tray, wheel and feet share a chassis. The two handles, the low
 * rear lip and the inside of the tray are all steps in Peter's ascent. */
export function wheelbarrow(s:Stage) {
  const {x,z,floor,lip}=barrow
  const axle = joint(s.live,'Barrow · axle',[x,.432,z-1.103])
  const tyre = draw(axle,'Barrow · iron tyre and ash spokes',wheel)
  const horse = joint(axle,'Barrow · rocker')
  const tray = draw(horse,'Barrow · open tray',m=>{
    m.rod(iron,[-.317,.432,-1.103],[.317,.432,-1.103],.048,.048,30)
    for (const d of [-.27,.18,.48]) m.block(oak,[0,.59,d],[.883,.098,.108],.01)
    for (const k of signs) {
      const x = k*.372
      m.beam(oak,[k*.213,.394,-1.326],[k*.526,.684,1.922],.122,.142,.015)
      m.beam(ash,[k*.515,.666,1.738],[k*.566,.744,2.193],.092,.094,.02)
      m.beam(pine,[x,.023,.583],[x,.63,.431],.115,.122,.015)
      m.block(iron,[x,.05,.576],[.127,.078,.133],.012)
      m.beam(iron,[x,.102,.574],[x,.57,-.211],.031,.063,.007)
      m.block(iron,[k*.252,.43,-1.112],[.063,.149,.267],.021)
      m.bead(brass,[k*.321,.432,-1.103],[.012,.064,.062],16,9)
      // A slightly splayed side, three planks deep, falls towards the handles.
      for (let j=0;j<3;j++) {
        const dy=(j+.5)/3
        m.beam(j===1?tone(pine,.88):pine,[k*(.459+dy*.18),floor-.021+dy*.528,-.86-.135*dy],
          [k*(.459+dy*.18),floor-.021+dy*.373,.74+dy*.089],.092,.158,.011)
      }
      for (const dz of [-.699,.67]) {
        const h = dz>0 ? 1.041 : lip
        m.beam(iron,[k*.491,.565,dz],[k*.692,h,dz],.049,.081,.011)
        for (let i=0;i<3;i++) m.bead(zinc,[k*(.561+i*.063),.727+i*(h-.79)/2,dz],[.008,.019,.019],11,6)
      }
      m.beam(ash,[k*.649,lip,-1.01],[k*.649,1.067,.847],.113,.063,.012)
    }
    for (let i=-2;i<=2;i++) m.block(i%2?pine:ash,[i*.177,floor-.033,-.06],[.173,.066,1.665],.006)
    for (let j=0;j<4;j++) {
      const y=floor+.064+j*.128
      m.block(tone(ash,.82+.06*j),[0,y,-.86-.038*j],[.919+.097*j,.124,.116],.01)
      for (const k of signs) screw(m,(.336+j*.049)*k,y,-.802-.038*j,.021)
    }
    m.block(ash,[0,lip,-.987],[1.36,.069,.141],.015)
    m.block(lake,[0,floor+.078,.714],[.948,.192,.077],.012)
    // The broken straw from the last load still lies on the floor.
    for (let j=0;j<108;j++) {
      const a = j*2.4, x=.34*sin(a), z=.62*cos(2.8*j)
      m.rod(j%4?pine:ash,[x,floor+.005,z],[x+.091*cos(j),floor+.009,z+.084*sin(j)],.0026,.001)
    }
  },[0,-.432,1.103])
  const foot = joint(tray,'Barrow · floor',[0,floor,0])
  const blocks = [[0,-1.06,.66,.94],[0,-.035,1.41,1.82],[-.506,1.495,.21,1.39],[.506,1.495,.21,1.39]]
  for (const [dx,dz,w,d] of blocks) s.block(x+dx,z+dz,w,d)
  const rects = s.walls.slice(-blocks.length)
  contact(s.fixed,x,0,z,2.47,4.88)
  return {
    foot,
    rock(weight:number) {
      const shift = .061*weight
      axle.position.z = z-1.103-shift
      tyre.rotation.x = -shift/.432
      horse.rotation.x = -.027*weight
      blocks.forEach(([,dz,,d],i)=>{
        rects[i][2] = z+dz-d/2-shift
        rects[i][3] = z+dz+d/2-shift
      })
    },
  }
}
