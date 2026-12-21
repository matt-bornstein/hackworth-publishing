import { Vector3 } from 'three'
import { brass, bronze, silver, tone } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, half } from '../../../world/workshop'
import { gas } from './lights'
import { pennant } from './sea'
import { canvas, copper, dye, flint, frame, glass, hemp, iron, make, oak, origin, plank, station } from './studio'

const { sin,cos } = Math

export function cask(m: Workshop) {
  const radius = (v: number)=>.29+.063*sin(pi*v)
  radial(18,(a,i)=>{
    m.patch(tone(oak,.77+.23*sin(i*2.4)),6,14,(u,v)=>{
      const t = a+.349*(u-.5), r = radius(v)-.006*cos(u*tau)**8
      return [r*sin(t),.871*v,r*cos(t),.81+.19*sin(u*pi),.871*v,u*.124]
    })
    m.at(origin,[0,a,0],()=>{
      for (const h of [.069,.2,.677,.794]) {
        m.bead(bronze,[0,h,radius(h/.871)+.01],.008)
      }
    })
  })
  for (const y of [.081,.213,.684,.809]) {
    const r = radius(y/.871)
    m.turn(iron,origin,[[y-.031,r-.014],[y-.029,r+.011],[y,r+.02],[y+.019,r+.017],
      [y+.021,r-.013]],40,1,false)
  }
  m.hoop(oak,[0,.859,0],.285,.013,36)
  m.disc(tone(plank,.61),[0,.834,0],.286,.026,36)
  m.disc(oak,[.066,.85,.106],.033,.024)
  for (let i=-2;i<=2;i++) {
    const x = i*.094, d = Math.sqrt(.27**2-x*x)
    m.rod(tone(oak,.46),[x,.848,-d],[x,.848,d],.0018)
  }
}

export function coil(m: Workshop) {
  // The end is tucked under the aftermost bight.
  m.tube(hemp,sequence(692,i=>{
    const u = i/691, a = u*tau*8.39, r = .086+.272*u
    return [r*sin(a),.019+.004*cos(a*3.14),r*cos(a)]
  }),.017,12,0,false,.127)
  m.tube(hemp,[[.344,.019,-.184],[.386,.028,-.281],[.197,.045,-.209],
    [.052,.053,-.097],[-.084,.043,-.091]],[.017,.017,.017,.017,.009],12,81,false,.127)
}

function cork(m: Workshop) {
  const red = dye(canvas,0xd5482b)
  radial(8,(a,i)=>{
    m.patch(i%2===0?red:canvas,14,22,(u,v)=>{
      const theta = a+pi*v/4, r = .332+.085*cos(u*tau)
      return [r*sin(theta),r*cos(theta),.085*sin(u*tau),.91+.13*sin(v*pi),v*.262,u*.537]
    },true)
    if (i%2!==0) return
    m.at(origin,[0,0,-a],()=>{
      m.at([0,.332,0],[0,0,half],()=>m.hoop(hemp,origin,.087,.009,28,8))
      m.tube(hemp,sequence(69,j=>{
        const q = j/68, r = .427+.083*sin(q*pi)
        return [r*sin(q*half),r*cos(q*half),-.017*sin(q*2*pi)]
      }),.012,12,0,false,.076)
    })
  })
}

function winch(m: Workshop) {
  m.block(flint,[0,.059,0],[1.282,.118,1.133],.018)
  m.turn(iron,origin,[[.12,.453],[.166,.459],[.183,.388],[.21,.377],[.244,.392],[.268,.374],
    [.29,.326],[.342,.31],[.373,.366],[.403,.351],[.493,.241],[.91,.216],[.987,.357],[1.037,.359]],40)
  radial(26,a=>m.at(origin,[0,a,0],()=>{
    m.block(iron,[0,.23,.389],[.069,.079,.046],.007)
    m.block(oak,[0,.69,.222],[.043,.473,.029],.006)
  }))
  radial(12,a=>{
    screw(m,[.42*sin(a),.169,.42*cos(a)],.014,brass)
    m.turn(brass,[.292*sin(a),1.041,.292*cos(a)],[[0,.041],[.014,.039],[.016,.022],[.033,.021]],8)
  })
  // Pay the cable off at ground level; the post and the eye keep it
  // clear of the route to the shelter and the upper landing.
  m.tube(hemp,sequence(452,i=>{
    const t = i/451, angle = t*tau*5
    return [.277*sin(angle),.521+.333*t,.277*cos(angle)]
  }),.033,15,0,false,.191)
  m.tube(hemp,[[0,.521,.277],[-.387,.492,.286],[-.462,.038,.298],[-.651,.031,.072],[-.791,.029,-.221]],
    .031,14,132,false,.191)
  for (const a of [0,half]) {
    m.at([0,1.158,0],[0,a,0],()=>{
      m.rod(oak,[-.767,0,0],[.766,0,0],.034)
      for (const k of signs) m.bead(brass,[k*.771,0,0],.044,12,7)
    })
  }
  m.turn(bronze,origin,[[1.039,.12],[1.09,.164],[1.221,.166],[1.242,.179],[1.266,.157],[1.283,.043]],32)
}

