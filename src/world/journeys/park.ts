import { paint } from '../../furniture/finishes'
import { chair, table } from '../../furniture/tables'
import { sequence, signs, tau } from '../../furniture/workshop'
import { actor, alternate, navy, pace } from '../acting'
import { picnic, teacup } from '../boroughs/belongings'
import { black, brass, Detail, iron, lamp, trim } from '../boroughs/detail'
import { bandstands } from '../boroughs/outskirts'
import { rosette, scroll } from '../boroughs/relief'
import { horse } from '../boroughs/victoria'
import { flowerBed, tree } from '../garden'
import type { Stage } from '../stage'
import { contact, group, half, PI, plane, put, surface } from '../workshop'
import { hat } from './millinery'
import { exhibition } from './pavilion'

const { abs,sin,cos,hypot }=Math
const pine=iron(0x263d36),bronze=iron(0x785234),cherry=paint('veneer',0x753823)
export const bridgeYaw=.24
export const bridgeHeight=(u:number)=>.667+1.977*sin(PI*u)
const bridgeLine=(x:number)=>-19-Math.tan(bridgeYaw)*(x+3)

function rail(m:Detail,length:number) {
  const n=Math.ceil(length/1.878)
  m.block(pine,[0,.218,0],[length,.092,.136],.014)
  m.rod(bronze,[-length/2,.96,0],[length/2,.96,0],.038,.038,14)
  for(let j=0;j<=n;j++) {
    const x=length*(j/n-.5)
    m.turn(pine,[x,0,0],[[0,.112],[.161,.118],[.248,.073],[.842,.041],[.897,.081],[1.027,.062]],14)
    m.bead(brass,[x,1.071,0],.064)
    if(j===0)continue
    for(let i=1;i<=8;i++) {
      const u=x-length*i/(n*9)
      m.block(pine,[u,.583,0],[.033,.731,.038])
      m.at([u,.642,0],[half,0,0],()=>m.hoop(bronze,[0,0,0],.083,.009,16))
    }
  }
}

function bandstandFloor(x:number,z:number) {
  const a=PI/6
  for(const p of bandstands) {
    const dx=x-p.x,dz=z-p.z,r=hypot(dx,dz)
    if (r>4.339) continue
    const angle=Math.atan2(dx,dz)-p.yaw
    const sector=(angle/a-Math.floor(angle/a)-.5)*a
    const radius=r*cos(sector)/cos(a*.5)
    if(radius<=3.372) return p.y+.8955
    for(let i=3;i>=0;i--)if(radius<=4.339-.251*i)return p.y+.2295+.178*i
  }
}

/** Measure the local axial distance along the oblique bridge. At each
 * abutment the timber treads meet the turf at exactly the same level. */
export function parkTerrain(s:Stage) {
  const m=new Detail()
  const sn=sin(bridgeYaw),cs=cos(bridgeYaw)
  s.heightAt=(x,z)=>{
    const platform=bandstandFloor(x,z)
    if(platform!==undefined) return platform
    const along=cs*(x+3)-sn*(z+19)
    const across=sn*(x+3)+cs*(z+19)
    if(abs(across)<1.164&&abs(along)<=12) return bridgeHeight(.5+along/24)+.027
    if(z< -10.5)return .667
    if((x<=-17||x>=13)&&z< -8.782)return .667-.709*(z+10.5)/1.718
    return 0
  }
  // Tile the water on each side of the diagonal, not the bridge itself.
  // Narrow strips keep the usable lane inside the scrollwork even at the
  // sharpest corner of a step in the collision outline.
  const n=80
  for(let i=0;i<n;i++) {
    const x=-17+30*(i+.5)/n,z=bridgeLine(x)
    const south=-10.451, north=s.bounds[2]-.34
    const a=z-1.032,b=z+1.032
    s.block(x,(a+north)/2,30/n,a-north)
    s.block(x,(b+south)/2,30/n,south-b)
  }
  const ramp=new Detail()
  for(const k of signs) {
    const x=-2+k*23.5
    ramp.patch(trim,1,1,(a,b)=>[x+(a-.5)*17,-.042+.709*b,-8.782-1.718*b,1,a*4,b*.4])
    const end=-2+k*15
    const center=bridgeLine(end)
    for(const [a,b] of [[-33.129,center-1.247],[center+1.247,-10.583]]) {
      m.at([end,.667,(a+b)/2],[0,k*half,0],()=>rail(m,b-a))
    }
    // Distribute low lamps along the shore, off the bridge approach.
    for(const z of [-13.94,-24.412]) {
      const u=end+3.557*k
      m.turn(pine,[u,.667,z],[[0,.173],[.073,.195],[.397,.112],[1.521,.054],[1.716,.089],[1.789,.269]],23)
      m.bead(lamp,[u,2.717,z],[.224,.297,.224],22,9)
      m.turn(bronze,[u,3.007,z],[[0,.171],[.079,.132],[.181,.019]],18)
      s.block(u,z,.42,.42)
      if(k>0&&z< -20 || k<0&&z> -16)s.lightAt(u,2.717,z,0xffcb82,9.4,6.3)
    }
    for(const z of [-24.419,-12.862]) {
      const u=x+k*3.32
      tree(s.fixed,u,z,8.44).position.y=.667
      s.block(u,z,1.272,1.264)
    }
  }
  ramp.mount(s.fixed,'lake paths',{satin:surface('drive',0xceb583)})
  m.mount(s.fixed,'lakeside rail and lamps')
  for(const {x,y,z,yaw} of bandstands) {
    for(let j=0;j<12;j++) {
      const a=j*PI/6+yaw,b=a+PI/6
      const px=x+3.172*sin(a),pz=z+3.172*cos(a)
      s.block(px,pz,.361,.361)
      if(j===0||j===11)continue
      for(let i=0;i<6;i++) {
        const t=(i+.5)/6
        s.block(px+3.172*t*(sin(b)-sin(a)),pz+3.172*t*(cos(b)-cos(a)),.316,.316)
      }
    }
    s.lightAt(x,y+3.573,z,0xffcd83,11.8,7.1)
  }
}

