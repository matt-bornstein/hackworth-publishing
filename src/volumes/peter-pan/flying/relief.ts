import { Group } from 'three'
import { brass, bronze, ebony, gilt, ivory, mahogany, paint, silver, walnut } from '../../../furniture/finishes'
import { model, radial, ring, sequence, type P, type Workshop } from '../../../furniture/workshop'
import { cos, PI, sin, tau } from './air'

// The surrounding coast is the real island. These three are the moving
// *maps* of it, worked in the pigments, pins and gilding of a school atlas.
const ocean=paint('lacquer',0x377d97), shallows=paint('lacquer',0x68bfc8)
const sand=paint('satin',0xf7d398), moss=paint('satin',0x668146)
const coral=paint('satin',0xe16946), ink=paint('satin',0x372339)
const tree=paint('satin',0x294c36), stitch=paint('satin',0xf8efc9)
const coast=(a:number)=>.349+.037*sin(3*a+.38)+.019*cos(11*a)+.009*sin(17*a)
const river=(z:number)=>.044*sin(z*18)+.023*cos(z*41)

function top(x:number,z:number,i:number) {
  const rock=Math.exp(-68*((x+.187)**2+(z+.086)**2))*(1+.1*sin(63*x+79*z))
  const dell=Math.exp(-43*((x-.139)**2+(z-.12)**2))
  const distance=Math.hypot(x,z)/coast(Math.atan2(x,z))
  const height=.051+.01*cos(27*x+i)*cos(41*z)+(.146+.013*i)*rock-.082*dell
  return height*(1-distance**9)-.116*Math.exp(-1621*(x-river(z))**2)
}

function land(m:Workshop,i:number) {
  // The annular edge is deep enough to reveal the sea underneath a
  // scooped lagoon. The right-hand ravine opens right through the coast.
  m.turn(brass,[0,0,0],[[-.046,.418],[-.037,.493],[-.031,.507],[-.024,.501],[-.009,.507],[0,.503]],96)
  m.turn(ocean,[0,0,0],[[-.006,.5],[.003,.5],[.008,.494]],96)
  m.hoop(gilt,[0,.01,0],.497,.003,96,8)
  for (let j=0;j<4;j++) {
    const border=sequence<P>(120,k=>{
      const a=k*tau/120,r=coast(a)+.023+j*.014+.004*sin(24*a)
      return [r*sin(a),.0087,r*cos(a)]
    })
    m.tube(j ? shallows : ivory,border,j ? .0017 : .002,6,0,true)
  }
  radial(144,(a,j)=>{
    const line=(r:number,h:number):P=>[r*sin(a),h,r*cos(a)]
    m.rod(j%3 ? brass : gilt,line(.494,.0087),line(j%6 ? .485 : .463,.009),.00091)
    if (j%9===0) m.bead(gilt,line(.501,-.017),.005,10,5)
  })
  m.patch(i===0 ? moss : i===1 ? paint('satin',0xb4b157) : paint('satin',0x519456),152,46,(u,v)=>{
    const a=tau*u, r=coast(a)*v, x=r*sin(a),z=r*cos(a),y=top(x,z,i)
    return [x,y,z,.77+.18*cos(v*71+cos(31*a))+.34*y]
  },true,true)
  m.patch(sand,152,7,(u,v)=>{
    const a=tau*u, r=coast(a)*(.87+.17*v), x=r*sin(a),z=r*cos(a)
    return [x,Math.max(.008,top(x,z,i)+.0019),z,.81+.16*sin(a*17)]
  },true,true)
  for (let j=0;j<58;j++) {
    const a=1.3+.041*j, x=.429*sin(a),z=.398*cos(a)
    const at:P=[x,.006,z],end:P=[x+.009*sin(j*7),.017+.017*cos(j*21)**2,z+.003]
    m.rod(coral,at,end,.004,.0019)
    m.rod(coral,at,[x-.006,.018,z+.006],.0029,.0017)
    m.bead(ivory,end,.0023)
  }
  for (let j=0;j<72;j++) {
    const a=.74*j+.1*i,r=.19+.082*sin(j*5.3)
    const x=r*sin(a),z=r*cos(a),y=top(x,z,i)
    if (y<.021 || (x<-.06 && z>.024)) continue
    m.rod(walnut,[x,y-.004,z],[x,y+.039,z],.004,.0018)
    for (let k=0;k<3;k++) m.turn((j+k)%3 ? tree : moss,[x,y+.012+.009*k,z],
      [[0,.012-.002*k],[.004,.011-.002*k],[.023,0]],8)
  }
  // Temperature-road in red ink, contouring the mountains.
  const stations:P[]=[]
  for (let j=0;j<9;j++) {
    const x=.105+(j%2 ? .129 : -.02),z=-.248+j*.036
    stations.push([x,Math.max(.013,top(x,z,i)+.006),z])
  }
  const route=sequence<P>(81,j=>{
    const k=Math.min(7,Math.floor(j/10)),u=(j-k*10)/10
    const x=stations[k][0]*(1-u)+stations[k+1][0]*u,z=stations[k][2]+.036*u
    return [x,Math.max(.013,top(x,z,i)+.006),z]
  })
  m.tube(coral,route,.0034,8)
  for (const station of stations) m.bead(gilt,station,.0062,12,6)
  // River tunnel and a crooked, doorless hut.
  m.at([-.056,.009,-.161],[0,-.37,0],()=>{
    for (const k of [-1,1]) m.block(walnut,[k*.043,.027,0],[.014,.057,.071],.002)
    for (const z of [-.03,0,.03]) m.tube(bronze,sequence(15,j=>{
      const a=j*PI/14
      return [.043*cos(a),.053+.032*sin(a),z]
    }),.0071,8)
    m.block(walnut,[0,.086,0],[.14,.009,.079],.002)
  })
  m.at([-.214,top(-.214,-.175,i),-.175],[.17,.27,-.16],()=>{
    for (let j=0;j<8;j++) m.rod(walnut,[-.029,.005*j,.014],[j<4 ? .01 : .029,.005*j,.014],.0028)
    m.block(mahogany,[0,.043,0],[.081,.006,.054],.001)
    m.rod(ebony,[.023,.034,0],[.029,.069,0],.006)
  })
}

