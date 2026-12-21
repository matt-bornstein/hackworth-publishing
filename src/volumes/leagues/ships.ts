import { brass, bronze, ebony, gilt, ivory, paint, rosewood, satinwood, silver, tone, walnut, type Paint } from '../../furniture/finishes'
import { pi, radial, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import { screw } from '../../furniture/ornament'
import type { Stage } from '../../world/stage'
import { box, glass, group, lit, metal, put, sign } from '../../world/workshop'
import { action, ease } from './log'
import { copper, form, ink, iron, oak, pane, ring, rope, steel, stud, wheel, zero } from './yard'

const { sin, cos, sqrt, max, pow } = Math
const tar=paint('satin',0x24201c), canvas=paint('batiste',0xe7dfbc)

/** From a clinker launch to a liner. Origin on the sheer line at midships;
 * the viewer can see the back of every strake from an open boat. */
export function shell(m: Workshop, half: number, beam: number, height: number, boards: number, col: Paint, closed=true,
  part:'whole'|'rent'|'plug'='whole') {
  const rim=(t:number,h:number,k:number):P=>{
    const x=t*2-1, w=sqrt(max(0,1-pow(x,4)))
    return [half*x*(.92+.08*h),height*(h-1)+height*.14*x**6,beam*k*w*(.18+.82*sqrt(h))]
  }
  for(const k of signs) {
    for(let i=0;i<boards;i++) {
      const p=tone(col,.81+.16*cos(15*i))
      const cut=part!=='whole'&&i>=3&&i<9
      if(part==='plug'&&!cut)continue
      const strips=cut?part==='plug'?[[.428,.572]]:[[0,.428],[.572,1]]:[[0,1]]
      for(const [start,end] of strips) {
        const along=(u:number)=>start+u*(end-start)
        const count=Math.round(56*(end-start))
        m.patch(p,count,2,(u,v)=>[...rim(along(u),(i+v)/boards,k),.72+.28*v,along(u)*half,v*height/boards],false,k<0)
        if(!closed) m.patch(oak,count,1,(u,v)=>rim(along(u),(i+v)/boards,k*.98),false,k>0)
        const n=Math.round(64*(end-start))
        m.tube(i===boards-1?brass:tar,sequence(n+1,j=>rim(along(j/n),(i+1)/boards,k)),.006*beam,6)
      }
    }
    if(part==='plug')continue
    m.tube(satinwood,sequence(85,j=>rim(j/84,1,k)),.036*beam,10)
    m.tube(gilt,sequence(85,j=>rim(j/84,.928,k)),.013*beam,8)
  }
  if(part!=='plug')m.patch(walnut,52,2,(u,v)=>rim(u,closed?1:0,1-2*v))
}

export function launch(canoe=false) {
  return form(canoe?'Dugout canoe':'Double-ended boat',m=>{
    const w=canoe?.46:.903
    shell(m,3.62,w,.779,8,canoe?rosewood:ink,false)
    for(let i=-5;i<=5;i++) {
      const f=1-(i/6)**4
      m.at([.553*i,0,0],zero,()=>{
        m.tube(rosewood,sequence(21,j=>{
          const a=(j/20-.5)*pi
          return [0,-.74*cos(a),.972*w*sin(a)*sqrt(f)]
        }),.029,8)
        if (!(i%2)) m.block(oak,[0,-.136,0],[.381,.052,1.96*w*sqrt(f)],.014)
        for(const k of signs) m.bead(brass,[0,-.107,w*k*.79*sqrt(f)],.015)
      })
    }
    for(const k of signs) {
      m.tube(rope,[[3.4*k,.082,0],[3.6*k,.32,0],[3.77*k,-.246,.17],[3.42*k,-.34,.318]],.018,10,21)
      m.at([0,0,k*w*.69],[.085,0,.064],()=>{
        m.rod(oak,[-2.56,0,0],[2.6,0,0],.027,.042,11)
        m.block(walnut,[2.2,0,0],[1.072,.041,.221],.011,.086)
      })
    }
  })
}

/** A complete sailing rig in metres. The shrouds converge above the
 * ratlines; there is air between the rope ladders and the bellied sails. */
export function rig(sails: boolean, mastHeight=12) {
  return form(`Standing rigging ${mastHeight} ${sails}`,m=>{
    const h=mastHeight, w=h*.244
    m.turn(walnut,zero,[[0,.231],[.2,.213],[.25,.165],[h*.49,.125],[h*.73,.082],[h,.047]],28)
    for(let i=0;i<14;i++) m.hoop(iron,[0,.26+i*h*.066,0],.166-.0083*i,.014,20,7)
    m.turn(iron,[0,h*.64,0],[[0,.18],[.173,.69],[.24,.71]],30)
    m.hoop(walnut,[0,h*.64+.73,0],.693,.033,30)
    radial(16,a=>m.rod(iron,[.69*cos(a),h*.64+.22,.69*sin(a)],[.69*cos(a),h*.64+.734,.69*sin(a)],.016))
    for (const k of signs) {
      for(let j=-2;j<=2;j++) m.rod(tar,[j*.45,.052,k*w],[0,h*.638,0],.024,.013)
      for(let j=1;j<22;j++){
        const f=j/24
        m.rod(rope,[-.9*(1-f),.05+h*.637*f,k*w*(1-f)],[.9*(1-f),.05+h*.637*f,k*w*(1-f)],.013)
      }
    }
    for(const [height,size] of [[.95,.69],[.75,.92],[.55,1.19]]) {
      const a=w*size
      m.at([0,height*h,0],[0,.22,0],()=>{
        m.rod(oak,[0,0,-a],[0,0,a],.063,.067,14)
        for(const k of signs) {
          m.rod(tar,[0,.018,a*k],[0,.162*h,0],.015)
          m.tube(rope,[[0,.04,k*a],[.1,-.19,k*a*.72],[0,-.23,k*a*.5],[0,0,0]],.017,8,15)
          m.bead(brass,[0,0,k*a],.072)
        }
        const sail=(u:number,v:number):P=>[.064+sin(pi*v)*a*(.25+.116*sin(u*pi))+.019*cos(u*75),
          -.182*h*v+v*.14*sin(pi*u),(u-.5)*a*(1.96-.125*v)]
        if(sails) {
          for(const b of [true,false]) m.patch(canvas,36,14,(u,v)=>[...sail(u,v),.86+.12*sin(75*u),u,v],false,b)
          for(let i=0;i<13;i++) m.tube(rope,sequence(19,j=>sail(i/12,j/18)),.009,6)
        } else {
          m.tube(canvas,sequence(31,j=>[0,-.117-.04*sin(j*2.3),a*(j/15-1)]),.158,11)
          for(let i=-6;i<=6;i++) m.at([0,-.082,a*i/7],[pi/2,0,0],()=>m.hoop(rope,zero,.184,.014))
        }
      })
    }
  })
}

export function steamer(sails=false, wreck=false, breach=false) {
  const g=form(`Coaster ${sails} ${wreck}${breach?' · pierced':''}`,m=>{
    shell(m,8.6,1.8,2.8,12,wreck?walnut:ink,true,breach?'rent':'whole')
    for(const j of signs) {
      m.at([0,0,j*1.806],[0,j<0?pi:0,0],()=>{
        for(let i=-6;i<=6;i++) {
          const x=i*.76, z=-.044-.037*(i/4)**4
          stud(m,ebony,[x,-.39,z],.142)
          ring(m,brass,[x,-.39,z+.013],.144,.019,17)
          m.rod(iron,[x,-.06,z],[x,.494,z],.022)
        }
        m.rod(oak,[-4.72,.49,-.041],[4.72,.49,-.041],.034)
      })
    }
    m.block(wreck?sableWood:ivory,[0,.551,0],[5.15,1.18,2.47],.058,.16)
    for(const k of signs) for(let i=-3;i<=3;i++) {
      m.block(ink,[i*.65,.69,k*1.244],[.42,.529,.033],.01)
      m.block(walnut,[i*.65,.69,k*1.27],[.036,.53,.037])
    }
    m.block(rosewood,[0,1.19,0],[5.481,.12,2.719],.019)
    if(!sails&&!wreck) for(const k of signs) {
      m.turn(copper,[k,1.25,0],[[0,.519],[.094,.519],[.126,.42],[1.9,.422]],29)
      m.disc(ink,[k,3.21,0],.45,.325,29)
      m.hoop(brass,[k,3.359,0],.451,.026)
    }
  })
  if(breach) {
    const plates=put(g,form('Ram plates',m=>shell(m,8.6,1.8,2.8,12,ink,true,'plug')),0,0,0)
    plates.name='Ram plates'
    g.add(form('Armoured broadsides',m=>{
      for(let j=-7;j<=7;j++)for(const k of signs) {
        const x=j*.781
        m.rod(iron,[x,-.61,1.637*k],[x,-.61,2.097*k],.089)
        m.rod(iron,[x,.211,1.612*k],[x,.211,2.03*k],.079)
      }
    }))
  }
  for(const k of signs) {
    const spar=put(g,rig(sails&&!wreck,8),k*4.29,0,0)
    if (wreck) spar.rotation.z=.58*k
  }
  return g
}
const sableWood=paint('veneer',0x523428)

export function lanternHouse() {
  return form('Lenticular glass in steel',m=>{
    m.turn(iron,zero,[[0,.871],[.087,.868],[.231,.692],[1.68,.546],[1.85,.451],[1.909,0]],52)
    for(const h of [.057,.193,1.319,1.682]) m.hoop(copper,[0,h,0],h<1?.74:.58,.041,44)
    for(const a of [0,pi]) m.at([0,1.076,0],[0,a,0],()=>{
      stud(m,ink,[0,0,.537],.485,.156)
      ring(m,copper,[0,0,.692],.445,.059,64)
      radial(22,b=>stud(m,brass,[.442*sin(b),.442*cos(b),.75],.019))
      m.bead(pane,[0,0,.694],[.409,.409,.118],46,21)
      for(let j=1;j<11;j++) ring(m,silver,[0,0,.811-.00091*j*j],j*.039,.006,60)
    })
  })
}

export function hatch() {
  return form('Elliptical hatch cover',m=>{
    m.turn(iron,zero,[[0,.726],[.17,.723],[.196,.67],[.22,.638]],60)
    for(const h of [.04,.16,.221]) m.hoop(steel,[0,h,0],h>.2?.598:.72,.015,53,7)
    radial(26,a=>screw(m,[.61*sin(a),.219,.61*cos(a)],.024))
    m.at([0,.295,0],[-pi/2,0,0],()=>wheel(m,.373,false))
    for(const k of signs) m.block(copper,[.46*k,.241,-.329],[.19,.086,.082],.013)
  })
}

// The submerged profile first becomes legible during the Crespo walk.
// Overlapping runs of iron plates taper toward either end of the vessel.
export function nautilus(dressed=true) {
  const ship=form('The Nautilus below water',m=>{
    const point=(u:number,v:number,lip=0):P=>{
      const d=2*v-1,w=4.14*pow(max(0,1-d**6),.61)+lip
      return [d*34.4,w*cos(u*tau),w*sin(u*tau)]
    }
    for(let i=0;i<18;i++) {
      const q=i/18
      m.patch(i%3===0?steel:iron,48,7,(u,v)=>[...point(u,q+v/18),
        .71+.264*sin(pi*v)+.12*cos(u*tau),23*u,q+v*3.73],true)
      if(!i) continue
      m.tube(steel,sequence(56,j=>point(j/56,q,.027)),.054,8,0,true)
      for(let j=0;j<46;j++) m.bead(bronze,point(j/46,q+.0019,.061),.059)
    }
    for(const k of signs) {
      m.at([0,0,k*4.086],[0,k>0?0:pi,0],()=>{
        for(const x of [-13,-9,0,9,13]){
          const r=x===0?1.586:.611
          stud(m,bronze,[x,0,0],r,.137)
          stud(m,ink,[x,0,.125],r*.926)
          ring(m,brass,[x,0,.203],r*.978,.059,54)
          m.bead(pane,[x,0,.204],[.879*r,.879*r,.28*r],34,16)
          radial(28,a=>stud(m,gilt,[x+r*.975*sin(a),r*.975*cos(a),.264],.033))
        }
      })
    }
    m.block(iron,[0,3.77,0],[35.73,.704,4.28],.122,.492)
  })
  if(!dressed) return ship
  put(ship,lanternHouse(),-12.5,4.08,0,pi/2)
  put(ship,lanternHouse(),12.5,4.08,0,pi/2)
  put(ship,hatch(),3,4.08,0)
  put(ship,launch(),-5,4.29,0)
  return ship
}

export function capstan() {
  return form('Two-speed capstan',m=>{
    m.turn(iron,zero,[[0,.574],[.074,.57],[.096,.436],[.126,.431],[.192,.292],[.394,.224],[.62,.242],
      [.71,.294],[.76,.396],[.848,.396],[.893,.292]],46)
    m.tube(rope,sequence(392,i=>{
      const a=i/391,r=.264+.08*(a-.5)**2
      return [r*sin(a*tau*9),.231+.446*a,r*cos(a*tau*9)]
    }),.024,12,0,false,.134)
    for(const h of [.096,.776,.84]) m.hoop(brass,[0,h,0],h>.2?.396:.523,.014,42)
    radial(14,a=>screw(m,[.488*sin(a),.077,.488*cos(a)],.031))
    radial(7,a=>m.at([0,.81,0],[0,a,0],()=>{
      m.rod(brass,[0,0,.37],[0,.04,.573],.034,.027)
      m.bead(walnut,[0,.04,.574],.043)
    }))
    m.turn(copper,[0,.88,0],[[0,.2],[.043,.2],[.057,.121],[.136,.083],[.176,0]])
  })
}

export function standard(s: Stage, x: number, z: number, opening: number) {
  const pole=group(s.fixed,x,0,z)
  box(pole,metal(),.047,4.91,.047,0,2.455,0)
  s.block(x,z,.162,.162)
  const cloth=group(s.live,x,4.1,z)
  cloth.name='Nemo’s standard'
  box(cloth,0x111115,1.93,1.18,.026,.971,0,0)
  for(const k of signs) sign(cloth,'N',.796,.725,.966,0,k*.018,'#101017','#ebc359').rotation.y=k<0?pi:0
  const raise=Math.round((opening%10000)*1e8)/1e8
  action(s,t=>{
    const u=ease(t,raise,raise+.256)
    cloth.visible=t>=raise
    cloth.scale.x=.07+.93*u
    cloth.position.y=1.63+2.47*u
    cloth.rotation.y=.224*sin(t*2)+.057*sin(7*t)
    cloth.rotation.z=.046*sin(3.6*t)
  })
}

export function spyglass(m: Workshop) {
  m.at(zero,[pi/2,0,0],()=>{
    for(const [r,a,b] of [[.024,-.137,0],[.034,0,.186],[.043,.186,.286]]){
      m.turn(r>.032?ink:bronze,zero,[[a,r],[b,r]],28)
      for(const y of [a+.011,b-.011]) m.hoop(gilt,[0,y,0],r,.005,32)
    }
    m.disc(pane,[0,.29,0],.037,.008)
  })
}

export function fanlight(s: Stage, x: number, z: number, retract=false) {
  const g=group(retract?s.live:s.fixed,x,0,z)
  g.add(lanternHouse())
  for(const k of signs) {
    box(g,glass(0x86f8e9),.55,.55,.02,0,1.083,.707*k)
    box(g,lit(0xc6fdff),.517,.517,.008,0,1.083,.702*k)
  }
  s.block(x,z,1.78,1.79)
  const lamp=s.lightAt(x,1.21,z+1.01,0x8fe8ff,9,6)
  if(retract){
    g.name=x<0?'Retracting lantern':'Retracting pilot cage'
    const obstacle=s.walls.at(-1)!,atRest=obstacle.slice()
    action(s,p=>{
      const down=ease(p,46.609,46.687)
      g.position.y=-1.927*down
      lamp.position.y=1.21+g.position.y
      lamp.intensity=9*(1-down)
      obstacle.forEach((_,j)=>obstacle[j]=down===1?-121:atRest[j])
    })
  }
}
