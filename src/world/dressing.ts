import * as T from 'three'
import * as F from '../furniture/index'
import type { Role } from '../cast/index'
import { brass, bronze, ebony, gilt, ivory as wax, mahogany, marble, silver, tone } from '../furniture/finishes'
import { garland, shell } from '../furniture/ornament'
import { front, radial, signs } from '../furniture/workshop'
import { actor, coupe, ivory, linen, type Cue } from './acting'
import { flowers } from './garden'
import { ashtray, bottleGlass, bucket, citrus, setting, shaker, teaThings, tumblerGlass } from './interiors/service'
import { craft, darkWood, enamel, fabric, field, frame, iron, leaf, print } from './interiors/studio'
import { correspondence } from './interiors/study'
import type { Stage } from './stage'
import { box, contact, group, half, lit, mesh, PI, plane, put, random, spark, surface } from './workshop'

export function furnish(stage: Stage, prop: T.Object3D, w: number, d: number, x: number, z: number, yaw = 0) {
  const root = group(stage.fixed, x, 0, z, yaw)
  root.add(prop)
  contact(root, 0, .011, 0, w * 1.54, d * 1.56)
  const c = Math.abs(Math.cos(yaw)), s = Math.abs(Math.sin(yaw))
  stage.block(x, z, w * c + d * s, w * s + d * c)
  return root
}

export function bottle(parent: T.Object3D, x: number, y: number, z: number, dark = true) {
  const g = group(parent, x, y, z)
  craft(g,'Labelled cellar bottle',m=>bottleGlass(m,[0,0,0],dark ? print.champagne : print.rye))
  return g
}

export function candle(parent: T.Object3D, x: number, y: number, z: number) {
  const g = group(parent, x, y, z)
  craft(g,'Sheffield plate candlestick',m=>{
    m.turn(silver,[0,0,0],[[0,.071],[.009,.075],[.016,.071],[.017,.056],[.028,.047],
      [.052,.021],[.066,.023],[.072,.017],[.119,.011],[.14,.024],[.15,.022],
      [.167,.014],[.18,.017],[.19,.049],[.197,.052],[.204,.027],[.234,.024]],20)
    m.turn(wax,[0,0,0],[[.221,.019],[.394,.019],[.413,.016],[.408,.011]],18)
    for(const [h,r] of [[.008,.074],[.14,.024],[.197,.052],[.234,.024]]) m.hoop(gilt,[0,h,0],r,.0025,16)
    m.rod(ebony,[0,.409,0],[0,.426,0],.002)
  })
  const wick = group(g, 0, .45, 0)
  // Keep the glint on the flame so the workshop leaves this moving mesh
  // attached to the animated wick when it batches the static candlestick.
  const fire = mesh(wick, new T.LatheGeometry([[0,-.032],[.013,-.025],[.014,-.008],[0,.034]]
    .map(([r,h]) => new T.Vector2(r,h)),10),lit(0xffb04c, 5),0,0,0)
  spark(fire, 0, 0, 0, 0xff9826, .39, .65)
  const light = new T.PointLight(0xffa54f, .21, 1.65)
  light.name = 'Candle'
  wick.add(light)
  return { flame: fire, light }
}

function settings(parent: T.Object3D, x: number, z: number, yaw: number) {
  const place = group(parent, x, .775, z, yaw)
  craft(place,'Wedgwood and sterling',m=>setting(m,x*z<0 || x>1 ? 'supper' : 'greens'))
  coupe(place, .207, .079, -.157)
}

export function teaService(g: T.Object3D, height: number) {
  const tray = group(g,0,height+.002,0)
  craft(tray,'Blue transferware and lemon cakes',m=>teaThings(m,height===.76))
}