// Convex clinker courses are visible when the hull is upside down.
function hull(m:Workshop,w:number,length:number,h:number) {
  for (let i=0;i<6;i++) m.patch(i%2 ? walnut : mahogany,30,4,(u,v)=>{
    const a=u*tau, t=(i+v)/6
    const r=.42+.59*sin(1.27*t)+.038*(1-v)
    return [w*r*sin(a),h*(t+.23*cos(a)**6),length*r*cos(a),.71+.27*v]
  },true)
  m.face(walnut,[0,0,0],ring(.43*w,30,.43*length))
  for (const s of [-1,1]) m.tube(gilt,sequence(17,j=>{
    const a=s*j*PI/16
    return [w*sin(a),h*(1+.22*cos(a)**6),length*cos(a)]
  }),.0023,6)
}

function house(m:Workshop,i:number) {
  if (!i) {
    m.at([0,.064,0],[0,0,PI],()=>hull(m,.067,.113,.052))
    m.rod(walnut,[0,.065,-.118],[0,.066,.118],.0052)
    for (const x of [-.043,.037]) m.rod(walnut,[x,.037,.046],[x,-.016,.061],.0036)
  } else if (i===1) {
    radial(11,(a,k)=>{
      m.rod(walnut,[.076*sin(a),0,.076*cos(a)],[-.012*sin(a),.179,-.012*cos(a)],.0026)
      if (k===0 || k===10) return
      m.patch(k%2 ? ivory : sand,6,9,(u,v)=>{
        const r=.078*(1-.91*v), b=a+tau*u/11
        return [r*sin(b),.138*v,r*cos(b),.81+.13*sin(PI*u)]
      })
    })
    m.hoop(mahogany,[0,.133,0],.012,.003)
  } else {
    for (const x of [-.077,.077]) for (const z of [-.04,.04]) {
      m.rod(walnut,[x,-.011,z],[x,.066,z],.0047)
      m.rod(walnut,[x,.057,z],[0,.123,z],.0047)
    }
    for (const s of [-1,1]) for (let k=0;k<7;k++) {
      const z=(k-3)*.017
      m.patch(k%2 ? moss : tree,18,13,(u,v)=>{
        const a=v*PI, w=.017*sin(a)**.64
        return [s*.098*v,.119-.056*v+.009*sin(a)*sin(PI*u),z+.017*v+w*(2*u-1)]
      },false,s<0)
      m.rod(moss,[0,.122,z],[s*.098,.063,z+.017],.0018,.0006)
      for (let j=1;j<6;j++) {
        const x=s*.014*j
        m.rod(stitch,[x,.127-.0075*j,z],[x+.003,.125-.0075*j,z+.013],.0011)
      }
    }
  }
}

