import { brass, bronze, tone } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { block, coil, whipping } from './tackle'
import { bolt, bottle, carve, frame, heart, hemp, iron, oak, oxblood, panel, pinchbeck,
  rust, shroud, station, tar, zero } from './yard'

const { sin, cos }=Math

function capstan(m: Workshop) {
  m.turn(heart,zero,[[0,.493],[.041,.509],[.092,.492],[.123,.461],[.171,.443],
    [.263,.298],[.367,.237],[.832,.221],[.942,.289],[.985,.421],[1.053,.429]],54)
  for (const h of [.062,.104,.151]) m.hoop(iron,[0,h,0],.467,.028,56,8)
  radial(32,a=>m.at(zero,[0,a,0],()=>{
    m.at([0,.133,.472],[0,.41,0],()=>m.block(rust,zero,[.073,.054,.1],.008))
    bolt(m,[0,1.053,.386],.011)
  }))
  radial(8,(a,j)=>m.at(zero,[0,a,0],()=>{
    m.tube(j%2?bottle:oxblood,[[0,.157,.363],[0,.353,.262],[0,.506,.234],
      [0,.811,.246],[0,.944,.33]],[.074,.058,.071,.063,.077],11,19)
    m.block(heart,[0,1.121,.228],[.247,.132,.321],.008)
    m.block(tar,[0,1.121,.394],[.106,.081,.021],.004)
    if(j%2===0) {
      m.at([0,1.121,.371],front,()=>{
        m.block(oak,[0,.143,0],[.082,.296,.079],.009)
        m.turn(oak,zero,[[.221,.041],[.3,.042],[.582,.034],[.603,.041],[.633,.033]],20)
        m.hoop(brass,[0,.578,0],.035,.004)
        whipping(m,[0,.407,0],.038,.011)
      })
    }
  }))
  m.turn(oak,[0,1.185,0],[[0,.431],[.034,.447],[.056,.444],[.081,.415]],48)
  m.hoop(brass,[0,1.239,0],.441,.009,53,7)
  m.disc(iron,[0,1.274,0],.119,.026,32)
  radial(8,a=>screw(m,[.084*sin(a),1.289,.084*cos(a)],.011,brass))
  m.tube(hemp,sequence(386,i=>{
    const a=tau*i/77
    return [.353*sin(a),.345+.00126*i,-.353*cos(a)]
  }),.049,18,0,false,.32)
}

function anchor(m: Workshop) {
  m.at(zero,[.173,0,-.33],()=>{
    m.turn(iron,zero,[[-1.56,.109],[-1.46,.089],[-.197,.058],[-.054,.103],[0,.109]],15)
    m.at([0,.116,0],front,()=>m.hoop(iron,zero,.124,.024,26,9))
    for (const k of signs) {
      m.tube(iron,[[0,-1.486,0],[k*.23,-1.509,0],[k*.464,-1.406,0],
        [k*.616,-1.21,0],[k*.684,-1.096,0]],[.11,.082,.063,.038],14,23)
      m.at([k*.647,-1.164,0],[0,pi/2,-k*.503],()=>{
        panel(m,iron,[[-.178,-.019],[0,-.103],[.178,-.019],[0,.256]],-.019,.025,.008)
      })
      m.rod(heart,[0,-.203,0],[0,-.203,k*.721],.089,.049,11)
      m.at([0,-.203,k*.586],front,()=>m.disc(rust,zero,.082,.091,14))
    }
  })
}

