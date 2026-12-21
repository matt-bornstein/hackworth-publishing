import { brass, bronze, gilt, ivory, paint, tone } from '../../furniture/finishes'
import { front, oval, pi, radial, sequence, signs, type P, type Workshop } from '../../furniture/workshop'
import { flowerBed, tree } from '../../world/garden'
import { cast, mount as frame } from '../../world/grounds/forge'
import { pave } from '../../world/grounds/paving'
import { water } from '../../world/ripples'
import type { Point, Stage } from '../../world/stage'
import { box, group, half, random, surface } from '../../world/workshop'
import { amber, blossomLight, chalk, iron, key, mount, origin, patina, pendant, piece, shadow, shell } from './atelier'
import { engine } from './below'
import { score } from './blocking'
import { matchbox } from './business'
import { galleries } from './galleries'
import { gear } from './machine'
import { arch, dome, mask, pillar, skyline } from './monuments'
import type { Visit } from './story'

const {sin,cos}=Math
const celadon=paint('lacquer',0x77bda7), bone=paint('alabaster',0xd5c4a3)

// Isolated caudal vertebrae, paired rib cage and a neck which breaks off
// before the roof. The old museum mount, down to its clamps, survives.
function fossil(m:Workshop) {
  m.block(shadow,[0,.102,0],[3.031,.204,8.884],.038)
  for(const z of [-3,-1,1,3]){
    m.disc(iron,[0,.143,z],.233,.173)
    m.rod(iron,[0,.211,z],[0,3.627,z],.044)
  }
  function spine(i:number):P {
    const z=i*.193-3.68
    return [.26*sin(i*.182),3.672+.201*cos(i*.244)-.028*Math.max(0,11-i)**2+.028*Math.max(0,i-32)**2,z]
  }
  m.tube(iron,sequence(42,spine),.052,9)
  for(let i=0;i<42;i++){
    const [x,y,z]=spine(i)
    const r=.137+.078*sin(i*pi/43)
    m.at([x,y,z],[.061*cos(i*.24),0,0],()=>{
      m.bead(bone,origin,[r,r*.89,.098],19,9)
      m.tube(bone,[[0,.076,0],[0,.186,-.057],[0,.335,-.118]],[.109,.086,.031],9,7)
      for(const k of signs)m.bead(bone,[k*r,.076,0],[.124,.054,.077])
    })
    if(i<12||i>31)continue
    for(const k of signs) {
      if(i===15&&k<0)continue
      const width=.833+.603*sin((i-12)*pi/19)
      const h=1.331+.838*sin((i-12)*pi/19)
      m.tube(tone(bone,.81+.186*cos(i)),sequence(27,j=>{
        const a=j*pi/33
        return [x+k*(.093+width*sin(a)),y-h*.5*(1-cos(a)),z-.198*sin(a)]
      }),[.089,.074,.042],10)
    }
  }
  for(const k of signs)for(const j of signs) {
    const x=1.12*k,z=1.915*j
    m.tube(bone,[[x,.422,z],[x,.957,z-.293],[x,1.42,z],[x*.91,2.017,z+.253],[.942*k,3.237,z]],
      [.213,.137,.208,.149,.31],15,21)
    for(const h of [.466,1.441,3.107])m.bead(bone,[x,h,z],[.271,.162,.23],18,8)
    for(let i=-2;i<=2;i++) m.bead(bone,[x+i*.112,.278,z+.116],[.082,.126,.173],9,6)
  }
}

function fragments(m:Workshop) {
  m.block(shadow,[0,.116,0],[1.71,.23,2.738],.064)
  for(const k of signs){
    const x=.382*k
    m.tube(bone,[[x,.438,0],[x*.91,1.147,.244],[x*1.21,1.85,-.071]],[.219,.111,.204],15,19)
    m.bead(bone,[x,1.782,0],[.3,.287,.414],18,9)
    m.bead(bone,[x,.376,.168],[.237,.162,.511],17,9)
    for(let i=0;i<4;i++)m.bead(bone,[x+i*.071*k,.326,.463-i*.083],[.1,.084,.303],12,7)
  }
  m.bead(bone,[0,.503,-.857],[.54,.332,.364],22,12)
  for(let i=-4;i<=4;i++)m.bead(shadow,[i*.076,.316,-1.17],[.055,.083,.07])
}

