import { brass, bronze, ivory, paint, rosewood, satinwood, tone, walnut } from '../../furniture/finishes'
import { radial, sequence, signs } from '../../furniture/workshop'
import type { Stage } from '../../world/stage'
import { water } from '../../world/ripples'
import { ball, box, glass, group, lit, PI, put, random, spark, surface } from '../../world/workshop'
import { current } from './current'
import { pass, poulp, spiral } from './life'
import { action } from './log'
import { launch, steamer } from './ships'
import type { Visit } from './story'
import { bloom, outcrop } from './terrain'
import { form, globe, Impressions, ink, iron, pane, ring, rope, zero } from './yard'

const {sin,cos}=Math

/** Pier-side warehouses, timber shacks or a stucco waterfront at Mocha. */
function waterside(s: Stage,z:number, style:'arabia'|'city'|'north',reverse=false) {
  const arabia=style==='arabia', north=style==='north'
  const district=group(s.fixed,0,0,z,reverse?PI:0)
  const buildings=new Impressions()
  for(let i=0;i<16;i++){
    const house=form(`${style} frontage ${i%3} ${s.late}`,m=>{
      const stucco=paint('alabaster',arabia?0xc8996a:0x915841)
      const wall=north?rosewood:stucco
      const window=paint(s.late?'filament':'lacquer',s.late?0xffda78:0x243142)
      m.block(wall,[0,2.436,0],[4.82,5.346,5.732],.027)
      if (arabia) {
        m.block(satinwood,[0,5.112,0],[5.014,.173,5.91])
        m.bead(ivory,[0,5.1,0],[1.926,1.53,1.926],23,11)
        for(let j=0;j<9;j++) m.block(wall,[j*.541-2.181,5.3,2.737],[.37,.56,.257])
      } else {
        for(let j=0;j<8;j++) {
          m.block(tone(wall,1.083),[0,5.238+j*.188,0],[4.782-j*.594,.191,5.627])
        }
        for(const k of signs) m.at([1.231*k,5.862,0],[0,0,-k*.563],()=>{
          for(let i=-6;i<=6;i++) m.block(ink,[0,0,i*.485],[3.181,.11,.471],.014)
        })
        m.block(wall,[1.422,5.914,-1.391],[.591,2.573,.574])
        m.block(bronze,[1.422,7.2,-1.391],[.677,.128,.661])
      }
      for(let k=-1;k<=1;k++) for(let j=0;j<2;j++) {
        const x=k*1.389,y=1.315+j*2.301
        m.block(walnut,[x,y,2.879],[.975,1.43,.109])
        if(arabia) {
          m.bead(walnut,[x,y+.708,2.891],[.486,.452,.041],18,8)
          m.bead(window,[x,y+.691,2.935],[.391,.374,.041],18,8)
        }
        m.block(k===0&&!j?rosewood:window,[x,y,2.941],[.82,1.31,.039])
        m.block(walnut,[x,y,2.985],[.04,1.351,.052])
        m.block(walnut,[x,y,2.985],[.947,.057,.062])
        m.block(ivory,[x,y-.716,2.94],[1.147,.086,.191])
      }
      if(!arabia)for(let i=-3;i<=3;i++) m.disc(walnut,[i*.688,-1,2.714],.164,2.562)
      if(i%3===2&&arabia) {
        m.turn(ivory,[2.24,0,0],[[0,.741],[8.15,.555],[8.44,.799],[8.62,.799],[8.771,.474],
          [9.47,.419],[9.74,.526],[10.517,.023]],27)
        m.bead(brass,[2.24,10.54,0],.086)
      }
    })
    const h=(north?.76:arabia?.959:1.285)+.357*sin(i*34)
    buildings.add(house,(i-7.4)*5.814,0,1.734*cos(i*7),.034*cos(4*i),[1,h,1])
  }
  buildings.mount(district)
  box(district,surface(north?'weathered':'stone'),98,5.3,12,0,-2.424,0)
}

