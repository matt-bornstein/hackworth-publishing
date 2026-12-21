import * as T from 'three'
import { brass, bronze, gilt, tone } from '../../../furniture/finishes'
import { front, pi, radial, sequence, signs, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { half, random, spark, texture } from '../../../world/workshop'
import type { Air } from './air'
import { gas } from './lights'
import { brick, copper, dye, face, flint, frame, glow, iron, lime, make, oak, origin, panel,
  rim, station, stone, tile, vault } from './studio'

const { sin,cos } = Math
const street = -21

/** Staggered terraces. The warmer rooms have drawn shades, a few of
 * them half raised. The dormers, overlapping slates, pots and drains
 * matter as much as the street fronts from this particular address. */
function terrace(m: Workshop, version: number, near: boolean) {
  const rand = random(1312+version), plaster = version%2===1
  const body = plaster ? dye(lime,version===1?0xffecd9:0xb2c6d0) : tone(brick,version===2?.655:.87)
  const roof = version===2?dye(tile,0xffbba0):tile
  const cornice = plaster?stone:tone(stone,.77)
  m.block(body,[0,9.07,-3.811],[6.26,18.14,7.62])
  for (const y of [3.535,14.122,17.931]) {
    m.block(cornice,[0,y,-.037],[6.275,.16,.34])
    if (near) m.block(tone(cornice,.67),[0,y-.153,.023],[6.29,.102,.239])
  }
  for (let i=0;i<5;i++) {
    const y = 1.73+3.521*i
    for (let j=-1;j<=1;j++) {
      const x = 1.963*j, door = i===0 && j===-1
      const lamplit = !door && rand()>.54
      m.block(door?dye(oak,0x25394b):lamplit?tone(glow,.49+rand()*1.58):dye(iron,0x283750),
        [x,y,.018],[1.04,2.09,.048])
      m.block(cornice,[x,y+1.129,.093],[1.342,.199,.311])
      m.block(cornice,[x,y-1.053,.105],[1.322,.146,.352])
      for (const k of signs) {
        m.block(cornice,[x+k*.561,y,.062],[.106,2.18,.16])
        m.block(iron,[x,y+k*.39,.045],[1.069,.037,.043])
        if (!near) continue
        m.block(oak,[x+.17*k,y,.054],[.028,2.037,.043])
        m.block(tone(cornice,.76),[x+k*.604,y+.949,.141],[.153,.161,.19],.013)
      }
      if (!near) continue
      if (lamplit) {
        const h = .071+.86*rand()
        m.block(tone(glow,.214),[x,y+1.008-h/2,.059],[.984,h,.009])
      }
      if (i!==1 && i!==3) continue
      m.block(iron,[x,y-1.101,.298],[1.572,.08,.736])
      m.rod(iron,[x-.756,y-.367,.65],[x+.756,y-.367,.65],.023)
      for (let p=-5;p<=5;p++) {
        m.rod(iron,[x+.147*p,y-1.095,.65],[x+.147*p,y-.368,.65],.013)
      }
    }
  }
  for (const k of signs) {
    const z = k>0?0:-7.62
    m.at([0,18.031,z],[0,k>0?0:pi,0],()=>{
      m.at([0,1.373,-1.892],[.629,0,0],()=>{
        m.block(roof,origin,[6.308,.143,4.766])
        if (near) {
          for (let i=-6;i<=6;i++) {
            const n = i%2===0?18:19
            for (let j=0;j<n;j++) {
              const w = 6.303/n
              m.at([w*(j+.5-n/2),.085,.36*i],[.069,0,0],()=>{
                m.block(tone(roof,.839+rand()*.267),origin,[w-.003,.037,.366],.003)
              })
            }
          }
        }
      })
      m.block(cornice,[0,-.064,.086],[6.35,.182,.352])
      for (let j=-11;j<=11;j++) m.block(cornice,[j*.264,-.224,.073],[.124,.222,.278])
      m.rod(iron,[-3.172,-.019,.258],[3.172,-.019,.258],.086)
      if (near && k>0) {
        for (const h of signs) {
          const x = h*1.454
          m.block(body,[x,1.239,-1.49],[1.428,1.566,1.574])
          const cheek: XY[] = [[x-.796,1.993],[x+.796,1.993],[x,2.534]]
          panel(m,roof,cheek,-2.448,-.581)
          m.block(h===1?tone(glow,.69):iron,[x,1.419,-.676],[.872,.943,.059])
          m.block(iron,[x,1.439,-.641],[.892,.044,.053])
          m.block(iron,[x,1.439,-.641],[.041,.949,.053])
          m.block(cornice,[x,.901,-.644],[1.097,.122,.27])
          for (const k of signs) m.block(cornice,[x+k*.462,1.441,-.619],[.089,1.026,.123])
        }
      }
    })
    const stack = 2.632*k
    m.block(brick,[stack,20.334,-3.811],[.826,3.806,1.86])
    m.block(stone,[stack,22.123,-3.811],[1.037,.266,2.03])
    for (let j=-1;j<=1;j++) {
      m.turn(brick,[stack,22.213,-3.811+.54*j],[[0,.203],[.124,.171],[.621,.138],
        [.677,.193],[.762,.162],[.762,.119],[.105,.113]],near?14:7,1,false)
    }
  }
  for (const k of signs) {
    const x = k*3.101
    m.at([x,18.031,-3.81],[0,k*half,0],()=>{
      panel(m,body,[[-3.791,0],[3.791,0],[0,2.772]],-.064,.012)
    })
    if (near) {
      m.tube(iron,[[x-.116*k,.22,.154],[x-.116*k,17.239,.17],[x-.116*k,17.83,.256]],.061,9)
      for (let j=0;j<10;j++) m.block(bronze,[x-.116*k,1+j*1.639,.139],[.184,.084,.24])
    }
  }
}

function clockTower(m: Workshop) {
  m.block(flint,[0,15.072,0],[7.482,30.144,7.482])
  radial(4,a=>m.at(origin,[0,a,0],()=>{
    for (let k=-2;k<=2;k++) {
      const x = k*1.24
      m.block(stone,[x,11,3.78],[.214,22.14,.258])
      for (let j=0;j<3;j++) {
        face(m,iron,3.807,vault(x+.592,4.059+5.82*j,8.221+5.82*j,.361,.596,8))
      }
    }
    m.block(stone,[0,22.211,3.662],[7.908,.551,1.126])
    m.block(stone,[0,29.996,3.655],[7.967,.639,1.08])
    m.at([0,26.035,3.823],front,()=>{
      m.disc(tone(glow,1.53),origin,2.974,.186,64)
      for (const r of [1.91,2.121,2.666,2.963]) m.hoop(iron,[0,.108,0],r,.059,64,7)
      radial(60,(t,i)=>m.at(origin,[0,t,0],()=>{
        m.block(iron,[0,.118,2.79],[i%5?.046:.096,.046,.127])
        if (i%5===0) {
          m.block(iron,[0,.136,2.374],[.148,.048,.54])
          m.bead(brass,[0,.172,2.688],.066)
        }
        if (i%10===0) m.rod(brass,origin,[0,.114,1.927*cos(t)],.025)
      }))
      m.rod(iron,[0,.151,0],[1.072,.158,1.937],.144,.082)
      m.rod(iron,[0,.157,0],[-1.445,.163,.481],.146,.108)
      m.bead(gilt,[0,.223,0],.253,20)
    })
    for (const h of signs) m.turn(stone,[h*3.396,21.743,3.411],[[0,.542],[7.719,.511],[8.099,.682],
      [8.462,.548],[10.579,.392],[10.841,.652],[12.941,.054]],8)
  }))
  m.at(origin,[0,pi/4,0],()=>{
    m.turn(copper,origin,[[30.121,5.584],[30.946,5.652],[35.007,3.018],[35.154,3.261],[37.144,2.919],
      [37.45,3.197],[42.523,.474]],4)
  })
  m.turn(gilt,origin,[[42,.323],[42.755,.414],[42.969,.197],[44.411,0]],12)
}

function cathedral(m: Workshop) {
  m.block(stone,[0,9.723,0],[28.71,19.449,16.59])
  m.turn(stone,origin,[[17.471,9.64],[18.471,9.64],[19.424,8.827],[19.741,8.032],[25.371,8.022],
    [25.774,9.451],[26.26,9.331],[26.71,8.016]],36)
  radial(24,a=>m.at(origin,[0,a,0],()=>{
    m.turn(stone,[0,18.913,8.646],[[0,.493],[.799,.432],[.979,.369],[5.934,.326],[6.18,.493],[6.741,.472]],14)
    m.at(origin,[0,pi/24,0],()=>face(m,tone(glow,.45),8.014,vault(0,20.131,23.979,.481)))
    m.tube(stone,sequence(21,i=>[0,26.389+9.297*sin(i*pi/40),8.23*cos(i*pi/40)+.87]),.117,7)
  }))
  m.turn(tone(copper,.88),origin,sequence(21,i=>[26.341+9.244*sin(i*pi/40),8.217*cos(i*pi/40)+.842]),72)
  m.turn(stone,[0,35.396,0],[[0,1.443],[.336,1.684],[.51,1.467],[2.65,1.317],[2.89,1.689],[3.443,1.047],[4.512,.169]],12)
  m.bead(gilt,[0,40.036,0],.427,18,9)
  m.rod(gilt,[0,39.974,0],[0,42.303,0],.081)
  m.rod(gilt,[-.637,41.62,0],[.637,41.62,0],.073)
}

function clerestory(m: Workshop) {
  m.block(flint,[0,-10.789,0],[23.221,20.81,17.296])
  for (const [x,z,a,n] of [[0,8.649,0,6],[0,-8.649,pi,6],[11.61,0,half,5],[-11.61,0,-half,5]]) {
    const w = (n===5?17.33:23.32)/n
    m.at([x,0,z],[0,a,0],()=>{
      for (let j=0;j<n;j++) {
        const p = (j+.5-n/2)*w
        const light = vault(p,-14.98,-5.81,1.149,1.951,12)
        face(m,tone(glow,.47),.119,light)
        rim(m,stone,light,[[0,.12],[.063,.219],[.177,.322],[.231,.179],[.293,.041]])
        for (let i=-1;i<=1;i++) m.block(iron,[p+.56*i,-9.92,.147],[.106,9.919,.198])
        m.block(stone,[p-w/2,-11.471,.391],[.449,20.947,1.152])
        m.block(stone,[p,-1.204,.241],[w,.36,.941])
      }
    })
  }
}

function farRoofs(s: Stage) {
  // The illuminated windows are encoded separately from the roof mask.
  // Sink the hem at pavement level, below the last three-dimensional row.
  const map = texture('matte-roofs')
  map.wrapT = T.ClampToEdgeWrapping
  map.repeat.x = 3
  const glass = new T.MeshBasicMaterial({map,side:T.BackSide,fog:false,alphaTest:.28})
  glass.onBeforeCompile = shader=>{
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float warm = clamp((diffuseColor.a*255. - 145.)/110.,0.,1.);
      diffuseColor.rgb = diffuseColor.rgb * vec3(.076,.12,.21) + vec3(.012,.028,.062);
      diffuseColor.rgb += warm * vec3(.94,.39,.097);`)
  }
  const glassHouse = new T.Mesh(new T.CylinderGeometry(153,153,54,192,1,true),glass)
  glassHouse.name = 'Horizon · London from the leads'
  glassHouse.position.y = -3
  s.scene.add(glassHouse)
}

export function london(s: Stage, sky: Air) {
  const ground = station(s.fixed,'The city at the hour the children sleep')
  make(ground,'The church below the parapets',clerestory,[frame(0,0,1.05)])
  make(ground,'Pavements and squares',m=>{
    m.block(flint,[0,street-.317,0],[279,.633,279])
    for (const k of signs) {
      m.block(flint,[0,street+.043,17.89*k],[42,.127,3.383])
      m.block(flint,[21.456*k,street+.048,0],[3.32,.139,42])
      for (let i=-19;i<=19;i++) {
        m.block(stone,[i,street+.056,k*16.194],[.979,.137,.211],.023)
        m.block(stone,[k*19.788,street+.055,i],[.211,.132,.972],.023)
      }
    }
  },undefined,{prism:['paving',3.2,.53]})
  const lamps = []
  for (const k of signs) for (let j=-2;j<=2;j++) {
    for (const [x,z] of [[k*20.163,j*7.894],[j*7.673,k*16.663]]) {
      lamps.push(frame(x,street,z))
      spark(s.live,x,street+3.166,z,0xffae48,2.68,.68)
    }
  }
  make(ground,'The gas-lit square',m=>{
    m.turn(iron,origin,[[0,.151],[.429,.148],[.463,.079],[2.773,.053],[2.831,.079]],14)
    m.at([0,3.169,0],origin,()=>gas(m))
  },lamps)
  const rng = random(1047)
  for (const near of [true,false]) {
    const rows: T.Matrix4[][] = [[],[],[],[]]
    for (const r of near?[20.6]:[32,44,57,71,86,101,117]) {
      const halfRow = Math.floor(r/6.26)
      radial(4,a=>{
        for (let j=-halfRow;j<=halfRow;j++) {
          const dx = j*6.26, dz = -(r+(a===half || a===half*3?3.1:0))
          const x = dx*cos(a)+dz*sin(a), z = -dx*sin(a)+dz*cos(a)
          if (Math.hypot(x-26,z+61)<10 || Math.hypot(x+22,z+80)<19) continue
          const height = near?.724+.379*rng():.729+.526*rng()
          const pose = frame(x,street,z,a).scale(new T.Vector3(1,height,1))
          rows[Math.floor(rng()*4)].push(pose)
          if (near && rng()>.39) {
            const chimney = new T.Vector3(rng()>.5?2.632:-2.632,22.976,-3.811).applyMatrix4(pose)
            sky.smoke([chimney.x,chimney.y,chimney.z],6+rng()*7)
          }
        }
      })
    }
    rows.forEach((poses,i)=>make(ground,near?'West End · slate, sash and chimney':'The receding terraces',m=>terrace(m,i,near),poses))
  }
  make(ground,'A great clock above the City',clockTower,[frame(26,street,-61,-.35)])
  make(ground,'Cathedral · drum, dome and lantern',cathedral,[frame(-22,street,-80,.33)])
  farRoofs(s)
}
