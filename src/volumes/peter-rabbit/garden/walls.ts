import { Color, Vector3, type Group, type Matrix4 } from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { front, pi, sequence, signs, tau, type P } from '../../../furniture/workshop'
import { Growth, leaves, plant, radial } from '../../../world/botany/growth'
import { leaf } from '../../../world/botany/lamina'
import { hedge } from '../../../world/garden'
import type { Stage } from '../../../world/stage'
import { contact, group, random } from '../../../world/workshop'
import { ash, brass, chalk, draw, frame, impressions, iron, joint, oak, origin } from '../wood/ink'

const { abs, cos, sin, sqrt } = Math
const milk = paint('veneer',0xf2e8cd), shadow = paint('veneer',0xa69e89)
const blue = paint('veneer',0x95c2ce), blueShadow = paint('veneer',0x729ea8)
const mortar = paint('alabaster',0x9c856d)
export const gateZ = -14, gap = .415, doorZ = 10.35

/** Pale ash paling from plates 19 and 51. The split and the knots are on
 * both faces; from the wood even the strap hinges are on the far side. */
function gate(s: Stage) {
  const g = joint(s.fixed,'The low white gate',[0,0,gateZ])
  const widths = [.27,.255,.288,.281,.248,.273,.262]
  draw(g,'Seven white pales',m=>{
    for (const [i,w] of widths.entries()) {
      const x = (i-3)*.398, floor = gap+.013*(i%3), h = 2.32+.091*cos(i*2.4)
      const p = tone(milk,.95+.042*cos(i*1.7))
      m.block(p,[x,(floor+h)/2,0],[w,h-floor,.119],.013)
      m.block(shadow,[x,h-.003,0],[w-.011,.014,.107],.004)
      for (const side of signs) {
        m.at([x,floor,.0596*side],[0,side<0?pi:0,0],()=>{
          for (let k=0;k<12;k++) {
            const a = (.39*sin(13.7*k+i*8))*w
            const y = .02+(h-floor-.09)*(.5+.5*sin(k*9.3+i))
            const length = (.016+.44*sin(i+k*3.33)**2)*(y>.75?-1:1)
            m.tube(k%3 ? shadow : oak,[[a,y,0],[a+.001,y+.43*length,.001],
              [a+.008*cos(k),y+length,0]],[.0032,.0017,.0003],5)
          }
          if ((i+side)%3) {
            const off = .071*sin(i+side), y = .55+.147*cos(i*7.83)
            for (const r of [.009,.013,.018,.029]) {
              m.tube(r<.015 ? oak : shadow,sequence(27,k=>[off+r*sin(tau*k/27),y+2.17*r*cos(tau*k/27),.002]),
                r*.071,6,0,true)
            }
          }
          for (const y of [.81,1.96]) {
            m.bead(iron,[0,y-floor,.001],[.019,.018,.006],12,7)
            m.tube(brass,[[-.009,y-floor-.005,.006],[.009,y-floor+.005,.006]],.002)
          }
        })
      }
    }
    m.beam(shadow,[-1.22,.885,.122],[1.22,1.88,.122],.132,.094,.016)
    for (const y of [.81,1.96]) {
      m.block(milk,[0,y,.115],[2.73,.164,.112],.014)
      m.block(iron,[-.997,y,.189],[1,.094,.04],.011)
      m.turn(iron,[-1.431,y,.195],[[-.107,.034],[-.084,.044],[-.046,.043],[-.04,.036],[.056,.037],[.08,.047],[.11,.037]],28)
      for (let i=0; i<3; i++) m.bead(brass,[-1.19+.315*i,y,.214],[.028,.028,.013],12,6)
      for (const k of signs) m.tube(iron,[[-.64,y,.196],[-.51,y+.057*k,.2],[-.454,y+.033*k,.199],
        [-.442,y,.198],[-.49,y,.196]],[.017,.011,.005],9,22)
    }
    for (const k of signs) {
      m.block(shadow,[k*1.514,1.233,0],[.262,2.47,.35],.018)
      m.block(milk,[k*1.514,2.447,0],[.296,.103,.377],.014)
      m.block(ash,[k*1.514,2.503,0],[.239,.028,.33],.008)
      m.block(iron,[k*1.514,.127,0],[.285,.278,.374],.024)
    }
    m.block(iron,[1.29,1.591,.099],[.564,.068,.041],.009)
    for (const h of [1.072,1.217,1.492]) m.block(iron,[h,1.592,.125],[.03,.124,.042],.005)
    m.at([1.303,1.636,.175],front,()=>m.hoop(brass,origin,.049,.009,36,9))
  })
  s.block(0,gateZ,3.3,.41)
  contact(g,0,0,0,3.8,.98)
  // A yew arch to the left of the gate lets an observer walk round to
  // either face without squeezing through the rabbit's narrow opening.
  for (const [x0,x1] of [[-21,-6.64],[-4.18,-1.63],[1.63,16.4]]) {
    const x = (x0+x1)/2
    hedge(s.fixed,x,gateZ,x1-x0,2.44)
    s.block(x,gateZ,x1-x0,.73)
  }
  hedge(s.fixed,-5.41,gateZ,2.61,.56).position.y=2.37
  for (const x of [-6.73,-4.09,16.33,18.6]) {
    draw(s.fixed,'Honeysuckle wicket',m=>{
      m.block(oak,[0,1.41,0],[.154,2.82,.186],.023)
      for (const y of [.15,1.97,2.56]) m.block(iron,[0,y,0],[.175,.053,.207],.007)
    },[x,0,gateZ])
  }
  for (const x of [-5.41,17.47]) {
    draw(s.fixed,'Hooped laths over the walk',m=>{
      for (const z of [-.192,.192]) m.tube(ash,sequence(32,i=>{
        const a = i*pi/31
        return [1.25*cos(a),2.28+.65*sin(a),z]
      }),.047,11)
      for (let i=0;i<13;i++) {
        const a=i*pi/12
        m.beam(oak,[1.25*cos(a),2.28+.65*sin(a),-.23],[1.25*cos(a),2.28+.65*sin(a),.23],.063,.062,.006)
      }
    },[x,0,gateZ])
  }
}

