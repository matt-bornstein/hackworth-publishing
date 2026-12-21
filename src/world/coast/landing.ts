import * as T from 'three'
import { boat } from '../../vehicles'
import { actor, pace } from '../acting'
import { brass, chalk, iron, paint, verdigris, wood } from '../estates/finishes'
import { both, Mason, seq, tau } from '../estates/mason'
import { lantern } from '../grounds/forge'
import { stones } from '../grounds/landscape'
import { dock } from '../grounds/marina'
import { bench } from '../grounds/sculpture'
import { telescope } from '../interiors/collections/voyage'
import { exhibit } from '../interiors/heirlooms/bench'
import type { Stage } from '../stage'
import { group, half, material, mesh, PI, put, random, texture } from '../workshop'

const { abs, cos, sin } = Math
const oak = paint('timber',0xd2aa75,1.85)
const tow = paint('cut',0xc69759,.26)
const navy = paint('chalk',0x255066,1.3)
const level = .065

/** Union the two actual decks, rather than relaxing the water barrier.
 * Leave the original jetty short of the T-head and the working side of
 * both rails outside the navigable envelope. */
function waterline(s: Stage, edge: number, x: number, jetty?: number) {
  const [left,right] = s.bounds
  s.bounds[2] = edge-10.99
  function band(back: number, front: number, radius: number) {
    const openings = [[x-radius,x+radius]]
    if (jetty!==undefined && back>=-9.21) openings.push([jetty-1.04,jetty+1.04])
    openings.sort((a,b)=>a[0]-b[0])
    let from = left
    for (const [l,r] of [...openings,[right,right]]) {
      s.block((l+from)/2,edge+(back+front)/2,l-from,front-back)
      from = r
    }
  }
  band(-11.4,-9.21,4.49)
  band(-9.21,-6.63,4.49)
  band(-6.63,.41,1.14)
  const soil = s.heightAt
  s.heightAt = (u,v) => {
    if (v<=edge+.724 && abs(u-x)<(v<edge-6.4 ? 4.8 : 1.4)) return level
    if (jetty!==undefined && abs(u-jetty)<1.239 && v<=edge+.181) return .031
    return soil(u,v)
  }
  stones(s,edge,jetty===undefined ? [x] : [x,jetty],edge>-8)
}

// Split fir planks with checks near the fasteners and tar in the joints.
// Five different cuts per span, repeated across the landing in running order.
function boards(m: Mason, width: number, z0: number, rows: number, pitch: number) {
  const rng = random(1932)
  const cols = width>3 ? 3 : 1, w=width/cols
  // A tarred subdeck under the 6 mm seams, bearing on the stringers.
  m.block(paint('timber',0x41301f,1.51),0,-.064,z0-rows*pitch/2,width-.018,.064,rows*pitch)
  for(let i=0;i<rows;i++) for(let j=0;j<cols;j++) {
    const cut = (i*3+j)%5
    m.at(w*(j-(cols-1)/2),level,z0-(i+.5)*pitch,i%2 ? PI : 0)
      .stamp(`Landing · ${width}m boards · ${cut}`,[1,1,1],p=>{
        const d=pitch-.006
        p.block(wood,0,-.056,0,w-.009,.08,d,.007)
        p.grid(oak,48,14,(u,v)=>{
          const x=(u-.5)*(w-.009), z=(.5-v)*d
          const split = Math.exp(-((v-(cut+1)/7)**2)*575)*u**16
          const border = (2*u-1)**44+(2*v-1)**12
          const grain = sin(72*z+cos(x*6)+cut)
          return [x,.0013*grain-.018*border-.006*split,z,
            .936+.055*grain-.273*border-.474*split,x+.11*cut,z+cut*.31]
        })
        for(const k of both) for(const v of both) {
          const u = k*(w/2-.086)
          p.turn(iron,u,-.008,v*.059,[[.016,0],[.014,.009],[.012,.011],[0,.011]],14)
          p.at(u,.0031,v*.059,cut+.581).block(verdigris,0,0,0,.017,.001,.003)
        }
      },.78+.33*rng())
  }
}

