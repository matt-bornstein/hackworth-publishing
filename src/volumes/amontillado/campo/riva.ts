import type { Group } from 'three'
import { brass, bronze, gilt, tone } from '../../../furniture/finishes'
import { leaf, shell } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { scroll } from '../../../world/grounds/forge'
import { water } from '../../../world/ripples'
import type { Stage } from '../../../world/stage'
import { half, random } from '../../../world/workshop'
import { bridgeEnd, bridges, elevation, going, riser, stairs, stream } from './paving'
import { carve, copper, dye, frame, iron, istria, oak, panel, porphyry, rosso, station, stone, zero } from './stonework'

const { sin,cos } = Math
export const tide = -1.04

function banks(s: Stage) {
  const quay = station(s.fixed,'Fondamente · tide line, verdigris and mooring eyes')
  const rand = random(108)
  const hooks = []
  for (const {lip,side,back,front:edge} of stairs) {
    for (const [l,r] of [[-58,-21.55],[-21.55,back],[edge,11.84],[11.84,59]]) {
      const close = l>=-21.55 && r<=11.84
      const stock = close?stone:porphyry
      carve(quay,'Algae on the channel wall',m=>{
        m.block(tone(stock,.34),[lip-side*.27,-.95,(l+r)/2],[.49,1.79,r-l])
        if (!close) m.block(porphyry,[lip-side*6.5,-.24,(l+r)/2],[13,.476,r-l])
        const height = .213
        for (let i=0;i<6;i++) {
          const y = -height*(i+.5)-.025
          let z = l
          while (z<r) {
            const end = Math.min(z+.37+rand()*.5,r)
            const dark = rand()*.12+.54
            const p = i>3 ? dye(stock,rand()>.43?0x6e7861:0x4c5f4c) : stock
            if (end-z>.023) m.block(tone(p,dark+.54/(i+1)),[lip-side*(.056-rand()*.014),y,(end+z)/2],
              [.142,height-.009,end-z-.008],close ? .01 : 0)
            z = end
          }
        }
        if (!close) return
        // Salt streaks, barnacles and flies of green starwort at high tide.
        for (let i=0;i<Math.floor((r-l)*17);i++) {
          const z = l+(r-l)*rand(), y = -.91+.055*cos(z*3)+.16*(rand()-.5)
          const r0 = .009+.013*rand()
          m.at([lip+side*.027,y,z],[0,0,-side*half],()=>{
            if (i%6===0) {
              m.tube(dye(porphyry,0x446137),[[0,0,0],[-.047*side,.02,.032],[-.147*side,.011,.061]],
                [.009,.011,.001],5,7)
            } else m.turn(tone(stone,.6+rand()*.43),zero,[[0,r0],[r0*.64,r0*.86],[r0*.72,r0*.54],
              [r0*.59,r0*.28,.33]],7,.82,false)
          })
        }
      })
    }
    for (const z of [-18.72,-15.35,-8.24,-5.39,.06,1.14,6.12,8.19,10.61]) {
      if (z>=back-.35 && z<=edge+.35) continue
      const x = lip-.28*side
      hooks.push(frame(x,0,z,side*half))
      s.block(x,z,.326,.32)
    }
  }
  carve(quay,'Belaying posts · bent wrought iron eyes',m=>{
    m.turn(porphyry,zero,[[0,.149],[.026,.163],[.054,.16],[.072,.121],[.088,.116],
      [.267,.106],[.285,.128],[.319,.131],[.348,.109],[.365,.089],[.388,0]],32)
    m.hoop(iron,[0,.145,0],.112,.017)
    m.rod(iron,[0,.174,.094],[0,.174,.164],.023)
    m.at([0,.122,.159],front,()=>m.hoop(iron,zero,.066,.014,28,9))
  },hooks)
}

/** Stone is continuous *over* the water but not below the intrados.
 * The dressed blocks run across the whole barrel, not just its cheeks. */