// Ashlar lower down, smaller brick at the top. Running-bond joints and
// separate coping stones, each with a nose projecting over the pointing.
function masonry(s: Stage) {
  const rand = random(829)
  const shades = [0xe5b485,0xcb9069,0xeec799,0xd29872,0xe8a380,0xc5835f]
  const bricks: Matrix4[][] = shades.map(()=>[]), coping: Matrix4[] = []
  function wall(x:number,z:number,h:number,length:number,angle:number) {
    const cosA = cos(angle), sinA = sin(angle)
    const place = (a:number,y:number,scale:P) => frame([x+a*cosA,y,z-a*sinA],angle,scale)
    draw(s.fixed,'Lime pointing',m=>m.block(mortar,[0,h/2,0],[length,h,.308]),[x,0,z],angle)
    s.block(x,z,abs(length*cosA)+.44*abs(sinA),abs(length*sinA)+.44*abs(cosA))
    const rows = Math.round(h/.242)
    for (let j=0; j<rows; j++) {
      let a = -length/2
      while (a<length/2-.005) {
        const width = j<3 ? .834 : .554
        const w = (a===-length/2 && j%2 ? .5 : .94+rand()*.12)*width
        const b = length/2-a < w+.188 ? length/2 : a+w
        const dye = Math.floor((.86*rand()+.14*(j/rows))*shades.length)
        bricks[dye].push(place((a+b)/2,(j+.5)*h/rows,[b-a-.013,h/rows-.014,.36+rand()*.028]))
        a=b
      }
    }
    const stones = Math.ceil(length/.88)
    for (let i=0; i<stones; i++) coping.push(place(length*((i+.5)/stones-.5),h,[length/stones-.012,1,1]))
  }
  wall(-21,3.5,2.72,35.52,pi/2)
  wall(-1.05,21.22,2.72,40.28,pi)
  wall(18.92,-2.65,3.1,22.86,-pi/2)
  wall(18.92,16.59,3.1,9.4,-pi/2)
  bricks.forEach((pieces,i)=>{
    const clay = paint('alabaster',shades[i])
    impressions(s.fixed,'Sandstock · fired and chipped',m=>{
      m.block(clay,origin,[1,1,1],.038,.043)
      for (let k=0; k<4; k++) {
        const x = rand()*.73-.36, y = rand()*.7-.35
        m.patch(tone(clay,k%2?.72:1.17),2,3,(u,v)=>[x+.083*u+.014*sin(v*5),y+.028*v+.062*u,.5005])
      }
    },pieces)
  })
  impressions(s.fixed,'Weathered coping',m=>{
    m.block(chalk,[0,.086,0],[1,.177,.527],.029)
    m.block(mortar,[0,.007,0],[.988,.04,.439],.009)
    for (const k of signs) m.tube(chalk,[[-.454,.072,.259*k],[.453,.072,.259*k]],.008)
  },coping)
}

/** Old mortar trains the ivy up around the key. Branches stop short of
 * the reveal and each spray casts the same moving silhouette as its leaf. */