function school(m:Workshop,i:number) {
  if (i===0) {
    // The seven crown points recall the prince and his six elder brothers.
    for (let j=0;j<7;j++) {
      const x=j*.025-.075
      m.turn(gilt,[x,0,0],[[0,.009],[.004,.011],[.026+j*.004,.006],[.032+j*.004,.01]],16)
      m.bead(j===6 ? coral : ivory,[x,.038+j*.004,0],.0073)
    }
    m.at([0,0,.047],[.18,.31,-.14],()=>{
      m.block(ink,[0,0,0],[.129,.024,.083],.005)
      m.block(ivory,[0,.014,0],[.119,.022,.078],.002)
      m.block(ink,[0,.028,0],[.129,.006,.083],.002)
      m.block(gilt,[0,.032,0],[.083,.002,.036],.001)
    })
  } else if (i===1) {
    m.turn(ivory,[0,0,0],[[0,.059],[.014,.096],[.021,.1],[.019,.093],[.009,.062]],48)
    m.flutes(mahogany,[0,.01,0],12,[[0,.064,.009],[.043,.059,.008],[.064,.041,.004]])
    m.disc(mahogany,[0,.074,0],.042,.004)
    m.bead(coral,[.011,.083,0],.011)
    m.bead(ivory,[-.014,.078,0],[.018,.011,.021])
  } else {
    // Needle, thread, outgoing milk tooth and the price of pulling it.
    m.rod(silver,[-.076,.004,-.037],[.067,.061,-.034],.0026,.0003)
    m.turn(ink,[0,0,0],[[0,.036],[.007,.035],[.009,.016],[.062,.016],[.065,.034],[.072,.035]],24)
    for (let j=0;j<19;j++) m.hoop(coral,[0,.011+.0027*j,0],.026,.0018)
    for (let j=0;j<3;j++) {
      const x=(j-1)*.048
      m.disc(brass,[x,.009,.061],.022,.0039)
      m.hoop(gilt,[x,.011,.061],.019,.0013)
      m.bead(gilt,[x,.012,.061],[.006,.003,.011])
    }
    m.bead(ivory,[.059,.033,0],[.014,.012,.011])
    for (const s of [-1,1]) m.rod(ivory,[.059+s*.008,.01,0],[.059+s*.005,.031,0],.002,.007)
  }
}

export function relief(i:number) {
  const root=new Group()
  root.name=['John’s Neverland','Michael’s Neverland','Wendy’s Neverland'][i]
  const plate=model('Revolving coast '+i,m=>land(m,i))
  const home=model(['An overturned boat','A tent','Leaves sewn together'][i],m=>house(m,i))
  const lesson=model(['School and princely brothers','Chocolate pudding day','The price of a tooth'][i],m=>school(m,i))
  const boat=model('A coracle at play',m=>{
    hull(m,.033,.041,.019)
    m.block(walnut,[0,.016,.003],[.064,.004,.017],.001)
    m.rod(brass,[-.043,.031,.024],[.046,.013,-.031],.0021)
  })
  const ship=model('Rakish craft',m=>{
    hull(m,.024,.066,.026)
    for (const s of [-1,1]) {
      m.rod(walnut,[0,.011,.023*s],[0,.114,.023*s-.011],.0024,.0013)
      m.patch(s>0 ? ivory : coral,8,9,(u,v)=>{
        const w=.035*(1-.71*v)
        return [(2*u-1)*w,.036+.068*v,.024*s-.01*v+.011*sin(u*PI)*sin(v*PI)]
      })
      m.rod(brass,[-.034,.036,.024*s],[.034,.036,.024*s],.0013)
    }
  })
  root.add(plate,home,lesson,boat,ship)
  home.position.set(-.15,.046,.148)
  lesson.position.set(.115,.096,-.08)
  return {root,home,lesson,ship,boat}
}

export function flyingLagoon() {
  return model('A lagoon in flight',m=>{
    m.turn(shallows,[0,0,0],[[-.012,.003],[-.003,.054],[.003,.058],[.008,.051]],32,.71)
    m.outline(gilt,[0,.008,0],ring(.052,32,.038),.0026)
    m.bead(sand,[-.019,.008,-.003],[.019,.004,.012])
    m.rod(walnut,[-.019,.009,0],[-.014,.036,0],.0019)
    radial(6,a=>m.rod(tree,[-.014,.036,0],[-.014+.014*sin(a),.03,.014*cos(a)],.003,.0005))
  })
}
