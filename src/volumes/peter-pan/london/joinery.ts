import * as T from 'three'
import { brass, gilt, paint, tone, type Paint } from '../../../furniture/finishes'
import { garland, leaf, rosette, screw, shell } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { scroll } from '../../../world/grounds/forge'
import { field, moulding } from '../../../world/interiors/studio'
import type { Stage } from '../../../world/stage'
import { group, half, spark } from '../../../world/workshop'
import type { Visit } from '../story'
import { at, ease } from '../time'
import { bronze, build, enamel, face, frame, glass, iron, letters, linen, marble,
  oak, origin, panel, putty, rim, scan, stone } from './atelier'
import type { Opening } from './courses'

const { cos,sin } = Math

/** Segmental fanlight. The cheeks fill only the parts of the rectangular
 * rough opening *outside* the arch. The fan and arch both have real depth. */
export function arch(m:Workshop, spring:number, radius:number, rise:number, deep=.255, p=stone) {
  const arc = (a:number,d=0): XY => [(radius+d)*cos(a),spring+(rise+d)*sin(a)]
  const trace = sequence(37,i=>arc(i*pi/36))
  for (const k of signs) {
    const edge = k>0 ? trace.slice(0,19) : trace.slice(18)
    const path:XY[] = [...edge,[radius*k,spring+rise]]
    panel(m,tone(p,.74),path,-deep,.012,0)
  }
  rim(m,p,trace,[[0,-deep],[0,.063],[.019,.081],[.044,.072],[.061,.049],[.073,.012]],false)
  const blocks = Math.floor(radius*6)*2+5
  for (let j=0;j<blocks;j++) {
    const a = pi*(j+.014)/blocks, b = pi*(j+.986)/blocks, key = j===(blocks-1)/2
    const run = key ? .28 : .217
    panel(m,key?marble:tone(p,.91+.085*cos(j*3)),
      [arc(a,.074),arc(a,run),arc((a+b)/2,run),arc(b,run),arc(b,.074),arc((a+b)/2,.074)],.013,key?.164:.104,.004)
  }
  rim(m,p,trace,[[.22,.01],[.226,.123],[.255,.126],[.277,.104],[.283,.012]],false)
}

function fanlight(m:Workshop) {
  const spring=2.36, r=.97, h=.63
  arch(m,spring,r,h)
  const edge = (a:number,k:number): P => [r*k*cos(a),spring+h*k*sin(a),.025]
  const fan = sequence(33,i=>edge(i*pi/32,1))
  face(m,glass,-.014,fan.map(([x,y])=>[x,y]))
  for (const f of [.41,.91,.98]) m.tube(putty,sequence(45,i=>edge(i*pi/44,f)),f>.9?.021:.011,8)
  for (let j=0;j<12;j++) {
    const a = j*pi/12, b = (j+1)*pi/12
    m.rod(putty,edge(a,.41),edge(a,.94),.012)
    m.tube(brass,sequence(13,i=>edge(a+(b-a)*i/12,.78+.13*sin(i*pi/12))),.006,5)
    m.bead(gilt,edge((a+b)/2,.9),.019)
  }
  m.block(putty,[0,spring-.026,-.032],[1.927,.076,.25],.005)
  m.block(iron,[0,spring+.112,.035],[.533,.213,.041],.007,.053)
  moulding(m,brass,[0,spring+.112,.056],.52,.2,.017)
  shell(m,[0,3.062,.164],.17,marble)
  for (const k of signs) {
    const x = 1.11*k
    m.block(stone,[x,1.17,.028],[.311,2.34,.238],.013)
    m.block(putty,[.935*k,1.16,-.076],[.07,2.32,.29],.006)
    m.flutes(marble,[x,0,.14],16,[[.24,.126,0],[.29,.131,.012],[2,.115,.011],[2.08,.115,0]])
    m.turn(stone,[x,0,.14],[[0,.157],[.094,.156],[.115,.142],[.142,.148],[.186,.151],
      [.218,.124],[.239,.136],[.269,.126]],22)
    m.turn(stone,[x,0,.14],[[2.074,.12],[2.103,.135],[2.152,.105],[2.213,.146],[2.271,.163]],22)
    m.block(stone,[x,2.285,.097],[.39,.091,.419],.011)
    for (let i=-2;i<=2;i++) m.at([x,2.133,.15],[0,i*.53,0],()=>leaf(m,marble,[0,0,.104],.115,.026))
    rosette(m,[x,2.236,.311],.059,marble)
  }
}