function ivy(parent: Group, x: number, h: number, seed: number) {
  const rand = random(seed), ivy = new Growth(p=>.017*Math.max(0,p.z-.2))
  const leafTones = [0x4a7046,0x7e965d,0xa8b360,0x527950,0x789453]
  for (let i=0;i<5;i++) {
    const base = x + (rand()-.5)*.38
    const height = h*(.58+rand()*.54)
    const curve = (t: number) => new Vector3(base+.22*sin(6*t+seed+i)+.103*sin(13*t-i),height*t,.24+.07*cos(8*t+i)**2)
    ivy.sweep(sequence(26,j=>curve(j/25)),sequence(26,j=>.023-.00079*j),8,0x6e5940)
    for (let j=1;j<29;j++) {
      const at = curve(j/29), end = at.clone().add(radial((j%2?1:-1)*(.58+rand()),.09+rand()*.13,.062))
      ivy.sweep([at,end],[.004,.002],4,0x73834d)
      const hue = new Color(leafTones[Math.floor(leafTones.length*rand())])
      leaf(ivy,'ash',end,radial((j%2?1:-1)*rand(),.112+rand()*.136,-.055+rand()*.14),.049+rand()*.064,hue,j)
    }
  }
  plant(parent,ivy.finish('Ivy · the old wall'),leaves())
}

function lockedDoor(s: Stage) {
  const g = joint(s.fixed,'The locked door',[18.92,0,doorZ],-pi/2)
  const h = 2.75, r = 1.29
  draw(g,'Pale blue garden door and keystone',m=>{
    m.block(chalk,[0,.001,.793],[3.28,.104,1.89],.021)
    m.block(mortar,[0,-.011,1.611],[3.36,.05,.42],.017)
    for (const k of signs) {
      for (let i=0; i<10; i++) m.block(i%2 ? chalk : tone(chalk,.91),[k*1.494,(i+.5)*.275,0],
        [.42,.27,.65+(i%2)*.07],.028)
      m.block(blueShadow,[k*1.278,h/2,.136],[.132,h,.23],.016)
    }
    for (let i=0;i<21;i++) {
      const a=(i+.5)*pi/21
      m.at([1.494*cos(a), h+1.494*sin(a),0],[0,0,a],()=>{
        m.block(i===10?ash:tone(chalk,.89+.12*sin(i)), origin,[i===10?.562:.434,.214,.681],.012)
      })
    }
    // Shorten one outside board just enough for the little mouse. The
    // adjacent boards still come nearly flush with the worn doorstep.
    for (let i=-5; i<=5; i++) {
      const x = i*.224, floor = i===5 ? .356 : .088
      const top = h + sqrt(r*r - x*x)
      m.block(i%2 ? blue : tone(blue,1.087),[x,(top+floor)/2,.076],[.222,top-floor,.184],.012)
      m.block(blueShadow,[x+.11,(top+floor)/2,.12],[.017,top-floor,.03])
      for (let j=0;j<9;j++) {
        const xx = x+.081*cos(j*33+i), y = .51+(top-.65)*(.5+.5*sin(17*j+i))
        m.rod(j%3 ? blueShadow : milk,[xx,y,.169],[xx+.003,y-.24-.12*sin(i-j),.169],.0019,.0003,5)
      }
    }
    m.tube(blueShadow,sequence(55,j=>[1.246*cos(j*pi/54),h+1.246*sin(j*pi/54),.195]),.082,16)
    for (const y of [.669,2.43]) {
      m.block(iron,[.804,y,.201],[1.05,.108,.046],.013)
      for (let i=0;i<4;i++) m.bead(brass,[.412+.218*i,y,.234],.023,14,8)
      for (const k of signs) m.tube(iron,[[.62,y,.201],[.364,y+.082*k,.202],[.203,y+.091*k,.202],
        [.159,y,.202],[.252,y,.202]],[.034,.022,.009],10,23)
    }
    m.block(iron,[-.865,1.871,.203],[.18,.271,.05],.027)
    m.at([-.865,1.87,.231],front,()=>m.hoop(brass,origin,.064,.014,30,8))
    for (const side of signs) for (const k of signs) m.bead(brass,[-.865+.063*side,1.87+.108*k,.231],.008)
  })
  s.block(18.92,doorZ,.69,3.2)
  for (const k of signs) ivy(g,k*1.99,3.5,42+k)
  return draw(s.live,'Key in the lock',m=>{
    m.rod(brass,origin,[0,0,.229],.022,.023,20)
    m.at([0,0,.22],front,()=>{
      m.turn(brass,origin,[[-.07,.026],[-.043,.04],[-.033,.031],[-.011,.034],[.021,.042],[.031,.012]],30)
    })
    m.at([0,-.064,.279],[0,pi/2,0],()=>{
      m.at(origin,front,()=>m.hoop(iron,origin,.083,.016,50,9))
    })
  },[18.695,1.871,doorZ-.865],-pi/2)
}

export function walls(s: Stage) {
  gate(s)
  masonry(s)
  const key = lockedDoor(s)
  for (const k of signs) {
    ivy(group(s.fixed,1.78*k,0,gateZ),0,2.14,29+k)
    ivy(group(s.fixed,1.78*k,0,gateZ,pi),0,2.4,121+k)
  }
  return key
}
