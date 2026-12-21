import { paint, tone } from '../../furniture/finishes'
import { sequence, signs } from '../../furniture/workshop'
import { actor, alternate, linen } from '../acting'
import { boater, parcel, picnic, teacup } from '../boroughs/belongings'
import { cashRegister, coffeeUrn, deskBell, lampShade, paperbacks, seltzer } from '../boroughs/counters'
import { black, brass, Detail, iron, lamp, nickel } from '../boroughs/detail'
import { panel, rivet, rosette, scroll } from '../boroughs/relief'
import type { Stage } from '../stage'
import { box, contact, group, half, PI, sign, surface } from '../workshop'
import { hat } from './millinery'

const { sin,cos }=Math
const linenCloth=paint('batiste',0xe5d9c3),wood=paint('veneer',0x7a4327)
const burgundy=paint('batiste',0x96293a), green=paint('batiste',0x256653)

function booth(m:Detail,park:boolean) {
  const trimColor=park ? iron(0x2c5645) : iron(0x742f2b)
  // Striped canvas stretched over individual spars. The underside is
  // separately wound so the seams are visible from under the tent.
  for (let i=-10;i<=10;i++) {
    const p=i%2 ? linenCloth : park ? green : burgundy
    for(const d of signs) {
      const at=(a:number,b:number):[number,number,number]=>[(i+a-.5)*.386,2.992+.767*b+.043*sin(a*PI)-.119*sin(PI*b),d*2.489*(1-b)]
      for(const k of signs) m.patch(p,7,8,(a,b)=>{
        const [x,y,z]=at(a,b)
        return [x,y+k*.007,z,.84+.16*sin(PI*a),a,b*2]
      },false,d*k<0)
      m.tube(tone(trimColor,.734),sequence(11,j=>at(0,j/10)),.009)
      for(const k of signs) m.patch(p,12,3,(a,b)=>[
        (i+a-.5)*.386,2.991+.043*sin(a*PI)-(1-b)*(.233+.127*sin(a*PI)),
        d*(2.488+.023*sin(PI*a)+k*.006),.83+.162*sin(a*PI),a,b,
      ],false,d*k<0)
    }
  }
  for(const d of signs) {
    m.block(trimColor,[0,2.913,d*2.212],[7.797,.183,.167],.019)
    m.block(trimColor,[d*3.716,2.93,0],[.187,.183,4.766],.017)
    m.block(wood,[d*3.716,3.283,0],[.099,.783,.147])
    for(const k of signs) {
      m.beam(wood,[d*3.716,2.946,k*2.303],[d*3.716,3.686,0],.109)
      const x=3.703*d,z=k*2.167
      m.turn(trimColor,[x,0,z],[[0,.174],[.17,.181],[.254,.112],[.429,.079],[2.518,.071],[2.569,.136],[2.904,.142]],16)
      m.flutes(wood,[x,0,z],11,[[.42,.087,0],[.516,.089,.013],[2.366,.087,.014],[2.524,.077,0]])
      for (const y of [.384,2.558]) m.disc(brass,[x,y,z],.121,.029,18)
      m.beam(trimColor,[x,2.152,z],[x-.907*d,2.897,z],.062)
      scroll(m,brass,[x-.169*d,2.733,z],.126,half,k)
      for (const h of [2.177,2.887]) rivet(m,brass,[x,h,z+.094],.031)
    }
  }
  m.block(wood,[0,3.708,0],[8.219,.098,.087],.013)
  m.block(trimColor,[0,2.992,2.52],[4.813,.604,.072],.021)
  for(const d of signs) rosette(m,brass,[d*2.143,2.983,2.558],.139)
  m.block(wood,[0,.554,-.584],[5.291,1.089,.824],.034)
  for(let i=-2;i<=2;i++) {
    panel(m,trimColor,wood,[i*1.021,.536,-.172],.973,.839,.079)
    rosette(m,brass,[i*1.021,.671,-.128],.17)
  }
  m.block(wood,[0,1.098,-.589],[5.341,.113,.983],.024)
  m.block(brass,[0,1.106,-.097],[5.316,.029,.017])
  for(const k of signs) {
    m.rod(black,[k*2.793,2.557,0],[k*2.793,3.713,0],.011)
    m.turn(trimColor,[k*2.793,2.411,0],[[0,.242],[.033,.244],[.206,.062]],18)
    m.bead(lamp,[k*2.793,2.357,0],[.149,.171,.141],16,8)
  }
  for(let j=-4;j<=4;j++) {
    const u=.817*j
    m.block(wood,[u,.729,-2.061],[.803,1.437,.144])
    panel(m,trimColor,wood,[u,.724,-1.982],.739,1.212,.079)
  }
}

