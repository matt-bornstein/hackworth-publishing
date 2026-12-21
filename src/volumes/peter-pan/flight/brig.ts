import { Vector3 } from 'three'
import { brass, bronze, gilt, tone } from '../../../furniture/finishes'
import { garland, leaf, screw } from '../../../furniture/ornament'
import { front, mix, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, half, spark } from '../../../world/workshop'
import type { Visit } from '../story'
import { at, ease, phase } from '../time'
import { flightMarks } from './marks'
import { pennant } from './sea'
import { cask, coil } from './seamanship'
import { canvas, copper, dye, frame, glass, glow, hemp, iron, make, oak, origin, panel, plank } from './studio'

const { sin,cos,atan2,hypot } = Math
const pitch = dye(plank,0x423838), oxblood = dye(oak,0xa94b35), shroud = dye(hemp,0x483d32)
const deck = flightMarks.gunner[1], cx = 7, cz = -25

// From the cliff the vessel is read by her profile: two raking masts,
// oxblood sheer, weed at the waterline, blunt stern and one green eye.
// Keep the waist level for the two watch stations and the gun trucks.
function side(k: number,t: number,h: number,lap=0): P {
  const beam = t<.42?4.28-4.137*((.42-t)/.42)**2.4:t>.77?4.28-1.046*((t-.77)/.23)**2.1:4.28
  const end = (2*t-1)**6
  const rise = end*(t<.5?.931:.534)*h
  return [21.54*(t-.5)-1.68*(1-h)*(2*t-1)**5,-4.89*(1-h)+rise,
    k*(.039+beam*(1-(1-h)**4.06)+.16*sin(pi*h)+lap)]
}

function hull(m: Workshop) {
  for (const k of signs) {
    for (let j=0;j<18;j++) {
      const wood = j<5?copper:j===14?oxblood:j===12 || j===16?pitch:tone(plank,.242+.089*cos(j*4))
      m.patch(wood,81,4,(u,v)=>[...side(k,u,(j+v)/18,.032-.026*v),.62+.38*v,u*22,(j+v)*.291],false,k<0)
      if (j<4) continue
      m.tube(pitch,sequence(72,i=>side(k,i/71,j/18,.029)),.016,6)
    }
    for (const [h,r,p] of [[.747,.086,pitch],[.81,.024,brass],[.922,.079,oxblood],[.956,.018,gilt]] as const) {
      m.tube(p,sequence(69,i=>side(k,i/68,h,.057)),r,10)
    }
    for (let j=0;j<82;j++) {
      const t = (j+.5)/82
      for (const v of [.751,.924]) m.bead(bronze,side(k,t,v,.143),.029)
      const [x,y,z] = side(k,t,.326,.043)
      m.tube(tone(copper,.48),[[x,y,z],[x+.058,y-.147,z+.07*k],
        [x+.126,y-.391-.134*cos(j*7),z+.12*k]],[.021,.016,.003],6,8)
    }
    // Lower the port sill at the gun and leave a clear field of fire.
    const post = (t: number,h: number): P=>{
      const [x,y,z] = side(k,t,1)
      return [x,y+h,z]
    }
    for (const [a,b] of k>0?[[0,.334],[.456,1]]:[[0,1]]) {
      const n = Math.ceil((b-a)*84)
      for (const [h,r] of [[.108,.109],[.32,.117],[.93,.087]]) {
        m.tube(h<.29?pitch:oxblood,sequence(n+1,j=>post(mix(a,b,j/n),h)),r,9)
      }
      for (let j=0;j<=n;j++) {
        const t = mix(a,b,j/n)
        m.rod(oak,post(t,.296),post(t,.924),j%4?.028:.068)
        m.bead(bronze,post(t,.733),.049)
      }
    }
    for (let i=0;i<8;i++) {
      const u = .131+i*.107
      const [x,y,z] = side(k,u,.644,.127)
      m.at([x,y,z],[0,k<0?pi:0,0],()=>{
        m.block(oxblood,origin,[.909,.749,.171],.024)
        m.block(pitch,[0,0,.084],[.78,.612,.053],.011)
        m.at([0,0,.147],front,()=>{
          m.turn(iron,origin,[[0,.193],[.271,.166],[.306,.214],[.354,.21],[.369,.154],[.341,.107],[.072,.106]],22,1,false)
        })
      })
    }
    m.patch(pitch,8,16,(u,v)=>side(2*u-1,k>0?1:0,v),false,k>0)
  }
  for (let j=0;j<31;j++) {
    m.patch(tone(plank,.741+.241*cos(j)),77,3,(u,v)=>{
      const t = 2*(j+v)/31-1
      return [...side(t,u,1,-.04),.723+.27*sin(pi*v),21.54*u,t*4.27]
    },false,true)
  }
  m.block(oxblood,[8.157,1.061,0],[4.26,2.087,5.756],.037)
  m.block(pitch,[8.131,2.151,0],[4.672,.199,6.093],.087)
  for (const k of signs) {
    m.at([8.077,1.38,k*2.901],[0,k<0?pi:0,0],()=>{
      for (let j=-2;j<=2;j++) {
        const x = j*.746
        m.block(pitch,[x,0,0],[.661,.779,.127],.026)
        m.block(glass,[x,0,.062],[.586,.717,.038])
        for (const h of signs) {
          m.block(brass,[x+.31*h,0,.113],[.023,.773,.041])
          m.block(brass,[x,.373*h,.098],[.653,.027,.032])
        }
        m.block(copper,[x,0,.104],[.024,.749,.038])
      }
      garland(m,[0,.427,.176],2.172,gilt)
    })
  }
  panel(m,oxblood,[[-10.965,1.62],[-10.731,-1.638],[-9.38,-.706],[-10.66,1.383]],-.161,.161)
  m.rod(oak,[-9.02,.284,0],[-14.27,2.585,0],.19,.086,16)
  for (const k of signs) {
    m.tube(shroud,[[-13.521,2.266,0],[-11.411,.138,k*.366],[-9.72,-1.626,k*1.239]],.029,8,18)
  }
}