export function horizon(s:Stage,v:Visit,y:number,behind=false) {
  const {horizon,venue,motif}=v
  const northern=venue==='haven'||venue==='cottage'
  if(horizon==='city'||venue==='drydock') {
    waterside(s,-37.53,'city')
    waterside(s,32.496,'city',true)
    for(const k of signs) put(s.fixed,steamer(k<0),k*22,y+.86,-21.7,3*k)
  }
  if(northern) waterside(s,-38.22,'north')
  if(horizon==='desert') waterside(s,-41.35,'arabia')
  if(['coast','snow','mountains','cave','forest','desert'].includes(horizon)) {
    const ice=horizon==='snow'||northern, pit=venue==='crater'||venue==='lava'||venue==='grove'
    const crags=[outcrop(ice?'ice':'basalt'),outcrop(ice?'ice':'granite',2)]
    const island=new Impressions(),rng=random(v.line)
    radial(59,(a,i)=>{
      const d=(pit?37:49)+rng()*22
      const gap=(venue==='polar'||venue==='anchorage'||venue==='pinnace')&&sin(a)<-.33
      if(gap||(!pit&&behind&&cos(a)<.13)) return
      const h=pit?38+rng()*19:ice?4+13*rng():2+18*rng()**2
      island.add(crags[i%2],d*sin(a),y-.62,-d*cos(a),a,[11+rng()*6,h,11])
    })
    if(ice||venue==='stranded'||venue==='pack') {
      for(let i=0;i<32;i++){
        const x=(rng()-.5)*76,z=-12-rng()*23, r=1+rng()*5
        island.add(crags[i%2],x,y-.21,z,i,[r,r*(venue==='pack'?1.435:.37),r])
      }
    }
    island.mount(s.fixed)
  }
  if (horizon==='sea'&&['monroe','campaign','flagless','judge','thirdHour','blackFlag','circles','argonauts','spouts'].includes(motif)){
    const ship=put(s.live,steamer(motif==='monroe'),-4,y+1.473,-39,.29)
    ship.name='The other ship'
    ship.scale.setScalar(1.721)
    action(s,t=>{
      ship.rotation.z=.073*cos(t*.71)
      ship.position.x=-6+4*sin(t*.11)
    })
  }
}

export function cityView(s:Stage,v:Visit) {
  if (v.horizon==='city') {
    horizon(s,v,-1.73)
    box(s.fixed,surface('street'),124,.28,93,0,-1.131,0)
    for(const k of signs)for(let j=-6;j<7;j++) {
      const x=j*8.96,z=k*11.806
      globe(s.fixed,x,2.627,z,0xffd48b)
      box(s.fixed,0x32352d,.112,3.416,.112,x,.722,z)
    }
  } else {
    water(s,0,-1.373,0,257,257)
    horizon(s,v,-1.373)
    for(const k of signs)for(let i=0;i<3;i++) put(s.fixed,launch(),k*(3.8+i*9),-.917,-11-i*2.3,.418*i)
  }
}

function plume(s:Stage, x:number, y:number, z:number, r:number) {
  const spray=group(s.live,x,y,z)
  spray.add(form('Twin waterspouts',m=>{
    const foam=paint('satin',0xdaffff)
    for(const k of signs) radial(21,(a,j)=>{
      m.tube(j%3?pane:foam,sequence(12,i=>{
        const t=i/11,w=t**3
        return [k*(.063+.174*t*t)+cos(a)*w*.168,t*(1-.08*w),sin(a)*w*.167]
      }),[.018,.01,.003],6)
      for(let i=0;i<5;i++) m.bead(foam,[k*(.22+.101*cos(i))+.13*sin(a),1.076-.046*i,.174*cos(a)],.0041+.002*i)
    })
  }))
  action(s,t=>{
    const q=(1+cos(t*.912+x))*.5
    spray.scale.set(r*(.29+.686*q),r*(.009+.989*q*q),r*(.44+.536*q))
  })
  return spray
}

function storm(s: Stage, whirl:boolean,y:number) {
  const sea=group(s.live,0,y,-22)
  const p=paint('satin',0xa2c7ce)
  if(whirl) {
    sea.add(form('The wheel of the Maelstrom',m=>{
      radial(16,(a,j)=>m.tube(j%2?pane:p,sequence(81,i=>{
        const r=4+i*.221, k=a+i*.071
        return [r*sin(k),.127+.121*cos(.26*i),.71*r*cos(k)]
      }),[.046,.284,.046],8))
      radial(7,(a,i)=>m.at([12*sin(a),.601,9*cos(a)],[0,a,.17*sin(i)],()=>m.block(walnut,zero,[1.62,.141,.22],.014)))
    }))
    sea.name='The vortex'
  }
  const crests=form('Wind-driven whitecaps',m=>{
    for(let i=0;i<51;i++) {
      m.tube(i%3?pane:p,sequence(18,j=>{
        const u=j/17
        return [(i%3)*8+j*.46-12,.17+.22*cos(i*7+3.3*u)+.105*sin(i*11),i*.431+sin(3*u+i)-10]
      }),[.013,.107,.029],7)
    }
  })
  for(let i=0;i<3;i++){
    const patch=put(s.live,i===0?crests:crests.clone(),i*27-27,y,-19)
    s.ticks.push(t=>{
      patch.position.z=-19+2.833*sin(t*.838)
      patch.scale.y=1.431+.732*sin(t*1.26+i)
    })
  }
  const flash=s.lightAt(0,8,-4,0xb7e2ff,0,29)
  flash.name='Electrical storm'
}