export function dining(stage: Stage, lunch: boolean) {
  const table = furnish(stage, F.table('dining'), 3.1, 1.2, 0, 0)
  craft(table,'Embroidered runner and ales',m=>{
    const hem=fabric(0xfff1d6)
    m.patch(hem,21,32,(u,v)=>{
      const t=2*v-1, fall=Math.max(0,(Math.abs(t)-.71)/.29)
      return [(u-.5)*.474,.774-.23*fall**1.92,.853*t-Math.sign(t)*fall*(.239+.009*Math.sin(36*u)),
        1-.174*fall,.76*u,v*1.66]
    },false,true)
    for(const k of signs) {
      m.block(brass,[k*.207,.774,0],[.008,.002,1.197])
      if(lunch) {
        bottleGlass(m,[k*.326,.773,k*.057],print.ale)
        tumblerGlass(m,[k*.377,.773,-k*.088],true)
      }
    }
    if(!lunch) bottleGlass(m,[.34,.773,.02],print.sauterne)
  })
  for (const s of [-1, 1]) {
    settings(table, s * 1.3, 0, s * half)
    settings(table, s * .61, -.38, PI)
    settings(table, s * .61, .38, 0)
    if(!lunch) for (const k of signs) {
      const { flame, light } = candle(table, s * (.751+k*.16), .77, 0)
      const order=(s>0?2:0)+(k*s>0?1:0)
      stage.script?.details.push((t,p) => {
        flame.visible = p<421.155+.031*order || p>=582.338+.019*order
        flame.scale.y = 1 + Math.sin(t * 14 + s+k) * .12
        flame.rotation.z = .23*Math.sin(t*6.9+k)
        // Extinguish the pool on the table along with the wick. Changing
        // intensity keeps the shader's light count stable through the cue.
        light.intensity = flame.visible ? .21 * flame.scale.y : 0
      })
    }
  }
  flowers(table, 0, .775, 0, 0xf7e7c4).scale.setScalar(.67)
  function at(role: Role, x: number, z: number, yaw: number, cue: Cue, mark?: number) {
    furnish(stage, F.chair(), .45, .49, x, z, yaw).name = `${role}’s dining chair`
    actor(stage, role, x, z, yaw, cue, {
      color: role === 'daisy' || role === 'jordan' ? ivory : role === 'gatsby' ? '#efb9a9' : undefined, mark,
    })
  }
  at('tom', -1.93, 0, half, 'sit', lunch ? 4126 : 467)
  at('daisy', .64, -.97, -.19, 'sit', lunch ? 4099 : 412)
  at('jordan', -.64, -.97, .22, 'sit', lunch ? 4105 : 540)
  at('nick', 1.93, 0, -half, 'sit')
  if (lunch) at('gatsby', -.64, .97, PI - .63, 'sit', 4118)
  else {
    const phone = furnish(stage, F.table('side'), .62, .62, -3.5, 1.92)
    put(phone, F.telephone(), 0, .72, 0)
    stage.point(525, 'The telephone', -3.5, 1.92, 1.29)
    stage.point(582, 'The second call', -3.5, 1.92, 1.29)
  }
}

export function bar(parent: T.Object3D, x: number, z: number, yaw = 0) {
  const g = group(parent, x, 0, z, yaw)
  box(g, surface('panel'), 3.73, .986, .74, 0, .492, 0)
  const rng = random(104)
  craft(g,'Bullnose bar, cocktail tools and spun brass rail',m=>{
    m.block(mahogany,[0,1.022,0],[3.91,.081,.88],.014,.069)
    m.block(darkWood,[0,.072,0],[3.815,.144,.781],.009)
    for(const h of [.164,.884,.973]) m.block(brass,[0,h,.371],[3.733,.018,.029])
    m.rod(brass,[-1.84,.275,.573],[1.84,.275,.573],.032,.032,18)
    for(let i=-2;i<=2;i++) {
      const u=i*.724
      field(m,darkWood,mahogany,[u,.51,.383],.586,.569,.053)
      shell(m,[u,.691,.421],.129,gilt)
      if(i%2===0) m.tube(brass,[[u,.16,.35],[u,.155,.505],[u,.275,.573]],[.039,.022,.031],8,7)
      for(let j=0;j<2;j++) {
        m.at([u+(j-.5)*.173,1.063,rng()*.111-.247],[0,.47-rng(),0],
          ()=>bottleGlass(m,[0,0,0],print.rye+((j+i+2)%4),true))
      }
    }
    bucket(m,[1.567,1.064,.165])
    citrus(m,[-1.578,1.064,.156])
    shaker(m,[.137,1.063,.096])
    ashtray(m,[-.604,1.063,.146])
    for (const u of [-1.013,.441,.987]) tumblerGlass(m,[u,1.064,.28])
  })
  for (const u of [-1.18,-.872,-.262,.79,1.166]) coupe(g,u,1.14,.093+rng()*.117)
  return g
}