function yard(m: Workshop, w: number, drop: number) {
  m.rod(oak,[0,0,-w],[0,0,w],.094,.094,12)
  // The upper cloth is still bunched on its spar; scallops hang
  // between the gaskets while the lowest courses have taken the air.
  const cloth = (u: number,v: number): P=>{
    const belly = sin(pi*v)
    const gather = sin(tau*u*6)**2
    return [-.128-drop*.19*belly+.058*sin(59*u+.41*v),-.096-drop*v-.204*gather*v-.217*sin(pi*u)*v,
      w*(2*u-1)*(1-.14*v)]
  }
  for (let j=0;j<12;j++) {
    m.patch(tone(canvas,.56+.146*sin(12.47*j)),8,12,(u,v)=>{
      const t = (u+j)/12
      return [...cloth(t,v),.87+.13*sin(pi*u),t*w*2,drop*v]
    })
    m.tube(hemp,sequence(13,i=>cloth(j/12,i/12)),.011,6)
  }
  m.tube(shroud,sequence(79,i=>cloth(i/78,1)),.021,7)
  for (const k of signs) {
    m.rod(shroud,[0,0,w*k],[0,w*.371,0],.021)
    m.tube(hemp,[[.017,-.09,w*k],[.024,-.627,w*.806*k],[.039,-.812,w*.46*k],[0,-.399,0]],.018,7,21)
  }
}