function span(m: Workshop, depth: number) {
  const arch = (t: number,d: number): XY => [t*(3.51+.77*d),.55-1.42*t*t+d]
  const plateau = bridgeEnd-9*going
  const core: XY[] = [[-bridgeEnd,-1.28],[-3.51,-1.28],...sequence<XY>(49,j=>arch(j/24-1,0)),
    [3.51,-1.28],[bridgeEnd,-1.28],[bridgeEnd,-.082],[plateau,elevation-.082],
    [-plateau,elevation-.082],[-bridgeEnd,-.082]]
  panel(m,tone(porphyry,.62),core,-depth/2+.077,depth/2-.077)
  for (let i=0;i<25;i++) {
    const a = (i+.028)/12.5-1, b = (i+.972)/12.5-1, key = i===12
    const crown = key ? .313 : .222, d = depth/2+(key ? .109 : .036)
    const path = [arch(a,-.046),arch((a+b)/2,-.046),arch(b,-.046),arch(b,crown),
      arch((a+b)/2,crown),arch(a,crown)]
    panel(m,key?istria:tone(stone,.86+.12*cos(i*2)),path,-d,d,.009)
  }
  // A few blocks of the cheeks break out of the dark bedding.
  for (const k of signs) {
    m.at([0,0,k*depth/2],[0,k<0?pi:0,0],()=>{
      shell(m,[0,.646,.113],.238,brass)
      for (const h of signs) for (let j=0;j<5;j++) {
        const w = .38-j*.017
        m.block(j===2?rosso:stone,[h*(3.932+.12*j),.161-j*.239,-.048],[w,.221,.155],.011)
        m.block(tone(porphyry,.96),[h*(4.59+.057*j),.047-j*.239,-.059],[.638,.218,.162],.009)
      }
    })
  }
  // A single formula for the height field and the cut treads. The middle
  // course of each riser gets a rounded nose and bronze nonslip fillet.
  for (const k of signs) for (let j=0;j<9;j++) {
    const x = k*(bridgeEnd-(j+.5)*going), y = (j+1)*riser
    m.block(porphyry,[x,y-.118,0],[going,.206,depth-.095])
    for (let i=0;i<5;i++) m.block(tone(stone,.88+.08*cos(i+j)),[x,y-.041,depth*((i+.5)/5-.5)],
      [going-.003,.082,depth/5-.005],.007)
    const nose = x+k*(going/2-.012)
    m.rod(istria,[nose,y-.031,-depth*.5],[nose,y-.031,depth*.5],.024,.024,14)
    m.block(bronze,[nose-.048*k,y-.001,0],[.012,.004,depth-.04],.001)
  }
  m.block(porphyry,[0,elevation-.088,0],[2*plateau,.146,depth-.095])
  for (let i=0;i<7;i++) for (let j=0;j<5;j++) {
    m.block((j===0 || j===4)?istria:stone,[plateau*(2*(i+.5)/7-1),elevation-.074,depth*((j+.5)/5-.5)],
      [plateau*2/7-.006,.148,depth/5-.005],.006)
  }
}

function baluster(m: Workshop) {
  m.block(istria,[0,.043,0],[.162,.086,.162],.008)
  m.turn(stone,zero,[[.082,.069],[.094,.082],[.104,.081],[.12,.061],[.136,.052],[.164,.046],
    [.178,.052],[.188,.059]],18)
  m.flutes(stone,zero,10,[[.183,.058,.006],[.221,.072,.009],[.314,.066,.008],[.406,.042,.002]],.08)
  m.turn(istria,zero,[[.4,.044],[.436,.038],[.494,.027],[.518,.028],[.54,.042],[.549,.039],
    [.556,.028],[.646,.033],[.695,.05],[.707,.071],[.722,.072],[.729,.064]],18)
  m.block(istria,[0,.764,0],[.153,.088,.153],.007)
}

function parapet(m: Workshop, width: number) {
  const middle = bridgeEnd-9*going
  for (const side of signs) {
    const z = side*(width/2-.087)
    for (const [x,y,length,roll] of [[0,elevation,2*middle,0],
      ...signs.map(k=>[k*(middle+bridgeEnd)/2,elevation*.5,Math.hypot(going*9,elevation),-k*Math.atan(riser/going)])]) {
      m.at([x,y,z],[0,0,roll],()=>{
        for (const [h,w,d] of [[.116,.168,.194],[.198,.034,.217],[.968,.083,.198],[1.018,.045,.23],[1.047,.036,.213]]) {
          m.block(h>.9?istria:stone,[0,h,0],[length,w,d],.009)
        }
        m.rod(brass,[-length/2,.939,.101*side],[length/2,.939,.101*side],.007)
      })
    }
    for (const x of [-5.07,-3.31,-middle,0,middle,3.31,5.07]) {
      const y = Math.min(elevation,(bridgeEnd-Math.abs(x))*riser/going)
      m.at([x,y,z],[0,0,0],()=>{
        m.block(stone,[0,.504,0],[.264,1.04,.256],.012)
        m.block(istria,[0,.221,0],[.294,.086,.293],.009)
        m.block(istria,[0,1.074,0],[.308,.097,.3],.011)
        for (const sign of signs) {
          m.at([0,.586,sign*.129],[0,sign>0?0:pi,0],()=>{
            m.block(rosso,zero,[.171,.512,.012],.004)
            for (const k of signs) leaf(m,stone,[0,0,.006],.221*k,.073)
          })
        }
        if (Math.abs(x)>4) {
          m.turn(istria,[0,1.113,0],[[0,.094],[.026,.088],[.044,.069],[.093,.041],[.113,.056]],24)
          m.bead(istria,[0,1.301,0],.123,24,12)
        }
      })
    }
  }
}