function cupboard(m: Workshop) {
  for (let j=-1;j<2;j++) {
    const x = j*.591
    m.block(plank,[x,.521,-.017],[.557,1.042,.521],.018)
    m.block(oak,[x,.537,.256],[.518,.992,.031],.01)
    for (let i=0;i<5;i++) {
      m.at([x,.842+.039*i,.292],[-.416,0,0],()=>m.block(iron,origin,[.389,.026,.061],.006))
    }
    for (const y of [.224,.746]) {
      m.block(iron,[x-.171,y,.269],[.199,.069,.031],.009)
      m.rod(brass,[x-.262,y-.043,.304],[x-.262,y+.043,.305],.014)
    }
    m.bead(brass,[x+.174,.513,.296],.031,16,7)
  }
  m.block(oak,[0,1.068,0],[1.854,.079,.649],.009)
  // Net floats are held by the actual crossing cords.
  for (const k of signs) m.at([k*.648,1.285,0],origin,()=>{
    m.bead(dye(glass,0x67d7c2),origin,.176,32,17)
    for (const a of [0,half,pi*.25,pi*.75]) {
      m.at(origin,[half,0,a],()=>m.hoop(hemp,origin,.178,.007,38,8))
    }
    for (const h of [-.12,-.06,0,.06,.12]) m.hoop(hemp,[0,h,0],Math.sqrt(.182**2-h*h),.006,36,8)
  })
}

function shelter(s: Stage) {
  const x = -4.38, z = 10.08
  const shed = station(s.fixed,'Oilskins and the lifeboat store',x,z)
  const frames = []
  for (const k of signs) for (const j of signs) {
    frames.push(frame(2.021*k,0,j*1.82))
    s.block(x+2.021*k,z+j*1.82,.318,.329)
  }
  make(shed,'Copper shoes on oak posts',m=>{
    m.block(oak,[0,1.29,0],[.162,2.586,.164],.008)
    m.block(copper,[0,.131,0],[.189,.236,.181],.009)
    m.block(iron,[0,.031,0],[.284,.067,.28],.01)
    for (const k of signs) for (const j of signs) screw(m,[.104*k,.068,.112*j],.009)
  },frames)
  make(shed,'Lapboard shelter, the lee side open',m=>{
    for (const k of signs) {
      m.block(plank,[2.021*k,2.586,0],[.154,.156,3.995],.008)
      m.block(plank,[0,2.522,1.82*k],[4.333,.161,.178],.012)
      for (const h of signs) {
        m.at([k*1.711,2.271,h*1.833],[0,0,-.746*k],()=>m.block(oak,origin,[.809,.096,.151],.008))
      }
    }
    for (let i=0;i<16;i++) {
      m.at([0,.118+.147*i,1.879],[-.191,0,0],()=>m.block(tone(plank,.79+.21*sin(i)),origin,[4.126,.147,.059],.008))
      m.at([2.091,.118+.147*i,0],[0,0,.194],()=>m.block(plank,origin,[.061,.149,3.674],.009))
    }
    for (const k of signs) {
      m.at([k*1.143,2.88,0],[0,0,-k*.28],()=>{
        for (let j=-8;j<=8;j++) {
          m.block(oak,[0,.011,.243*j],[2.424,.067,.239],.006)
          m.block(copper,[0,.056,.243*j],[2.439,.03,.248],.006)
          m.rod(bronze,[-1.212,.077,.243*j],[1.212,.077,.243*j],.013)
        }
        for (const j of signs) m.block(plank,[0,-.067,1.861*j],[2.463,.139,.141],.011)
      })
    }
    m.rod(copper,[0,3.239,-2.136],[0,3.239,2.136],.071,.071,23)
    // The canvas is reefed for the strong wind. Fold after fold is
    // seized right up against the beam, leaving the doorway clear.
    m.tube(canvas,[[-1.924,2.416,-1.934],[-.943,2.382,-1.945],[0,2.419,-1.919],
      [.94,2.407,-1.944],[1.921,2.383,-1.937]],.126,26,48)
    for (let j=-4;j<5;j++) {
      m.at([.427*j,2.411,-1.939],[0,0,half],()=>{
        for (const k of signs) m.hoop(hemp,[0,.009*k,0],.131,.009,27,8)
      })
    }
  })
  s.block(x,z+1.861,4.223,.217)
  s.block(x+2.077,z,.169,3.712)
  make(shed,'Ropes in the lifeboat locker',cupboard,[frame(-.476,0,1.461,pi)])
  s.block(x-.476,z+1.461,1.929,.727)
  make(shed,'Red cork rings',cork,[frame(-.83,1.795,1.696,pi),frame(1.841,1.396,-.286,-half)])
  s.block(x+1.883,z-.286,.332,1.076)
  make(shed,'Storm lamp',gas,[frame(-.437,1.387,1.377,pi).scale(new Vector3(.76,.76,.76))])
  s.lightAt(x-.437,1.387,z+1.377,0xffcd83,3.5,4)
  make(shed,'Two salvage casks',cask,[frame(.946,0,1.261),frame(1.52,0,.808)])
  s.block(x+1.224,z+1.075,1.382,1.253)
}

