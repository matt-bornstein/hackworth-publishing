import { road } from '../gatsby/score'
import type { Object3D } from 'three'
import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../furniture/workshop'
import { actor, alternate, navy } from '../acting'
import { gladstone, parcel } from '../boroughs/belongings'
import { black, brass, Detail, glass, iron, lamp, nickel, plates } from '../boroughs/detail'
import { bolt, panel, rivet, surround } from '../boroughs/relief'
import type { Stage } from '../stage'
import { box, contact, group, half, PI, plane, sign, surface } from '../workshop'
import { hat } from './millinery'

const { sin,cos,abs }=Math
const steel=iron(0x394142), green=iron(0x194237), red=iron(0x742923)
const oak=paint('veneer',0x93532d), walnut=paint('veneer',0x46281c)
const leather=paint('lacquer',0x613128)
const tyre=paint('satin',0x292720), verdigris=iron(0x346054)

/** Model the wheel in the XY plane. The axle, swept spokes, brake drums,
 * tread lugs and bearing cap rotate as a unit, not the mudguard. */
export function woodWheel(s:Stage,parent:Object3D,at:P,r:number,k:number) {
  const wheel=group(parent,...at),m=new Detail()
  m.at([0,0,0],[half,0,0],()=>{
    m.hoop(tyre,[0,0,0],r*.838,r*.162,48,12)
    m.hoop(steel,[0,0,0],r*.71,r*.054,48,9)
    m.hoop(oak,[0,0,0],r*.659,r*.049,36,8)
    m.hoop(brass,[0,k*r*.061,0],r*.693,r*.015,48)
    m.disc(black,[0,-k*r*.072,0],r*.41,r*.103,32)
    m.disc(red,[0,0,0],r*.162,r*.424,24)
    m.disc(brass,[0,k*r*.226,0],r*.133,r*.033,16)
    m.disc(nickel,[0,k*r*.259,0],r*.086,r*.047,6)
    for(let j=0;j<14;j++) m.at([0,0,0],[0,j*tau/14,0],()=>{
      m.tube(oak,[[0,0,.126*r],[0,.039*k*r,.271*r],[.031*r,.021*k*r,.634*r]],
        [.076*r,.046*r,.034*r],8,6)
      m.bead(brass,[0,.117*k*r,.229*r],.023*r)
    })
    for(let j=0;j<47;j++) m.at([0,0,0],[0,j*tau/47,0],()=>{
      for(const d of signs) m.at([0,.063*d*r,.979*r],[0,0,-.41*d],()=>{
        m.block(tyre,[0,0,0],[.044*r,.139*r,.023*r],.004)
      })
    })
  })
  m.mount(wheel,'rolling spoke wheels')
  road(s,d=>{wheel.rotation.z=-d/r})
}

function chassis(s:Stage,m:Detail,x:number,z:number) {
  const g=group(s.live,x,0,z)
  for (const k of signs) {
    m.block(black,[0,.416,.654*k],[8.433,.169,.174])
    for(const u of [-2.449,3.173]) {
      const v=k*.979
      woodWheel(s,g,[u,.461,v],.461,k)
      for(let i=0;i<6;i++) {
        const length=.647-.047*i
        m.tube(steel,sequence(11,j=>[u+length*(j-5)/5,.376-.018*i+.128*((j-5)/5)**2,v*.792]),.012,6)
      }
      m.patch(steel,42,6,(a,b)=>{
        const q=PI*(a-.5),r=.553+.018*sin(b*PI)
        return [u+r*sin(q),.483+r*cos(q),v+.421*(b-.5),.82+.18*sin(PI*b),a,b]
      })
      m.tube(nickel,sequence(43,j=>{
        const a=PI*(j/42-.5)
        return [u+.553*sin(a),.485+.553*cos(a),v+k*.211]
      }),.012,7)
      if(k>0) m.rod(steel,[u,.442,-.977],[u,.442,.977],.062)
    }
  }
  m.block(green,[3.452,1.007,0],[1.638,.921,1.302],.131,.171)
  m.at([4.272,1.012,0],[0,half,0],()=>{
    m.block(black,[0,0,0],[1.061,.881,.068],.056)
    surround(m,brass,[0,0,.041],1.012,.851,.056)
    for(let i=-22;i<=22;i++) m.block(nickel,[i*.021,0,.041],[.011,.813,.026])
    for (const k of signs) {
      m.block(brass,[0,.173*k,.062],[1.03,.041,.014])
      m.at([k*.825,.187,0],[half,0,0],()=>{
        m.turn(steel,[0,0,0],[[-.367,.038],[-.239,.124],[-.103,.163],[.02,.167]],28)
        m.disc(lamp,[0,.031,0],.131,.021,28)
        m.hoop(brass,[0,.017,0],.155,.018,32)
      })
      m.beam(steel,[.697*k,-.583,-.437],[.763*k,-.588,.171],.087)
    }
    m.block(nickel,[0,-.576,.196],[2.197,.093,.087],.022)
    m.dial(plates.monogram,[0,.173,.078],.087)
  })
  for(const k of signs) {
    m.block(brass,[3.436,1.26,.654*k],[1.267,.041,.038])
    for(let j=-6;j<=6;j++) m.at([3.42+.082*j,1.017,.657*k],[0,-k*.322,0],()=>{
      m.block(steel,[0,0,0],[.053,.295,.021],.007)
    })
  }
}

