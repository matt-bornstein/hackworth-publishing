import type { Object3D } from 'three'
import { paint, tone } from '../../furniture/finishes'
import { chair, table } from '../../furniture/tables'
import { signs, tau } from '../../furniture/workshop'
import { actor, alternate, exchange, ivory, pace } from '../acting'
import { boater, gladstone, parcel, teacup } from '../boroughs/belongings'
import { black, brass, Detail, glass, iron, lamp, matte, trim } from '../boroughs/detail'
import { Masonry } from '../boroughs/masonry'
import { archivolt, hinge, panel, rosette, scroll, surround } from '../boroughs/relief'
import { flowerBed, hedge, tree } from '../garden'
import type { Stage } from '../stage'
import { box, contact, group, half, PI, plane, put, random, surface } from '../workshop'
import { hat } from './millinery'
import { exhibition } from './pavilion'
import { automobile } from './traffic'

const { abs,sin,cos }=Math
const walnut=paint('veneer',0x69331f), cherry=paint('veneer',0x973f21),pine=iron(0x274937)
const stone=matte(0xd4b998)

/** The opposite houses used to be scenery across the road. Open the
 * porticoes to callers and carry the wall treatment round each end. */
export function opposingPorch(s:Stage,g:Object3D,x:number,z:number,w:number,i:number) {
  const m=new Detail()
  const old=s.heightAt
  s.heightAt=(u,v)=>{
    const reach=z-v
    if(abs(u-x)<w*.5 && reach>0 && reach<=2.496)return .364
    if(abs(u-x)<1.572&&reach>2.496&&reach<3.194)return reach>2.847 ? .121 : .241
    return old(u,v)
  }
  s.block(x,(25.726+z-.263)/2,13.563,25.726-z+.263)
  for(const j of signs) {
    for (const a of [.5,1.5]) s.block(x+j*a*w*.284,z-2.134,.564,.564)
    s.block(x+j*(w*.5-.089),z-1.19,.185,2.312)
    const width=w*.5-1.573
    s.block(x+j*(1.573+width*.5),z-2.396,width,.187)
    // A low rail either side of the steps, with the central opening
    // clear of the four columns even at the narrower porticoes.
    for(let b=0;b<11;b++) {
      const u=j*(1.601+(b+.5)*width/11)
      m.turn(trim,[u,.381,2.399],[[0,.052],[.126,.053],[.176,.033],[.396,.044],[.617,.027],[.732,.051]],12)
    }
    m.block(trim,[j*(1.573+width/2),1.116,2.399],[width,.107,.131],.017)
    m.block(trim,[j*(w*.5-.089),1.116,1.196],[.134,.107,2.457],.017)
    for(let n=0;n<11;n++) m.block(trim,[j*(w*.5-.089),.726,.088+.211*n],[.064,.747,.067],.007)
    m.block(cherry,[j*.385,1.667,.108],[.742,2.609,.141],.017)
    for(const y of [.884,1.447]) panel(m,walnut,cherry,[j*.383,y,.189],.557,.449,.063)
    m.block(black,[j*.388,2.301,.188],[.551,.957,.036])
    m.panel(glass,[j*.384,2.305,.227],.518,.906)
    surround(m,brass,[j*.386,2.304,.218],.553,.912,.033)
    m.block(brass,[j*.381,2.317,.234],[.561,.027,.017])
    m.bead(brass,[j*.103,1.423,.249],.048,14,7)
    for(const y of [.737,1.536,2.616])hinge(m,brass,[j*.752,y,.173],.112)
    for(const h of [.601,2.94]) rosette(m,pine,[j*.923,h,.207],.127)
    m.turn(pine,[j*.908,0,.114],[[.364,.127],[.524,.146],[.604,.094],[2.897,.092],[3.041,.134]],16)
  }
  m.block(walnut,[0,3.117,.109],[2.13,.224,.327],.022)
  archivolt(m,trim,[0,3.101,.117],2.015,.317,.137)
  for(let n=0;n<2;n++) {
    m.block(trim,[0,.062+.121*n,2.965-.348*n],[3.139,.121,.473],.016)
    m.block(stone,[0,.116+.121*n,3.166-.348*n],[3.133,.036,.083],.009)
  }
  for(let n=-9;n<=9;n++) m.block(pine,[n*.186,.379,1.993],[.019,.018,.684])
  m.turn(pine,[0,2.554,1.284],[[0,.219],[.081,.196],[.167,.096],[1.117,.043]],16)
  m.bead(s.late ? lamp : trim,[0,2.459,1.284],[.152,.209,.153],16,7)
  m.mount(g,'calling steps and Southern porticoes')
  if(s.late)s.lightAt(x,2.459,z-1.284,0xffc483,6.29,5.8)
  if (i%2) {
    const ashlar=new Masonry('brick',surface('brick'))
    for(const k of signs) ashlar.wall([6.675*k,0,-4.115],8.231,4.774,k*half)
    const windows=Array.from({length:5},(_,j):[number,number,number,number]=>[(j-2)*2.563,j===2 ? .231 : .946,j===2 ? 2.049 : 2.353,j===2 ? 3.233 : 2.461])
    ashlar.wall([0,0,.002],13.339,4.671,0,windows)
    ashlar.mount(g)
  } else {
    for(let j=0;j<34;j++) {
      const y=.139*j+.052
      const cut=y>.971&&y<3.291
      for(let n=-2;n<=2;n++) {
        const x=n*2.563
        if(!cut&&(n!==0||y>3.684))m.block(trim,[x,y,.042],[2.558,.127,.059],.009)
        else for(const k of signs) m.block(trim,[x+k*1.215,y,.042],[.118,.127,.059],.009)
      }
    }
    m.mount(g,'bevelled white clapboard returns')
  }
}