function music(s:Stage) {
  const m=new Detail(),[p]=bandstands
  for(const k of signs) {
    const x=p.x+.893*k,z=p.z-.36
    m.at([x,.897,z],[0,-k*.271,0],()=>{
      for(let j=0;j<3;j++) {
        m.at([0,0,0],[0,tau*j/3,0],()=>m.beam(black,[0,.019,.336],[0,.28,0],.024))
      }
      m.turn(bronze,[0,0,0],[[.19,.039],[.338,.041],[.382,.019],[.926,.019],[.962,.041],[1.243,.026]],18)
      m.at([0,1.238,.047],[-.433,0,0],()=>{
        m.block(cherry,[0,0,0],[.63,.364,.041],.012)
        m.block(brass,[0,-.167,.057],[.671,.02,.119])
        for(const d of signs) {
          m.at([.141*d,0,.044],[0,.11*d,0],()=>{
            m.block(trim,[0,0,0],[.281,.33,.014])
            for(let i=0;i<20;i++) m.block(black,[0,.141-.056*Math.floor(i/5)-.007*(i%5),.008],[.23,.0013,.001])
            for(let j=0;j<25;j++) {
              const u=.044*(j%5)-.092,y=.124-.056*Math.floor(j/5)+.009*sin(j)
              m.bead(black,[u,y,.009],[.009,.006,.002])
              m.block(black,[u+.008,y+.009,.009],[.002,.021,.001])
            }
          })
        }
      })
    })
    s.block(x,z,.691,.592)
  }
  m.mount(s.fixed,'sheet music on folding stands')
  const trimWork=new Detail()
  const post=bandstands.flatMap(({x,y,z,yaw})=>sequence(12,i=>{
    const a=yaw+i*PI/6
    return [x+3.172*sin(a),y,z+3.172*cos(a)] as [number,number,number]
  }))
  trimWork.flutes(pine,[0,0,0],16,[[1.628,.12,0],[1.819,.119,.015],[3.881,.113,.019],[4.023,.109,0]])
  for(const y of [1.626,4.012]) trimWork.disc(brass,[0,y,0],.141,.056)
  for(const k of signs) {
    scroll(trimWork,bronze,[.271*k,4.156,0],.209,half,k)
    rosette(trimWork,pine,[0,1.263,.127*k],.098)
  }
  trimWork.mount(s.fixed,'cast bandstand ornament',{},post)
}

