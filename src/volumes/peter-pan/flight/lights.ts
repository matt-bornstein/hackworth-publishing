import { brass, bronze, gilt, tone } from '../../../furniture/finishes'
import { leaf, screw } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { scroll } from '../../../world/grounds/forge'
import type { Stage } from '../../../world/stage'
import { contact, group, spark } from '../../../world/workshop'
import type { Air } from './air'
import { bark, copper, dye, flint, frame, glass, glow, hemp, iron, make, origin, station } from './studio'

const { sin,cos } = Math

// The mantles, including the ones visible far below the leads, are
// enclosed in real openwork and crown glass, not painted into a glow.
export function gas(m: Workshop) {
  m.turn(iron,origin,[[-.36,.061],[-.338,.098],[-.322,.1],[-.31,.081],[-.288,.072],
    [-.255,.142],[-.249,.162],[-.206,.175],[-.188,.159]],36)
  m.turn(brass,origin,[[-.19,.092],[-.136,.083],[-.118,.044],[-.101,.052],[-.094,.049]],32)
  m.turn(tone(glow,6),origin,[[-.096,.05],[-.071,.061],[.074,.058],[.113,.043],[.14,.011]],28)
  radial(8,a=>m.at(origin,[0,a,0],()=>{
    m.rod(iron,[0,-.2,.16],[0,.25,.235],.009,.013,12)
    m.bead(gilt,[0,.214,.23],.017,12,7)
    m.at(origin,[0,pi/8,0],()=>{
      m.patch(glass,8,4,(u,v)=>{
        const r = .16+.074*v
        return [(u-.5)*r*.765,-.19+.431*v,.924*r+.007*sin(pi*u)*sin(pi*v)]
      })
      for (const k of signs) {
        m.tube(bronze,[[.079*k,.21,.217],[.053*k,.166,.211],[0,.143,.207]],.004,7,9)
      }
      m.bead(gilt,[0,.137,.209],[.009,.016,.009],10)
    })
    m.tube(gilt,[[0,.235,.24],[0,.261,.245],[0,.29,.187],[0,.371,.096]],.005,8,12)
    m.block(iron,[0,.39,.075],[.021,.086,.014],.003)
  }))
  m.turn(copper,origin,[[.231,.237],[.246,.258],[.268,.25],[.279,.207],[.316,.158],[.331,.121],[.368,.092]],8)
  m.turn(brass,origin,[[.347,.105],[.358,.111],[.369,.093],[.372,.046],[.417,.045],[.422,.112],
    [.441,.109],[.478,.036],[.49,.022],[.519,.041],[.55,.021],[.599,0]],32)
}

function ironStandard(m: Workshop, h: number) {
  m.turn(iron,origin,[[0,.219],[.042,.23],[.079,.23],[.094,.21],[.114,.21],[.137,.168],
    [.18,.157],[.183,.14],[.23,.119],[.586,.108],[.63,.142],[.66,.119],[.702,.115],
    [.743,.079],[h-.43,.054],[h-.407,.077],[h-.361,.078],[h-.344,.056]],40)
  radial(6,a=>screw(m,[.182*sin(a),.139,.182*cos(a)],.017,brass))
  m.flutes(bronze,origin,16,[[.231,.122,0],[.269,.128,.013],[.532,.119,.013],[.587,.111,0]],.08)
  for (const [y,r] of [[.09,.217],[.237,.125],[.591,.119],[.658,.127],[.744,.078],[h-.39,.078]]) {
    m.hoop(brass,[0,y,0],r,.009,42,9)
  }
  radial(10,a=>m.at(origin,[0,a,0],()=>{
    m.rod(copper,[0,.801,.077],[0,h-.446,.055],.006,.004,10)
    leaf(m,gilt,[0,.68,.103],.173,.021)
  }))
  radial(4,a=>m.at(origin,[0,a,0],()=>{
    scroll(m,iron,[[.033,h-.69],[.086,h-.661],[.152,h-.552],[.235,h-.498],
      [.274,h-.54],[.23,h-.594],[.193,h-.546],[.219,h-.533]],0,.021,.033)
    m.tube(brass,[[.083,h-.393,0],[.132,h-.458,0],[.204,h-.507,0]],.009)
  }))
  m.at([0,h,0],origin,()=>gas(m))
}

