import { Vector3 } from 'three'
import { brass, bronze, gilt, silver, tone } from '../../../furniture/finishes'
import { leaf, rosette, screw } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type Workshop } from '../../../furniture/workshop'
import { scroll } from '../../../world/grounds/forge'
import type { Stage } from '../../../world/stage'
import { contact, half, random } from '../../../world/workshop'
import type { Air } from './air'
import { beacon, gas } from './lights'
import { london } from './london'
import { observatory } from './observatory'
import { spire } from './spire'
import { brick, copper, dye, flint, frame, glass, glow, hemp, iron, make, oak, origin,
  plank, station, stone } from './studio'

const { sin,cos } = Math
const lead = dye(iron,0xa3b4c7)

function parapet(m: Workshop) {
  m.block(flint,[0,.057,0],[1.473,.139,.26],.008)
  m.block(stone,[0,.161,0],[1.469,.077,.298],.008)
  for (const [h,d] of [[.223,.092],[.912,.087],[1.002,.134]]) {
    m.block(iron,[0,h,0],[1.472,.054,d],.008)
    m.block(copper,[0,h+.027,0],[1.467,.012,d*.76],.003)
  }
  for (let j=-4;j<=4;j++) {
    if (Math.abs(j)<2) continue
    const x = j*.142
    m.turn(iron,[x,.227,0],[[0,.026],[.061,.029],[.074,.016],[.338,.015],[.39,.027],
      [.412,.033],[.433,.031],[.464,.016],[.61,.016],[.646,.029],[.68,.022]],10)
    m.hoop(brass,[x,.623,0],.028,.004,12)
    m.at([x,.969,0],front,()=>m.hoop(bronze,origin,.034,.011,14,7))
  }
  const step = .555
  m.tube(iron,sequence(80,i=>{
    const a = tau*i/80, r = .21+.047*cos(4*a)
    return [r*sin(a),step+r*cos(a),0]
  }),.019,10,0,true)
  for (const k of signs) {
    m.at([0,.552,k*.016],[0,k<0?pi:0,0],()=>rosette(m,origin,.082,copper))
    m.rod(bronze,[0,.56,0],[k*.288,.56,0],.014)
    m.rod(bronze,[0,.56,0],[0,k<0?.221:.913,0],.014)
    for (const h of signs) {
      scroll(m,iron,[[0,.56+h*.303],[.081*k,.56+h*.306],[.151*k,.56+h*.239],
        [.217*k,.56+h*.249],[.209*k,.56+h*.185],[.174*k,.56+h*.194]],0,.023,.024,20)
      scroll(m,iron,[[.583*k,.238],[.516*k,.362],[.449*k,.395],[.461*k,.473],[.526*k,.45]],h*.022,.018,.025,14)
      m.at([k*.45,.662,h*.027],[0,h<0?pi:0,k*.461],()=>leaf(m,brass,origin,.167,.034))
    }
  }
}

function pier(m: Workshop) {
  m.block(stone,[0,.477,0],[.169,.972,.216],.013)
  for (const y of [.22,.882,.974]) m.block(flint,[0,y,0],[.191,.078,.243],.01)
  m.block(stone,[0,1.042,0],[.212,.08,.262],.018)
  for (const h of signs) m.at([0,.525,.114*h],[0,h<0?pi:0,0],()=>{
    m.block(bronze,origin,[.077,.421,.014],.005)
    for (const k of signs) leaf(m,stone,[0,0,.002],k*.211,.041)
    m.bead(gilt,[0,0,.019],.027,14,8)
  })
}