export function writingDesk(stage: Stage, x: number, z: number, yaw = 0) {
  const g = furnish(stage, F.desk(), 1.7, .8, x, z, yaw)
  put(g, F.telephone(), .52, .782, .013, -.3)
  const lamp = put(g, F.lamp(), -.601, .78, -.084)
  put(lamp, new T.PointLight(0xffc479, 1.27, 2.34), 0, .438, 0)
  correspondence(g,stage,Math.abs(x)>2)
  return g
}

export function picture(parent: T.Object3D, x: number, y: number, z: number, w: number, alternate = false) {
  const h = w * .72
  craft(parent,'Gilt and composition frame',m=>{
    frame(m,[x,y,z],w,h,null,true)
    for(const k of signs) m.rod(bronze,[x,y+h*.634,z-.067],[x+k*w*.41,y+h*.34,z-.035],.004)
  })
  plane(parent, surface(alternate ? 'stars' : 'harbor'), w, h, x, y, z + .002)
}

export function hearth(parent: T.Object3D, x: number, z: number, yaw = 0) {
  const g = group(parent, x, 0, z, yaw)
  box(g,surface('brick',0x492c21),1.71,1.12,.072,0,.579,-.18)
  craft(g,'Carved marble chimney, fender and fire dogs',m=>{
    m.block(marble,[0,.06,0],[2.426,.12,.741],.016)
    m.block(marble,[0,1.094,0],[2.236,.245,.464],.017)
    m.block(marble,[0,1.235,0],[2.426,.096,.659],.017,.038)
    m.block(gilt,[0,1.192,0],[2.39,.021,.621],.004)
    field(m,marble,gilt,[0,1.082,.239],1.214,.137,.021)
    garland(m,[0,1.077,.279],1.033,brass)
    shell(m,[0,1.034,.282],.109)
    for(const k of signs) {
      const u=k*.883
      m.block(marble,[u,.571,0],[.384,.948,.388],.011)
      m.block(marble,[u,.193,.04],[.437,.183,.429],.011)
      m.block(marble,[u,.916,.036],[.414,.147,.439],.012)
      for(let j=-3;j<=3;j++) m.rod(marble,[u+j*.044,.251,.203],[u+j*.044,.903,.203],.019,.019,9)
      shell(m,[u,.857,.269],.136)
      m.rod(iron,[k*.514,.213,.187],[-k*.507,.266,-.052],.058,.087,12)
      m.rod(darkWood,[-k*.521,.303,.081],[k*.389,.277,-.063],.064,.053)
      m.turn(brass,[k*.416,.119,.236],[[0,.051],[.026,.052],[.062,.032],[.115,.046],[.164,.032],[.191,.037],
        [.267,.016],[.286,.035],[.306,.037],[.318,.024],[.378,.042],[.42,0]],14)
      m.rod(iron,[k*.416,.177,.237],[k*.416,.177,-.094],.016)
    }
    for(const y of [.138,.258]) m.rod(brass,[-.661,y,.301],[.661,y,.301],.011)
    for(let i=-13;i<=13;i++) m.rod(i%3 ? iron : brass,[i*.05,.138,.301],[i*.05,.258,.301],.006,.006,6)
  })
  for(const k of signs) candle(g,.91*k,1.284,0)
  return g
}

export function tableLamp(stage: Stage, x: number, z: number, telephone = false) {
  const g = furnish(stage, F.table('side'), .62, .62, x, z)
  put(g, telephone ? F.telephone() : F.lamp(), 0, .72, 0)
  craft(g,'Braided cord',m=>{
    m.tube(fabric(0x382a22),[[.01,.736,-.059],[-.058,.729,-.166],[.027,.728,-.262],[.04,.723,-.316],
      [.048,.669,-.338],[.041,.089,-.374],[.116,.024,-.441],[.197,.021,-.529],
      [.151,.02,-.596],[.046,.021,-.569],[-.024,.021,-.517],[-.186,.022,-.601],[-.301,.022,-.57]],.005,6,52)
    m.block(bronze,[-.302,.021,-.573],[.065,.015,.087],.004)
    m.block(ebony,[-.284,.037,-.573],[.023,.017,.036],.004)
  })
  if (!telephone) {
    spark(g, 0, 1.213, .02, 0xffc066, 1.27, .27)
    if (stage.id === 'piano' || stage.id === 'sleepless') {
      // The chandelier in the great hall is deliberately dark on these visits.
      stage.practical('Lotus table lamp', {
        at: [x,1.158,z], color: 0xffbf76, intensity: 5.4, range: 7.3, near: .32,
      })
    } else stage.lightAt(x, 1.158, z, 0xffbd69, 3.13, 3.75)
  }
}

