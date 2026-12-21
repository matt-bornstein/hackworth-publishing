import { Vector3 } from 'three'
import { bronze, tone } from '../../../furniture/finishes'
import { leaf, screw } from '../../../furniture/ornament'
import { front, mix, pi, radial, sequence, signs, tau, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { block, coil } from './tackle'
import { bolt, carve, clamp, dye, frame, heart, hemp, iron, joint, oak, oxblood, panel,
  plank, rust, station, tar, verdigris, zero } from './yard'

const { sin, cos, abs, sqrt } = Math

/** Stave barrel, .82 m to the head. The arrises turn down into the joints
 * and the head boards end at the circular croze, inside the upper chime. */
function cask(m: Workshop) {
  const rng=random(14050)
  const radius = (v: number) => .3+.051*(1-(2*v-1)**2)
  for(let j=0;j<26;j++) {
    const offset = 1.7*rng()
    m.patch(tone(oak,.62+.38*rng()),8,11,(u,v)=>{
      const a=tau*(j+.01+u*.98)/26, edge=(2*u-1)**12
      const r=radius(v)-.008*edge+.0005*sin(v*12+j)
      return [r*sin(a),v*.822,r*cos(a),.96-.46*edge,v*.82+offset,a*.3]
    })
    m.patch(heart,6,3,(u,v)=>{
      const a=tau*(j+.01+u*.98)/26, r=.30-v*.019
      return [r*sin(a),.822+.002*sin(pi*v),r*cos(a),.86,a*r,r]
    })
  }
  m.turn(tar,zero,[[0,.29],[.2,.328],[.41,.341],[.62,.328],[.815,.29]],52)
  for (let i=0;i<9;i++) {
    const l=(i/9-.5)*.582, h=l+.0636
    m.patch(tone(plank,.75+.19*rng()),12,6,(u,v)=>{
      const x=mix(l,h,u), z=(1-2*v)*sqrt(.292**2-x*x)
      return [x,.82-.0018*(2*u-1)**12,z,.96-.14*abs(2*v-1)**6,z+.38*i,x]
    })
  }
  for (const v of [.067,.278,.72,.935]) {
    const lap = 13.71*v
    m.patch(v<.1?rust:iron,76,6,(u,w)=>{
      const h=v+(w-.5)*.055
      const a=tau*u+lap, r=radius(h)+.007-.005*(2*w-1)**6+.002*(u**18)
      return [r*sin(a),h*.822,r*cos(a),.93-.16*(w*2-1)**4,a*r,h*.822]
    },true)
    radial(8,(a,i)=>m.at([0,v*.822,0],[0,a+lap,0],()=>{
      m.at([0,0,radius(v)+.006],front,()=>bolt(m,zero,.0065,i===0?rust:iron))
    }))
  }
  m.at([.16,.49,.303],[pi/2-.08,.484,0],()=>{
    m.turn(heart,zero,[[-.028,.043],[.004,.039],[.008,.032]],26)
    m.hoop(hemp,[0,.002,0],.038,.003)
  })
}

export function barrels(s: Stage) {
  const g=station(s,'The refusal · old water breakers')
  const seats=[-4.93,-6.47], kegs=[]
  for(const [x,z] of [[3.55,-.1],[3.8,-5.7]]) {
    kegs.push(frame(x,0,z,x*2.7))
    s.block(x,z,.71,.71)
  }
  for(const z of seats) {
    kegs.push(frame(3.8,0,z,z).scale(new Vector3(.67,.44/.82,.67)))
    s.block(3.8,z,.48,.48)
  }
  // Ringed powder kegs stay apart from the charge shelf and the door.
  for(const x of [1.953,3.934]) for(const z of [8.35,9.43,10.51]) {
    kegs.push(frame(x,0,z,z*5).scale(new Vector3(.78,.85,.78)))
    s.block(x,z,.56,.56)
  }
  carve(g,'Cooper’s work · cleft oak, bung, hoops and peened straps',cask,kegs)
}

function gun(m: Workshop) {
  // Axis points to port. The return journey of the profile describes the
  // open bore, not a black disc painted on the muzzle.
  const black = dye(iron,0x807f76)
  m.at([1.13,.844,0],[0,0,pi/2],()=>{
    m.turn(black,zero,[[-.216,.017],[-.197,.068],[-.139,.094],[-.08,.069],
      [-.041,.146],[.008,.204],[.041,.228],[.079,.237],[.096,.226],[.143,.232],
      [.197,.229],[.232,.253],[.27,.25],[.281,.232],[.382,.235],[.821,.22],
      [.852,.238],[.88,.238],[.893,.216],[1.15,.216],[1.323,.204],
      [1.347,.217],[1.378,.217],[1.401,.196],[1.925,.182],[2.056,.18],
      [2.073,.192],[2.092,.191],[2.105,.178],[2.711,.153],[2.786,.16],
      [2.871,.181],[2.917,.179],[2.945,.172],[2.953,.134],[2.948,.111],
      [2.934,.102,.64],[2.72,.101,.4],[.51,.101,.055],[.404,.086,.03],[.335,0,.017]],80,1,false)
    for(const [h,r] of [[.108,.231],[.254,.251],[.896,.219],[1.35,.214],[2.061,.183],[2.88,.18]]) {
      m.hoop(bronze,[0,h,0],r,.0058,64,8)
      m.hoop(verdigris,[0,h+.016,0],r,.0033,64,7)
    }
    m.turn(tar,zero,[[-.217,0],[-.216,.017]],24,1,false)
    // Raised foundry device on the first reinforce.
    for(const k of signs) m.at([.228,.49,0],[0,pi/2,0],()=>{
      leaf(m,bronze,[0,-.09,0],.224,.058,k*.064)
      m.tube(bronze,[[0,-.101,.013],[k*.065,-.037,.004],[k*.082,.098,-.005],
        [k*.054,.143,.005],[k*.055,.123,.005]],.004,7,19)
    })
    m.at([.22,.162,0],[0,0,-pi/2],()=>{
      m.turn(bronze,zero,[[0,.037],[.022,.036],[.024,.011],[.002,.01,.43]],28,1,false)
    })
  })
  // Trunnions, capsquares and the two independently sawn cheeks.
  for(const k of signs) {
    m.at([-.124,.844,.304*k],front,()=>m.disc(black,zero,.089,.24,42))
    m.at([0,0,k*.314],zero,()=>{
      const profile: [number,number][]=[[-.97,.248],[1.02,.248],[1.02,.372],[.734,.372],
        [.734,.481],[.532,.481],[.532,.582],[.326,.582],[.326,.694],[.152,.694],
        [.152,.816],[-.772,.816],[-.798,.64],[-.962,.607]]
      panel(m,oxblood,profile,-.069,.069,.011)
      for (const h of [.419,.574]) m.block(heart,[-.27,h,k*.078],[1.306,.009,.007])
      m.tube(iron,sequence(28,i=>{
        const a=pi*i/27
        return [-.124+.107*cos(a),.837+.107*sin(a),0]
      }),.024,11)
      for (const x of [-.26,.016]) {
        m.block(iron,[x,.831,0],[.095,.031,.172],.005)
        bolt(m,[x,.849,0],.014,rust)
      }
      for(const x of [-.851,-.56,-.326,.086,.26,.481,.683,.837]) {
        m.at([x,.316,k*.079],[k*pi/2,0,0],()=>bolt(m,zero,.021))
      }
    })
    for(const x of [-.681,.731]) {
      m.at([x,.191,k*.473],[k*pi/2,0,0],()=>{
        m.turn(heart,zero,[[-.064,.176],[-.058,.19],[.067,.19],[.076,.175]],41)
        m.hoop(iron,[0,.073,0],.141,.007,42,7)
        m.disc(iron,[0,.087,0],.076,.033,26)
        m.turn(oak,zero,[[.094,.04],[.134,.041],[.152,.031]],16)
        m.rod(iron,[-.016,.12,-.089],[.017,.12,.093],.009)
        radial(6,a=>bolt(m,[.105*cos(a),.074,.105*sin(a)],.009,rust))
      })
    }
    // Breeching passes through the carriage ring, out to the bulwark.
    m.tube(hemp,[[1.23,.84,0],[1.24,.71,.252*k],[.711,.542,.523*k],
      [.424,.411,.611*k],[-.28,.248,.635*k],[-1.31,.397,.694*k]],.036,18,148,false,.209)
    for (const [x,y,z] of [[.423,.411,.594],[-1.31,.397,.681]]) {
      m.at([x,y,k*z],[0,0,pi/2],()=>m.hoop(iron,zero,.077,.013,27,8))
      m.rod(iron,[x,y,k*(x>0?.356:.701)],[x,y,k*z],.018)
    }
    block(m,[-.87,.441,.579*k],[0,0,pi/2])
    m.tube(hemp,[[-1.367,.505,k*.713],[-.894,.502,k*.579],
      [-.813,.427,k*.583],[-.883,.376,k*.581],[-1.327,.351,k*.714]],.012,12,63,false,.089)
  }
  for(const x of [-.681,.731]) m.block(oak,[x,.201,0],[.112,.133,.929],.014)
  m.block(heart,[0,.361,0],[1.611,.147,.521],.015)
  m.block(oak,[.823,.504,0],[.359,.208,.289],.014)
  m.rod(heart,[.833,.531,0],[1.19,.531,0],.051,.036,16)
}

export function longTom(s: Stage) {
  const g=station(s,'Long Tom · run out to port',-4.22,-1.5)
  s.block(-4.25,-1.5,2.8,1.52)
  carve(g,'Long Tom · gunmetal, gun tackle and four trucks',gun)
}

export function gangway(s: Stage) {
  const g=station(s,'Johnny Plank · iron guides on the starboard sill',0,2.7)
  const board=joint(s,'Johnny Plank · moving tongue',2.85,.14,2.7)
  carve(g,'Gangway · bronze rollers in iron shoes',m=>{
    for(const x of [5.09,5.31,5.56]) {
      m.at([x,.02,0],front,()=>m.disc(bronze,zero,.026,.697,22))
      for(const k of signs) {
        m.block(iron,[x,.027,.357*k],[.117,.052,.09],.009)
        m.block(iron,[x,.085,.339*k],[.056,.148,.029],.005)
        m.at([x,.095,.35*k],[k*pi/2,0,0],()=>bolt(m,zero,.014,bronze))
        m.block(iron,[x,.162,.318*k],[.062,.028,.07],.005)
      }
    }
    m.block(tar,[5.622,-.051,0],[.171,.105,.949],.007)
    coil(m,[4.921,0,.764],5,.017)
  })
  s.block(5.325,2.7,.621,.798)
  s.block(4.921,3.464,.427,.427)
  carve(board,'Johnny Plank · oak scored by years of boot heels',m=>{
    m.block(plank,[1.4,-.047,0],[2.8,.094,.62],.007)
    for(const x of [.116,.324,2.49,2.704]) {
      for(const k of signs) {
        m.turn(tar,[x,-.001,k*.201],[[0,.017],[.0012,.016]],20)
        screw(m,[x,-.0005,k*.201],.012,iron)
      }
    }
    const rng=random(1511)
    for(let i=0;i<31;i++) {
      const x=i%2===0?.009:2.791,d=i%2===0?1:-1,z=.58*rng()-.29,length=.03+.423*rng()**3
      m.patch(tone(heart,rng()*.5),8,1,(u,v)=>[
        x+d*u*length,.0007,z+.002*sin(u*13+i)+.005*(v-.5)*(1-u*.94),
      ],false,d>0)
    }
    for(const k of signs) {
      m.block(iron,[.144,-.053,k*.307],[.26,.048,.012],.003)
      m.at([.102,-.051,k*.316],[k*pi/2,0,0],()=>bolt(m,zero,.012))
    }
  })
  s.block(4.25,2.7,2.8,.62)
  const footprint=s.walls.at(-1)!
  function run(out: number) {
    const x=2.85+2.12*clamp(out)
    board.position.x=footprint[0]=x
    footprint[1]=x+2.8
  }
  return {board, plank:run}
}
