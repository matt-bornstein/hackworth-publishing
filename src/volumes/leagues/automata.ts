import type { Group } from 'three'
import { brass, bronze, gilt, ivory, paint, rosewood } from '../../furniture/finishes'
import { garland, rosette, screw } from '../../furniture/ornament'
import { front, oval, pi, radial, sequence, signs, tau } from '../../furniture/workshop'
import type { Stage } from '../../world/stage'
import { group } from '../../world/workshop'
import { punchline } from './punchlines'
import type { Visit } from './story'
import { cream, pool, toy, type Toy } from './toys'
import { book, copper, form, gauge, green, ink, pane, ring, stud, wheel, zero } from './yard'

const {sin,cos}=Math
export type Coupling = 'swing'|'weigh'|'chase'|'orbit'|'clock'|'pop'|'press'|'dive'|'tow'|'drift'|
  'offer'|'bow'|'play'|'study'|'page'|'flash'|'sleep'|'wind'|'crown'|'tide'
export type Bill = [title:string,joke:string,action:Coupling,a:Toy,b:Toy]
type Cam = (phase:number) => void

// Three physical drives. These are working parts of the toys (the etched
// stand and its light belong to the reader, below the local zero).
function pivot(g:Group) {
  g.add(form('Pocket pendulum frame',m=>{
    m.turn(bronze,[0,0,-.083],[[0,.125],[.012,.131],[.03,.113],[.046,.058],[.081,.043],[.272,.029],[.346,.047]],35)
    m.flutes(gilt,[0,0,-.083],16,[[.068,.044,.002],[.138,.038,.008],[.242,.034,.006],[.29,.036,.001]],.52)
    stud(m,brass,[0,.358,-.081],.054,.066)
    m.hoop(gilt,[0,.019,-.083],.121,.007)
    for(const k of signs) m.tube(rosewood,[[0,.189,-.09],[k*.084,.059,-.091],[k*.213,.025,-.092],
      [k*.264,.031,-.092],[k*.228,.091,-.092],[k*.197,.067,-.092]],.019,10,23)
  }))
  const axis=group(g,0,.358)
  axis.add(form('Pocket governor',m=>wheel(m,.092,false)))
  return axis
}

function pair(g: Group) {
  g.add(form('Twin bellows machine',m=>{
    m.block(rosewood,[0,.042,0],[.626,.084,.233],.011,.056)
    m.outline(gilt,[0,.072,0],oval(.624,.23,.059),.004)
    for(const k of signs) {
      m.disc(brass,[.177*k,.088,0],.113,.014,42)
      rosette(m,[.205*k,.039,.119],.033,gilt)
      for(const j of signs)screw(m,[k*.251,.098,j*.053],.007)
    }
    for(let j=-5;j<=5;j++) m.block(ivory,[j*.022,.033,.116],[.011,.037,.006])
  }))
}

function sea(g: Group) {
  g.add(form('Clockwork breakers',m=>{
    for(let j=0;j<4;j++) {
      const z=(j-1.5)*.098
      m.tube(j%2?pool:green,sequence(67,i=>[(i-33)*.0094,.038+.013*sin(i*.593+j),z]),.024,9)
      for(let i=-3;i<=3;i++) m.tube(j%2?pool:cream,[[i*.091-.045,.037,z],[i*.091,.074,z],
        [i*.091+.028,.079,z],[i*.091+.032,.064,z]],[.019,.014,.011,.004],8,9)
    }
  }))
}