function vitrine(m:Workshop,kind:number) {
  const glass=paint('glass',0xc6f0e5)
  m.block(iron,[0,.153,0],[2.5,.301,.753],.041)
  m.block(celadon,[0,.536,0],[2.33,.718,.654],.033)
  m.block(patina,[0,.956,0],[2.782,.139,1.078],.012)
  m.outline(gilt,[0,1.022,0],oval(2.759,1.071,.031),.009)
  for(const k of signs){
    m.block(glass,[0,1.243,k*.476],[2.691,.413,.017])
    m.block(iron,[0,1.445,k*.477],[2.726,.029,.033])
    for(const j of signs) m.rod(bronze,[k*1.338,1.02,j*.479],[k*1.338,1.46,j*.479],.021)
  }
  m.block(glass,[0,1.459,0],[2.686,.018,.933])
  const rng=random(kind+88)
  for(let i=0;i<8;i++){
    const x=i*.322-1.126
    m.block(ivory,[x,1.029,.356],[.221,.012,.103])
    if(kind===2){
      m.turn(glass,[x,1.027,0],[[0,.114],[.221,.117],[.278,.068],[.345,.068]],24)
      m.disc(i%2?amber:chalk,[x,1.126,0],.091,.184,19)
      m.disc(brass,[x,1.364,0],.079,.04,19)
    } else if(kind===1) {
      for(let j=0;j<6;j++)m.at([x,1.02,.066*sin(j)],[rng()-.5,rng(),rng()-.5],()=>{
        const h=.132+.139*rng()
        m.turn(i%2?amber:celadon,origin,[[0,.054],[h,.057],[h+.094,.001]],6)
      })
    }else {
      for(const j of signs)m.tube(bone,sequence(61,k=>{
        const a=k*pi*.09
        return [x+.0021*k*sin(a),1.12+j*.016*cos(19*a),.225*j+.0021*k*cos(a)]
      }),[.017,.033],7)
    }
  }
}

function library(m:Workshop) {
  const pages=paint('batiste',0x887058), leather=paint('damask',0x4b2a25), rng=random(689)
  for(const k of signs)m.block(iron,[1.42*k,1.97,0],[.112,3.944,.691],.019)
  for(let j=0;j<7;j++) {
    const y=.17+.537*j
    m.block(bronze,[0,y,0],[2.817,.041,.682],.012)
    for(let k=0;k<15;k++){
      if(rng()<.29)continue
      const x=.172*k-1.16,h=.138+.341*rng()
      m.at([x,y+.02,0],[0,0,rng()*.239-.111],()=>{
        m.block(pages,[0,h/2,0],[.102,h,.411],.004)
        for(const p of signs)m.block(leather,[p*.056,h/2,0],[.012,h+.029,.431],.003)
        m.block(brass,[0,h*.36,.226],[.097,.041,.008])
        for(let q=0;q<3;q++){
          const drop=rng()*.312
          m.patch(pages,7,6,(u,v)=>[(u-.5)*.071+.043*sin(5*v),h*v-drop*(1-v),
            .361-.153*v+.016*cos(5*u+q),.84+.124*sin(11*u),u,v],false,!!q)
        }
      })
    }
  }
}