function visitingGarden(s:Stage) {
  const m=new Detail(), x=-32.044,z=13.675
  const g=group(s.fixed,x,0,z)
  box(g,surface('pavers'),5.611,.129,5.737,0,-.052,0)
  for(const i of signs) for(const j of signs) {
    const u=2.536*i,v=2.598*j
    m.turn(trim,[u,0,v],[[0,.248],[.216,.254],[.411,.159],[.664,.143],[2.427,.131],[2.739,.216],[2.846,.267]],22)
    m.flutes(stone,[u,.514,v],18,[[0,.149,0],[.213,.169,.018],[1.837,.151,.021],[1.931,.151,0]])
    for(const h of [.625,2.582])m.disc(pine,[u,h,v],.178,.044)
    s.block(x+u,z+v,.517,.517)
    m.beam(trim,[u,2.126,v],[1.574*i,2.878,v],.142)
    m.beam(trim,[u,2.138,v],[u,2.874,1.593*j],.144)
    scroll(m,pine,[u-.18*i,2.646,v],.141,half,i)
    m.block(trim,[u,2.839,v],[.584,.134,.593],.017)
    m.bead(iron(0x567863),[u,3.153,v],.149)
  }
  for(const i of signs) m.block(trim,[0,2.893,i*2.598],[6.14,.166,.239],.016)
  for(let j=-9;j<=9;j++) {
    const u=j*.306
    m.block(pine,[u,3.019,0],[.089,.171,6.028],.009)
    for(const d of signs) m.block(trim,[u,2.989,d*2.911],[.097,.086,.234],.013)
  }
  const rand=random(4821)
  for(let j=0;j<9;j++) {
    const u=-2.45+j*.602
    for(let i=0;i<42;i++) {
      const v=-2.912+i*.139,r=rand()
      if(s.id==='kiss'&&r<.67)continue
      const leaf=matte(s.id==='roadster' ? i%2 ? 0x55763c : 0x457550 : i%2 ? 0x924219 : 0xc18937)
      m.at([u+.346*sin(i*1.773),3.16+.081*r,v],[r*.484,r*PI,.352*sin(i)],()=>{
        m.patch(leaf,4,6,(a,b)=>[(a-.5)*.371*sin(PI*b),.071*sin(PI*a)-.181*b*b,b*.311,.771+.332*b],false,true)
      })
    }
  }
  put(g,table('cafe'),0,.016,0)
  s.block(x,z,1.013,.979)
  for(const d of signs) {
    put(g,chair(),.827*d,.017,0,-d*half)
    teacup(m,[.237*d,.776,.107*d])
    s.block(x+.827*d,z,.533,.564)
  }
  m.at([-.101,.776,.145],[0,.274,0],()=>boater(m,0x563143))
  m.at([1.919,.021,-1.944],[0,.219,0],()=>gladstone(m))
  s.block(x+1.919,z-1.944,.598,.393)
  m.mount(g,'vine pergola on the neighbouring lawn')
  contact(g,0,.019,0,2.96,1.601)
  if(s.id!=='kiss')s.company.push(()=>{
    actor(s,'lady',x-.827,z,half,'sitTalk',{name:'The hostess under the vines',color:'#87759b',y:.017})
    actor(s,'guest',x+.827,z,-half,'sit',{name:'Her visitor from Camp Taylor',color:'#6b653e',y:.017})
  })
}