export function portico(g:T.Group, x:number, number:number) {
  const bay = group(g,x)
  build(bay,'Fanlight · twelve hand-set gores',fanlight)
  letters(bay,`${number}`,[0,2.472,.059],.493,.192,'#162629','#f6d38b')
  return bay
}

function knocker(m:Workshop) {
  // A lion mask beaten round the bolt which takes the weight of the ring.
  m.at([0,1.697,.069],front,()=>{
    m.disc(bronze,origin,.133,.055,32)
    m.hoop(brass,[0,.025,0],.13,.011,36)
    radial(18,a=>m.at(origin,[0,a,0],()=>{
      m.tube(brass,[[0,.034,.067],[-.019,.056,.098],[.003,.029,.149],[-.009,.023,.164]],
        [.022,.018,.011,.002],7,10)
    }))
  })
  m.bead(brass,[0,1.708,.125],[.093,.101,.057],24,12)
  for (const k of signs) {
    m.bead(bronze,[k*.072,1.778,.126],[.033,.037,.022],13,6)
    m.bead(gilt,[k*.029,1.667,.166],[.039,.033,.026],15,7)
    m.bead(iron,[k*.042,1.723,.173],[.016,.011,.008],12,5)
    m.tube(gilt,[[k*.014,1.727,.18],[k*.05,1.743,.167],[k*.068,1.739,.165]],.009,7,9)
  }
  m.bead(bronze,[0,1.69,.192],[.025,.016,.013],12)
  m.at([0,1.516,.171],front,()=>m.hoop(brass,origin,.119,.014,42,10))
  m.at([0,1.396,.06],front,()=>m.turn(brass,origin,[[0,.047],[.016,.058],[.031,.052],[.059,.041]],24))
}

export function doorPanel(m:Workshop, color:Paint) {
  m.block(color,[0,1.162,0],[1.796,2.318,.078],.006)
  for (const side of signs) m.at(origin,[0,side<0?pi:0,0],()=>{
    for (const k of signs) {
      for (const [y,h] of [[.456,.574],[1.43,.715],[2.077,.24]]) {
        field(m,tone(color,.85),color,[.398*k,y,.039],.606,h,.057)
        m.block(color,[.398*k,y,.046],[.51,h-.091,.019],.009)
      }
    }
    m.block(brass,[0,.905,.048],[.36,.083,.017],.008)
    moulding(m,bronze,[0,.905,.058],.31,.051,.011)
    m.block(iron,[0,.904,.059],[.298,.04,.006])
    m.rod(gilt,[-.16,.939,.068],[.16,.939,.068],.006)
    m.at([0,1.10,.04],front,()=>{
      m.turn(brass,origin,[[0,.062],[.009,.072],[.016,.069],[.02,.034],[.047,.022],[.065,.034]],28)
      m.bead(gilt,[0,.081,0],[.05,.04,.05],24,12)
      radial(4,a=>screw(m,[.056*sin(a),.016,.056*cos(a)],.005))
    })
    m.block(bronze,[-.754,1.037,.044],[.068,.126,.024],.006)
    m.bead(iron,[-.754,1.064,.058],.012)
    m.block(iron,[-.754,1.044,.059],[.015,.033,.007])
  })
  knocker(m)
}

/** Split the moving footprint into short leaves of the same door. A single
 * bounding box would close the passage well before the latch crossed it. */