function bowsprit(m: Workshop) {
  m.at([0,.443,-18.21],[-1.284,0,0],()=>{
    m.turn(oak,zero,[[0,.219],[.111,.223],[1.98,.205],[5.914,.158],[8.769,.131],
      [10.766,.074],[10.904,.084],[10.977,.069]],42)
    for(const [d,r] of [[.787,.224],[1.448,.216],[3.663,.202],[5.885,.165],
      [8.512,.149],[10.696,.096]]) {
      m.disc(iron,[0,d,0],r,.134,22)
      for(const k of signs) m.hoop(bronze,[0,d+.054*k,0],r,.006)
    }
    whipping(m,[0,2.571,0],.208,.041,shroud)
    whipping(m,[0,4.411,0],.188,.029)
  })
  m.block(heart,[0,.258,-18.443],[.614,.516,.612],.016)
  for(const k of signs) {
    m.block(iron,[k*.289,.316,-18.614],[.064,.631,.216],.006)
    m.tube(iron,[[0,.1,-21.34],[k*.218,.861,-21.536],[k*.194,1.44,-21.68],
      [0,1.712,-21.708]],.033,11,29)
    m.rod(shroud,[k*.096,3.191,-27.619],[k*3.731,1.015,-17.184],.033,.03,10)
    m.rod(shroud,[k*.087,3.424,-28.476],[k*.161,-.971,-21.333],.032,.032,10)
  }
  for(let i=0;i<6;i++){
    const z=-21.361-.051*i
    m.tube(hemp,[[0,.194,z],[.342,.591,z],[.312,1.036,z],[.231,1.539,z],
      [0,1.646,z],[-.231,1.539,z],[-.312,1.036,z],[-.342,.591,z]],.027,11,71,true,.183)
  }
}

export function foredeck(s: Stage) {
  const g=station(s,'Hauling station · bitts and the anchor cable')
  carve(g,'Bowsprit · gammoning and bobstays',bowsprit)
  s.block(0,-19.16,.71,2.109)
  const windlass=station(s,'Capstan · four bars left in the head',0,-16.174,1.121,1.12)
  carve(windlass,'Whelps, pawls and five turns on the drum',capstan)
  for (const k of signs) {
    s.block(.806*k,-16.174,.493,.141)
    s.block(0,-16.174+.806*k,.141,.493)
    s.block(k*1.215,-18.636,.417,.506)
    s.block(k*2.014,-15.472,.807,.801)
  }
  carve(g,'Bitts · grated hawse pipes',m=>{
    m.block(heart,[0,.421,0],[.252,.842,.281],.025)
    m.block(bottle,[0,.861,0],[.332,.114,.347],.021)
    for(const y of [.081,.716]) m.block(iron,[0,y,0],[.269,.104,.298],.009)
    for(const k of signs) {
      m.at([0,.701,k*.143],[k*pi/2,0,0],()=>bolt(m,zero,.025,rust))
      m.hoop(pinchbeck,[0,.024,k*.148],.076,.012)
    }
    m.tube(hemp,sequence(171,i=>{
      const a=tau*i/51
      return [.234*sin(a),.335+.00197*i,.234*cos(a)]
    }),.052,19,0,false,.351)
  },signs.map(k=>frame(k*1.215,0,-18.636)))
  carve(g,'Anchor cable · cross turns and stopper',m=>{
    for(const k of signs){
      m.tube(shroud,[[k*.318,.021,-16.192],[k*.446,.044,-16.679],
        [k*1.031,.046,-17.85],[k*1.463,.396,-18.603]],.043,16,87,false,.291)
      coil(m,[k*2.014,0,-15.472],5,.032,tone(hemp,k>0?.71:.92))
      m.block(heart,[k*3.658,1.071,-17.173],[1.274,.241,.24],.018)
      m.block(iron,[k*4.196,1.071,-17.173],[.089,.268,.259],.009)
      m.at([k*4.193,1.199,-17.173],front,()=>m.hoop(bronze,zero,.067,.012))
      block(m,[k*4.219,.759,-17.173],zero)
      m.rod(shroud,[k*4.219,1.009,-17.173],[k*4.219,.911,-17.173],.024)
    }
  })
  for(const k of signs) s.block(k*3.658,-17.173,1.274,.24)
  if (s.late) carve(g,'At anchor · hawse and starboard cable',m=>{
    m.at([3.753,.386,-17.173],[0,0,-pi/2],()=>{
      m.disc(tar,zero,.119,.029,22)
      m.hoop(bronze,[0,.016,0],.112,.028,36,8)
    })
    m.tube(shroud,[[3.749,.386,-17.173],[3.946,.377,-17.185],[4.196,.186,-17.324],
      [4.522,-.641,-17.877],[4.792,-1.623,-18.77],[5.649,-3.94,-21.643]],
    .064,18,173,false,.411)
  })
  carve(g,'Catted anchors · stock, shank and palms',anchor,(s.late?[-1]:signs).map(k=>
    frame(k*4.221,.59,-17.177,k*pi/2)))
}