function saloon(s:Stage,m:Detail,x:number,z:number) {
  const g=group(s.fixed,x,0,z)
  box(g,surface('oak'),6.964,.267,2.412,-.792,.586,0)
  plane(g,surface('rug',0x944334),5.812,.921,-1.161,.724,0,true)
  m.block(walnut,[-.827,3.009,0],[7.141,.121,2.492],.044)
  m.block(green,[-.828,3.118,0],[7.244,.216,2.623],.092,.142)
  m.block(red,[-.831,3.243,0],[6.175,.223,1.662],.102)
  for(let i=-3;i<=3;i++) {
    m.block(oak,[i*.84-.814,2.935,0],[.091,.097,2.366],.014)
    m.disc(brass,[i*.84-.814,2.863,0],.113,.077)
    m.bead(lamp,[i*.84-.814,2.819,0],[.093,.074,.093],18,8)
  }
  const inside=group(g,-.805,0,0)
  for(const k of signs) {
    const full=k<0
    const side=group(inside,0,0,1.201*k,k>0 ? 0 : PI)
    const length=full ? 6.825 : 4.107
    m.at([-.831,0,1.193*k],[0,k>0 ? 0 : PI,0],()=>{
      m.block(green,[0,1.142,0],[length,.987,.108])
      m.block(green,[0,2.783,0],[6.842,.338,.136])
      m.block(brass,[0,2.701,.068],[6.926,.037,.029])
      const n=full ? 10 : 6,pitch=length/n
      for(let i=0;i<n;i++) {
        const u=(i+.5-n/2)*pitch
        panel(m,green,red,[u,1.001,.059],pitch-.021,.471,.041)
        m.panel(glass,[u,2.128,.018],pitch,1.069)
        surround(m,oak,[u,2.124,.059],pitch-.119,.904,.059)
        m.block(brass,[u,2.41,.066],[pitch,.037,.041])
        for (const d of signs) {
          m.block(verdigris,[u+pitch*.5*d,2.073,0],[.063,1.197,.097],.006)
          bolt(m,brass,[u+d*.248,1.552,.061],.014)
        }
        m.rod(brass,[u,2.956,-.397],[u,2.658,-.397],.009)
        m.at([u,2.609,-.397],[half,0,0],()=>m.hoop(leather,[0,0,0],.068,.013,20))
      }
      m.block(black,[0,1.299,.063],[length-.053,.064,.031])
      for(let j=-9;j<=9;j++) rivet(m,brass,[j*(length-.191)/18,1.299,.079],.012,8)
    })
    const route=s.id==='astoria' ? 'ASTORIA   •   QUEENS PLAZA' :
      s.id==='homeward' || s.id==='bridge' ? 'QUEENSBORO   •   59TH ST.' :
        s.id==='driving' ? 'COUNTRY CLUB   •   STATION' : 'GREAT NECK   •   FLUSHING'
    sign(side,route,4.006,.281,0,1.458,.057,'#9c813c','#f9e0b3')
    for(let i=-1;i<=1;i++) {
      m.block(leather,[i*1.274-.84,1.123,.862*k],[1.26,.123,.462],.051)
      m.block(oak,[i*1.274-.84,.903,.932*k],[1.211,.359,.364],.027)
      m.block(leather,[i*1.274-.84,1.436,1.102*k],[1.256,.546,.094],.034)
      for(let j=-3;j<=3;j++) {
        const u=i*1.274-.84+.162*j
        m.block(tone(leather,1+.062*(j%2)),[u,1.457,1.031*k],[.153,.438,.077],.036)
        m.bead(brass,[u,1.534,.987*k],.014)
      }
    }
  }
  for(const [u,k] of [[-4.229,-1],[2.573,1]]) m.at([u,0,0],[0,k*half,0],()=>{
    m.block(green,[0,1.108,0],[2.418,.921,.131])
    for(const side of signs) {
      m.panel(glass,[side*.553,2.163,0],1.113,1.176)
      surround(m,green,[side*.553,2.147,.049],.996,1.112,.098)
      m.block(oak,[1.136*side,1.959,.034],[.122,2.166,.157])
    }
    m.block(green,[0,2.847,.022],[2.423,.384,.107])
    m.print(plates.road,[0,2.847,.079],2.112,.281)
  })
  m.block(green,[1.903,1.037,-.586],[.481,.602,.516],.051)
  m.block(leather,[1.881,1.203,-.586],[.514,.164,.579],.036)
  m.at([2.326,1.691,-.586],[0,0,1.169],()=>{
    m.hoop(steel,[0,0,0],.211,.018,28)
    for(const d of signs) m.rod(nickel,[0,0,.212*d],[0,0,0],.013)
    m.rod(steel,[0,-.326,0],[0,0,0],.027)
  })
  m.at([-3.651,.72,-.769],[0,.109,0],()=>gladstone(m))
  m.at([-2.431,1.182,-.766],[0,-.243,0],()=>parcel(m,.436,.293,.337))
  s.lightAt(x-.738,2.783,z,0xffd9a3,4.76,5.3)
}