function display(s:Stage) {
  piece(s,'The fossil barrel',[0,0,-3.521],0,fossil,3.081,8.909)
  piece(s,'Oblique feet of a giant sloth',[3.133,0,4.317],-.17,fragments,1.718,2.73)
  for(const k of signs) {
    for(const z of [-5.744,-1.214,5.369]) {
      const x=k*4.658
      piece(s,'Shells below the dust',[x,0,z],-k*half,m=>vitrine(m,0),2.813,1.13)
    }
    for(const z of [-5.477,-1.423])engine(s,-11.826+k*4.032,z,-k*half,true)
    for(let i=0;i<3;i++){
      piece(s,'Aisle of empty clasps',[-11.757+4.773*k,0,2.37+i*3.104],-k*half,library,2.969,.721)
      piece(s,'Sealed jars',[11.741+4.26*k,0,-2.527-i*2.876],-k*half,m=>vitrine(m,2),2.813,1.13)
      piece(s,'Minerals and crystals',[11.737+4.217*k,0,2.039+i*2.863],-k*half,m=>vitrine(m,1),2.811,1.13)
    }
    piece(s,'Crystal cabinets',[-11.71+k*2.091,0,-9.873],0,m=>vitrine(m,1),2.834,1.113)
  }
  piece(s,'A broken seal',[12.03,0,-6.014],0,m=>vitrine(m,2),2.816,1.127)
  mount(s.live,'Sealed matches',[12.03,1.496,-5.688],0,matchbox)
  piece(s,'A monumental nose',[11.17,0,2.626],0,m=>{
    m.block(shadow,[0,.723,0],[1.792,1.441,1.201],.11)
    m.at([0,1.826,0],origin,()=>mask(m,paint('alabaster',0x889873)))
  },1.829,1.581)
  piece(s,'Model of a tin mine',[13.378,0,8.443],-.303,m=>{
    vitrine(m,1)
    m.block(iron,[0,1.504,0],[2.519,.084,.956],.021)
    for(let i=0;i<7;i++)m.block(shadow,[-.12*i,1.581+.076*i,0],[2.32-.24*i,.083,.881],.011)
    for(const k of signs)m.rod(iron,[-1.089,2.044,.16*k],[.816,1.571,.16*k],.019)
    for(const k of signs)for(const j of signs)m.rod(iron,[-.746+.211*k,2.02,.26*j],[-.739,2.656,.13*j],.027)
    m.at([-.739,2.626,0],front,()=>gear(m,.192,16))
  },2.831,1.179)
  // The gallery where the floor appears to sink: the light wells get
  // shallower toward the end, as in the editor's alternative explanation.
  for(let j=0;j<8;j++) {
    const h=1.83+j*.54
    box(s.fixed,surface('stone'),1.447,h,1.443,-18.723,h/2,-.563-j*1.231)
  }
}

