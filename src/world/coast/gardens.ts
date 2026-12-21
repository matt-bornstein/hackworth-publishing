import * as F from '../../furniture'
import { brass, bronze, gilt, ivory, mahogany, satinwood, walnut } from '../../furniture/finishes'
import { front, radial, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import { actor, alternate, linen } from '../acting'
import { furnish, teaService } from '../dressing'
import { buff, chalk, iron, paint, verdigris } from '../estates/finishes'
import { Mason } from '../estates/mason'
import { flowerBed, grasses } from '../garden'
import { lantern } from '../grounds/forge'
import { litter } from '../grounds/landscape'
import { pave } from '../grounds/paving'
import { bench } from '../grounds/sculpture'
import { chess } from '../interiors/collections/leisure'
import { exhibit } from '../interiors/heirlooms/bench'
import { bridge, mahjong } from '../interiors/heirlooms/games'
import { craft, enamel, fabric } from '../interiors/studio'
import type { Stage } from '../stage'
import { box, group, half, PI, random, surface } from '../workshop'
import { footprint, oak, site } from './plan'

const { sin, cos } = Math

export function copse(s: Stage, trees: [x:number,z:number,height:number][], autumn=false) {
  trees.forEach(([x,z,h],i) => {
    oak(s,x,z,h,autumn)
    if (i%2===0) grasses(s.fixed,x,z,3.07,2.45,autumn ? .219 : .169)
    litter(s.fixed,x,z,3.53,3.8,autumn ? 67 : 32,autumn,.012)
  })
}

/** Border tiles stand on edge on both sides, with stone returns at the
 * ends. Keep the walks between beds clear, even around the short ends. */
export function border(s: Stage, x: number, z: number, width: number, yaw = 0,
  scheme: Parameters<typeof flowerBed>[6] = 'rose') {
  flowerBed(s.fixed,x,z,width,.91,yaw,scheme)
  footprint(s,x,z,width+.186,1.083,yaw)
  const m = new Mason(false)
  const tile=paint('cut',scheme==='blue' ? 0x927151 : 0xab654e,.78)
  const n=Math.round(width/.23)
  const rng = random(n)
  for(const k of signs) {
    m.block(buff,k*(width/2+.046),.049,0,.092,.151,1.086,.011)
    for(let j=0;j<n;j++) m.at(width*((j+.5)/n-.5),-.032,k*.489,0,(rng()-.5)*.044)
      .stamp('Terracotta garden edging',[1,1,1],p=>{
        const w = width/n-.006
        p.block(tile,0,.071,0,w,.145,.081,.008)
        p.at(0,.137,0,0,0,half).turn(tile,0,-.041,0,[[w/2,0],[w/2,.082],[0,.082]],22,.61)
        p.at(0,.169,.04,0,0,half).turn(buff,0,0,0,[[.017,0],[.014,.009],[0,.009]],12)
      },.829+.27*rng())
  }
  m.assemble(group(s.fixed,x,0,z,yaw))
}

// A portable garden room on a stone platform. Cut two faces of every gore;
// the ribs, catenary and embroidered seam meet even at the curved valance.
function canopy(m: Workshop, color: number) {
  const linen=fabric(0xfff0c8), stripe=fabric(color)
  for(const k of signs) for(let j=-8;j<8;j++) {
    const shape = (u:number,v:number,face:number):P => {
      const t=Math.min(v,1), drop=Math.max(0,v-1)*5, sag=sin(PI*u)
      return [(u+j)*.37,3.87-.987*t-.113*sin(t*PI)-.031*sag-.028*cos(6*PI*u)*drop
        -drop*(.205+.127*sag)+.002*face, k*(t*2.24+.023*drop*cos(4*PI*u)+.002*face)]
    }
    for(const side of signs) {
      m.patch(j%2 ? linen : stripe,16,24,(u,v)=>{
        const p=shape(u,v*1.2,side)
        return [...p,(side>0 ? 1 : .76)-.066*sin(6*u),u*.45,2.76*v]
      },false,k*side>0)
    }
    m.tube(linen,sequence(19,i=>shape(i/18,1.198,0)),.006,7)
    m.tube(gilt,sequence(19,i=>shape(i/18,1.168,1)),.003,6)
    m.tube(linen,sequence(25,i=>shape(0,i/20,-1)),.006,7)
    const [x,y,z]=shape(.5,1.2,0)
    m.bead(gilt,[x,y-.021,z],.019,10,6)
    for(let i=-3;i<=3;i++) m.rod(linen,[x,y-.034,z],[x+.004*i,y-.121,z+.008*cos(i*2)],.003)
  }
  for(const k of signs) {
    for(const j of signs) {
      const x=k*2.624,z=j*1.893
      m.turn(satinwood,[x,0,z],[[0,.116],[.174,.114],[.197,.087],[.276,.075],[.342,.063],
        [2.431,.051],[2.527,.099],[2.593,.074],[2.746,.086],[2.873,.133]],26)
      for(const y of [.205,2.42,2.543,2.764]) m.hoop(brass,[x,y,z],y===2.42 ? .055 : .09,.012,24)
      m.rod(walnut,[x,2.21,z],[x-.632*k,2.844,z],.046,.046,14)
      m.rod(walnut,[x,2.21,z],[x,2.844,z-.64*j],.046,.046,14)
    }
    m.block(mahogany,[0,2.834,k*1.893],[5.591,.164,.156],.014)
    m.block(brass,[0,2.791,k*1.976],[5.563,.016,.011],.003)
    m.block(walnut,[2.624*k,2.866,0],[.144,.147,3.806],.009)
    for (let j=-3;j<=3;j++) m.rod(satinwood,[j*.879,2.87,k*1.942],[j*.879,3.749,0],.042,.044,12)
  }
  m.block(walnut,[0,3.762,0],[5.857,.157,.126],.012)
  m.rod(bronze,[0,3.7,0],[0,3.153,0],.017)
}

export function awning(s: Stage, x: number, z: number, yaw: number, color: number, on: boolean) {
  const g=group(s.fixed,x,0,z,yaw)
  const {solid,landing} = site(s,x,z,yaw)
  box(g,surface('stone'),5.826,.079,4.288,0,-.027,0)
  pave(g,'marble',5.826,4.288,.022)
  landing((u,v)=>Math.abs(u)<2.913 && Math.abs(v)<2.144 ? .022 : 0)
  for(const k of signs) for (const j of signs) solid(k*2.624,j*1.893,.246,.246)
  craft(g,'Twin-slope garden awning · corded batiste and gilt tassels',m=>canopy(m,color))
  lantern(g,0,2.922,0,on)
  if(on) s.lightAt(x,2.922,z,0xffcb8f,13.24,6.78)
}

export function tea(s: Stage, x: number, z: number, yaw = 0, served = true) {
  const {at}=site(s,x,z,yaw)
  const table=furnish(s,F.table('cafe'),.953,.953,x,z,yaw)
  if(served) teaService(table,.76)
  for (const k of signs) furnish(s,F.chair(),.521,.538,...at(.846*k,0),yaw-k*half)
}

export function games(s: Stage, x: number, z: number, yaw: number, game:'mahjong'|'chess'|'bridge', playing=false) {
  const {at}=site(s,x,z,yaw)
  const names={bridge:'Auction bridge on baize',mahjong:'Ivory tiles and rosewood racks',chess:'Chess in the shade'}
  exhibit(s,names[game],[x,z,yaw],.964,.864,{mahjong,chess,bridge}[game])
  for (const k of signs) {
    const [u,v]=at(0,k*.812), a=yaw+(k>0 ? PI : 0)
    furnish(s,F.chair(),.52,.52,u,v,a)
    if (playing) s.company.push(()=>{
      actor(s,k>0 ? 'lady' : 'guest',u,v,a,alternate(k>0 ? 5.7 : 0,'sitTalk','sit'),
        {name:game==='chess' ? 'A chess player' : 'A player',color:k>0 ? '#357471' : linen,delay:1.38*k})
    })
  }
}

/** The nurseryman's open bench is a real cold frame: pots and broad leaves
 * under hinged glazing, a screen of labels and separate tools on the shelf. */
export function nursery(s: Stage, x: number, z: number, yaw = 0) {
  const g=group(s.fixed,x,0,z,yaw)
  footprint(s,x,z,3.78,1.12,yaw)
  const m=new Mason(false)
  const clay=paint('cut',0xc16442,.46), soil=paint('cut',0x392210,.38)
  const leaf=paint('fabric',0x418443), glaze=paint('glass',0xa9e2e2)
  const rng=random(508)
  for(const k of signs) {
    m.block(verdigris,0,.836,k*.412,3.729,.147,.084,.009)
    for (const u of [-1.671,0,1.671]) {
      m.block(chalk,u,.428,k*.414,.092,.883,.097,.012)
      m.block(iron,u,.069,k*.414,.113,.119,.108,.008)
      m.beam(verdigris,[u,.517],[u-Math.sign(u || 1)*.271,.798],k*.414,.054,.053)
    }
  }
  for(let i=-3;i<=3;i++) for(const h of [.235,.887]) m.block(chalk,0,h,i*.127,3.706,.046,.121,.006)
  for(let j=0;j<2;j++) for(let i=0;i<9;i++) {
    const u=1.631-i*.363,v=.251-j*.477
    const sprout=m.at(u,.91,v,rng()*tau)
    sprout.stamp('Terra-cotta pots and seed compost',[1,1,1],p=>{
      p.turn(clay,0,0,0,[[.087,0],[.093,.031],[.113,.144],[.127,.151],[.127,.181],[.108,.188],[.101,.133]],30)
      p.turn(soil,0,.151,0,[[.106,0],[.099,.012],[0,.027]],23)
    },.72+.39*rng())
    const size=.7+rng()*.54
    sprout.at(0,.162,0).stamp('Cuttings under glass',[size,size,size],p=>{
      for(let n=0;n<7;n++) {
        const axis=p.at(0,0,0,2.4*n)
        const point=(u:number,v:number):P=>[(u-.5)*.072*sin(v*PI),.128*sin(v*1.69)+.016*sin(PI*u)-.007*n*v,.147*v]
        axis.grid(leaf,6,10,(u,v)=>[...point(u,v),.593+.381*v+.177*sin(u*PI)])
        axis.tube(verdigris,sequence(11,i=>point(.5,i/10)),.0028,.0009)
      }
    })
    if(j) {
      const ticket=m.at(u,.91,v+.104,0,0,-.132)
      ticket.block(buff,0,.117,0,.044,.245,.009,.002)
      for(let r=0;r<3;r++) ticket.block(iron,0,.202+.011*r,.006,.029*rng()+.008,.005,.002)
    }
  }
  m.block(chalk,0,1.221,-.477,3.71,.671,.039)
  for(const k of signs) {
    const frame=m.at(k*.921,1.551,-.47,0,0,k>0 ? -.449 : .093)
    for(let j=-2;j<=2;j++) frame.block(verdigris,j*.451,.001,.477,.041,.051,.995,.005)
    for(const v of [0,.956]) frame.block(chalk,0,0,v,1.827,.06,.057,.006)
    frame.block(glaze,0,.017,.475,1.786,.006,.949)
  }
  m.assemble(g)
  craft(g,'Bell rose, copper seams and loop handle',p=>{
    const can=enamel(0x497871)
    p.turn(can,[1.346,.258,0],[[0,.164],[.023,.183],[.341,.169],[.364,.188],[.373,.168],[.324,.16]],44)
    for(const h of [.282,.413,.611]) p.hoop(brass,[1.346,h,0],.179,.007,38)
    p.tube(brass,[[1.17,.477,0],[1.28,.771,0],[1.594,.693,0],[1.594,.372,0],[1.51,.346,0]],.017,10,31)
    p.rod(can,[1.232,.344,0],[.89,.643,0],.056,.018,18)
    p.at([.89,.643,0],[0,0,.871],()=>{
      p.turn(brass,[0,0,0],[[0,.018],[.044,.067],[.062,.072],[.071,.069]],28)
      radial(16,a=>p.bead(bronze,[.052*cos(a),.072,.052*sin(a)],.004,7,4))
    })
  })
}

/** Openings in the wire hoops, striped pegs and colour-matched sets of
 * balls; two benches face one another across the short practice lawn. */
export function croquet(s: Stage, x: number, z: number) {
  const g=group(s.fixed,x,0,z)
  const colors=[0x1e5779,0xbe3228,0x282831,0xffbd27].map(enamel)
  craft(g,'Short croquet lawn · hoops and striped pegs',m=>{
    for(const k of signs) {
      for(const j of [-1,0,1]) {
        const u=j*2.316,v=3.057*k
        m.tube(ivory,[[u-.072,0,v],[u-.072,.253,v],[u-.04,.286,v],[u+.04,.286,v],[u+.072,.253,v],[u+.072,0,v]],.013,10,32)
        m.rod(k<0 ? colors[1] : colors[0],[u-.04,.286,v],[u+.04,.286,v],.014,.014,12)
        s.block(x+u,z+v,.176,.044)
      }
      const p:P=[0,.017,k*4.039]
      m.disc(satinwood,[0,.214,p[2]],.034,.455,24)
      for(let i=0;i<4;i++) m.disc(colors[i],[0,.216+.064*i,p[2]],.036,.046)
      s.block(x,z+p[2],.097,.097)
    }
    for(const [i,u,v] of [[0,-1.973,-2.77],[1,.245,2.619],[2,1.37,-.348],[3,-.848,.521]]) {
      m.bead(colors[i],[u,.053,v],.049,22,12)
      for(const h of [-.011,.011]) m.hoop(ivory,[u,.053+h,v],.048,.0017,28,6)
    }
    m.at([3.492,0,-1.673],[0,half,0],()=>{
      for(const h of [.079,.641]) m.block(walnut,[0,h,0],[1.124,.056,.298],.012)
      for(const k of signs) m.block(mahogany,[k*.52,.39,0],[.044,.771,.299],.006)
      for(let i=0;i<4;i++) {
        const u=(i-1.5)*.241
        m.rod(satinwood,[u,.156,0],[u,1.054,0],.021,.018,18)
        m.rod(walnut,[u-.106,.164,0],[u+.106,.164,0],.052,.052,22)
        for(const k of signs) m.at([u+.079*k,.164,0],front,()=>{
          m.rod(colors[i],[-.012,0,0],[.012,0,0],.053,.053,18)
        })
        m.disc(colors[i],[u,.937,0],.024,.159)
      }
    })
  })
  s.block(x+3.492,z-1.673,.316,1.161)
  for(const k of signs) bench(s,x+k*4.19,z+.696,-k*half)
}