export function openWater(s:Stage,v:Visit,y:number) {
  const {motif,venue}=v
  water(s,0,y,0,260,260)
  current(s,v)
  horizon(s,v,y)
  if(venue==='storm'||venue==='whirlpool') storm(s,venue==='whirlpool',y)
  if(venue==='sargasso') {
    const raft=new Impressions(), rng=random(452)
    const leaves=[bloom('tuft',4),bloom('tuft',5)]
    for(let i=0;i<293;i++) raft.add(leaves[i%2],(rng()-.5)*52,y-.047,-4.665-rng()*17,
      i,[.776+rng(),.231,1.112+rng()])
    const mat=group(s.live)
    mat.name='Sargassum mat'
    raft.mount(mat)
  }
  if (['geyser','electric','roar','lastChance','spouts','mizzen','speed','log','ricochet','moon','moravian','scotia'].includes(motif)) {
    const beast=group(s.live,0,y,-18.336)
    beast.name='The moving reef'
    ball(beast,0x223849,8.46,.494,1.361,0,0,0)
    const light=group(beast)
    light.name='Electric oval'
    ball(light,glass(0xc1ffff,.391),6.32,.216,2,0,.431,0)
    ball(light,lit(0xb2ffff,2.78),.392,.276,.372,6.116,.623,0)
    spark(light,6.254,1.087,0,0xaaffff,s.late?13:3,.682)
    const lamp=s.lightAt(3,y+1.123,-17.811,0x72d6ff,22,23)
    light.add(lamp)
    lamp.position.set(6.116,1.123,0)
    light.visible=v.light==='night'
    if(['geyser','spouts','roar','mizzen'].includes(motif)) {
      const spray=plume(s,0,y,-18.336,11.71)
      spray.name='Exhalation'
    }
  }
  if(motif==='suez'){
    const vessel=put(s.live,launch(),0,y+.481,-22.11,-.19)
    vessel.name='Suez lightship'
    box(vessel,0x5c4536,.126,5.395,.12,0,2.626,0)
    globe(vessel,0,5.4,0,0xffa542)
    spark(vessel,0,5.4,0,0xffaa42,5.81,.79)
  }
  if(motif==='dugong'||motif==='pursuit') pass(s,'dugong',[.71,y,-10.239],4.733,6.72)
  if(['whale','mercy','cachalots','reserve','clearing'].includes(motif)) {
    for(let j=0;j<6;j++){
      const animal=pass(s,motif==='cachalots'&&j%2?'cachalot':'whale',[8*sin(j*14),y,-17-6.536*j],8.441+j,12.3,j)
      const spout=plume(s,8*sin(j*14),y,-17-6.536*j,4.2)
      animal.name=`Cetacean ${j}`
      spout.name=`Baleen spout ${j}`
      action(s,()=>{
        const pos=animal.localToWorld(spout.position.set(.204,.114,0))
        pos.y=Math.max(y,pos.y-.26)
      })
    }
  }
  if(motif==='inkCloud') poulp(s,[.3,.48,-5.135],1.873,true)
  if(motif==='argonauts') {
    const fleet=group(s.live,0,y+.067,-8.7), shells=new Impressions()
    const snail=form('An argonaut under sail',m=>{
      spiral(m,zero,.229)
      for(const k of signs) m.bead(ivory,[k*.08,.181,0],[.087,.138,.033],15,8)
    })
    for(let i=0;i<51;i++)shells.add(snail,(i%17)*1.24-9.22,0,-2*Math.floor(i/17)+.831*cos(5*i),-.486,i%2?.61:.849)
    shells.mount(fleet)
    fleet.name='Argonaut flotilla'
  }
}

export function beacon(s:Stage,x:number,z:number) {
  const g=group(s.fixed,x,0,z)
  g.add(form('Pier crane',m=>{
    for(const k of signs) m.rod(iron,[0,0,k*.51],[0,5.356,0],.14,.097)
    m.rod(iron,[0,.582,0],[4.758,5.893,0],.113)
    m.rod(iron,[-.093,5.156,0],[4.758,5.896,0],.083)
    m.rod(rope,[4.741,5.916,0],[4.753,3.572,0],.018)
    ring(m,bronze,[4.758,5.897,0],.172,.037)
    ring(m,iron,[4.751,3.478,0],.124,.021)
    for(const y of [.24,.61,4.23])m.disc(iron,[0,y,0],.31,.051)
  }))
  globe(g,0,5.632,0,0xffc87d)
  s.block(x,z,.816,1.52)
}