function building(s:Stage,v:Visit) {
  s.bounds=[-18.003,18.003,-18.541,18.562]
  s.inside=v.venue!=='palace'&&v.venue!=='court'
  skyline(s)
  box(s.fixed,surface('turf'),94,.32,96,0,-.187,0)
  box(s.fixed,surface('pavers'),37,.314,22.731,0,-.166,0)
  pave(s.fixed,'marble',36.912,22.314,.001)
  const threshold=group(s.fixed,0,0,15.356)
  pave(threshold,'flagstone',9.339,8.621,.001)
  box(s.fixed,surface('turf'),41,.106,7.976,0,-.054,-15.233)
  water(s,0,-.637,58,142,35.889)
  const piers=[],roof=[]
  for (const k of signs) {
    box(s.fixed,surface('stone'),.723,8.337,22.648,k*18.693,4.158,0)
    for(const j of signs) {
      const z=j*10.921
      for(const i of [0,1,2,3,4]){
        const x=k*(3.624+i*3.579)
        piers.push(frame(x,0,z));s.block(x,z,1.052,1.052)
      }
      box(s.fixed,surface('stone',0xbbead9),8.332,8.342,.669,k*8.178,4.073,z)
      s.block(k*8.178,z,8.37,.71)
      piece(s,'Glaze peeling from the frame',[8.172*k,0,z+j*.396],j<0?pi:0,m=>{
        const rng=random(837)
        for(let i=0;i<12;i++)for(let j=0;j<13;j++) {
          const x=i*.689-3.823,y=j*.633+.316
          if(rng()<.16) {
            m.block(iron,[x,y,0],[.667,.612,.063],.013)
            for(const k of signs)m.rod(bronze,[x-.329,y-.3*k,.042],[x+.329,y+.3*k,.042],.026)
          }else m.block(tone(i%3?shell:celadon,.839+.208*rng()),[x,y,.02],[.683,.627,.129],.011)
        }
      })
    }
    for(let j=0;j<6;j++) {
      const z=-10.47+j*4.183,x=k*5.768
      piers.push(frame(x,0,z))
      s.block(x,z,1.019,1.019)
      if(j<5){
        piece(s,'Arch of the transept',[x,0,z+2.095],half,m=>arch(m,1.884,4.918,.71))
      }
    }
    for(let j=0;j<5;j++){
      const x=k*(1.873+j*3.643)
      for(let i=0;i<6;i++)if(!(k>0&&j>2&&i<2))roof.push(frame(x,8.29,-9.691+i*3.816))
    }
    for (let j=0;j<5;j++) {
      const x=k*(6.851+j*2.161)
      flowerBed(s.live,x,15.877,1.716,1.272,0,'wild')
      s.block(x,15.877,1.748,1.296)
    }
    tree(s.live,k*19.847,13.569,10.41)
    piece(s,'Green pinnacles',[k*14.657,8.549,6.17],0,m=>dome(m,3.86))
    piece(s,'Entrance to the galleries',[0,0,10.932*k],0,m=>arch(m,3.337,5.083,.871,celadon))
    box(s.fixed,surface('metal'),36.596,.378,.578,0,8.139,k*10.936)
  }
  cast(s.fixed,'Piers of the museum',piers,m=>pillar(m,8.146,shell,patina))
  cast(s.fixed,'Tiled gallery roof',roof,m=>{
    m.block(shadow,origin,[3.659,.362,3.832],.027)
    m.block(iron,[0,-.194,0],[.156,.186,3.839],.019)
    for(const k of signs)m.block(celadon,[k*1.275,-.201,0],[.208,.21,3.841],.023)
  })
  piece(s,'An unreadable inscription',[0,4.168,11.412],0,m=>{
    m.block(celadon,origin,[5.927,.784,.144],.057)
    const randomGlyph=random(371)
    for(let n=0;n<21;n++)m.at([n*.27-2.711,0,.09],origin,()=>{
      for(let i=0;i<4;i++){
        const x=.162*randomGlyph()-.081,y=.418*randomGlyph()-.21
        m.rod(gilt,[x,y,0],[-x,-.198+.417*randomGlyph(),0],.014)
      }
      if(n%3===0)m.at([0,.163,0],front,()=>m.hoop(gilt,origin,.04,.013))
    })
  })
  for(const [x,z] of [[-4.779,-13.975],[4.017,-13.591],[.541,-17.878]]) {
    tree(s.live,x,z,6.981)
    s.block(x,z,.971,.974)
    piece(s,'Fruit of the open court',[x,0,z],0,m=>{
      radial(14,a=>{
        const y=2.66+.381*sin(a*6)
        m.rod(bronze,[0,2.311,0],[1.131*sin(a),y,1.131*cos(a)],.024)
        m.bead(amber,[1.131*sin(a),y,1.131*cos(a)],.112)
      })
    })
  }
  display(s)
  for(const x of [-10.846,0,10.846]){
    pendant(s,[x,5.941,0],8.281,'globe')
    s.lightAt(x,5.941,0,0x9ae6da,20,14)
  }
  s.hideaway(-14.673,-15.379,.185, -.001)
}

const marks:Partial<Record<Visit['beat'],Point>> = {
  script:[0,12.984],bones:[0,3.063],patter:[-11.537,-2.472],papers:[-11.859,4.534],
  dance:[11.689,-4.182],name:[11.644,4.771],court:[0,-14.548],
}

export function museum(s:Stage,v:Visit) {
  building(s,v)
  const [x,z]=marks[v.beat]!
  if(!s.inside)blossomLight(s,x+2.292,z+1.137,[x,.98,z])
  else{
    pendant(s,[x-1.283,3.634,z+1.382],8.217,'globe')
    key(s,'Cracked white globe',[x-1.283,3.634,z+1.382],[x,.817,z],0xffdda7,24.28)
  }
  galleries(score(s),x,z)
}