function rig(m: Workshop,x: number,t: number,high: number) {
  const top = high*.51, mast = (h: number): P=>[x+.041*h,h,0]
  m.rod(oak,mast(0),mast(top+.476),.193,.148,18)
  m.rod(oak,mast(top-.809),mast(high),.136,.044,14)
  for (let j=0;j<13;j++) {
    m.disc(iron,mast(.634+j*1.038),j<8?.201:.147,.076)
  }
  m.disc(pitch,mast(top),1.014,.104)
  m.hoop(brass,mast(top+.328),.973,.031,28,8)
  radial(12,a=>m.rod(oak,[x+.041*top+.879*cos(a),top,.881*sin(a)],
    [x+.041*top+.97*cos(a),top+.344,.97*sin(a)],.036))
  for (const k of signs) {
    const [,,z] = side(k,t,1)
    const stay = (i: number,v: number): P=>[x+v*top*.041+i*(.446-.328*v),mix(.876,top,v),mix(z,.824*k,v)]
    for (let j=-2;j<3;j++) {
      m.rod(shroud,stay(j,0),stay(j,1),.024,.018,7)
      m.bead(iron,stay(j,.023),[.106,.183,.109])
      m.rod(shroud,stay(j,1),mast(high*.88),.014)
    }
    for (let j=0;j<24;j++) m.rod(shroud,stay(-2,.033+j*.04),stay(2,.033+j*.04),.014)
  }
  for (let j=0;j<3;j++) {
    const y = high*(.471+.211*j)
    m.at(mast(y),[0,.589+.173*j,.041],()=>yard(m,high*(.324-.041*j),j===0?1.82:.458))
  }
}

function longTom(m: Workshop) {
  const sight = Math.atan2(2.15-flightMarks.muzzle[1],hypot(flightMarks.muzzle[0],flightMarks.muzzle[2]))
  const casting = dye(iron,0x938e84)
  // Local origin is the centre of the open mouth at full extension.
  m.at(origin,[half-sight,0,0],()=>{
    m.turn(casting,origin,[[-3.61,.051],[-3.512,.137],[-3.369,.126],[-3.337,.241],[-3.28,.29],
      [-3.216,.314],[-3.16,.281],[-3.054,.304]],52,1,false)
    // A real recessed pan at the match's contact: 3.02 m back along
    // the bore, then .17 vertically. Leave the top of the band open.
    m.patch(casting,52,4,(u,v)=>{
      const a = (2*u-1)*(pi-.164), r = .304-.023*v
      return [r*sin(a),-3.054+.117*v,r*cos(a)]
    })
    const pan: P = [0,-3.02+.17*sin(sight),-.17*cos(sight)]
    m.at(pan,[-half,0,0],()=>{
      m.disc(bronze,[0,-.012,0],.052,.024)
      m.disc(pitch,[0,0,0],.018,.001)
      for (const k of signs) {
        m.block(brass,[k*.045,.061,0],[.009,.127,.119],.003)
        m.block(iron,[0,.061,k*.056],[.092,.128,.009],.002)
      }
    })
    m.turn(casting,origin,[[-2.937,.281],[-2.416,.256],[-2.371,.279],
      [-2.29,.279],[-2.268,.257],[-1.727,.238],[-1.692,.257],[-1.626,.256],[-1.591,.228],
      [-.411,.184],[-.293,.192],[-.138,.234],[-.063,.239],[-.017,.222],[0,.211],[0,.124,.74],
      [-.053,.111,.43],[-2.871,.111,.06],[-3.057,.059,.02],[-3.062,0,.02]],52,1,false)
    for (const [y,r] of [[-3.224,.31],[-3.051,.305],[-2.411,.266],[-1.634,.26],[-.12,.236]]) {
      m.hoop(brass,[0,y,0],r,.009,52,8)
    }
    for (const k of signs) m.at([k*.274,-2.918,0],[0,k*half,0],()=>leaf(m,bronze,origin,.312,.123,k*.051))
  })
  for (const k of signs) {
    const x = k*.437
    m.rod(iron,[k*.197,-.393,-2.811],[k*.541,-.393,-2.811],.117,.117,24)
    m.at([x,deck-flightMarks.muzzle[1],-2.89],[0,half,0],()=>{
      panel(m,oxblood,[[-.974,.293],[1.083,.293],[1.083,.749],[.847,.749],[.847,1.039],[.597,1.039],
        [.597,1.217],[.338,1.217],[.338,1.448],[-.673,1.448],[-.739,1.136],[-.962,1.107]],-.087,.087,.014)
      for (const u of [-.68,.679]) {
        m.at([u,.236,k*.147],front,()=>{
          m.disc(oak,origin,.238,.12,34)
          m.hoop(iron,origin,.217,.029,32,8)
          m.disc(iron,origin,.094,.159,19)
          radial(8,a=>screw(m,[.162*cos(a),.061,.162*sin(a)],.017))
        })
      }
    })
    m.tube(hemp,[[k*.136,-.518,-3.478],[.548*k,-.819,-3.139],[.772*k,-1.315,-2.41],
      [.906*k,-1.099,-1.71]],.038,13,92,false,.279)
  }
  for (const z of [-3.569,-2.21]) m.rod(oak,[-.65,-1.615,z],[.65,-1.615,z],.079)
  m.block(pitch,[0,-1.443,-2.818],[.873,.147,2.013],.018)
}

