import type * as T from 'three'
import { brass, bronze, ebony, gilt, ivory, mahogany, marble, rosewood, tone, walnut } from '../../furniture/finishes'
import { garland, shell } from '../../furniture/ornament'
import { cushion } from '../../furniture/upholstery'
import { front, oval, pi, radial, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { contact, group, random } from '../workshop'
import { atlas, brocade, craft, darkWood, enamel, fabric, field, flat, leaf, papers, print, velvet } from './studio'

const { cos, sin, abs } = Math

export function book(m:Workshop,p:P,title:number,angle=0) {
  m.at(p,[0,angle,0],()=>{
    const cover=flat([0x1b353b,0x6b2a27,0x312c1c,0x573627][title-print.economics])
    m.block(ivory,[0,.022,0],[.182,.031,.242],.002)
    for(const y of [.004,.039]) m.block(cover,[0,y,0],[.191,.007,.253],.002)
    m.rod(cover,[-.091,.022,-.125],[-.091,.022,.125],.022,.022,12)
    for(const z of [-.1,-.076,.084,.1])
      m.rod(gilt,[-.091,.022,z],[-.091,.022,z+.004],.023,.023,12)
    leaf(m,title,[.004,.043,0],.178,.248,true)
  })
}

export function paper(m:Workshop,p:P,id:number,angle=0,w=.187,h=.241) {
  m.at(p,[0,angle,0],()=>{
    const thick=id===print.tattle||id===print.post
    const y=thick ? .005 : .001
    m.block(ivory,[0,y/2,0],[w,y,h])
    leaf(m,id,[0,y+.0008,0],w,h,true,.004)
    if (thick) m.rod(bronze,[-w/2,y/2,-h/2],[-w/2,y/2,h/2],.002)
  })
}

export function envelope(m:Workshop,p:P,angle:number) {
  m.at(p,[0,angle,0],()=>{
    m.block(ivory,[0,.001,0],[.176,.002,.116])
    m.face(tone(ivory,.82),[0,.0022,0],[[-.086,-.056],[.086,-.056],[0,.033]])
    m.disc(enamel(0x90291c),[0,.003,.019],.012,.004,12)
    m.hoop(bronze,[0,.005,.019],.007,.0009,10,4)
  })
}

export function hat(m:Workshop,p:P,women=false) {
  m.at(p,[0,.17,0],()=>{
    const cloth=fabric(women?0xc09871:0x886952)
    m.turn(cloth,[0,0,0],[[0,.074],[.004,.15],[.018,women?.227:.168],[.024,women?.227:.168],
      [.012,.128],[.019,.105],[.109,.099],[.119,.093],[.124,.079],[.104,.058]],32,1.126)
    m.turn(women ? velvet(0x91444f) : ebony,[0,0,0],[[.025,.109],[.059,.107]],28,1.131,false)
    if(women) for (const k of signs) {
      m.at([.11,.04,0],[0,.29*k,0],()=>{
        m.tube(velvet(0x91444f),[[0,0,0],[.026,.048,.032],[.018,.062,.096],[.008,.026,.076],[0,0,0]],
          [.006,.019,.023,.021,.008],7,15)
      })
    }
  })
}

/** A soft embroidered throw follows the sofa roll, then drops almost to
 * the floor. Its contrasting stripes and fringe follow the same folds. */
function shawl(m:Workshop,k:number,fancy:boolean) {
  const shape=[
    [1.029,.483],[1.115,.536],[1.167,.713],[1.218,.827],[1.271,.888],[1.351,.908],
    [1.431,.887],[1.492,.818],[1.526,.703],[1.553,.506],[1.579,.311],[1.587,.176],
  ]
  function point(u:number,j:number):P {
    const [r,y]=shape[j]
    const wave=.018*sin(29*u+j*.17)+.011*sin(44*u-j*.29)
    return [k*(r+wave),y+wave+.013*cos(9*u),.147+(u-.5)*.463+.023*sin(j*.81+5*u)]
  }
  m.patch(fancy ? brocade : velvet(0x6c5140),27,shape.length-1,(u,v,_i,j)=>
    [...point(u,j),.84+.12*sin(u*29+j*.17),u*.6,1.86*(1-v)],false,k<0)
  for(const u of [.03,.071,.931,.97]) m.tube(gilt,shape.map((_,j)=>point(u,j)),.0034,5)
  for(let i=0;i<29;i++) {
    const [x,y,z]=point(i/28,shape.length-1)
    m.tube(fabric(0xd8ac78),[[x,y,z],[x+k*.012,y-.047,z+.006],[x,y-.074-.014*sin(i*22),z+.008]],.0047,4)
  }
}

export function cushions(g:T.Object3D,tint:number,throwSide=0) {
  craft(g,'Feather cushions and gathered shawl',m=>{
    for (const k of signs) {
      if(k===throwSide) continue
      m.at([k*1.034,.657,-.108],[1.21,.13*k,-.252*k],()=>{
        cushion(m,k===1 ? brocade : velvet(tint),[0,0,0],[.438,.186,.447],true)
        m.bead(brass,[0,.094,0],[.018,.009,.018])
      })
    }
    if(throwSide) shawl(m,throwSide,true)
  })
}

/** Furniture extending out of a wall still observes the same ground plan
 * as the bought-in furniture. Make the footprint before batching. */
export function place(s:Stage,x:number,z:number,w:number,d:number,angle=0) {
  const g=group(s.fixed,x,0,z,angle)
  const a=abs(cos(angle)), b=abs(sin(angle))
  s.block(x,z,w*a+d*b,w*b+d*a)
  contact(g,0,.011,0,w*1.42,d*1.62)
  return g
}

export function drawer(m:Workshop,p:P,w:number,h:number,wood=walnut) {
  const [x,y,z]=p
  m.block(wood,[x,y,z],[w,h,.05],.007)
  field(m,wood,darkWood,[x,y,z+.028],w-.094,h-.062,.021)
  m.disc(brass,[x,y,z+.033],.008,.011,10)
  for(const k of signs) {
    const u=x+k*w*.277
    m.at([u,y+.009,z+.043],front,()=>{
      m.disc(brass,[0,0,0],.023,.01,12)
      m.bead(gilt,[0,.013,0],.009)
      m.hoop(brass,[0,.016,.019],.021,.003,14)
    })
  }
}

export function commode(m:Workshop,w=1.668,ornate=true) {
  const wood=ornate ? rosewood : walnut
  const r=w/2
  for(const a of signs) {
    for (const k of signs) {
      const x=a*(r-.108), z=k*.208
      m.turn(wood,[x,0,z],[[0,.032],[.028,.036],[.092,.051],[.155,.036],[.219,.058]],12)
      m.hoop(brass,[x,.051,z],.039,.004,12)
    }
  }
  m.block(darkWood,[0,.479,0],[w-.102,.607,.511],.016)
  for (const [y,s] of [[.167,.022],[.206,.055],[.778,.097],[.816,.024]]) {
    m.block(wood,[0,y,0],[w-s,.042,.568-s*.28],.009,.024)
  }
  for(const k of signs) {
    for (let j=0;j<3;j++) drawer(m,[k*(r-.084)*.5,.323+j*.168,.264],r-.096,.157,wood)
    m.rod(brass,[k*(r-.067),.191,.26],[k*(r-.067),.781,.26],.019)
    if(ornate) shell(m,[k*(r-.069),.725,.307],.071)
  }
  if(ornate) garland(m,[0,.158,.273],w*.45,gilt)
  m.block(ornate ? marble : wood,[0,.851,0],[w+.046,.048,.63],.012,.054)
  m.outline(brass,[0,.828,0],oval(w+.012,.596,.044),.005)
}

/** Travel trunk, curved leather handle, straps, brass protectors and tag. */
export function suitcase(m:Workshop,p:P,angle=0,light=false) {
  m.at(p,[0,angle,0],()=>{
    const hide=enamel(light?0x9a5532:0x56301f)
    m.block(hide,[0,.127,0],[.771,.254,.456],.03,.046)
    m.outline(bronze,[0,.166,0],oval(.775,.461,.044),.008)
    for(const k of signs) {
      for(const d of signs) {
        m.block(bronze,[d*.359,.108,k*.207],[.067,.096,.057],.011)
        for(const h of [.036,.221]) m.bead(brass,[k*.352,h,d*.196],[.038,.036,.036],9,4)
        m.block(darkWood,[d*.246,.128,k*.226],[.038,.252,.015],.004)
      }
      m.block(darkWood,[k*.246,.252,0],[.039,.013,.447],.004)
      m.block(brass,[k*.246,.161,.236],[.054,.067,.012],.006)
      m.block(ebony,[k*.246,.164,.244],[.029,.041,.007])
      m.block(gilt,[k*.246,.167,.249],[.007,.037,.004])
      m.block(brass,[k*.103,.155,.237],[.029,.043,.012],.005)
    }
    m.tube(darkWood,[[-.104,.159,.237],[-.08,.153,.288],[.081,.153,.288],[.104,.159,.237]],.016,8,17)
    m.at([.145,.131,.262],[0,0,-.34],()=>m.block(ivory,[0,0,0],[.063,.091,.003]))
    m.tube(bronze,[[.103,.159,.243],[.126,.185,.251],[.153,.165,.269]],.002,5,8)
  })
}

export function umbrella(m:Workshop,p:P,angle=0) {
  m.at(p,[0,0,angle],()=>{
    m.rod(brass,[0,0,0],[0,.972,0],.009)
    m.patch(fabric(0x2c3237),36,9,(u,v)=>{
      const a=u*tau
      const r=.012+v*(.067+.015*sin(a*9)+.007*sin(a*18))*(1-.37*sin(pi*v))
      return [sin(a)*r,.087+v*(.827+.038*sin(9*a)),cos(a)*r,1+.21*sin(9*a)]
    },true)
    m.disc(darkWood,[0,.68,0],.052,.031,16)
    m.tube(walnut,[[0,.871,0],[0,1.044,0],[.028,1.074,0],[.081,1.073,0],[.103,1.036,0],[.089,.998,0]],.015,9,20)
  })
}

/** Chinoiserie urn with gilded ears. A spray of blooms on long arching
 * stems has a very different silhouette from a low flower arrangement. */
export function spray(m:Workshop,p:P,color:number,seed:number) {
  const rng=random(seed)
  m.at(p,[0,seed*.187,0],()=>{
    const curve=[[0,.082],[.019,.104],[.05,.093],[.072,.068],[.145,.113],[.212,.14],[.286,.129],
      [.357,.062],[.383,.051],[.419,.061],[.455,.081]]
    m.patch(papers,36,curve.length-1,(u,v,_i,j)=>{
      const [h,r]=curve[j],a=tau*u
      return [r*sin(a),h,r*cos(a),1,...atlas(print.china,u,v)]
    },true)
    m.disc(enamel(0x1e3334),[0,.441,0],.069,.007,20)
    for(const [h,r] of [[.025,.099],[.35,.073],[.45,.078]]) m.hoop(gilt,[0,h,0],r,.006,24)
    for(const k of signs) m.tube(gilt,[[k*.076,.343,0],[k*.129,.378,0],[k*.161,.344,0],[k*.139,.233,0]],
      [.008,.014,.009,.012],8,16)
    for(let j=0;j<15;j++) {
      const a=j*2.4, r=.096+.022*j, h=1.115+.186*rng()-.029*j
      const x=r*sin(a),z=r*cos(a)
      m.tube(flat(0x4b5b2d),[[0,.387,0],[x*.29,h*.749,z*.29],[x,h,z]],.004,5,8)
      for(const k of signs) {
        m.at([x*.46,h*.82,z*.46],[0,a+k*.83,0],()=>{
          m.patch(flat(k===1 ? 0x406031 : 0x7a883b),4,6,(u,v)=>{
            const b=sin(pi*v)
            return [(u-.5)*b*.099,.163*b+.041*v+.031*b*abs(u-.5),.181*v,1,.5*u,v]
          },false,true)
        })
      }
      m.at([x,h,z],[.44,a,.2*j],()=>{
        const petals=tone(flat(color),.78+.35*rng())
        radial(12,(angle,i)=>{
          m.at([0,0,0],[0,angle,0],()=>m.patch(petals,5,4,(u,v)=>{
            const r=i%2 ? .069 : .041
            return [(u-.5)*.061*sin(pi*v)**.43,.013+.066*v*v-.049*(u-.5)**2,.006+v*r,.59+.42*v]
          },false,true))
        })
        m.bead(flat(0xedaa50),[0,.051,0],.021,8)
      })
    }
  })
}

/** Brass hotel server with turned standards and rubber-tyred spoked wheels. */
export function trolley(m:Workshop) {
  for(const k of signs) for(const d of signs) {
    const x=k*.461,z=d*.213
    m.turn(brass,[x,0,z],[[.116,.023],[.169,.026],[.179,.017],[.256,.017],[.275,.031],[.323,.017],
      [.617,.014],[.653,.026],[.698,.016],[.75,.016],[.767,.029],[.801,0]],10)
    m.at([x,.123,z+d*.06],front,()=>{
      m.hoop(ebony,[0,0,0],.108,.014,21)
      m.hoop(gilt,[0,0,0],.096,.006,21)
      m.disc(brass,[0,0,0],.019,.048,12)
      radial(12,a=>m.rod(brass,[0,0,0],[.099*sin(a),0,.099*cos(a)],.003,.002,5))
      m.rod(bronze,[0,0,0],[0,-d*.066,0],.013)
    })
  }
  for (const h of [.267,.701]) {
    m.block(mahogany,[0,h,0],[1.014,.041,.521],.009,.053)
    for(const delta of [.022,.059]) m.outline(gilt,[0,h+delta,0],oval(1.01,.511,.058),.008,6)
    for(const k of signs) for(const d of signs) m.rod(brass,[k*.39,h,d*.251],[k*.39,h+.059,d*.251],.007)
  }
  m.tube(brass,[[.461,.749,-.217],[.56,.833,-.217],[.56,.843,.217],[.461,.749,.217]],.014,8,15)
}