function windMeter(s: Stage) {
  const x = 6.19, z = 3.892
  const mast = station(s.fixed,'Signals from the rock',x,z)
  make(mast,'Belaying pins and mast heels',m=>{
    m.block(flint,[0,.149,0],[.72,.296,.677],.032)
    m.turn(bronze,origin,[[.271,.311],[.337,.312],[.358,.227],[.541,.162],[.558,.193],[.614,.193],[.658,.141]],32)
    m.turn(oak,origin,[[.618,.138],[2.238,.118],[3.105,.096],[5.721,.064],[6.039,.062]],36)
    for (const y of [.789,1.691,2.996,4.073,5.809]) m.hoop(brass,[0,y,0],.15-.014*y,.017,32,8)
    for (const k of signs) {
      m.tube(iron,[[.11*k,1.009,0],[.159*k,1.189,0],[.233*k,1.224,0]],.027,12,11)
      m.tube(hemp,[[.203*k,1.157,0],[.172*k,5.779,0],[.071*k,5.874,0]],.009,9)
      m.tube(hemp,sequence(179,i=>[k*(.194+.066*sin(i*.21)),1.133-.446*(1-cos(i*.21)),.062-.00051*i]),
        .008,9,0,false,.086)
    }
    m.turn(iron,[0,5.89,0],[[0,.076],[.04,.095],[.163,.086],[.189,.071],[.233,.066]],20)
  })
  s.block(x,z,.791,.767)
  const cups = group(s.live,x,6.138,z)
  cups.name = 'Robinson cups · wind speed'
  make(cups,'Hollow cups and cross-piece',m=>{
    m.turn(brass,origin,[[-.071,.082],[.023,.086],[.096,.069],[.112,.029]],24)
    radial(4,a=>m.at(origin,[0,a,0],()=>{
      m.rod(brass,origin,[0,0,.491],.019)
      m.at([.034,0,.521],[0,0,-half],()=>{
        m.turn(copper,origin,sequence(16,i=>[-.126*cos(i*pi/30),.126*sin(i*pi/30)]),24,1,false)
        m.turn(silver,origin,sequence(16,i=>[-.119*sin(i*pi/30),i===15?0:.119*cos(i*pi/30)]),24,1,false)
        m.hoop(brass,origin,.121,.009,28)
      })
    }))
  })
  s.script!.details.push(t=>{ cups.rotation.y = 3.886*t+.651*sin(t*1.7) })
  pennant(s,[x+.171,5.704,z],2.96,.864,[0xca3324,0xfff5cf,0xc32219],.23)
  pennant(s,[x+.171,4.533,z],2.086,.781,[0x293766,0xe4b144],.09)
}

export function seamanship(s: Stage) {
  shelter(s)
  windMeter(s)
  make(s.fixed,'Winch and ratchet',winch,[frame(-2.116,0,6.17)])
  s.block(-2.119,6.17,1.678,1.617)
  const cables: P[] = [[-3.173,0,5.901],[-3.08,0,6.79],[-5.91,0,3.103],[5.078,0,2.939]]
  make(s.fixed,'Three-strand coir · coiled down',coil,cables.map(([x,y,z])=>frame(x,y,z)))
  for (const [x,,z] of cables) s.block(x,z,.827,.797)
  make(s.fixed,'The afternoon’s water',cask,[frame(7.611,0,6.22),frame(7.316,0,7.011),frame(8.071,0,6.904)])
  s.block(7.673,6.624,1.53,1.647)
}