function bridgeLamp(m: Workshop) {
  m.turn(iron,zero,[[0,.131],[.053,.128],[.072,.09],[.104,.081],[.16,.049],[.23,.046],
    [.244,.058],[.261,.055],[.28,.033],[2.145,.026],[2.174,.042],[2.234,.034],[2.319,.003]],24)
  for (const y of [.106,.197,1.641,2.082]) m.hoop(brass,[0,y,0],y<.15 ? .081 : .045,.008,24,6)
  scroll(m,iron,[[0,1.59],[.182,1.731],[.38,2.04],[.565,2.1],[.632,2],[.549,1.918]],0,.042,.039)
  scroll(m,brass,[[0,2.059],[.223,2.111],[.323,1.962],[.238,1.892],[.176,1.956]],0,.019,.021)
  m.at([.55,1.87,0],[0,0,half],()=>m.hoop(iron,zero,.055,.007,19))
}

function bridgesAcross(s: Stage) {
  const lamps = []
  for (const {z,width} of bridges) {
    const g = station(s.fixed,z>0?'Ponte dei Sarti':'Ponte della Loggia',stream,z)
    const places = []
    for (const k of signs) {
      const edge = k*(width/2-.087)
      s.block(stream,z+edge,2*bridgeEnd,.305)
      for (const [a,b] of [[-5.07,-3.31],[-3.31,-1.38],[-1.38,0],[0,1.38],[1.38,3.31],[3.31,5.07]]) {
        const n = Math.floor((b-a-.26)/.195)
        for (let i=0;i<n;i++) {
          const x = a+.135+(b-a-.27)*(i+.5)/n
          const y = Math.min(elevation,(bridgeEnd-Math.abs(x))*riser/going)
          places.push(frame(x,y+.179,edge))
        }
      }
    }
    carve(g,'River arch · cut voussoirs and coping',m=>span(m,width))
    carve(g,'Carved parapet, piers and fillets',m=>parapet(m,width))
    carve(g,'Turned balusters · open stonework',baluster,places)
    lamps.push(frame(stream-.55,2.276,z+(z>0?-1.49:1.24)))
  }
  carve(s.fixed,'Bridge lanterns · folded crooks',bridgeLamp,lamps)
}

/** A mooring stake with a spiral *laid* around the shaft, not a texture
 * carrying a fake metal cap. The striped band stops short of the wet line. */
export function poles(parent: Group, places: P[]) {
  const red = dye(oak,0xbe3930)
  carve(parent,'Paline · spiral paint and beaten copper heads',m=>{
    m.turn(tone(oak,.62),zero,[[-1.58,.122],[-1.23,.116],[-.81,.111],[-.26,.112],[.14,.115]],30)
    m.turn(dye(oak,0xffebc9),zero,[[.131,.116],[1.857,.116]],32)
    m.patch(red,10,112,(u,v)=>{
      const a = tau*(u*.445+v*3.4)
      return [.117*sin(a),.151+1.65*v,.117*cos(a),.92,u*.34,v*1.71]
    })
    for (const y of [-.48,.085,1.795]) m.hoop(iron,[0,y,0],.114,.012,24,6)
    m.turn(copper,zero,[[1.803,.117],[1.819,.138],[1.856,.141],[1.866,.124],[1.9,.122],
      [1.941,.101],[1.974,.082],[1.981,.085],[2.006,.076],[2.036,.048],[2.057,.041]],28)
    m.turn(gilt,zero,[[2.039,.04],[2.096,.072],[2.135,.068],[2.17,.044],[2.211,0]],22)
    radial(12,a=>m.at([0,1.868,0],[0,a,0],()=>leaf(m,gilt,[0,0,.119],.071,.023)))
  },places.map(([x,y,z])=>frame(x,y,z)))
}

export function riva(s: Stage) {
  water(s,stream,tide,0,7.7,149)
  banks(s)
  bridgesAcross(s)
}
