import { type Group } from 'three'
import { armchair, bookcase, chair, clock, desk, lamp, piano, sofa, table } from '../../furniture'
import { brass, bronze, ebony, gilt, ivory, lit, paint, rosewood, silver, walnut } from '../../furniture/finishes'
import { front, oval, pi, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import { coupe } from '../../world/acting'
import { flowers, palm } from '../../world/garden'
import { cast, mount as frame } from '../../world/grounds/forge'
import { pave } from '../../world/grounds/paving'
import { telescope } from '../../world/interiors/collections/voyage'
import { accent, dial, exhibit, shoes, stand } from '../../world/interiors/heirlooms/bench'
import { armillary } from '../../world/interiors/heirlooms/collections'
import { valet } from '../../world/interiors/heirlooms/tailoring'
import { commode } from '../../world/interiors/curios'
import { setting, tumblerGlass } from '../../world/interiors/service'
import { moulding } from '../../world/interiors/studio'
import type { Point, Stage } from '../../world/stage'
import { ball, box, contact, glass, group, half, lit as glow, plane, put, random, sign, spark, surface } from '../../world/workshop'
import { amber, block, chalk, iron, key, mount, nickel, origin, pendant, piece, posy } from './atelier'
import { arc, ease, mix, score } from './blocking'
import { richmond } from './london'
import { gear, machine, spar } from './machine'
import type { Visit } from './story'

const { sin,cos }=Math
const ceiling=4.272
const trim = paint('veneer',0x583326)
const white = paint('lacquer',0xebe0c8)

/** Floor plan (north at the top). Each of the four main rooms opens onto
 * the passage, which runs through to the front door. There is a second
 * way out to the garden at the east end of the laboratory. */
type Aperture = [distance:number,width:number,window?:boolean]
function partition(s:Stage,x:number,z:number,length:number,yaw:number,openings:Aperture[],outer=false){
  const stain=outer?surface('wallpaper',0xe0cba1):surface('plaster',0xd8bc8d)
  const base=group(s.fixed,x,0,z,yaw)
  const collide=(mid:number,width:number)=>block(s,x+mid*cos(yaw),z-mid*sin(yaw),width,.352,yaw)
  function section(left:number,right:number) {
    const w=right-left
    if(w<=0)return
    const mid=(left+right)/2
    collide(mid,w)
    box(base,stain,w,ceiling,.235,mid,ceiling/2,0)
    const count=Math.ceil(w/.787)
    for(const k of signs){
      box(base,surface('panel'),w,1.14,.06,mid,.569,k*.135)
      for (const h of [.148,1.16,4.048]) {
        box(base,surface('cherry'),w,h>3?.302:.124,.101,mid,h,k*.152)
        box(base,surface('cherry'),w,.028,.134,mid,h+.063,k*.152)
      }
      if(w>.294)cast(base,'Boiserie',sequence(count,i=>frame(left+(i+.5)*w/count,.659,k*.168,k===1?0:pi)),m=>{
        const breadth=w/count
        m.block(walnut,origin,[breadth-.118,.693,.019],.009)
        moulding(m,trim,[0,0,.013],breadth-.172,.654,.046,true)
        moulding(m,brass,[0,0,.017],breadth-.217,.606,.005)
      })
    }
  }
  let from=0
  for(const [mid,w,sash] of openings) {
    section(from,mid-w/2)
    from=mid+w/2
    const high=sash?3.674:2.799
    box(base,stain,w,ceiling-high,.237,mid,(high+ceiling)/2,0)
    if(sash) {
      collide(mid,w)
      box(base,surface('panel'),w,.721,.252,mid,.36,0)
      box(base,glass(0xa5d6dc,.17),w,high-.72,.01,mid,(high+.72)/2,0)
    }
    const casing=group(base,mid,0,0)
    cast(casing,sash?'Raised sash':'Door casing',[frame(0),frame(0,0,0,pi)],m=>{
      const paintwork=sash?white:trim
      for(const k of signs){
        m.block(paintwork,[k*w/2,high*.5,.126],[.173,high,.169],.011)
        for(const dx of [-.047,0,.047])m.rod(k===1?brass:walnut,[k*w/2+dx,.086,.209],[k*w/2+dx,high,.209],.009)
        m.block(paintwork,[k*w/2,high,.163],[.19,.205,.142],.009)
        m.bead(brass,[k*w/2,high,.231],[.072,.072,.019],14,7)
      }
      for(const y of [high,high+.117])m.block(paintwork,[0,y,.177],[w+.261,.095,.164],.014)
      if(!sash)return
      m.block(white,[0,.718,.152],[w+.274,.108,.35],.017)
      for(let i=-2;i<=2;i++)m.block(white,[i*w/5,2.22,.037],[.032,2.947,.037])
      for(let i=0;i<=6;i++)m.block(white,[0,.734+i*.487,.037],[w,i===3?.081:.031,.044])
      for(const k of signs){
        const fabric=paint('damask',0x834537)
        m.patch(fabric,42,28,(u,v)=>{
          const sweep=.38+.41*cos(v*5.13+.9)**2
          return [k*(w/2+.177-u*sweep),.129+3.647*v+.039*sin(u*18),.328+.071*cos(u*tau*6),.881+.178*cos(u*tau*6),u,v*2]
        },false,k===1)
        m.tube(gilt,sequence(25,i=>[k*(w/2+.16-i*.016),1.41+.051*cos(i*.21),.436+.017*cos(i)]),.012,7)
      }
    })
  }
  section(from,length)
}

function shell(s:Stage,v:Visit) {
  box(s.fixed,surface('oak'),24,.189,21,0,-.103,-1.5)
  const floor=group(s.fixed,0,0,-1.5)
  pave(floor,'parquet',24,21,0)
  partition(s,-12,-12,24,0,[[2.14,2,true],[9.68,2.022,true],[19.88,2.309,true]],true)
  partition(s,-12,9,24,0,[[2.51,1.95,true],[7.141,1.914,true],[12,2.191],[16.74,1.82,true],[21.531,2,true]],true)
  partition(s,-12,-12,21,-half,[[4.84,2.19,true],[16.62,2.4,true]],true)
  partition(s,12,-12,21,-half,[[4.989,2.27],[11.75,1.68,true]],true)
  partition(s,-12,-2,24,0,[[5.792,2.51],[17.82,2.46]])
  partition(s,-12,1.5,24,0,[[4.819,2.49],[12,3.789],[19,2.271]])
  partition(s,0,-12,10,-half,[])
  for(const k of signs)partition(s,k*2,1.5,7.5,-half,[[3.794,2.09]])
  // Leave a genuine hole for the workshop lantern roof.
  const plaster=surface('plaster',0xf0ddb9)
  for(const [x,z,w,d] of [[-6,-1.5,12,21],[6,3.663,12,10.674],[6,-11.6,12,1.24],
    [1.03,-6.33,2.06,9.3],[10.973,-6.33,2.054,9.3],[6,-2.573,8,1.801]]) {
    box(s.fixed,plaster,w,.281,d,x,ceiling+.126,z)
  }
  for(const k of signs) {
    const pane=group(s.fixed,6,ceiling,-7.22+k*1.94)
    pane.rotation.x=k*.39
    for(let i=-4;i<=4;i++){
      box(pane,surface('metal'),.095,.156,4.282,i,.759,0)
      if(i===4)continue
      for(let j=0;j<4;j++) {
        if(v.beat==='gone'&&i===-1&&k===1&&j===1)continue
        box(pane,glass(0xbee3eb,.31),.961,.052,1.044,i+.5,.802,j*1.061-1.568)
      }
    }
    for(let i=-2;i<=2;i++)box(pane,surface('metal'),8.226,.148,.108,0,.766,i*1.05)
  }
  for(const x of [2,10]) piece(s,'Triangular skylight end',[x,ceiling,-7.22],0,m=>{
    for(let i=-13;i<=13;i++)m.block(chalk,[0,.743-.054*Math.abs(i),.287*i],[.134,1.486-.108*Math.abs(i),.296])
  })
  for(const k of signs){
    box(s.fixed,surface('brick'),1.168,1.987,.931,k*7.644,5.21,3.315)
    box(s.fixed,surface('stone'),1.297,.137,1.05,k*7.644,6.181,3.315)
  }
  richmond(s,v)
}

function hearth(s:Stage,v:Visit,x:number,z:number,yaw:number){
  const facing = group(s.fixed,x,0,z,yaw)
  const x0=x+.291*sin(yaw),z0=z+.291*cos(yaw)
  block(s,x0,z0,2.74,.968,yaw)
  cast(facing,'Ashburton chimneypiece',[frame(0)],m=>{
    m.block(ebony,[0,.644,.009],[2.39,1.26,.42],.019)
    m.block(iron,[0,.066,.381],[2.638,.127,1.027],.027)
    for(const k of signs){
      m.block(rosewood,[k*.931,.843,.215],[.444,1.695,.682],.038)
      m.flutes(walnut,[k*.931,.22,.547],16,[[0,.177,0],[.187,.17,.014],[1.04,.147,.013],[1.244,.166,0]])
      for(const y of [.224,.352,1.341,1.399])m.hoop(brass,[k*.931,y,.548],.166,.012,32)
      m.block(brass,[k*.697,.71,.439],[.046,1.21,.086],.009)
      m.turn(bronze,[k*.573,.12,.738],[[0,.067],[.081,.079],[.221,.034],[.477,.031],[.531,.061]],18)
      m.bead(gilt,[k*.573,.689,.738],.079)
    }
    for(let i=-6;i<=6;i++) {
      m.rod(iron,[.089*i,.13,.74],[.089*i,.537,.74],.016)
      m.bead(brass,[.089*i,.511,.74],.028)
      m.bead(iron,[.088*i,.161,.513],[.149,.118,.137])
    }
    m.block(rosewood,[0,1.503,.19],[2.37,.516,.777],.041)
    moulding(m,walnut,[0,1.504,.583],1.21,.265,.048,true)
    for(let i=-8;i<=8;i++)m.block(brass,[i*.14,1.747,.615],[.051,.081,.109],.008)
    m.block(walnut,[0,1.861,.229],[2.705,.145,.926],.02)
    m.outline(gilt,[0,1.895,.227],oval(2.71,.93,.046),.014)
    for(const k of signs){
      m.turn(brass,[k*.913,1.934,.44],[[0,.091],[.029,.093],[.061,.039],[.186,.019],[.214,.066]],24)
      m.disc(ivory,[k*.913,2.312,.44],.027,.294)
    }
  })
  put(facing,clock(),0,1.936,.351)
  const flames=group(s.live,x,0,z,yaw)
  const candles=signs.map(k=>ball(flames,glow(0xffc674,2),.019,.057,.021,k*.913,2.516,.44))
  const sparks=sequence(15,i=>{
    const f = ball(flames,glow(i%2?0xe75a18:0xffbc49,2.117),.038,.131,.061,.069*(i-7),.328,.47+sin(i*2)*.087)
    f.rotation.z=.328*cos(i*6)
    return f
  })
  spark(flames,0,.449,.768,0xff972e,1.94,.81)
  const glowLight=s.lightAt(x+.92*sin(yaw),.521,z+.92*cos(yaw),0xff8135,3.87,6.63)
  score(s).frame(p=>{
    candles.forEach((flame,i)=>{
      flame.name=i?'The right taper':'The left taper'
      const blownOut=i===0&&(v.beat==='absence'||v.beat==='vanish'&&p>=6.707)
      flame.visible=v.line<30001&&!blownOut
    })
  })
  s.ticks.push(t=>{
    sparks.forEach((f,i)=>{
      f.scale.y=.171+.063*cos(5*t+i*3.14)+.037*sin(14*t+i*2)
      f.rotation.z=.142*sin(t*3+i*5)
    })
    glowLight.intensity=(s.late?3.87:1.69)+.326*cos(16*t)
  })
}

function furniture(s:Stage,obj:Group,[x,z]:Point,yaw:number,w:number,d:number) {
  put(s.fixed,obj,x,0,z,yaw)
  contact(obj,0,.012,0,w*1.38,d*1.47)
  block(s,x,z,w,d,yaw)
  return obj
}

function folio(m:Workshop) {
  for(let i=0;i<14;i++)m.at([0,.017+i*.006,0],[0,.066*cos(i*7),0],()=>{
    m.block(i%2?ivory:chalk,origin,[.426,.006,.331],.001)
  })
  m.at([0,.102,0],origin,()=>{
    for(let i=-4;i<=4;i++) m.block(iron,[.091,0,.021*i],[.144+.02*cos(i),.002,.002])
    for(let j=0;j<3;j++)m.hoop(bronze,[-.082,.003,0],.042+.021*j,.0018,36)
    radial(12,a=>m.rod(iron,[-.088,.003,0],[-.088+.086*sin(a),.003,.086*cos(a)],.001))
  })
}

function fireplaceFurniture(s:Stage,v:Visit) {
  const r=score(s)
  hearth(s,v,-6,-11.773,0)
  const rug=plane(s.fixed,surface('rug'),7.261,5.921,-6,.011,-7.364,true)
  rug.receiveShadow=true
  const early = v.line<30001
  const began = v.beat==='cube'||v.beat==='portrait'||v.beat==='interest'||v.beat==='balloon'
  const witness = v.beat==='specimens'||v.beat==='doubt'
  for (const [i,[x,z,a]] of seats.entries()) {
    if (i===0&&began||i===6&&(v.beat==='demonstration'||v.beat==='vanish'))continue
    const colour=i===0?'#783230':i%2?'#37615c':'#865344'
    const chair=put(s.live,armchair(colour),x,0,z,a)
    chair.name=`Patent chair ${i}`
    contact(chair,0,.012,0,1.37,1.31)
    r.block(chair,.971,.901)
    if(i===0&&v.beat==='demonstration')r.frame(p=>{chair.position.z=z-.54*(1-ease(p,1.385,1.406))})
    if(i===1&&v.beat==='demonstration')r.frame(p=>{chair.position.x=x-.39*(1-ease(p,1.642,1.701))})
  }
  for(const x of [-10.819,-1.258]) {
    const side=furniture(s,table('side'),[x,-8.99],0,.683,.683)
    for (const k of signs) coupe(side,k*.143,.806,.03*k)
    flowers(side,0,.72,-.09,0xedc5ad)
  }
  const octagon=mount(s.live,'Patent octagonal table',[-6,.009,-7.414],0,m=>{
    m.turn(rosewood,origin,[[.663,.552],[.682,.572],[.709,.569],[.714,.541]],8)
    m.outline(brass,[0,.702,0],ring(.574,8),.006,7)
    m.outline(gilt,[0,.715,0],ring(.527,8),.005,6)
    radial(4,a=>m.at(origin,[0,a+pi/4,0],()=>{
      m.turn(walnut,[0,0,.381],[[0,.031],[.05,.037],[.29,.029],[.418,.041],[.503,.058],[.602,.044],[.674,.052]],22)
      m.flutes(rosewood,[0,0,.381],12,[[.078,.038,0],[.318,.047,.009],[.423,.048,0]])
      m.hoop(gilt,[0,.534,.381],.056,.005)
    }))
  })
  r.block(octagon,1.084,1.084)
  const shade=put(s.live,lamp(),-5.692,.724,-7.385)
  shade.name='The shaded lamp'
  shade.scale.setScalar(.793)
  if(v.beat==='demonstration')r.frame(p=>{
    const pull=.74*(1-ease(p,1.251,1.333))
    octagon.position.z=-7.414+pull
    shade.position.z=-7.385+pull
  })
  const demonstration = v.beat==='demonstration'||v.beat==='vanish'
    ? machine(s,v,[-6.217,.724,-7.611],.779,'scale'):undefined
  if (began) {
    mount(s.live,'A solid with duration',[-6.127,.724,-7.468],.39,m=>{
      for(const side of signs) for(const k of signs) for(const j of signs) {
        const node:P=[.128*k,.131+.128*side,.128*j]
        if(k===-1) m.rod(brass,node,[.128,node[1],node[2]],.005)
        if(j===-1) m.rod(brass,node,[node[0],node[1],.128],.005)
        if(side===-1)m.rod(brass,node,[node[0],.259,node[2]],.005)
        m.bead(amber,node,.017)
      }
    })
  }
  if (witness||v.beat==='pause')mount(s.live,'Two unfamiliar flowers',[-6.164,.727,-7.383],-.37,m=>{
    m.at([0,.014,0],[half,0,0],()=>posy(m,true))
  })
  if(early){
    piece(s,'Sections of a life and a weather record',[-8.989,0,-9.983],.734,m=>{
      for(const k of signs) m.rod(walnut,[.612*k,0,0],[0,2.175,-.157],.032)
      m.rod(walnut,[0,.002,-.493],[0,2.165,-.157],.031)
      m.block(rosewood,[0,1.402,0],[1.784,1.283,.116],.041)
      m.block(ivory,[0,1.402,.062],[1.694,1.173,.025])
      for(let j=0;j<4;j++) {
        const x=.39*(j-1.5),h=1.615+j*.029
        m.bead(chalk,[x,1.664,.079],[.159,.216,.009])
        m.bead(iron,[x,h,.092],[.059,.069,.009],18,8)
        m.bead(iron,[x+.049,h-.017,.094],[.024,.017,.009])
        m.bead(iron,[x,h-.096,.092],[.087,.046,.01])
      }
      for(let k=0;k<6;k++)m.rod(bronze,[-.757,1.016+.067*k,.086],[.757,1.016+.067*k,.086],.002)
      m.tube(iron,sequence(43,i=>[-.757+i*.036,1.161+.118*sin(.159*i)+.042*sin(i),.091]),.007)
    },1.77,.71)
  }
  for(let j=0;j<3;j++) furniture(s,bookcase(),[-.443,-4.38-j*1.48],-half,1.451,.425)
  for(let i=0;i<2;i++)furniture(s,bookcase(),[-11.552,-4.041-i*1.49],half,1.454,.421)
  exhibit(s,'An astronomer’s globe',[-9.922,-3.294,0],1.029,1.029,armillary)
  exhibit(s,'A chess cabinet',[-2.554,-3.038,pi],1.681,.524,m=>commode(m))
  // Eight sconces plus the two mantel lights and the table lamp.
  const sconces=sequence(8,i=>frame(i%2?-11.69:-.31,2.499,-3.953-Math.floor(i/2)*1.867,i%2?half:-half))
  cast(s.fixed,'Silver wall brackets',sconces,m=>{
    m.at(origin,front,()=>m.disc(bronze,origin,.131,.057))
    m.tube(brass,[[0,0,0],[0,-.132,.141],[0,.039,.311]],.015,8,12)
    m.disc(silver,[0,.04,.311],.076,.024)
    m.disc(ivory,[0,.17,.311],.024,.26)
    if(early)m.bead(lit,[0,.337,.311],[.017,.045,.017])
  })
  return {demonstration,shade}
}

export const seats:P[] = [
  [-6.247,-8.548,.276],[-7.918,-9.047,1.172],[-4.899,-9.724,-.718],
  [-4.051,-8.036,-1.694],[-3.999,-6.47,-2.311],[-7.458,-7.169,2.129],[-8.738,-6.127,2.284],
]
export const dinner:P[] = [
  [-7.24,4.558,0],[-8.449,6.397,pi],[-8.374,4.521,0],[-6.132,4.514,0],
  [-6.029,6.381,pi],[-7.212,6.381,pi],[-5.354,5.481,-half],
]
export const before:Point=[8.796,-4.679], after:Point=[2.53,-9.828]

function instrumentBench(s:Stage) {
  piece(s,'Quartz, nickel and working drawings',[5.999,0,-11.232],0,m=>{
    stand(m,4.682,1.014,.914)
    for(let k=0;k<5;k++) {
      if(k!==4)m.at([-1.27,.998,k*.114-.258],[0,0,-half],()=>spar(m,.951,.047))
      m.at([.092,.996,k*.114-.258],[0,0,-half],()=>m.disc(nickel,[0,.492,0],.031,.946-k*.014))
    }
    for(const k of signs)m.at([1.704*k,.918,-.103*k],[0,.225*k,0],()=>folio(m))
    for(const k of signs) m.at([1.736*k,.936,.204],[0,0,0],()=>gear(m,.105,30))
  },4.729,1.069)
  const quartz=mount(s.live,'Loose quartz spar',[5.204,.998,-11.034],0,m=>{
    m.at([-.475,0,0],[0,0,-half],()=>spar(m,.951,.047))
  })
  quartz.name='Loose quartz spar'
  piece(s,'Optical bench',[11.2,0,-3.736],-half,m=>{
    stand(m,2.501,.841,.85)
    m.block(iron,[0,.942,0],[2.146,.093,.228],.018)
    for(let k=-4;k<=4;k++) {
      const p:P=[k*.209,1.278,0]
      m.rod(brass,[p[0],.943,0],p,.018)
      m.at(p,[0,0,half],()=>{
        m.hoop(brass,origin,.154,.012,36,8)
        m.bead(paint('prism',k%2?0x62c7be:0xe8a556),origin,[.138,.037,.138],22,10)
      })
    }
  },2.54,.862)
  for(const x of [1.493,9.822])exhibit(s,'Astronomical telescope',[x,-11.32,.329],1.34,.99,telescope)
  for(let k=0;k<3;k++)furniture(s,bookcase(),[.542,-4.32-1.51*k],half,1.47,.419)
  piece(s,'The inventor’s stool',[4.412,0,-10.252],0,m=>{
    m.disc(walnut,[0,.444,0],.272,.063,32)
    m.hoop(brass,[0,.44,0],.271,.007)
    radial(4,a=>m.rod(rosewood,[.222*sin(a),0,.222*cos(a)],[.133*sin(a),.419,.133*cos(a)],.026))
  },.587)
}

function laboratory(s:Stage,v:Visit) {
  instrumentBench(s)
  const r=score(s)
  const travelling = v.beat==='start'||v.beat==='watchett'
  const nw = v.line>=150001 || v.line>=30006&&v.line<40001
  const here = v.line<30001||v.line>=30006||v.venue==='laboratory'
  const [x,z]=nw?after:before
  const m=here&&v.beat!=='waiting'&&v.beat!=='mallow' ?
    machine(s,v,[x,0,z],nw?.683:-.854,
      v.line<30001?'bench':travelling?'ride':v.beat==='gone'?'echo':'idle') : undefined
  piece(s,'Workshop regulator',[5.73,2.573,-11.677],0,m=>{
    m.at(origin,front,()=>{
      m.disc(rosewood,origin,.724,.148,48)
      m.hoop(gilt,[0,.08,0],.659,.018,48)
      m.disc(ivory,[0,.079,0],.614,.027,48)
      radial(60,(a,i)=>m.at(origin,[0,a,0],()=>{
        m.block(iron,[0,.092,-.536],[i%5?.008:.02,.012,i%5?.032:.08])
        if(i%5===0)m.bead(bronze,[0,.099,-.43],[.023,.012,.055])
      }))
    })
  })
  const hands = [0,1].map(i=>{
    const hand=group(s.live,5.73,2.573,-11.558+i*.019)
    const length=i?.427:.322
    box(hand,0x18222b,.029,length,.021,0,length/2,0)
    ball(hand,0xbd8d56,.041,.041,.041,0,0,0)
    return hand
  })
  hands[0].name='Regulator hour hand'
  hands[1].name='Regulator minute hand'
  r.frame(p=>{
    const hour=v.beat==='start'?10.02+5.41*ease(p,1.706,1.742)+34*ease(p,2.102,2.99):
      v.beat==='watchett'?7.95+33*(1-ease(p,2,2.949)):s.late?7.91:10.71
    hands[0].rotation.z=-hour*tau/12
    hands[1].rotation.z=-hour*tau
  })
  if(v.beat==='gone') {
    const debris=group(s.live,4.328,0,-8.316)
    const rnd=random(987)
    const shards=sequence(34,()=>box(debris,glass(0xb6dcde,.671),.049+.13*rnd(),.014,.041+.071*rnd(),rnd()*2,0,-rnd()*1.651))
    const pane=box(s.live,glass(0xbee3eb,.31),.961,.052,1.044,5.5,5.21,-5.49)
    pane.name='Last pane of the skylight'
    pane.rotation.x=.39
    debris.name='Broken skylight'
    r.frame(p=>shards.forEach((shard,i)=>{
      const f=ease(p,23.216,23.332+i*.0014)
      debris.visible=p>=23.216
      pane.visible=!debris.visible
      shard.position.y=.019+(1-f)*5.2
      shard.position.z=mix(2.78,-1.69*Math.sin(i*.41)**2,f)
      shard.rotation.set((1-f)*i*.217,i*34,(1-f)*i*.311)
    }))
  }
  return m
}

function diningRoom(s:Stage,v:Visit){
  const supper= furniture(s,table('dining'),[-7.24,5.481],0,3.126,1.226)
  const empty=v.beat==='door'||v.beat==='headlines'||v.beat==='limp'
  dinner.forEach(([x,z,yaw],i)=>{
    if(i===0&&v.beat==='mutton'){
      const seat=put(s.live,chair(),x,0,z,yaw)
      score(s).block(seat,.507,.508)
      score(s).frame(p=>{seat.position.z=z-.54*(1-ease(p,14.15,14.321)+ease(p,19.858,19.905))})
    }else if(!(empty&&i===0)) furniture(s,chair(),[x,z],yaw,.507,.508)
    if(i===0&&empty)return
    const dx=i===6?1.294:(x+7.24)*.904,dz=i===6?0:z<5.48?-.347:.347
    if(i===0&&v.beat==='mutton'){
      const dinner=mount(s.live,'The last plate',[-7.24,.778,5.134],yaw,m=>setting(m,'supper'))
      score(s).frame(p=>{dinner.position.z=5.134+.27*ease(p,19.683,19.723)})
    }else accent(s,'Mutton, greens and crystal',[dx-7.24,.778,dz+5.481],yaw,m=>setting(m,'supper'))
    coupe(supper,dx-.073,.863,dz*.59)
  })
  for(const k of signs){
    piece(s,'Decanted wine',[-7.24+k*.597,.778,5.481],0,m=>{
      m.turn(paint('prism',0x753247),origin,[[0,.063],[.038,.078],[.172,.061],[.244,.023],[.287,.031]],29)
      m.bead(gilt,[0,.292,0],.029)
      m.disc(silver,[0,.003,0],.092,.005)
    })
  }
  furniture(s,bookcase(),[-11.472,2.79],half,1.462,.433)
  piece(s,'Hot plates and sideboard',[-10.623,0,7.858],pi,m=>{
    stand(m,2.145,.892,.833)
    for (const k of signs) {
      for(let i=0;i<7;i++)m.turn(white,[.389*k,.837+.022*i,0],[[0,.096],[.006,.099],[.027,.164],[.034,.168],[.039,.164],[.022,.094]],32)
      tumblerGlass(m,[.729*k,.836,-.227])
    }
  },2.176,.928)
  for(const k of signs) {
    const flowersAt=[-7.24+k*3.53,7.063]
    palm(s.live,flowersAt[0],flowersAt[1])
    s.block(flowersAt[0],flowersAt[1],.827,.827)
  }
}

function drawingRoom(s:Stage,v:Visit) {
  hearth(s,v,11.814,5.169,-half)
  furniture(s,sofa('#694049'),[6.885,7.857],pi,3.022,1.018)
  furniture(s,table('tea'),[6.977,6.469],0,1.524,.814)
  flowers(s.fixed,6.648,.491,6.485,0xe0c8af)
  furniture(s,piano(),[3.541,2.856],-.17,1.568,2.012)
  furniture(s,desk(),[7.226,3.908],0,1.724,.851)
  furniture(s,chair(),[7.23,3.193],0,.511,.528)
  put(s.fixed,lamp(),7.776,.785,3.712)
  piece(s,'Correspondence and India ink',[6.828,.785,3.883],.086,m=>{
    folio(m)
    m.disc(ebony,[-.308,.051,-.217],.049,.102)
    m.rod(brass,[-.308,.081,-.217],[-.349,.246,-.192],.006)
  })
  const newspaper=group(s.fixed,7.271,.799,3.973,-.157)
  box(newspaper,0xf7e2c6,.291,.015,.42,0,0,0)
  sign(newspaper,'THE  PALL  MALL  GAZETTE',.257,.06,0,.009,-.147,'#f0e6c9','#302c24').rotation.x=-half
  for(let j=0;j<27;j++)for(const k of signs)box(newspaper,0x73634d,.104+.008*cos(j*7),.001,.002,k*.064,.008,j*.011-.09)
  if(v.venue==='study'){
    mount(s.live,'Botanical keepsakes',[7.263,.815,3.957],.32,m=>m.at([0,.012,0],[half,0,0],()=>posy(m,true)))
    piece(s,'A reef in miniature',[7.283,.491,6.462],0,m=>{
      m.block(rosewood,[0,.03,0],[.621,.06,.543],.028)
      m.block(paint('glass',0x79c3c2),[0,.263,0],[.602,.421,.51],.013)
      m.bead(chalk,[0,.071,0],[.281,.072,.207],22,9)
      for(let i=0;i<32;i++)m.tube(i%2?amber:ivory,[[.174*cos(i),.126,.151*sin(i)],
        [.217*cos(i),.214,.161*sin(i)],[.261*cos(i),.293+.061*sin(i*2),.164*sin(i)]],[.014,.006],6,9)
      m.bead(nickel,[-.068,.263,0],[.124,.039,.069],17,7)
      m.tube(nickel,[[.017,.273,0],[.087,.288,0],[.129,.389,.021],[.216,.381,.024]],[.039,.024,.016,.026],9,19)
    })
  }
}

function hall(s:Stage){
  for(const k of signs) {
    for(let i=0;i<3;i++) {
      const x=k*1.664,z=2.134+i*.612
      piece(s,'Carved coat pegs',[x,1.835,z],-half*k,m=>{
        m.disc(brass,[0,0,.037],.035,.211)
        m.bead(bronze,[0,.091,.037],.054)
      })
    }
    exhibit(s,'Boots on a mat',[k*1.112,7.822,pi],.531,.479,m=>shoes(m,origin,k===1))
  }
  exhibit(s,'An evening coat',[1.036,2.49,-half],.879,.691,valet)
  piece(s,'Newspaper table',[-4.692,0,.91],pi,m=>{
    stand(m,1.47,.621,.766)
    m.at([0,.767,0],origin,()=>folio(m))
    dial(m,[.509,1.006,0],.199,7,55)
    m.block(rosewood,[.509,.799,-.033],[.426,.08,.194],.017)
  },1.49,.638)
  sign(s.fixed,'PALL  MALL  GAZETTE',.391,.058,-4.683,.871,.979,'#ecdfbb','#34291d').rotation.set(-half,0,pi)
  for(const k of signs) {
    const end=group(s.fixed,0,0,9.082)
    box(end,surface('stone'),.239,3.61,.256,k*1.342,1.817,.877)
    box(end,surface('stone'),.372,.373,.423,k*1.342,.239,.877)
  }
  box(s.fixed,surface('slate'),3.228,.17,2.107,0,3.526,9.32)
}

export function home(s:Stage,v:Visit) {
  s.inside=v.venue!=='gate'
  s.bounds=[-15.937,15.937,-17.918,19.78]
  shell(s,v)
  const {demonstration,shade} = fireplaceFurniture(s,v)
  const device = laboratory(s,v)
  diningRoom(s,v)
  drawingRoom(s,v)
  hall(s)
  const fixtures: [Visit['venue'],P,P][]=[
    ['smoking',[-5.519,3.14,-6.696],[-6,.848,-7.411]],
    ['laboratory',[6.12,3.646,-6.511],[v.line>=150001?3:8,1,-6.7]],
    ['dining',[-6.597,3.221,5.133],[-7.248,.762,4.56]],
    ['drawing',[8.542,3.26,5.087],[8,.829,4.192]],
    ['passage',[-2.497,3.19,-.173],[-3.438,1,0]],
    ['gate',[0,2.791,9.938],[.413,.845,10.374]],
  ]
  const narrated = v.beat==='pause'||v.beat==='silence'||v.beat==='doubt'||v.beat==='specimens'
  for(const [room,at,aim] of fixtures) {
    if(narrated&&room==='smoking')continue
    const globe=room==='laboratory'||room==='gate'
    pendant(s,at,room==='gate'?3.51:room==='laboratory'?5.88:ceiling,globe?'globe':'silver')
    if(v.beat==='lever'&&room==='laboratory'){
      // Three cuts in the narrator’s recollection. Keep one local shadow
      // source on the cab lamp, then the reading lamp, then the pendant.
      const cab=s.live.getObjectByName('The station cab')!
      const lamp=s.practical('Brougham and workshop',{at,color:0xffe6b8,intensity:16,range:10,near:.219})
      score(s).frame(p=>{
        if(p<19.191)lamp.position.set(cab.position.x+.733,1.498,cab.position.z-.588)
        else if(p<19.299)lamp.position.set(7.776,1.134,3.712)
        else if(p<19.745)lamp.position.set(...at)
        else lamp.position.set(-5.519,3.14,-6.696)
      })
    }else if(v.beat==='gone'&&room==='laboratory'){
      // The last glimpse starts *outside* the closed laboratory door.
      // Light that hand on the latch from the passage side of the wall.
      pendant(s,[6.08,3.212,-.619],ceiling,'silver')
      key(s,'Richmond · passage latch',[6.08,3.212,-.619],[6.43,.831,-1.443],0xffdaac,17)
      s.lightAt(...at,0xffddac,21,9.3)
    }else if(v.venue===room || room==='drawing'&&v.venue==='study')key(s,`Richmond · ${room}`,at,aim,0xffdaac,room==='laboratory'?34:23)
    else if(room!=='gate'||s.late)s.lightAt(...at,0xffdfad,room==='passage'?10:15,8.74)
  }
  if(narrated) {
    s.practical('The little shaded lamp',{at:[-5.697,1.045,-7.375],color:0xffca84,intensity:8.4,range:7.5,near:.204})
  } else {
    const lamp=s.lightAt(-5.697,1.045,-7.375,0xffc28e,1.824,3.18)
    shade.add(lamp)
    lamp.position.set(0,.405,0)
    if(v.beat==='vanish')score(s).frame(p=>{
      const breath=arc(p,6.625,6.693)
      lamp.intensity=1.824+breath*2.13
      lamp.position.y=.405+.087*breath
      shade.rotation.z=.082*breath
    })
  }
  if(v.venue==='study'||v.venue==='drawing')s.hideaway(-9.17,-13.826,pi)
  else if(v.venue==='smoking')s.hideaway(10.024,7.318,-half)
  else s.hideaway(-14.461,-11.356,0)
  return { device, demonstration,shade }
}