export function recital(stage: Stage, x: number, z: number, yaw: number, role: Role, mark: number, name: string) {
  const piano=furnish(stage, F.piano(), 1.52, 2, x, z, yaw)
  craft(piano,'Sheet music · Ain’t We Got Fun',m=>{
    for(const k of signs) m.at([k*.112,.942,.673],[-.244,.059*k,0],()=>{
      m.block(wax,[0,.142,0],[.224,.283,.005])
      leaf(m,print.music,[0,.142,.006],.22,.277,false,.004)
    })
  })
  const u = x + Math.sin(yaw) * 1.424, v = z + Math.cos(yaw) * 1.424
  furnish(stage, F.chair(), .5, .5, u, v, yaw + PI)
  actor(stage, role, u, v, yaw + PI, 'piano', { color: role === 'lady' ? '#ffe17a' : linen, name, mark })
  stage.music = true
}

export function fan(stage: Stage, x: number, y: number, z: number) {
  const g = group(stage.fixed, x, y, z)
  const jade=enamel(0x233d39)
  craft(g,'Enamel desk fan · double cage',m=>{
    m.turn(jade,[0,0,0],[[0,.13],[.016,.133],[.029,.12],[.057,.105],[.078,.071],[.104,.048],
      [.147,.038],[.201,.026],[.226,.046],[.253,.052],[.318,.036]],26)
    for(const [h,r] of [[.022,.125],[.063,.099],[.218,.042]]) m.hoop(brass,[0,h,0],r,.004)
    m.tube(brass,[[-.118,.394,0],[-.105,.271,0],[0,.244,0],[.105,.271,0],[.118,.394,0]],.014,8,20)
    for (const k of signs) m.rod(gilt,[0,.392,0],[k*.133,.392,0],.017)
    m.at([0,.392,0],front,()=>{
      m.turn(jade,[0,0,0],[[-.122,.037],[-.104,.076],[-.069,.094],[.043,.096],[.084,.072],[.102,.021]],27)
      m.rod(gilt,[0,.057,0],[0,.215,0],.024)
      for(const [d,r] of [[.082,.246],[.163,.246],[.192,.221],[.204,.177],[.212,.125],[.22,.072]]) {
        m.hoop(brass,[0,d,0],r,.0036,40,5)
      }
      radial(20,(a,i)=>{
        const dx=Math.sin(a),dz=Math.cos(a)
        m.tube(i%5 ? brass : gilt,[[.036*dx,.221,.036*dz],[.175*dx,.207,.175*dz],
          [.244*dx,.164,.244*dz],[.246*dx,.082,.246*dz],[.058*dx,.042,.058*dz]],.0033,5)
      })
      m.disc(brass,[0,.225,0],.05,.014)
      m.disc(jade,[0,.233,0],.041,.004)
      m.bead(gilt,[0,.236,0],[.017,.006,.017],12,5)
    })
    const edge=y>.75 ? -.258 : .328
    m.tube(fabric(0x241b16),[[0,.021,-edge*.32],[-.046,.009,-edge*.62],[.074,.008,-edge*.85],[.044,.012,-edge],
      [.071,-.047,-edge*1.09],[.056,.087-y,-edge*1.116],[.042,.026-y,-edge*1.31],[-.134,.023-y,-edge*1.56]],.005,6,29)
  })
  const blades = group(stage.live, x, y + .392, z + .13)
  craft(blades,'Pressed brass vanes',m=>{
    radial(4,a=>m.at([0,0,0],[0,0,a],()=>{
      for(const k of signs) m.patch(tone(brass,1.18),12,16,(u,v)=>{
        const u1=(u-.5)*Math.sin(PI*v)**.32*(.071+.139*v)
        return [u1+.067*v,.018+.211*v-.014*u1,.24*u1+.002*k,1]
      },false,k===-1)
    }))
  })
  stage.ticks.push(t => { blades.rotation.z = t * 9.42 })
}

export function tumbler(parent: T.Object3D, x: number, y: number, z: number) {
  craft(parent,'Cut crystal highball',m=>tumblerGlass(m,[x,y,z]))
}
