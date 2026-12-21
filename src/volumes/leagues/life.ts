import { BufferGeometry, Float32BufferAttribute, Points, PointsMaterial } from 'three'
import { ebony, gilt, ivory, paint, silver, tone, type Paint } from '../../furniture/finishes'
import { pi, radial, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../../world/stage'
import { group, put, random } from '../../world/workshop'
import { action } from './log'
import { form, Impressions, ink, pane, zero } from './yard'

const { sin, cos, pow, abs } = Math
const skin = (c: number) => paint('satin',c)
const blush = skin(0xf59579), wine = skin(0xb34449), cream = skin(0xf4e3b1)
const mantle = skin(0x844273), nacre = paint('lacquer',0xffe7dc)
const blue = skin(0x20509b), pale = skin(0xc0ede9)

export function eye(m: Workshop, center: P, r: number, iris: Paint=gilt) {
  m.at(center,zero,()=>{
    m.bead(ebony,zero,[r,r,r*.62],18,9)
    m.bead(iris,[0,0,.3*r],[r*.88,r*.88,r*.45],20,8)
    m.bead(ink,[0,0,.6*r],[r*.61,r*.62,r*.35],16,7)
    m.bead(ivory,[r*.29,r*.29,r*.9],.13*r,12,6)
  })
}

// Small fish face +X. Longitudinal patches let the scale pattern follow
// the flank, leaving a real waist between the body and the caudal fin.
const fish = {
  butterfly: [0xffc145,0x1a2838,0xffe89c,.256], bonito: [0x4ba0aa,0x1e476e,0xcce5dd,.14],
  angel: [0x1c6da1,0xfdc932,0x43d5d2,.313], bream: [0xf49b81,0xd03e47,0xffdcc6,.212],
  box: [0xf8ba3b,0x142d3f,0xffebaf,.208], wrasse: [0x4fd8b6,0x8b52a4,0xee833a,.172],
  cod: [0x9e9a67,0x5a572e,0xeaddac,.144], lantern: [0x504587,0x64eed7,0x919ec5,.211],
}
export type Fish = keyof typeof fish

export function reefFish(kind: Fish) {
  return form(`Fish · ${kind}`,m=>{
    const [base,trim,belly,h] = fish[kind]
    const body=skin(base), fin=skin(trim), underside=skin(belly), flat=kind==='box'
    const depth=flat?.186:.094, banded=['butterfly','angel','wrasse'].includes(kind)
    function flank(u: number, v: number, extra=0): P {
      const a=tau*u, t=.5-.5*cos(v*pi), x=.81*(t-.43)
      const shape=pow(Math.max(0,sin(pi*t)),flat?.32:.58)*(.28+t*1.56-t*t*.63)
      const q = (f: number) => flat?Math.sign(f)*pow(abs(f),.56):f
      const s = (1-t)**8
      return [x,.023*cos(v*tau)+q(cos(a))*(shape*h+s*.046+extra),q(sin(a))*(shape*depth+.017*s+extra)]
    }
    m.patch(body,36,33,(u,v)=>[...flank(u,v),.83+.21*cos(tau*u),v,u],true)
    m.patch(underside,19,30,(u,v)=>[...flank(.344+u*.312,v,.0011),.89+v*.11])
    for (const k of signs) {
      if(banded) for(let j=0;j<4;j++) m.patch(fin,12,3,(u,v)=>
        flank((k<0?.52:.02)+u*.46,.39+j*.108+.034*v+.015*cos(u*7+j),.002))
      for(let j=0;j<6;j++) for(let i=0;i<13;i++) {
        const v=.359+i*.022+(j%2)*.011
        const at=flank((k<0?.61:.11)+j*.05,v,.0019)
        if(flat || kind==='lantern') m.bead(kind==='lantern'?pale:fin,at,.007,7,4)
        else if (!banded) m.bead(i%3?fin:silver,at,[.006,.003,.002],7,3)
      }
      m.at([.309,.033,k*(flat?.144:.074)],[0,k<0?pi:0,0],()=>eye(m,zero,flat?.036:.028))
      m.at([.167,-.006,k*depth*.92],[k*.59,0,.63],()=>m.bead(fin,[-.083,0,0],[.146,.042,.013],19,8))
      m.tube(tone(body,.55),sequence(12,i=>flank((k<0?.63:.13)+i*.019,.641+.014*sin(pi*i/11),.003)),.003,6)
      m.bead(fin,[-.432,k*.068+.02,0],[.15,.049,.014],23,10)
      const size = kind==='angel' ? .35 : .093
      m.at([-.056,k*.77*h,0],[0,0,-k*.32],()=>{
        m.bead(underside,zero,[.27,.062,.017],18,9)
        for(let i=0;i<11;i++) m.rod(fin,[.164-i*.032,0,0],[-.01-i*.037,k*(.046+size*sin(i*.185)),0],.011,.0015)
      })
      m.tube(fin,[[-.276,0,0],[-.392,.046*k,0],[-.565,.176*k,0]],[.03,.067,.003],10,9)
    }
    m.bead(tone(underside,.71),[.456,.012,0],[.022,.012,.035],16,6)
  })
}

export function shoal(s: Stage, kind: Fish, at: P, count: number, width: number, size=.44, speed=.24) {
  const band=group(s.live,...at)
  band.name=`Shoal of ${kind}`
  const rng=random(count*71+at[1]*123+kind.length)
  const school=new Impressions(), specimen=reefFish(kind)
  for(let i=0;i<count;i++) {
    const t=rng()-.5
    school.add(specimen,t*width,(rng()-.5)*Math.min(2.1,width*.27)*(1.4-abs(t)),
      (rng()-.5)*Math.min(width*.46,2),.24*(rng()-.5),size*(.53+.79*rng()))
  }
  school.mount(band)
  action(s,t=>{
    const a=t*speed+at[0]*2.21
    band.position.set(at[0]+sin(a)*width*.58,at[1]+.166*sin(a*2.1),at[2]+.68*cos(a))
    band.rotation.y=Math.atan2(.78*sin(a),cos(a)*width*.29)
    band.rotation.z=.044*sin(a*8)
  })
}

export type Animal = 'shark' | 'dugong' | 'whale' | 'cachalot' | 'seal' | 'morse' | 'otter'

// Unlike the fish, mammals have paired horizontal flukes and flippers.
export function animal(kind: Animal) {
  return form(`Creature · ${kind}`,m=>{
    const shark=kind==='shark', sperm=kind==='cachalot', baleen=kind==='whale'
    const otter=kind==='otter', tusks=kind==='morse', siren=kind==='dugong'
    const fur=tusks||kind==='seal'||otter
    const back=skin(tusks?0x895035:otter?0x553327:fur?0x626775:shark?0x587888:siren?0x918d81:0x263e51)
    const belly=tone(fur ? back : pale,fur ? 1.32 : .81)
    const girth=shark?.113:fur?.167:.145
    const method=(u:number,v:number,off=0):P=>{
      const a=tau*u, t=.5-.5*cos(v*pi)
      const n=pow(Math.max(0,sin(pi*t)),sperm?.238:.47)
      const h=girth*(n*(.35+1.13*t)+.19*(1-t)**5)+off
      const nose=fur?.32:sperm?.555:.51
      return [(-.427+(nose+.427)*t),h*cos(a)+.033*cos(t*tau)+(sperm?.118*t**4:fur?.162*t**5:0),h*sin(a)*.8]
    }
    m.patch(back,48,40,(u,v)=>[...method(u,v),.84+.17*cos(u*tau)+.03*sin(173*u+v*12),u,v],true)
    m.patch(belly,24,40,(u,v)=>method(.335+u*.33,v,.001))
    for(const k of signs) {
      if(shark) for(let j=0;j<5;j++) m.tube(ink,sequence(9,i=>
        method((k<0?.658:.16)+i*.019,.624-j*.011+.006*sin(pi*i/8),.001)),.002,6)
      m.at([.163,-.068,k*.092],[k*.325,k*1.12,.23],()=>{
        m.tube(back,[[0,0,0],[-.12,-.026,.018],[-.267,-.043,.02]],[.034,.046,.006],13,17)
        for(let i=0;i<4;i++) m.rod(tone(back,.77),[-.073,0,i*.012],[-.224,-.02,i*.012],.003,.001)
      })
      if(!otter) {
        const tip:P=shark?[-.638,.07+.222*k,0]:[-.576,0,k*(fur?.103:.22)]
        m.tube(back,[[-.388,.024,0],[-.47,.044,0],[-.501,.025,tip[2]*.56],tip],[.026,.056,.042,.001],14,17)
      }
      if(baleen) for(let i=0;i<12;i++) m.tube(tone(belly,.55),sequence(21,j=>
        method(.5+k*.011*i,.484+j*.021,.002)),.0016,6)
      if(fur||siren) {
        const y=fur?.17:.046, x=fur?.341:.464
        m.bead(back,[x-.03,y,0],[.104,.083,.092],32,16)
        m.bead(belly,[x+.049,y-.026,k*.032],[.042,.033,.041],24,12)
        m.bead(ink,[x+.087,y-.009,k*.007],[.009,.007,.009])
        if(tusks) m.tube(ivory,[[x+.057,y-.04,k*.047],[x+.071,y-.095,k*.05],[x+.093,y-.239,k*.064]],[.017,.013,.002],15,16)
        for(let i=0;i<11;i++) m.tube(cream,[[x+.072,y-.028,k*.035],[x+.09,y-.026+i*.001,k*.069],
          [x+.107,y-.04+i*.004,k*(.074+.022*sin(i*.24))]],.0009,5,9)
        m.at([x+.018,y+.015,k*.077],[0,k<0?pi:0,0],()=>eye(m,zero,.009))
        if (otter) m.bead(back,[x-.044,y+.073,k*.042],[.02,.018,.012],16,8)
      } else {
        const pos = method(k>0?.292:.708,sperm?.573:baleen?.618:.758,.001)
        m.at(pos,[0,k<0?pi:0,0],()=>eye(m,zero,.011))
        m.tube(ink,sequence(16,i=>method((k>0?.354:.646),.616+.375*i/15,.002)),.0024,6)
      }
    }
    if(shark) m.tube(back,[[.038,.069,0],[-.018,.148,0],[-.105,.261,0]],[.063,.045,.002],14,16)
    if(otter) m.tube(back,[[-.37,0,0],[-.49,.066,0],[-.598,0,0]],[.056,.035,.001],14,18)
  })
}

export function pass(s: Stage, kind: Animal, at: P, length: number, span: number, phase=0) {
  const creature=put(s.live,animal(kind),...at)
  creature.scale.setScalar(length)
  action(s,t=>{
    const a=phase+t*(.17+1.1/(length+4))
    creature.position.set(at[0]+span*sin(a),at[1]+.064*length*sin(a*2),at[2]+length*.43*cos(a))
    creature.rotation.y=Math.atan2(.43*length*sin(a),span*cos(a))+.082*sin(2*t)
    creature.rotation.z=.095*cos(2*a)
  })
  return creature
}

/** Fluted flanges and the frill of the living mantle share a scalloped edge. */
export function clam(m: Workshop, at: P, r: number, open: number, gem=false, part?:'lid'|'base') {
  m.at(at,zero,()=>{
    for(const top of [false,true]) {
      if(part&&top!==(part==='lid'))continue
      m.at([0,.185*r,-.61*r],[top?-open:0,0,0],()=>{
        for(const inside of [false,true]) {
          m.patch(inside?nacre:cream,72,15,(u,v)=>{
            const a=(u-.5)*pi*.87, f=.5+.5*cos(42*u*pi)
            const y=sin(v*pi)*.16+.102*f*v+.056*v*v+(inside?0:.046)
            const spread=(1.28+.07*f)*v+.052
            return [r*spread*sin(a)*.8,(top?1:-1)*r*y,r*spread*cos(a),inside?.9+.14*f:.62+.39*f,2*u,v]
          },false,top!==inside)
        }
        m.tube(blush,sequence(85,i=>{
          const u=i/84,a=(u-.5)*pi*.87, f=.5+.5*cos(42*u*pi)
          return [r*(1.332+.07*f)*sin(a)*.8,(top?1:-1)*r*(.076+.102*f),r*(1.332+.07*f)*cos(a)]
        }),r*.021,7)
      })
    }
    if(part==='lid')return
    m.bead(blush,[0,r*.085,0],[r*.57,r*.14,r*.5],27,12)
    if(gem) {
      m.bead(paint('lacquer',0xfffbeb),[0,r*.39,r*.127],r*.26,40,22)
      m.bead(pane,[0,r*.39,r*.127],r*.268,36,17)
    }
  })
}

export function spiral(m: Workshop, at: P, r: number, left=false) {
  m.at(at,zero,()=>{
    const dir = left?-1:1
    function point(u:number,v:number):P {
      const a=dir*(v*15-1.1), f=r*Math.exp((v-1)*2.53), tube=f*.462
      const radius=.73*f+tube*cos(u*tau)
      return [radius*sin(a),radius*cos(a),sin(u*tau)*tube*.916]
    }
    m.patch(nacre,28,89,(u,v)=>[...point(u,v),.65+.36*cos(v*142),u,v],true,left)
    for(let i=12;i<=38;i++) {
      const t=i/38
      m.tube(i===38?gilt:wine,sequence(24,j=>point(j/24,t)),r*(i===38?.037:.009*t),6,0,true)
    }
  })
}

export function ray(m: Workshop) {
  m.bead(wine,zero,[.42,.061,.31],36,16)
  for(const k of signs) {
    m.at([k*.12,0,0],[0,k*.2,0],()=>m.bead(blush,[k*.18,0,0],[.18,.04,.264],24,11))
    for(let i=0;i<3;i++) m.bead(blue,[k*(.105+i*.083),.046,.083*sin(3*i)],[.051,.019,.047],19,7)
    m.bead(ink,[k*.06,.046,.207],.019)
  }
  m.tube(wine,[[0,0,-.21],[.03,.039,-.44],[-.08,.01,-.81]],[.063,.021,.003],10,22)
}

export function crab(m: Workshop, col=wine) {
  m.bead(col,[0,.18,0],[.239,.157,.188],36,14)
  for(const k of signs) {
    for(let i=0;i<5;i++){
      const a=(i-2)*.139
      m.tube(col,[[k*.128,.16,a*.3],[k*.27,.341,a],[k*(.56-abs(a)),.211,a*1.4],[k*(.569-abs(a)),0,a*1.41]],
        [.021,.031,.012,.003],9,13)
      m.bead(blush,[k*.27,.341,a],.032,12,6)
    }
    m.at([k*.081,.286,.119],zero,()=>eye(m,zero,.031))
  }
}

/** The long arms move about separate roots, not with the hull or window. */
export function poulp(s: Stage, at: P, r: number, inkCloud=false) {
  const body=group(s.live,...at)
  body.name='The poulp'
  body.scale.setScalar(r)
  body.add(form('Poulp mantle',m=>{
    m.bead(mantle,[0,.47,-.16],[.569,.843,.604],53,29)
    m.bead(wine,[0,.047,0],[.541,.44,.492],42,19)
    for(const k of signs) m.at([k*.319,.249,.336],[0,k*.37,0],()=>eye(m,zero,.157,skin(0x42db94)))
    radial(19,(a,i)=>m.bead(blush,[.535*sin(a),.471+.127*sin(i*7),.572*cos(a)-.16],.031))
  }))
  for(const k of signs) {
    const beak=group(body,0,-.061,.409)
    beak.name=k>0?'Upper beak':'Lower beak'
    beak.add(form(`Horn beak ${k}`,m=>{
      m.tube(ebony,[[0,k*.093,0],[0,k*.126,.113],[0,k*.076,.189],[0,0,.232]],[.093,.071,.034,.004],15,18)
      for(let i=-4;i<=4;i++)m.rod(cream,[i*.017,k*.06,.109],[i*.016,k*.009,.141],.008,.002)
    }))
    action(s,p=>beak.rotation.x=-k*(.274+.23*sin(11*p)))
  }
  radial(8,(a,i)=>{
    const arm=group(body,.31*sin(a),-.138,.31*cos(a),a)
    arm.name=`Arm ${i}`
    arm.add(form('Curl of a tentacle '+i%3,m=>{
      const path=(v:number):P=>[.37*sin(v*6+i%3),-.918*sin(3*v)+.42*v,2.72*v]
      m.tube(i%3===2?wine:mantle,sequence(47,j=>path(j/46)),[.172,.138,.095,.057,.019,.002],18)
      for(let j=1;j<24;j++) for(const k of signs) {
        const v=j/25,[x,y,z]=path(v), w=.167*(1-v)
        m.at([x+w*k*.52,y-w*.79,z],[pi-.9*cos(v*3),0,k*.3],()=>{
          m.disc(blush,zero,w*.42,w*.218,14)
          m.hoop(nacre,[0,w*.105,0],.35*w,.087*w,16,6)
        })
      }
    }))
    action(s,t=>{
      arm.rotation.order='YXZ'
      arm.rotation.x=-.24+.43*sin(1.14*t+.85*i)
      arm.rotation.y=a+.12*sin(1.7*t+2*i)
    })
  })
  action(s,t=>{
    body.position.x=at[0]+r*.77*sin(.65*t)
    body.position.y=at[1]+.43*r*cos(.81*t)
    body.rotation.z=.21*cos(.68*t)
    body.rotation.y=.26*sin(.45*t)
  })
  if (inkCloud) {
    const ink=group(s.live,at[0]+3,at[1]-1,at[2])
    const rng=random(634)
    const cloud=form('Ink cloud',m=>{
      for(let i=0;i<35;i++) m.bead(paint('glass',0x231739),[rng()-.5,rng()*.7,rng()-.5],.085+.17*rng(),18,9)
    })
    ink.add(cloud)
    ink.name='Ink discharge'
  }
  return body
}

export function marineSnow(s: Stage, centre: P, width: number, height: number, quantity: number, light=false) {
  const rng=random(quantity)
  const points=new Float32BufferAttribute(Float32Array.from({length:quantity*3},(_,i)=>
    (rng()-.5)*(i%3===1?height:width)),3)
  const geometry=new BufferGeometry().setAttribute('position',points)
  const flakes=put(s.live,new Points(geometry,new PointsMaterial({
    size:light?.058:.029,color:light?0x87ffff:0xc7e7ed,opacity:light?.8:.58,transparent:true,depthWrite:false,
  })),...centre)
  flakes.name=light?'Living phosphorus':'Marine snow'
  if(light) {
    const rest=points.array.slice()
    action(s,p=>{
      flakes.position.x=centre[0]+.44*sin(.66*p)
      for(let i=0;i<quantity;i++){
        const y=rest[i*3+1]+height*.5+p*.12*(1+i%6*.15)
        points.setY(i,(y%height)-height*.5)
      }
      points.needsUpdate=true
    })
    return
  }
  s.ticks.push((t,_,dt)=>{
    flakes.position.x=centre[0]+.44*sin(.66*t)
    for(let i=0;i<quantity;i++) {
      const y=points.getY(i)+height*.5-dt*.062*(1+i%6*.15)
      points.setY(i,((y%height)+height)%height-height*.5)
    }
    points.needsUpdate=true
  })
}