export function streetDoor(s:Stage, number:14|27) {
  const sign = number===14 ? -1 : 1
  const pivot = group(s.live,.9,0,sign*7)
  const leaf = group(pivot,-.9,0,0,sign>0 ? pi : 0)
  pivot.name = `No. ${number} · street door`
  build(leaf,'Six panels, escutcheons and lion knocker',m=>doorPanel(m,enamel(sign<0?0x133d36:0x1d3436)))
  build(pivot,'Brass hinge knuckles',m=>{
    for (const y of [.19,1.13,2.049]) {
      m.disc(brass,[0,y,0],.023,.209,16)
      m.hoop(bronze,[0,y,0],.023,.004,14)
    }
  })
  const plates = sequence(8,()=>{
    s.block(0,0,0,0)
    return s.walls.at(-1)!
  })
  function open(fraction:number) {
    const a = pivot.rotation.y = sign*half*T.MathUtils.clamp(fraction,0,1)
    const w = 1.8/plates.length, dx = w*cos(a), dz = w*sin(a)
    plates.forEach((r,i)=>{
      const v = sign*7+i*dz, x = .9-i*dx, thickness = i===3||i===4 ? .139 : .061
      r[0]=x-dx-thickness; r[1]=x+thickness
      r[2]=Math.min(v,v+dz)-thickness; r[3]=Math.max(v,v+dz)+thickness
    })
  }
  open(1)
  const knob = (side:'inside'|'outside') =>
    leaf.localToWorld(new T.Vector3(0,1.1,side==='inside'?-.12:.12))
  return Object.assign(open,{pivot,knob})
}

/** Slender glass bars, separate meeting rails in their own runners,
 * individual putty fillets and horns, with the sash cords behind. */
function sash(m:Workshop, w:number, h:number, count:number, frost:boolean) {
  for (const k of signs) {
    m.block(stone,[k*(w/2+.062),h/2,.017],[.133,h,.17],.008)
    m.block(putty,[k*(w/2-.035),h/2,-.081],[.071,h,.181],.004)
    m.rod(linen,[k*(w/2-.078),.129,-.164],[k*(w/2-.078),h-.067,-.164],.004)
    m.block(stone,[k*(w/2-.046),-.083,.059],[.213,.231,.161],.011)
  }
  m.block(stone,[0,-.059,.052],[w+.374,.118,.38],.012)
  m.block(stone,[0,h+.076,.036],[w+.34,.144,.264],.009)
  m.block(marble,[0,h+.177,.05],[w+.414,.065,.342],.008)
  if (frost) m.block(stuccoFrost,[0,.009,.117],[w+.297,.019,.194],.008,.042)
  const rise = (h-.11)/2
  for (const k of signs) {
    const z = -.081+.027*k, y = h/2+k*rise/2
    const length = w-.136
    for (const d of signs) {
      m.block(putty,[0,y+d*(rise-.034)/2,z],[length,.039,.056],.003)
      m.block(putty,[d*(length-.024)/2,y,z],[.034,rise,.052],.002)
    }
    m.block(putty,[0,y+k*.5*(rise+.037),z],[length,.077,.074],.003)
    for (let j=1;j<count;j++) {
      const x = length*(j/count-.5)
      m.block(putty,[x,y,z],[.023,rise,.043],.002)
      m.block(putty,[x,y,z+.024],[.013,rise,.011])
    }
    m.block(putty,[0,y,z],[length,.019,.039],.001)
    m.patch(glass,4,3,(u,v)=>[(u-.5)*length,y+rise*(v-.5),z+.011*sin(u*tau)*sin(v*pi)])
  }
  m.block(brass,[0,h*.5,-.145],[.092,.035,.061],.006)
  m.tube(brass,[[0,h*.5,-.163],[.032,h*.5+.054,-.191],[.092,h*.5+.038,-.18]],.009,7,8)
}

const stuccoFrost = paint('satin',0xe1efff)

function drape(m:Workshop,w:number,h:number,backlit:boolean) {
  const c = backlit ? tone(paint('filament',0xffbd70),1.41) : tone(linen,.72)
  for (const k of signs) {
    m.patch(c,28,9,(u,v)=>{
      const hem = cos(10*pi*u-.42*sin(4*v))
      const width = w*(.418-.221*sin(v*pi)**2+.09*v)
      return [k*(w*.52-width*u),.017+h*v+.037*(1-v)**4*sin(14*u),
        -.357+.038*hem+.027*sin(pi*v),.71+.144*hem+.11*v,u,v]
    },false,k>0)
    m.tube(tone(oak,.77),[[k*w*.501,h*.397,-.323],[k*w*.316,h*.369,-.289],
      [k*w*.26,h*.411,-.318]],.013,6,8)
  }
  if (backlit) m.block(tone(c,.52),[0,.5*h,-.858],[w+1.21,h+.98,.035])
}