export function brig(s: Stage,v: Visit) {
  const g = group(s.fixed,cx,deck,cz)
  g.name = 'The Jolly Roger in Kidd’s Creek'
  make(g,'Brig · verdigris waterline and oxblood strakes',hull)
  make(g,'Two raking masts and ratlines',m=>{
    rig(m,-6.862,.1814,13.31)
    rig(m,1.224,.557,16.461)
    m.rod(shroud,[-14.217,2.572,0],[-6.327,12.734,0],.023)
    m.rod(shroud,[-6.327,12.734,0],[1.896,16.221,0],.024)
    for (const k of signs) m.rod(shroud,[1.938,16.43,0],[9.841,2.12,k*2.98],.021)
    m.patch(tone(canvas,.671),24,18,(u,v)=>[-14.017+7.819*v+u*4.61*(1-v),
      2.554+9.782*v-.56*u*(1-v),.671*sin(pi*u)*(1-v)])
  })
  make(g,'On the afterdeck · casks',cask,[frame(3.969,0,1.76),frame(4.263,0,.836),frame(3.77,0,-2.51)])
  make(g,'On the afterdeck · hawsers',coil,[frame(3.69,0,2.872),frame(-4.06,0,1.12)])
  pennant(s,[cx+1.888,deck+16.37,cz],3.048,1.47,[0x251b26,0x211d28,0x251b26],.172)
  pennant(s,[cx-6.318,deck+13.31,cz],2.138,.483,[0x91312c],.243)
  const lamp: P = [cx+4.97,deck+3.46,cz-3.873]
  make(s.fixed,'The green eye above the creek',m=>{
    m.rod(oak,[0,-3.482,0],[0,.359,0],.079)
    m.turn(copper,origin,[[-.281,.183],[-.239,.234],[-.211,.217],[.211,.217],[.234,.261],[.34,.071]],14)
    m.turn(glass,origin,[[-.193,.267],[.196,.267]],20,1,false)
    m.bead(tone(dye(glow,0x39ffb8),3),origin,[.245,.191,.245],20,12)
    for (const h of [-.178,.184]) m.hoop(brass,[0,h,0],.276,.014)
  },[frame(...lamp)])
  spark(s.live,...lamp,0x45ffb9,2.616,.64)
  s.lightAt(...lamp,0x44ffc1,6,6)

  const gun = group(s.live)
  gun.name = 'Long Tom · recoil'
  const muzzle = new Vector3(...flightMarks.muzzle)
  const yaw = atan2(-muzzle.x,-muzzle.z)
  gun.rotation.y = yaw
  make(gun,'Long Tom · open bore, breeching and axles',longTom)
  const fire = at(4,120,'tremendous crash')
  s.script!.details.push((_,line)=>{
    const p = line-v.chapter*10000
    const elapsed = v.chapter===1?-1:phase(4,p)-phase(4,fire)
    // Already out by the last of the light. The firing director owns
    // the flash and report, so do not displace the muzzle on that word.
    const run = v.chapter===1 ? 0 : ease(p,44,48.82)
    const recoil = .781*ease(elapsed,.001,.267)-.093*ease(elapsed,.284,.663)
    const travel = -1.369*(1-run)-recoil
    gun.position.copy(muzzle)
    gun.position.x += travel*sin(yaw)
    gun.position.z += travel*cos(yaw)
  })
}