function crank(g: Group,drive: Coupling,a:Toy,b:Toy):Cam {
  switch(drive) {
    case 'clock': case 'orbit': case 'weigh': case 'wind': {
      const axis=pivot(g)
      if(drive==='weigh') {
        axis.add(form('Balance beam',m=>{
          m.rod(brass,[-.251,0,0],[.251,0,0],.011)
          garland(m,[0,0,.003],.478,gilt)
          for (const k of signs) stud(m,copper,[k*.226,0,0],.022)
        }))
        const pans=signs.map(k=>{
          const pan=group(axis,.221*k)
          pan.add(form('Scale pan',m=>{
            m.turn(brass,zero,[[-.16,.014],[-.14,.09],[-.127,.119],[-.12,.118],[-.129,.081]],28)
            for(const d of signs)m.rod(bronze,[0,0,-.037],[.111*d,-.121,0],.003)
          }))
          toy(pan,k>0?b:a,0,-.045,.036,.132)
          return pan
        })
        return t=>{axis.rotation.z=.461*sin(t);for(const p of pans)p.rotation.z=-axis.rotation.z}
      }
      if(drive==='clock') {
        axis.add(form('Clock finger',m=>m.rod(gilt,zero,[0,.228,0],.015,.008)))
        const clock=group(g,0,.358,-.126)
        clock.add(form('Automaton dial',m=>gauge(m,zero,.269,1.2,1)))
      } else if(drive==='wind') {
        axis.add(form('Weather vane',m=>{
          radial(6,r=>m.at(zero,[0,0,r],()=>{
            m.rod(brass,[0,.039,0],[0,.25,0],.006)
            m.bead(pool,[.022,.181,0],[.043,.119,.016],17,8)
          }))
        }))
      } else {
        g.add(form('Ecliptic',m=>{
          ring(m,gilt,[0,.358,0],.226,.005)
          radial(21,q=>m.bead(cream,[.226*sin(q),.358+.226*cos(q),0],.009))
        }))
      }
      const sun=toy(g,a,0,.358,.104,.161)
      const moon=toy(axis,b,0,.226,.108,.113)
      return t=>{
        axis.rotation.z=drive==='wind'?2*t:-t
        moon.rotation.z=-axis.rotation.z+.162*cos(t*3)
        sun.rotation.y=.532*sin(2*t)
      }
    }
    case 'dive': case 'drift': case 'tow': case 'chase': case 'tide': {
      sea(g)
      const loop=drive==='chase'
      const left=toy(g,a,-.141,.235,0,loop?.123:.166)
      const right=toy(g,b,.161,.232,0,loop?.101:.149)
      if(drive==='tow')g.add(form('Hawser',m=>m.tube(brass,[[-.231,.184,0],[0,.118,0],[.221,.188,0]],.006,9,21)))
      if(drive==='tide'||drive==='dive') {
        g.add(form('Sea and sky',m=>{
          ring(m,pool,[0,.306,-.126],.282,.016)
          for(const k of signs) m.tube(gilt,[[.26*k,.096,-.136],[.276*k,.41,-.126],[.128*k,.569,-.127],[0,.587,-.12]],.006,7,19)
        }))
      }
      return t=>{
        if(loop) {
          left.position.set(.222*cos(t),.203+.025*sin(t*3),-.17*sin(t))
          right.position.set(.215*cos(t+.986),.201,-.18*sin(t+.986))
          left.rotation.y=t+pi/2
          right.rotation.y=t+pi/2+.986
        } else if(drive==='dive'||drive==='tide') {
          left.position.set(.163*cos(t),.319+.143*sin(t),.127)
          left.rotation.z=drive==='dive'?1.14*cos(t):.15*sin(t)
          right.position.set(-.168*cos(t),.418-.141*sin(t),-.118)
          right.rotation.z=.268*sin(2*t)
        } else {
          left.position.x=-.165+.046*cos(t)
          right.position.x=.16+.047*sin(t+.61)
          left.position.y=.197+.039*sin(2*t)
          right.position.y=.211+.043*cos(t*2)+(drive==='drift'?.198*(1+sin(t))*.5:0)
          left.rotation.z=.238*sin(t*2)
          right.rotation.z=.29*cos(t*2)
        }
      }
    }
    case 'pop': case 'press': case 'crown': case 'sleep': {
      g.add(form('Spring housing '+drive,m=>{
        m.turn(green,zero,[[0,.183],[.02,.227],[.041,.221],[.065,.158],[.077,.16]],55)
        radial(17,q=>m.bead(gilt,[.199*sin(q),.049,.199*cos(q)],.011,9,5))
        m.hoop(brass,[0,.022,0],.222,.007)
        if(drive==='sleep')m.bead(pane,[0,.25,0],[.268,.243,.264],38,18)
      }))
      const coil=group(g,0,.069,-.051)
      coil.add(form('Return spring',m=>{
        m.tube(copper,sequence(182,i=>[.071*cos(i*.383),i*.002,.071*sin(i*.383)]),.009,8)
      }))
      const bottom=toy(g,a,0,.194,.058,.172)
      const top=toy(g,b,0,.418,-.021,.152)
      return t=>{
        const h=.5-.5*cos(t)
        const lift=drive==='sleep'?.52+.014*sin(t):drive==='crown'?.452+.062*h:
          drive==='pop'?.286+.332*h**2:.582-.324*h**4
        top.position.y=lift
        top.rotation.y=drive==='pop'?t:.36*sin(t*2)
        coil.scale.y=(lift-.086)/.367
        bottom.scale.y=drive==='press'?1-.548*h**4:1
        bottom.rotation.z=drive==='sleep'?.067*sin(t):.181*cos(t)
        if(drive==='crown')bottom.rotation.y=-t
      }
    }
    case 'play': case 'page': case 'study': case 'flash': {
      const active=drive==='play'
      const keyboard=group(g)
      keyboard.add(form('Portable orchestra '+drive,m=>{
        m.block(rosewood,[0,.033,0],[.64,.066,.341],.009,.066)
        m.outline(gilt,[0,.031,0],oval(.643,.341,.065),.005)
        if(active) {
          for(let i=-8;i<=8;i++){
            m.block(ivory,[i*.034,.073,.043],[.032,.021,.217],.003)
            if(i%3!==1)m.block(ink,[i*.034+.015,.091,0],[.021,.023,.126],.003)
          }
        } else {
          m.at([0,.065,0],zero,()=>book(m,ink,true))
          if(drive==='flash') {
            m.at([0,.343,-.131],front,()=>{
              m.outline(gilt,zero,oval(.596,.507,.086),.019,8)
              m.outline(copper,zero,oval(.564,.479,.086),.012)
            })
          }
        }
      }))
      const one=toy(g,a,-.143,.262,-.029,.172),two=toy(g,b,.151,.268,-.011,.147)
      const lens=drive==='study'?toy(g,'lens',0,.288,.222,.146):undefined
      const page=group(g,0,.14)
      if(drive==='page') page.add(form('Turning leaf',m=>{
        m.block(cream,[.137,0,0],[.274,.009,.289],.002)
        for(let i=-6;i<=6;i++)m.block(brass,[.133,.006,i*.016],[.178+.033*cos(4*i),.002,.005])
      }))
      const flash=group(g,0,.552,-.127)
      if(drive==='flash')flash.add(form('Flash bulb',m=>m.bead(paint('filament',0xffe67a),zero,.049,16,9)))
      return t=>{
        one.rotation.z=.204*sin(t)
        two.rotation.z=-.204*sin(t)
        if(active) {
          one.position.y=.204+.17*(.5+.5*sin(t*3))
          two.position.y=.21+.14*(.5+.5*cos(t*4))
        }
        if (lens) {lens.position.x=.159*cos(t);lens.rotation.z=-.204*sin(t)}
        if(drive==='page'){page.rotation.z=.167+1.416*(1-cos(t));two.position.y=.281+.175*sin(t)**2}
        if(drive==='flash') {flash.scale.setScalar(.05+1.96*(.5+.5*cos(t))**27);one.rotation.y=.732*sin(t)}
      }
    }
    case 'swing': case 'bow': case 'offer': {
      pair(g)
      const left=toy(g,a,-.174,.237,0,.148)
      const right=toy(g,b,.171,.221,0,.161)
      if(drive==='swing') {
        g.add(form('Bell tower',m=>{
          for(const k of signs)m.rod(brass,[k*.272,.076,-.084],[0,.672,-.084],.013)
          ring(m,brass,[0,.631,-.084],.062,.011)
        }))
        const bob=group(g,0,.622,-.08)
        bob.add(form('Pendulum cord',m=>m.rod(gilt,zero,[0,-.243,.071],.006)))
        return t=>{
          bob.rotation.z=.608*sin(t)
          left.position.set(.246*sin(bob.rotation.z),.622-.247*cos(bob.rotation.z),0)
          left.rotation.z=bob.rotation.z
          right.rotation.z=-.469*(.5+.5*sin(t))**8
        }
      }
      if (drive==='offer')g.add(form('Transfer arms',m=>{
        for(const k of signs)m.tube(brass,[[.185*k,.051,-.036],[.143*k,.226,-.091],[.023*k,.287,-.087]],.009,8,14)
      }))
      return t=>{
        if(drive==='offer'){
          const h=.5-.5*cos(t)
          right.position.set(.171-.227*h,.222+.221*h,.103*h)
          right.rotation.z=.464*sin(t)
          left.rotation.y=-.551*sin(t)
        }else{
          left.rotation.z=-.566*Math.max(0,sin(t))
          right.rotation.z=.566*Math.max(0,-sin(t))
        }
      }
    }
  }
}

export function wind(s:Stage,root:Group,bill:Bill,v:Visit) {
  const [title,joke,drive,a,b]=bill
  root.name=title
  const phase=crank(root,drive,a,b)
  const flourish=punchline(root,v.motif)
  const period=4.8+v.line%19*.119
  const rotor=group(root,0,.075,.071)
  rotor.add(form('Winding drum and flywheel',m=>{
    wheel(m,.069)
    radial(13,a=>screw(m,[.043*sin(a),.041,.044*cos(a)],.004))
  }))
  s.ticks.push(t=>{
    const q=t*tau/period
    rotor.rotation.z=-2*q
    phase(q)
    flourish?.(q)
  })
  return {title,joke}
}