function leads(s: Stage) {
  const rng = random(1729)
  const roof = station(s.fixed,'Sheet lead · malleted seams and clips')
  make(roof,'Silvered leads',m=>{
    m.block(tone(flint,.53),[0,-.293,1.05],[23.673,.49,17.882])
    for (let i=0;i<28;i++) {
      const x = .843*(i-13.5)
      for (let j=0;j<8;j++) {
        const z = 1.05+2.22*(j-3.5)
        m.block(tone(lead,.64+.22*rng()),[x,-.027,z],[.841,.054,2.212],.007)
        m.block(tone(iron,.79),[x,.003,z+1.107],[.846,.016,.042],.004)
      }
    }
  })
  make(roof,'Rolls · welt over the timber core',m=>{
    m.rod(lead,[0,.01,-1.11],[0,.01,1.11],.015,.015,14)
    for (const k of signs) {
      m.rod(lead,[k*.02,.001,-1.11],[k*.02,.001,1.11],.006)
      m.block(iron,[0,.009,.74*k],[.091,.019,.066],.003)
      screw(m,[k*.031,.018,.74*k],.009,silver)
    }
  },sequence(27*8,i=>frame(.843*(i%27-13),0,1.05+2.22*(Math.floor(i/27)-3.5))))
  const bays = [], posts = [], lamps = []
  for (const [x,z,a,n] of [[0,-7.734,0,16],[0,9.834,pi,16],[-11.712,1.05,half,12],[11.712,1.05,-half,12]]) {
    for (let i=0;i<n;i++) {
      const pt = (u: number,h=0)=>frame(x+1.464*u*cos(a),h,z-1.464*u*sin(a),a)
      bays.push(pt(i+.5-n/2))
      posts.push(pt(i-n/2))
      if (!i) lamps.push(pt(i-n/2,1.431))
    }
  }
  make(roof,'Weathered coping · quatrefoil ironwork',parapet,bays)
  make(roof,'Moulded stones at the joints',pier,posts)
  make(roof,'Corner lanterns',gas,lamps)
  for (const [x,z] of [[11.712,-7.734],[-11.712,9.834]]) s.lightAt(x,1.431,z,0xffc67a,5.6,4.6)
}

function crown(m: Workshop) {
  const clay = dye(brick,0xffad80)
  m.turn(clay,origin,[[0,.181],[.038,.196],[.066,.193],[.081,.162],[.143,.166],[.164,.151],
    [.503,.129],[.521,.151],[.552,.156],[.568,.144],[.602,.149],[.637,.167],[.668,.165],[.677,.148],
    [.676,.12],[.665,.107]],34,1,false)
  m.turn(tone(brick,.17),origin,[[.665,.107],[.013,.109],[0,.002]],34,1,false)
  radial(18,a=>m.at(origin,[0,a,0],()=>{
    m.tube(clay,[[0,.166,.146],[0,.181,.155],[0,.381,.142],[0,.511,.13]],.008,7,9)
    m.tube(tone(brick,.86),[[0,.578,.135],[0,.609,.158],[0,.643,.166]],.004,5)
  }))
}

function chimneys(s: Stage, sky: Air) {
  const stacks = [], pots = []
  for (const [x,z,h,a] of [[-8,5,2.327,0],[7.38,-3.1,2.098,half],[-10.13,-2.9,1.75,half],[3.9,8.038,1.835,0]]) {
    stacks.push(frame(x,0,z,a).scale(new Vector3(1,h/2,1)))
    for (let i=-1;i<=1;i++) {
      const x1 = x+.449*i*cos(a), z1 = z-.449*i*sin(a), height = i===1?.85:1
      pots.push(frame(x1,h,z1).scale(new Vector3(1,height,1)))
      if (i!==-1) sky.smoke([x1,h+.658*height,z1],i?4.6:5.91)
    }
    contact(s.fixed,x,0,z,2.36,1.45).rotateZ(a)
    s.block(x,z,a?.982:1.716,a?1.716:.982)
  }
  make(s.fixed,'Four chimney breasts · breaking bond and flashing',m=>{
    const rng = random(77)
    m.block(tone(stone,.54),[0,.998,0],[1.31,1.956,.571])
    for (const k of signs) {
      for (let j=0;j<18;j++) {
        const y = .073+.1*j
        const n = j%2?5:6
        for (let i=0;i<n;i++) {
          const w = 1.391/n
          m.block(tone(brick,.5+.55*rng()),[(i+.5-n/2)*w,y,k*.284],[w-.008,.093,.097],.006)
        }
        for (let i=-1;i<=1;i++) {
          m.block(tone(brick,.49+.52*rng()),[k*.658,y,i*.154],[.077,.093,.146],.005)
        }
      }
    }
    for (const [y,w,d] of [[.046,1.64,.906],[.118,1.576,.826],[.191,1.452,.727],
      [1.746,1.448,.714],[1.806,1.523,.783],[1.901,1.641,.865],[1.971,1.566,.834]]) {
      m.block(y<1?lead:stone,[0,y,0],[w,.074,d],.008)
    }
    for (let i=-6;i<=6;i++) for (const k of signs) {
      m.block(flint,[i*.112,1.827,k*.371],[.061,.109,.085],.01)
    }
  },stacks)
  make(s.fixed,'Fireclay pots · sooted open throats',crown,pots)
}