export function sashes(g:T.Group, openings:Opening[], frost:boolean, curtains:'lit'|'day'|'clear'='day') {
  const repeats = new Map<string,{w:number;h:number;places:T.Matrix4[]}>()
  for (const [x,y,w,h] of openings) {
    const key=`${w}:${h}`
    if (!repeats.has(key)) repeats.set(key,{w,h,places:[]})
    repeats.get(key)!.places.push(frame(x,y))
  }
  for (const {w,h,places} of repeats.values()) {
    build(g,'Box sashes · split rails and running cords',m=>{
      sash(m,w,h,Math.max(2,Math.round(w/.52)),frost)
      if (curtains!=='clear') drape(m,w,h,curtains==='lit')
    },places)
  }
}

/** A two-leaf clear central casement and fixed sidelights, as seen from
 * the street. At a distance the whole blind needs to read as one screen.
 * Silhouettes are drawn by the director on the room face of the cloth. */
export function nurseryWindow(s:Stage,v:Visit) {
  const x=-2, y=10.27, z=-7
  const g = group(s.fixed,x,y,z)
  const bright = v.beat==='shadows', warm = bright || v.beat==='stars'
  build(g,'The thirty-foot sill · nothing under it to climb',m=>{
    m.block(marble,[0,-1.182,.012],[4.11,.112,.419],.009)
    m.block(stone,[0,1.258,.029],[4.01,.169,.346],.013)
    moulding(m,putty,[0,.023,-.047],3.619,2.19,.085,true)
    for (const k of signs) {
      m.block(putty,[1.849*k,.017,-.097],[.097,2.283,.21],.006)
      m.block(putty,[0,1.146*k+.024,-.061],[3.671,.078,.173],.006)
      m.block(stone,[1.963*k,.01,.01],[.159,2.365,.228],.008)
      m.block(putty,[1.104*k,.012,-.021],[.043,2.232,.073],.003)
      m.patch(glass,6,5,(u,v)=>[k*(1.129+.697*u),2.228*(v-.5),-.043+.006*cos(u*pi)],false,k<0)
      m.block(putty,[1.484*k,.016,-.028],[.018,2.181,.042],.003)
      for (const d of signs) m.block(putty,[1.484*k,.369*d,-.029],[.715,.019,.043],.003)
    }
    garland(m,[0,1.22,.213],1.24,marble)
    // A real recess behind the opening, with a shaded wall and a rim of
    // plaster ceiling. The daylight views have a readable dark interior.
    m.block(tone(stuccoFrost,.87),[0,1.734,-2.75],[7.2,.097,5.49])
    m.block(enamel(0x806442),[0,-1.917,-2.75],[7.2,.097,5.49])
    m.block(tone(linen,.74),[0,-.09,-4.81],[6.793,3.633,.098])
    m.block(oak,[0,1.302,-.203],[4.41,.062,.086],.007)
    if (s.late) m.block(stuccoFrost,[0,-1.112,.122],[3.936,.026,.189],.011)
  })
  const screen = group(s.live,x,y,z-.16)
  screen.name='Nursery · room side of the blind'
  const casements = signs.map(k=>{
    const pivot = group(s.live,x+1.08*k,y,z+.004)
    build(pivot,'Outward nursery casement',m=>{
      for (const d of signs) {
        m.block(putty,[-.54*k,1.078*d,0],[1.08,.047,.063],.003)
        m.block(putty,[-.54*k+.525*d,0,0],[.031,2.137,.063],.003)
        m.block(putty,[-.54*k,.355*d,.004],[1.056,.018,.043],.003)
        m.disc(brass,[0,.774*d,.031],.022,.146,16)
      }
      m.block(putty,[-.54*k,0,.004],[.017,2.132,.041],.003)
      m.patch(glass,9,7,(u,v)=>[u-.5-.54*k,2.138*(v-.5),.007*sin(u*pi*2)*sin(v*pi)])
      m.rod(brass,[-1.059*k,-.428,-.044],[-1.059*k,-.256,-.044],.011)
    })
    // Weave and emissive light share the same fold. No depth writing on
    // gauze: a silhouette immediately behind remains a silhouette.
    const cloth = scan('linen',.71).clone()
    cloth.vertexColors = false
    cloth.transparent = true
    cloth.depthWrite = false
    cloth.opacity = bright ? .31 : .61
    cloth.emissive.setHex(0xffcb83)
    cloth.emissiveIntensity = bright ? .86 : warm ? .31 : .022
    const gauze = new T.PlaneGeometry(1.86,2.34,82,23)
    const a = gauze.attributes.position
    for (let i=0;i<a.count;i++) {
      const u = a.getX(i), h = a.getY(i)
      a.setZ(i,.019*sin(47*u+.47*h)+.008*cos(25*u-1.61*h))
      a.setY(i,h+.016*sin(17*u)*(1-h)*.5)
    }
    gauze.computeVertexNormals()
    const runner = group(s.live,x+1.86*k,y,z-.112)
    const blind = new T.Mesh(gauze,cloth)
    blind.name = 'Backlit nursery muslin'
    blind.position.x = -.93*k
    blind.renderOrder = 2
    runner.add(blind)
    return {pivot,runner,cloth,k}
  })
  if (s.late) {
    const glow = s.lightAt(x+1.964,y+.642,z-.744,0xffbf63,bright?39:warm?13:3.5,6)
    glow.name = 'Light behind the nursery curtains'
    spark(g,1.964,.642,-.744,0xffc989,1.12,.29)
    // Locate the mantle off the path of a flying child.
    build(g,'Burner, wall bracket and reflecting dish',m=>{
      m.rod(iron,[1.964,.2,-.16],[1.964,.502,-.744],.025)
      m.turn(bronze,[1.964,.49,-.744],[[0,.038],[.068,.105],[.084,.087]],20)
      m.bead(tone(paint('filament',0xffc068),warm?3:.63),[1.964,.642,-.744],[.079,.133,.079],16,8)
      if (bright) m.patch(tone(paint('filament',0xffcd80),2.8),21,13,(u,v)=>
        [8*u-4,3.54*v-1.86,-1.9,.824-.31*cos(tau*u)+.144*v])
    })
    if (v.beat==='alarm') {
      // By the time the street sees the lit room, ten minutes have passed
      // upstairs. Let the first light reach the folds on that recollection.
      const breath=at(3,152,'behind the curtains'), flight=at(3,152,'in ten minutes')
      s.script!.details.push((_t,line)=>{
        const fade=ease(line-30000,breath,flight)
        glow.intensity=3.5+35.5*fade
        for (const {cloth} of casements) cloth.emissiveIntensity=.022+.838*fade
      })
    }
  }
  function window(amount:number) {
    const f=T.MathUtils.clamp(amount,0,1)
    for (const {pivot,runner,k} of casements) {
      pivot.rotation.y = k*f*1.71
      runner.scale.x = 1-.85*f
    }
  }
  window(v.chapter===11||v.chapter===16 ? 1 : 0)
  return {screen,window}
}