function hurricane(m: Workshop, h: number) {
  m.turn(flint,origin,[[0,.36],[.073,.363],[.096,.334],[.173,.313],[.219,.263],
    [h-.617,.181],[h-.6,.239],[h-.56,.263],[h-.46,.263],[h-.427,.228]],12)
  for (const y of [.24,.62,1.01,1.39,1.76,2.13]) {
    m.hoop(iron,[0,y,0],.267-.037*y,.016,12,8)
  }
  m.turn(copper,[0,h,0],[[-.444,.243],[-.417,.256],[-.396,.262],[-.36,.207],[-.337,.192],
    [-.306,.253],[-.27,.248],[-.217,.226],[-.199,.24]],48)
  m.turn(tone(glow,4.3),[0,h,0],[[-.203,.13],[-.152,.15],[.116,.123],[.202,.084]],32)
  // Saw-tooth section, not a flat cylinder with stripes on it.
  for (let i=-6;i<=6;i++) {
    const r = .214-.024*(i/6)**2
    m.turn(glass,[0,h+i*.035,0],[[-.0175,r-.016],[-.012,r],[.011,r],[.0175,r-.014]],48,1,false)
  }
  radial(8,a=>m.at([0,h,0],[0,a,0],()=>{
    m.rod(brass,[0,-.269,.236],[0,.231,.236],.014)
    m.hoop(bronze,[0,.249,.233],.036,.009)
    for (const dy of [-.16,0,.16]) m.bead(gilt,[0,dy,.249],.011,10)
    m.block(iron,[0,.351,.107],[.019,.092,.016],.004)
    m.at([0,-.246,.241],front,()=>screw(m,origin,.021))
  }))
  for (const y of [-.179,.19]) m.hoop(brass,[0,h+y,0],.24,.01,44,8)
  m.turn(copper,[0,h,0],[[.219,.261],[.233,.279],[.254,.273],[.26,.218],
    [.312,.14],[.322,.138],[.338,.074],[.384,.076],[.387,.137],[.412,.116],[.454,.054],[.46,.031]],48)
  m.at([0,h+.508,0],front,()=>m.hoop(bronze,origin,.057,.013,36,10))
}

export function beacon(s: Stage, at: P, maritime: boolean) {
  const [x,y,z] = at, name = maritime?'The keeper’s hurricane lantern':'Gaslight on the leads'
  const g = station(s.fixed,name,x,z)
  const w = maritime?.76:.61
  make(g,name,m=>(maritime?hurricane:ironStandard)(m,y))
  contact(g,0,0,0,w*1.64,w*1.64)
  s.block(x,z,w,w)
  spark(s.live,x,y,z,0xffbe62,1.91,.6)
  // An exposed standard lights the path behind it as well as the
  // players in front. The cube's near faces clear its own metalwork.
  return s.practical(name,{at,color:maritime?0xffd691:0xffbf73,intensity:23,range:12,near:.33})
}

export function watchFire(s: Stage, air: Air) {
  const x = -4.9, z = 2.9, y = 2.55
  const name = 'Fire basket · the headland watch'
  const g = station(s.fixed,name,x,z)
  make(g,'Split fork bound in tarred cord',m=>{
    radial(3,a=>m.at(origin,[0,a,0],()=>{
      const pole = (t: number): P => [0,2.32*t,.193+.39*(1-t)**3-.11*sin(pi*t)]
      m.tube(bark,sequence(14,i=>pole(i/13)),[.075,.071,.037,.055],13)
      for (let j=0;j<8;j++) {
        m.tube(hemp,sequence(29,i=>{
          const angle = tau*i/28
          const [,h,r] = pole(.136)
          return [.074*sin(angle),h+.014*j,r-.092*j/8+.074*cos(angle)]
        }),.009,7)
      }
      m.tube(iron,[[0,2.1,.162],[0,2.18,.222],[0,2.36,.336],[0,2.401,.341]],.019,10,18)
    }))
    m.tube(hemp,sequence(520,i=>{
      const a = 11*tau*i/519
      return [.137*sin(a),1.07+.018*a/tau,.137*cos(a)]
    }),.011,12,0,false,.146)
    m.turn(iron,origin,[[2.171,.142],[2.23,.207],[2.274,.284],[2.293,.306],[2.305,.267],[2.286,.032]],40)
    radial(18,a=>m.rod(iron,[.245*sin(a),2.253,.245*cos(a)],[.343*sin(a),2.446,.343*cos(a)],.009))
    for (const [r,h] of [[.291,2.31],[.343,2.442]]) m.hoop(bronze,[0,h,0],r,.014,42,9)
    for (let i=0;i<31;i++) {
      const r = .228*Math.sqrt(i/30), a = 2.4*i
      m.bead(i%3?dye(glow,0xf16626):tone(bark,.3),[r*sin(a),2.326+.035*sin(i),r*cos(a)],[.072,.07,.079],12,7)
    }
  })
  const flames = group(s.live,x,y-.19,z)
  make(flames,'Hot tongues cupped in the wind',m=>{
    for (let i=0;i<14;i++) {
      const a = i*2.4, r = .186*Math.sqrt(i/13), h = .49-r+.061*cos(i*23)
      m.patch(tone(dye(glow,i%4?0xff7f1e:0xffca51),4),14,12,(u,v)=>{
        const d = (.073+.011*sin(i))*(1-v*v)
        return [r*sin(a)+d*sin(tau*u)+v*v*.118,v*h,r*cos(a)+d*cos(tau*u)+.034*sin(v*6+i),1.31-.92*v]
      },true)
    }
  },[frame(0)])
  s.block(x,z,1.34,1.34)
  const halo = spark(s.live,x,y,z,0xff8735,2.3,.54)
  const light = s.practical(name,{at:[x,y,z],color:0xffac55,intensity:24,range:11,near:.39})
  air.smoke([x+.05,2.71,z],2.08)
  s.script!.details.push(t=>{
    const heat = .89+.08*sin(t*8.3)+.07*sin(t*17)
    flames.scale.set(1,heat,1)
    flames.rotation.z = -.181-.13*sin(5.7*t)
    halo.scale.setScalar(2.39*heat)
    light.intensity = 22*heat
  })
}