function bandages(m:Detail) {
  m.at([1.911,1.159,-.64],[0,.121,0],()=>lampShade(m))
  m.at([1.237,1.158,-.634],[0,.139,0],()=>paperbacks(m,3))
  m.at([.481,1.166,-.472],[0,-.193,0],()=>parcel(m,.619,.248,.447))
  const bandage=paint('batiste',0xf5ecdb)
  for(let j=0;j<4;j++) for(let i=0;i<5-j;i++) {
    m.at([-1.929+(i+.5*j)*.144,1.231+j*.126,-.547],[half,0,0],()=>{
      m.disc(bandage,[0,0,0],.071,.347)
      m.tube(tone(bandage,.733),sequence(71,n=>{
        const r=.008+.000834*n
        return [r*sin(.411*n),.176,r*cos(.411*n)]
      }),.0024,5)
      m.disc(burgundy,[0,0,0],.073,.046)
    })
  }
  for(let j=0;j<9;j++) {
    const top=1.159+.021*j
    m.at([-.693,top,-.546],[0,.132*sin(j),0],()=>{
      m.block(bandage,[0,.009,0],[.621,.019,.412],.007)
      m.block(burgundy,[.154,.019,0],[.012,.002,.407])
      m.block(burgundy,[.173,.019,0],[.008,.002,.407])
    })
  }
  for(const k of signs) {
    m.at([k*3.034,0,1.367],[0,k*.218,0],()=>{
      m.block(wood,[0,.362,0],[.899,.723,.761],.038)
      m.block(nickel,[0,.723,0],[.947,.061,.793],.019)
      parcelTop(k)
    })
  }
  function parcelTop(k:number) {
    m.at([0,.763,0],[0,.044,0],()=>{
      if(k>0) parcel(m,.743,.361,.536)
      else boater(m,0xa32026)
    })
  }
}

function lemonade(m:Detail) {
  m.at([1.998,1.164,-.631],[0,.061,0],()=>cashRegister(m))
  m.at([1.437,1.164,-.261],[0,0,0],()=>deskBell(m))
  m.at([-1.971,1.164,-.643],[0,0,0],()=>coffeeUrn(m))
  for(let j=-4;j<=4;j++) {
    const x=.298*j
    m.at([x,1.161,-.78],[0,.278*j,0],()=>seltzer(m,j%2 ? 0x517e62 : 0x507680))
    teacup(m,[x,1.161,-.329])
  }
  for(const k of signs) {
    m.at([k*3.034,0,1.367],[0,k*.119,0],()=>{
      for(let j=0;j<4;j++) m.at([0,0,0],[0,j*half,0],()=>{
        m.beam(wood,[.342,0,.377],[.281,.712,.281],.044,.048,.004)
      })
      m.disc(wood,[0,.739,0],.526,.066,26)
      m.hoop(brass,[0,.747,0],.526,.014,27)
      m.at([0,.781,0],[0,k*.139,0],()=>picnic(m))
    })
  }
}

/** Summer refreshments on the park lawn; a linen drive for Camp Taylor
 * under the Louisville bunting. The visitors can pass behind the counter. */
export function exhibition(s:Stage,park:boolean) {
  const [x,z]=park ? [-18.31,16.817] : [31.4,-7.521]
  const g=group(s.fixed,x,.043,z),m=new Detail()
  box(g,surface('weathered',0xcda579),7.888,.155,4.792,0,-.078,0)
  booth(m,park)
  if (park)lemonade(m)
  else bandages(m)
  m.mount(g,park ? 'park refreshment pavilion' : 'the bandage drive')
  sign(g,park ? 'ICES    •    LEMONADE' : 'CAMP TAYLOR    •    LINENS',3.801,.484,0,2.987,2.559,park ? '#235039' : '#8b2536')
  for(const k of signs) {
    for(const d of signs) s.block(x+3.703*k,z+2.167*d,.396,.396)
    s.block(x+3.034*k,z+1.367,1.132,1.079)
    s.lightAt(x+k*2.793,2.4,z,0xffc080,s.late ? 10.4 : 4.664,6.7)
  }
  s.block(x,z-.583,5.38,1.006)
  s.block(x,z-2.061,7.423,.213)
  contact(g,0,.013,-.593,6.839,1.644)
  if(s.id==='kiss')return
  s.company.push(()=>{
    actor(s,park ? 'guest' : 'lady',x-.533,z-1.471,0,alternate(1.9,'reach','talk'),
      {name:park ? 'The lemonade seller' : 'A Red Cross volunteer',y:.043,color:linen})
    actor(s,'lady',x-.431,z+.454,PI,alternate(7.6,'talk','listen'),
      {name:park ? 'A woman ordering refreshments' : 'A neighbour bringing linens',y:.043,color:'#a46855',fit:hat(s,'straw',0x5e253d)})
    if(!park)actor(s,'lady',x+.942,z+.79,[x+.261,z-.796],'reach',
      {name:'A volunteer sorting dressings',y:.043,prop:'letter',color:'#91735e'})
  })
}