/** Door furniture for the iron gate of the court and the oak door of
 * the church. Stiles, bolt-heads and hinges are accessible from both sides. */
export function doubleDoors(s:Stage,x:number,z:number,width:number,h:number,metal=false) {
  const leaf = width/2-.026
  for (const k of signs) {
    const g = group(s.fixed,x+k*width/2,0,z+leaf/2,k>0?-half:half)
    s.block(x+k*width/2,z+leaf/2,.306,leaf+.095)
    build(g,metal?'The iron door · hammered straps and bolts':'Oak leaves · wrought strap hinges',m=>{
      const face = metal ? iron : oak
      for (let j=0;j<9;j++) {
        const u = ((j+.5)/9-.5)*leaf
        m.block(tone(face,1+.141*sin(j*5.19)),[u,h/2,0],[leaf/9-.002,h,.086],.004)
      }
      for (const d of signs) m.at(origin,[0,d<0?pi:0,0],()=>{
        for (const y of [.251,h/2,h-.251]) {
          m.block(metal?bronze:iron,[0,y,.053],[leaf,.096,.027],.006)
          for (let j=0;j<8;j++) {
            const u=((j+.5)/8-.5)*leaf
            m.bead(tone(brass,.76),[u,y,.067],[.019,.019,.012],8)
          }
          for (const side of signs) {
            scroll(m,metal?bronze:iron,[[0,y],[.063,y+side*.094],[.214,y+side*.156],
              [.25,y+side*.112],[.216,y+.078*side]],.064,.025,.023,14)
          }
        }
        rosette(m,[0,1.037,.059],.097,brass)
        m.at([0,.958,.116],front,()=>m.hoop(bronze,origin,.081,.012,26,8))
      })
    })
  }
}