function rail(m: Mason, x: number, z: number, yaw: number, length: number, count: number) {
  const row = m.at(x,0,z,yaw)
  row.block(wood,0,-.14,0,length+.148,.255,.16,.014)
  for(let j=0;j<count;j++) {
    const pitch = length/count
    const post = row.at((j/count-.5)*length)
    post.stamp('Landing · dipped piles with brass shoes',[1,1,1],p=>{
      p.turn(wood,0,0,0,[[.128,-1.57],[.118,.185],[.111,.882],[.102,1.077]],24)
      p.turn(navy,0,.718,0,[[.116,0],[.117,.293],[.129,.313],[.13,.339],[.095,.347]],24)
      p.turn(brass,0,1.055,0,[[.13,0],[.139,.017],[.134,.025],[.082,.04],[.047,.074],[0,.088]],28)
      for(const h of [-.173,.277,.668]) {
        p.turn(iron,0,h,0,[[.131,0],[.135,.007],[.134,.081],[.128,.089]],24)
        for(let i=0;i<6;i++) p.at(0,0,0,tau*i/6).bead(brass,0,h+.044,.133,.013,.012,.008,8)
      }
      p.tube(tow,seq(108,i=>{
        const a=i*tau/24
        return [.126*cos(a),.461+.003*i,.126*sin(a)]
      }),.015,.015,8)
    })
    for (const y of [.48,.87]) {
      const line = seq<[number,number,number]>(35,i=>[pitch*i/34,y-.125*sin(PI*i/34),0])
      post.tube(tow,line,.019,.019,10)
      for(const a of [.158,pitch-.158]) post.at(a,y-.125*sin(PI*a/pitch),0,0,half)
        .turn(brass,0,-.026,0,[[.023,0],[.029,.019],[.029,.046],[.023,.054]],16)
    }
  }
}

/** The ship's bell has an open lip, a swinging clapper and a plaited pull. */
function signal(s: Stage, g: T.Group, m: Mason) {
  const station = m.at(4.45,level,-10.92)
  station.turn(chalk,0,0,0,[[.151,0],[.147,.328],[.102,.377],[.081,3.16],[.058,6.24],[0,6.31]],28)
  station.tube(brass,[[0,1.88,0],[-.174,2.14,0],[-.416,2.26,0],[-.631,2.284,0]],.026,.026,12,23)
  station.block(iron,-.322,2.286,0,.73,.074,.079,.008)
  station.turn(brass,-.595,1.831,0,[[.078,.323],[.157,.305],[.188,.201],[.219,.092],
    [.297,.022],[.308,0],[.313,.036],[.241,.103],[.191,.291],[.16,.353],[.044,.397],[.038,.459]],52)
  for (const k of both) station.tube(tow,[[0,6.197,0],[-.08,5.741,.032*k],[-.091,1.07,.042*k]],.006)
  station.bead(brass,0,6.379,0,.094,.142,.094,22)
  const pull = group(s.live,g.position.x+3.855,level+2.172,g.position.z-10.92)
  const brasswork = new Mason(false)
  brasswork.tube(iron,[[0,0,0],[0,-.374,0]],.017)
  brasswork.bead(iron,0,-.327,0,.067,.074,.067,20)
  for (let j=0;j<3;j++) brasswork.tube(tow,seq(74,i=>{
    const a=i*.486+j*tau/3
    return [.012*cos(a),-.381-i*.005,.012*sin(a)]
  }),.011,.011,7)
  brasswork.bead(tow,0,-.757,0,.036,.054,.036,15)
  brasswork.assemble(pull)
  const cloth = new T.PlaneGeometry(1,1,38,14)
  const {position,uv} = cloth.attributes
  const colors = new Float32Array(position.count*3)
  for(let i=0;i<position.count;i++) {
    const u=uv.getX(i), v=uv.getY(i)
    const band = u<.065 || u>.955 || abs(v-.5)<.091 || abs(v-.5)>.438
    new T.Color(band ? 0xffefd5 : u<.36 ? 0x254971 : 0xc14330).toArray(colors,3*i)
  }
  cloth.setAttribute('color',new T.BufferAttribute(colors,3))
  const silk=material('Yacht club bunting',()=>new T.MeshStandardMaterial({
    vertexColors:true,map:texture('damask'),side:T.DoubleSide,roughness:.77,
  }))
  const pennant=mesh(s.live,cloth,silk,g.position.x+4.405,5.741,g.position.z-10.92)
  pennant.name = 'Packet landing · silk burgee'
  s.ticks.push(t=>{
    pull.rotation.z=.164*sin(1.17*t)*(.65+.35*cos(.84*t))
    for(let i=0;i<position.count;i++) {
      const u=uv.getX(i),v=uv.getY(i)-.5
      const phase = u*11-4.86*t+v*.72
      position.setXYZ(i,-1.83*u,v*(.791-.61*u)-.157*u+.088*u*sin(t*2.51-u*4),u*(.194*sin(phase)+.05*sin(phase*2)))
    }
    position.needsUpdate=true
    cloth.computeVertexNormals()
  })
}