function chess(s:Stage) {
  const m=new Detail(),x=-6.041,z=17.499
  put(s.fixed,table('cafe'),x,0,z)
  s.block(x,z,.977,.971)
  m.block(cherry,[x,.781,z],[.596,.046,.596],.011)
  for (let j=0;j<8;j++) for(let i=0;i<8;i++) {
    const u=x+(i-3.5)*.068,v=z+(j-3.5)*.068
    m.block((i+j)%2 ? black : trim,[u,.807,v],[.067,.009,.067])
    if (j===2||j===5||j===3&&i!==4||j===4&&i!==2||j===1&&i===4||j===6&&i===2)continue
    const p=j<4 ? paint('lacquer',0x312125) : paint('lacquer',0xf3debc)
    const h=j===0 || j===7 ? .061+.011*(3.5-abs(i-3.5)) : .048
    m.turn(p,[u,.811,v],[[0,.021],[.009,.022],[.019,.016],[h-.02,.011],[h-.011,.017]],16)
    m.bead(p,[u,.81+h,v],.013)
  }
  for(const k of signs) {
    put(s.fixed,chair(),x,0,z+.779*k,k>0 ? PI : 0)
    s.block(x,z+.779*k,.549,.543)
  }
  teacup(m,[x+.37,.766,z])
  m.at([-1.427,-.027,15.847],[0,.222,0],()=>picnic(m))
  s.block(-1.344,15.847,.78,.472)
  m.mount(s.fixed,'a park chess game and picnic')
  contact(s.fixed,x,0,z,1.741,2.672)
}

function walkers(s:Stage) {
  actor(s,'guest',.831,0,half,'drive',{name:'The Victoria driver',color:'#303439',y:.818,fit:hat(s,'uniform',0x272b34)})
  actor(s,'lady',-5.284,-6.384,0,'read',{name:'A reader under the trees',color:'#b28a6e',y:.054,fit:hat(s,'cloche',0xba7e57)})
  actor(s,'guest',0,0,0,pace([7.572,5.646],[16.466,5.646],[10.024,6.773],'listen',4.08,.991),
    {name:'A man on the promenade',color:'#766758',y:.042,fit:hat(s,'straw',0x795239)})
  actor(s,'lady',10.127,6.653,PI,'sitTalk',{name:'A woman waiting on the bench',color:'#5a8f70',y:.05})
  const bridge=group(s.live,-3,0,-19,bridgeYaw), walk=pace([-10.442,0],[10.441,0],[0,4],'idle',6.117,3.167)
  actor(s,'guest',0,0,0,{
    ...walk,
    sample(u,o,motion){
      const gesture=walk.sample(u,o,motion)
      o.position.y=bridgeHeight(.5+o.position.x/24)+.027
      return gesture
    },
  },{parent:bridge,name:'A walker crossing the lake',color:navy,fit:hat(s,'straw',0x354659)})
  const [p,q]=bandstands
  actor(s,'guest',p.x-.931,p.z+.431,[p.x-.89,p.z-.37],alternate(1.69,'talk','reach'),
    {name:'A singer rehearsing',color:navy,y:.896})
  actor(s,'lady',p.x+.936,p.z+.433,[p.x+.88,p.z-.389],alternate(7.39,'talk','listen'),
    {name:'The accompanist following the score',color:'#ba7665',y:.896,prop:'letter'})
  actor(s,'lady',q.x-.919,q.z,[q.x+.6,q.z-.227],alternate(),{name:'A visitor to the summerhouse',color:'#7d6658',y:1.563})
  actor(s,'guest',q.x+.59,q.z-.233,[q.x-.919,q.z],alternate(5.7),{name:'Her walking partner',color:'#856e49',y:1.563})
  actor(s,'guest',-6.041,16.72,0,'sitTalk',{name:'A chess player with the black pieces',color:'#795247'})
  actor(s,'guest',-6.041,18.278,PI,'sit',{name:'His opponent',color:'#4f643f',fit:hat(s,'straw',0x813b21)})
  actor(s,'guest',20.898,14.13,[22.122,13.08],alternate(.91,'reach','idle'),{name:'The bridle-path groom',color:'#6a4b37',fit:hat(s,'cloth',0x674436)})
}

export function lakeWalk(s:Stage) {
  music(s)
  chess(s)
  exhibition(s,true)
  horse(s.fixed,22.108,13.19,-half)
  s.block(22.108,13.19,2.757,.926)
  for(const x of [-28.106,-11.738,3.821,16.372,25.028]) {
    const z=19.041+1.907*sin(x)
    tree(s.fixed,x,z,9.882+cos(x))
    s.block(x,z,1.33,1.242)
  }
  for(const x of [-18.31,9.87]) {
    plane(s.fixed,surface('pavers',0x948666),2.971,7.876,x,.004,11.357,true)
    for(const k of signs) {
      flowerBed(s.fixed,x+k*2.817,11.181,3.017,1.291,half,'blue')
      s.block(x+k*2.817,11.181,1.552,3.432)
    }
  }
  s.company.push(()=>walkers(s))
  s.hideaway(23.681,-22.621,0)
}