function skylight(m: Workshop) {
  const n = 12, w = .355
  m.block(flint,[0,.111,0],[n*w+.156,.244,1.793],.026)
  m.block(tone(glow,.86),[0,.246,0],[n*w,.023,1.701])
  for (const k of signs) {
    for (let j=0;j<n;j++) {
      const x = w*(j+.5-n/2)
      m.at([x,.488,.429*k],[.515*k,0,0],()=>{
        m.block(glass,origin,[w-.006,.008,.998])
        for (const dx of [-.061,.061]) m.rod(bronze,[dx,0,-.49],[dx,0,.49],.003)
        for (let i=-1;i<=1;i++) m.rod(iron,[-w/2,.002,i*.236],[w/2,.002,i*.236],.005)
        m.block(iron,[w/2,.011,0],[.029,.043,1.005],.004)
        screw(m,[w/2,.033,.406],.009)
      })
    }
    m.block(lead,[0,.238,.883*k],[n*w+.15,.084,.094],.008)
    m.at([k*2.142,.237,0],[0,half*k,0],()=>{
      m.patch(glass,6,3,(u,v)=>[1.717*(1-v)*(u-.5),.496*v,0])
      for (const a of signs) m.rod(iron,[a*.913,0,0],[0,.509,0],.024)
      m.rod(brass,origin,[0,.509,0],.019)
    })
  }
  m.rod(copper,[-2.239,.753,0],[2.239,.753,0],.046,.046,24)
  for (let j=-12;j<=12;j++) m.bead(gilt,[j*.178,.807,0],.013,12)
}

function sweepGear(m: Workshop) {
  // The sweep's folding ladder and brush, with the head drying on the
  // bucket. Someone has tied the poles together before going down.
  m.turn(iron,origin,[[.008,.146],[.016,.166],[.061,.161],[.329,.202],[.357,.213],
    [.373,.204],[.372,.193],[.361,.189],[.047,.147],[.041,.011]],36,1,false)
  m.tube(bronze,sequence(45,i=>[.213*cos(pi*i/44),.306+.284*sin(pi*i/44),0]),.009,10)
  for (const k of signs) {
    m.bead(brass,[k*.207,.308,0],.017,14)
    m.block(oak,[1.141,.084,.493+k*.193],[3.014,.113,.081],.009)
    for (let i=0;i<11;i++) {
      const x = -.236+i*.274
      if (k===1) m.rod(oak,[x,.084,.224],[x,.084,.759],.022)
      screw(m,[x,.14,.493+k*.193],.01)
    }
  }
  for (let j=0;j<5;j++) {
    m.rod(oak,[.556,.048+.038*(j%2),-.229+j*.057],[2.738,.048+.038*(j%2),-.229+j*.057],.022)
  }
  for (const x of [.849,2.451]) {
    m.tube(hemp,sequence(167,i=>{
      const a = tau*i/26
      return [x+i*.00057,.07+.063*sin(a),-.12+.155*cos(a)]
    }),.009,9,0,false,.076)
  }
  m.at([.138,.42,.098],[0,.089,-.219],()=>{
    m.rod(oak,origin,[1.67,0,0],.023)
    radial(48,a=>{
      for (let j=0;j<6;j++) {
        const x = .015*j
        m.tube(dye(hemp,0x392e28),[[x,.022*sin(a),.022*cos(a)],[x-.011,.154*sin(a+.12),.154*cos(a+.12)]],.004,5)
      }
    })
  })
}

export function roofs(s: Stage, sky: Air) {
  s.bounds = [-11.4,11.4,-7.4,9.5]
  s.heightAt = ()=>0
  leads(s)
  spire(s)
  observatory(s)
  chimneys(s,sky)
  make(s.fixed,'The choir’s long roof light',skylight,[frame(0,0,7.467),frame(9.628,0,-3.581,half)])
  s.block(0,7.467,4.52,1.91)
  s.block(9.628,-3.581,1.91,4.52)
  const kit = station(s.fixed,'Blackening brushes · west catwalk',-8.208,6.644)
  make(kit,'Sweeping brush and hot-dipped pail',sweepGear)
  s.block(-7.004,6.849,3.244,1.207)
  make(kit,'Worn boards of the catwalk',m=>{
    for (let i=-2;i<=2;i++) {
      m.block(plank,[-1.744+.269*i,.022,-.639],[.264,.044,6.262],.011)
      for (let j=-2;j<=2;j++) screw(m,[-1.744+.269*i,.044,-.639+1.42*j],.009,iron)
    }
  })
  beacon(s,[4.8,3.05,2.8],false)
  london(s,sky)
  s.hideaway(9.5,8.35,-half)
}