function tender(s: Stage, x: number, edge: number) {
  const skiff = s.id==='cody' || s.id==='beach'
  const craft = put(s.live,boat(skiff ? 'rowboat' : 'launch'),x+6.17,-.44,edge-8.85)
  const m = new Mason(false)
  for(const k of both) {
    // Breast lines fall just below the gunwale. The outer ends ride with
    // the boat; the loop on the pile is wide enough to slide with the tide.
    const reach = skiff ? 1.54 : 2.39
    const height = skiff ? .422 : .568
    m.tube(tow,[[-.22,height,k*reach],[-.79,height-.029,k*reach],[-1.24,.567,k*1.949],
      [-1.68,.784,k*2.22],[-1.72,.689,k*2.39]],.014,.014,10,27)
    m.turn(chalk,-1.066,.056,k*1.163,[[0,0],[.079,.021],[.136,.077],[.136,.419],[.084,.491],[.021,.511],[0,.524]],24)
    m.tube(tow,[[-1.066,.533,k*1.163],[-1.048,.614,k*1.163],[-.5,height,k*1.163]],.012,.012,8,12)
  }
  m.assemble(craft)
  s.ticks.push(t=>{
    craft.position.y=-.44+.037*sin(t*1.72)
    craft.rotation.z=.035*sin(t*1.154)
    craft.rotation.x=.017*cos(t*.72)
  })
}

export function landing(s: Stage, edge: number, x: number, jetty?: number) {
  if (jetty!==undefined) dock(s,edge,jetty)
  waterline(s,edge,x,jetty)
  const g = group(s.fixed,x,0,edge)
  g.name = 'The landing · bell and packet berth'
  const on = (s.late || s.light==='dusk') && s.id!=='beach'
  const m = new Mason(on)
  boards(m,2.8,.725,30,.2375)
  boards(m,9.6,-6.4,22,.23)
  for (const k of both) {
    rail(m,k*1.252,-3.023,-k*half,7.094,5)
    rail(m,k*4.618,-8.93,-k*half,4.72,3)
    rail(m,k*2.935,-6.57,PI,3.366,2)
    for(const u of [1.57,3.1]) m.block(wood,k*u,-.149,-8.93,.174,.292,5.06)
  }
  rail(m,0,-11.29,0,9.236,6)
  m.block(wood,0,-.131,-5.33,.159,.245,12.14)
  m.turn(navy,1.252,0,.524,[[.117,-.74],[.107,1.926],[.155,1.99]],30)
  lantern(g,1.252,2.26,.524,on)
  if (on) s.lightAt(x+1.252,2.26,edge+.524,0xffc17f,8.42,6.6)
  signal(s,g,m)
  m.assemble(g)
  s.block(x+4.173,edge-10.92,1.03,.32)
  for (const k of both) s.block(x+k*1.252,edge+.524,.24,.24)
  bench(s,x+3.73,edge-8.391,-half).position.y=level
  exhibit(s,'Brass glass on the tide watch',[x-3.69,edge-8.081,half],1.34,.89,telescope).position.y=level
  tender(s,x,edge)
  if (s.id!=='garden' && s.id!=='silent') s.company.push(()=>{
    actor(s,'guest',x,edge-1,0,pace([x,edge-1],[x+.411,edge-8.219],[x+6,edge-8.9],'reach',6,s.setting.line%14),{
      y:level,name:s.id==='cody' ? 'A lake pilot' : 'The boatman',color:s.id==='coast' ? '#dbc4a1' : '#384756',delay:2.73,
    })
  })
}