const doors=[-3.561,1.923]
const tread=.248

/** The road scrolls below a coach travelling at the same speed as the
 * principals. Both platforms, all four risers and the floor stay in the
 * same coordinate system as the observer and the seated company. */
export function motorCoach(s:Stage,x:number,z:number) {
  const m=new Detail()
  chassis(s,m,x,z)
  saloon(s,m,x,z)
  for(const u of doors) {
    for(let j=0;j<3;j++) {
      const v=1.2+tread*(j+.5),h=.18*(3-j)
      m.block(walnut,[u,h-.091,v],[1.172,.182,tread],.009)
      m.block(brass,[u,h,v+.111],[1.188,.018,.027],.003)
      for(let i=-2;i<=2;i++) m.block(black,[u,h+.003,v+.036*i],[1.162,.009,.018])
    }
    for(const k of signs) {
      const a=u+.587*k
      m.tube(brass,[[a,.276,1.9],[a,1.052,1.847],[a,1.773,1.186],[a,2.687,1.186]],.032,10,22)
      m.beam(steel,[a,.122,1.926],[a,.633,1.186],.091)
      s.block(x+a,z+1.526,.112,1.009)
    }
  }
  s.block(x-4.257,z,.194,2.46)
  s.block(x-.814,z-.93,6.865,.684)
  s.block(x-.833,z+.94,4.103,.673)
  s.block(x+3.503,z,2.041,2.397)
  s.block(x+1.953,z-.649,.951,1.293)
  const base=s.heightAt
  s.heightAt=(u,v)=>{
    const dx=u-x,dz=v-z
    if (dx>=-4.246&&dx<=2.616&&abs(dz)<=1.202) return .72
    if (dz>1.2&&dz<=1.2+tread*3&&doors.some(a=>abs(dx-a)<.597)) return .18*(3-Math.floor((dz-1.2)/tread))
    return base(u,v)
  }
  const g=group(s.fixed,x,0,z)
  m.mount(g,'open-platform motor omnibus')
  contact(g,0,.012,0,10.51,3.976)
  s.company.push(()=>{
    actor(s,'guest',x+1.872,z-.586,half,'drive',{name:'The motor coach driver',color:navy,y:.814,fit:hat(s,'uniform',0x233743)})
    actor(s,'lady',x-1.69,z-.82,.17,'sit',{name:'A passenger with a parcel',color:'#8b4861',y:.72,fit:hat(s,'cloche',0xaa7556)})
    actor(s,'guest',x-.76,z-.82,-.29,alternate(3.1,'sitTalk','sit'),{name:'A schoolmaster',color:'#6b5043',y:.72})
    actor(s,'lady',x-.09,z+.82,PI,'read',{name:'A reader on the omnibus',color:'#9c9760',y:.72})
  })
}