function callers(s:Stage) {
  const quiet=s.id==='kiss'
  actor(s,'guest',0,0,0,pace([-18.824,5.993],[-12.873,5.993],[-21.9,15.17],'idle',4.912,1.921),
    {name:quiet ? 'A neighbour returning home' : 'A man on an afternoon call',y:.043,color:'#635745',fit:hat(s,'cloth',0x654935)})
  actor(s,'lady',-22,14.832,PI,'idle',{name:'A woman on the porch',y:.364,color:'#97705c'})
  if(quiet) {
    actor(s,'guest',0,0,0,pace([31.887,6.197],[43.476,6.197],[38.44,15.91],'listen',5.7,1.63),
      {name:'A late caller',y:.044,color:'#39302f',prop:'suitcase'})
    return
  }
  actor(s,'lady',-3.408,-9.181,0,s.id==='roadster' ? 'read' : 'sit',
    {name:'A guest on the wicker settee',y:.374,color:'#a1675a'})
  actor(s,'guest',3.414,-9.29,[3.71,-6.91],'listen',
    {name:'An officer on the Fay porch',y:.362,color:'#776b43',fit:hat(s,'uniform',0x756640)})
  exchange(s,'guest','lady',-11.633,-5.681,{name:'A young officer on leave',color:'#6d6748',y:.041,fit:hat(s,'uniform',0x615d40)},
    {name:'A neighbour in a summer dress',color:ivory,prop:'letter',y:.041})
  actor(s,'lady',0,0,0,pace([8.731,6.017],[25.461,6.017],[24.21,14.428],'reach',4.77,9.643),
    {name:'A volunteer crossing the block',color:'#9e7554',y:.042,fit:hat(s,'straw',0x8b3642)})
  actor(s,'guest',-7.35,18.63,[0,4.61],alternate(3.423,'talk','listen'),
    {name:'A visitor across the street',y:.364,color:'#5f6a47',fit:hat(s,'uniform',0x767142)})
  actor(s,'guest',0,0,0,pace([-43.514,-5.88],[-28.439,-5.88],[-25.314,-10.1],'idle',5.21,.891),
    {name:'A soldier walking back to camp',color:'#796948',y:.044,prop:'suitcase'})
}

export function fayDistrict(s:Stage) {
  const old=s.heightAt
  s.heightAt=(x,z)=>{
    if(abs(x)<5.16&&z<=-8.444)return .36
    if(abs(x)<2.725&&z< -7.613)return z< -8.365 ? .36 : z< -7.989&&abs(x)<2.486 ? .24 : .12
    return old(x,z)
  }
  // Walk the gallery behind the railing. The wicker settee fills only
  // the left bay, leaving the way clear to the call at the right window.
  s.block(0,-10.788,21.772,2.034)
  s.block(-3.408,-9.243,1.586,.697)
  for (const d of signs) {
    s.block(7.954*d,-9.359,5.821,1.959)
    s.block(3.47*d,-8.462,3.369,.183)
    s.block(d*1.811,-8.464,.361,.341)
    s.block(d*1.839,-9.682,.423,.504)
  }
  exhibition(s,false)
  visitingGarden(s)
  for(const x of [-39.012,-22,-7,8,23,39.012]) {
    const end=abs(x)>30 ? 11.019 : 18.316+cos(x)*2.163-3.203
    plane(s.fixed,surface('pavers',0xe0c996),1.944,end-7.391,x,-.003,(end+7.391)/2,true)
    for(const d of signs) {
      const u=x+2.463*d
      flowerBed(s.fixed,u,10.442,2.613,.961,half,s.id==='roadster' ? 'rose' : 'wild')
      s.block(u,10.442,1.278,3.012)
    }
  }
  for (const d of signs) {
    const u=d*24.884
    hedge(s.fixed,u,-10.427,7.166,.741)
    s.block(u,-10.427,7.294,.814)
    tree(s.fixed,d*44.827,21.037,9.581,s.id!=='roadster')
    s.block(d*44.827,21.037,1.332,1.327)
  }
  if(s.id==='kiss') {
    automobile(s,'ford',34.663,-2.862,half)
    s.hideaway(-23.018,-9.221,0)
  } else {
    automobile(s,'ford',-16.884,-2.863,half,[['A chauffeur from the post','#575544']])
    automobile(s,'ford',24.418,2.599,-half)
    if(s.id==='roadster')s.hideaway(28.717,8.587,PI)
    else s.hideaway(-42.273,-9.068,half)
  }
  const m=new Detail()
  m.at([23.716,.054,5.106],[0,.147,0],()=>parcel(m,.844,.484,.582))
  s.block(23.716,5.106,.977,.753)
  const rand=random(367)
  for(let i=0;i<821;i++) {
    const x=(i%2 ? 1 : -1)*(20+rand()*28), z=(i%3 ? 1 : -1)*(3.698+rand()*3.533)
    const shade=tone(matte(s.id==='roadster' ? 0xc5923d : 0xa34125),.61+rand()*.612)
    m.at([x,abs(z)>4.31 ? .054 : .014,z],[0,tau*rand(),0],()=>{
      m.patch(shade,4,6,(u,v)=>[(u-.5)*.131*sin(v*PI),.021*(2*u-1)**2,.141*v],false,true)
    })
  }
  m.mount(s.fixed,'fallen leaves and a volunteer’s delivery')
  s.company.push(()=>callers(s))
}
