import * as T from 'three'
import { brass, bronze, ebony, gilt, silver, tone } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { front, radial, sequence, signs, tau, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { canvasMap, half, material, mesh, random, spark } from '../../../world/workshop'
import { gas } from './lights'
import { copper, frame, glass, iron, make, oak, origin, station } from './studio'

const { sin,cos } = Math

function plate(stars: boolean) {
  const name = stars?'Circumpolar stars, double hemisphere':'Soundings · the needle rocks'
  return material(`flight:${name}`,()=>{
    const map = canvasMap(1024,706,c=>{
      const rng = random(stars?1922:489), ink = stars?'#f3d7a2':'#633f26'
      c.fillStyle = stars?'#1b3453':'#efddac'
      c.fillRect(0,0,1024,706)
      c.fillStyle = stars?'#54658f32':'#64372219'
      for (let j=0;j<7600;j++) c.fillRect(rng()*1024,rng()*706,1+11*rng(),.6+rng())
      c.strokeStyle = ink
      c.lineWidth = 3
      for (const t of [23,31]) c.strokeRect(t,t,1024-2*t,706-2*t)
      c.textAlign = 'center'
      c.font = 'small-caps 34px Georgia,serif'
      c.fillStyle = ink
      c.fillText(stars?'THE CIRCUMPOLAR STARS':'SOUNDINGS IN FATHOMS',512,89)
      c.lineWidth = 1.4
      for (const x of [271,753]) {
        c.save()
        c.translate(x,363)
        for (let j=0;j<5;j++) {
          c.beginPath()
          c.arc(0,0,44*(j+1),0,tau)
          c.stroke()
        }
        for (let i=0;i<120;i++) {
          c.rotate(tau/120)
          c.beginPath()
          c.moveTo(i%10?211:0,0)
          c.lineTo(223,0)
          c.stroke()
        }
        if (stars) {
          for (let i=0;i<260;i++) {
            const a = rng()*tau, r = Math.sqrt(rng())*213
            const u = r*sin(a), v = r*cos(a)
            c.beginPath()
            c.arc(u,v,1+3.5*rng()**5,0,tau)
            c.fill()
            if (i%21) continue
            c.beginPath()
            c.moveTo(u,v)
            for (let j=0;j<4;j++) c.lineTo(u+55*rng()-27,v+66*rng()-33)
            c.stroke()
          }
        } else {
          for (let i=0;i<9;i++) {
            c.beginPath()
            for (let j=0;j<=122;j++) {
              const a = j*tau/122, d = 64+6*i+12*sin(a*4)+16*cos(a*5)+7*rng()
              c.lineTo(d*sin(a),d*cos(a))
            }
            c.closePath()
            c.stroke()
          }
          c.font = 'italic 15px Georgia,serif'
          for (let j=0;j<32;j++) {
            const a = j*2.4, r = 118+rng()*72
            c.fillText(String(2+Math.floor((r-117)/8)),r*sin(a),r*cos(a))
          }
        }
        c.restore()
      }
      c.font = 'italic 22px Georgia,serif'
      c.fillText(stars?'North declination':'Western passage',271,633)
      c.fillText(stars?'South declination':'Eastern passage',753,633)
    })
    map.name = name
    return new T.MeshStandardMaterial({name,map,roughness:.82})
  })
}

/** Inset chart drawer, pencil recess, and a brass pair of dividers
 * opened to take a particular bearing. Positive Z is the drawer side. */
export function chartDesk(s: Stage, x: number, z: number, yaw: number, stars: boolean) {
  const desk = station(s.fixed,stars?'Transit records':'The keeper’s log',x,z,yaw)
  const timber = tone(oak,.72)
  make(desk,'An oak stand for a chart',m=>{
    for (const k of signs) {
      for (const j of signs) {
        const p = .536*k, q = .242*j
        m.turn(timber,[p,0,q],[[0,.036],[.021,.049],[.042,.043],[.048,.033],[.409,.031],
          [.429,.041],[.471,.053],[.523,.032],[.562,.051],[.642,.042]],22)
        m.flutes(oak,[p,.028,q],9,[[0,.039,0],[.033,.041,.007],[.372,.034,.006],[.382,.035,0]])
        m.hoop(brass,[p,.048,q],.038,.004,22)
        m.hoop(brass,[p,.561,q],.049,.005,22)
      }
      m.block(timber,[.538*k,.237,0],[.048,.043,.499],.006)
      m.block(timber,[.578*k,.688,0],[.064,.141,.581],.008)
      m.block(oak,[.266*k,.684,.275],[.524,.129,.049],.006)
      m.at([.266*k,.683,.313],front,()=>{
        m.disc(brass,origin,.032,.024)
        m.bead(gilt,[0,.021,0],.017,13,7)
        m.hoop(brass,[0,.028,.027],.028,.005)
      })
    }
    m.block(timber,[0,.228,0],[1.071,.052,.048],.007)
    m.block(timber,[0,.681,-.252],[1.143,.122,.061],.004)
    m.block(timber,[0,.777,0],[1.288,.068,.679],.012,.024)
    m.block(brass,[0,.794,.341],[1.236,.008,.003])
    for (let i=0;i<3;i++) {
      const a = i*.177, y = .831+.046*i
      m.at([-.397,y,.128],[0,a,0],()=>{
        m.block(oak,origin,[.214,.044,.279],.012)
        m.block(tone(oak,1.58),[.019,0,0],[.187,.036,.269],.006)
        for (let j=0;j<4;j++) m.block(brass,[-.106,0,(j-1.5)*.06],[.012,.044,.009],.003)
      })
    }
    const pivot = [.19,.827,-.108] satisfies [number,number,number]
    for (const k of signs) {
      m.rod(brass,pivot,[.16+k*.076,.822,.065],.009,.006)
      m.rod(silver,[.16+k*.076,.822,.065],[.15+k*.104,.815,.121],.006,.0007)
    }
    m.disc(bronze,pivot,.018,.016)
    screw(m,[.19,.836,-.108],.012)
    m.rod(oak,[.235,.824,.209],[.474,.824,.149],.006)
    m.rod(iron,[.235,.824,.209],[.214,.824,.214],.005,.0008)
  })
  const sheet = mesh(desk,new T.PlaneGeometry(.72,.497),plate(stars),.093,.8125,.003)
  sheet.rotation.set(-half,.047,0,'YXZ')
  make(desk,'Chart lamp · socket and cut glass',gas,[frame(-.469,1.009,-.158).scale(new T.Vector3(.536,.536,.536))])
  const p = new T.Vector3(-.469,1.009,-.158).applyMatrix4(frame(x,0,z,yaw))
  s.lightAt(p.x,p.y,p.z,0xffcd85,1.25,3.5)
  spark(s.live,p.x,p.y,p.z,0xffcf8b,.59,.48)
  const u = Math.abs(cos(yaw)), v = Math.abs(sin(yaw))
  s.block(x,z,1.33*u+.741*v,.741*u+1.33*v)
}

function graduation(m: Workshop, r: number) {
  m.turn(brass,origin,[[-.021,r-.057],[-.014,r+.008],[.014,r],[.024,r-.003],[.024,r-.057],
    [.019,r-.066],[-.021,r-.057]],64,1,false)
  radial(120,(_,i)=>{
    const a = tau*i/120
    m.at(origin,[0,a,0],()=>m.block(i%10?ebony:gilt,[0,.024,r-.018],[.002,.002,i%10?.015:.031]))
  })
}

export function transit(m: Workshop) {
  // Thrust bearing, vernier and fine-adjustment wheel. The instrument
  // points up −Z, through the slot in the open copper hemisphere.
  m.turn(tone(iron,.89),origin,[[0,.344],[.052,.361],[.096,.34],[.136,.27],[.534,.222],[.864,.213],[.964,.252]],40)
  m.flutes(iron,origin,24,[[.146,.265,0],[.182,.268,.016],[.807,.216,.014],[.873,.222,0]])
  m.turn(bronze,origin,[[.873,.222],[.905,.239],[.912,.293],[.94,.311],[1.014,.309],[1.031,.231],
    [1.052,.234],[1.09,.198],[1.15,.197],[1.233,.104]],48)
  m.at([0,1.055,0],origin,()=>graduation(m,.341))
  for (const k of signs) {
    m.tube(copper,[[.181*k,1.143,0],[.259*k,1.224,0],[.264*k,1.731,0],[.271*k,1.827,0]],
      [.078,.048,.055,.062],18,26)
    m.at([k*.286,1.827,0],[0,0,-k*half],()=>{
      m.turn(bronze,origin,[[-.129,.057],[.046,.074],[.076,.056],[.082,.044],[.093,.056]],32)
      graduation(m,.257)
      radial(8,a=>{
        const u = .217*sin(a), v = .217*cos(a)
        m.rod(brass,origin,[u,0,v],.011)
        screw(m,[u,.024,v],.004)
      })
      m.flutes(brass,[0,.099,0],16,[[0,.061,0],[.009,.066,.008],[.032,.066,.008],[.041,.062,0]])
      m.disc(iron,[0,.147,0],.034,.022)
      screw(m,[0,.162,0],.016)
    })
  }
  m.at([0,1.827,0],[.764-half,0,0],()=>{
    m.turn(brass,origin,[[-.972,.032],[-.898,.034],[-.89,.048],[-.879,.051],[-.844,.05],[-.831,.041],
      [-.713,.043],[-.667,.073],[-.615,.076],[-.588,.104],[-.55,.108],[-.514,.093],[.158,.127],
      [2.486,.163],[2.491,.194],[2.651,.194],[2.672,.171]],56,1,false)
    m.turn(iron,origin,[[2.663,.171],[2.704,.177],[2.724,.202],[2.967,.21],[2.978,.201],[2.971,.19],
      [2.719,.181],[2.717,.152]],54,1,false)
    m.bead(ebony,[0,2.682,0],[.16,.022,.16],36,10)
    m.bead(glass,[0,2.707,0],[.16,.026,.16],42,12)
    for (const [p,r] of [[-.947,.037],[-.688,.07],[-.591,.105],[.026,.129],[.297,.13],[2.2,.159],[2.611,.193],[2.962,.213]]) {
      m.hoop(gilt,[0,p,0],r,.008,42,9)
    }
    m.flutes(bronze,[0,-.972,0],28,[[0,.037,0],[.008,.043,.004],[.061,.043,.004],[.067,.037,0]])
    m.disc(ebony,[0,-.971,0],.026,.011)
    m.bead(glass,[0,-.98,0],[.022,.009,.022],24,10)
    for (const y of [.494,1.131]) m.rod(iron,[0,y,.13],[0,y,.241],.019)
    m.turn(iron,[0,0,.237],[[.308,.024],[.375,.031],[.388,.025],[1.225,.041],[1.271,.051]],32)
    m.tube(bronze,sequence(41,i=>[.107*sin(i*.39),-.17+.48*i/40,.107*cos(i*.39)]),.007)
  })
}
