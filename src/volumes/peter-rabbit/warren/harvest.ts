import type { Group } from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { mix, pi, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { blackberry, leaf as blade } from '../curios/botany'
import { birch, burnt, cane, carve, cream, daisy, half, ink, knot, leaf, milk, oak, olive, origin,
  poppy, type Home } from './bench'

const { abs, cos, sin } = Math
const crust = paint('satin', 0xbd753a), crumb = paint('satin', 0xf6d694)

/** An over-under square creel, corners eased as the willow widens. Stand
 * the uprights first, then weave the horizontal splits alternately behind
 * and in front of them. Real openings between the reeds. */
export function creel(m: Workshop, handle = true) {
  const point = (a: number, v: number, out = 0): P => {
    const b = (abs(sin(a))**4 + abs(cos(a))**4)**(-.25)
    const r = b*(.678+.322*v+.023*sin(pi*v))
    return [(r*.221+out)*sin(a),.012+.174*v,(r*.171+out)*cos(a)]
  }
  const rim=(v: number): XY[]=>sequence(96,i=>{
    const [x,,z]=point(tau*i/96,v)
    return [x,z]
  })
  m.mould(oak, origin, [[.002,rim(0)],[.012,rim(.02)]])
  radial(36, a => m.tube(cane, sequence(9,i=>point(a,i/8)),[.006,.005,.006],7))
  for (let j=0;j<13;++j) {
    const f=(j+.5)/13
    m.tube(j%4===3 ? birch : tone(cane,.85+.19*cos(j*2)), sequence(144,i=>{
      const a=i*tau/144
      return point(a,f,.008*cos(18*a+pi*j))
    }),.0056,6,0,true)
  }
  for(const v of [0,1]) {
    m.outline(cane,[0,.012+.174*v,0],rim(v),.011,9)
    m.tube(oak,sequence(384,i=>{
      const a=i*tau/384
      const [x,y,z]=point(a,v,.011*sin(48*a))
      return [x,y+.011*cos(48*a),z]
    }),.0026,5,0,true)
  }
  if (!handle) return
  for(const k of [-1,0,1]) {
    const d=k*.012
    m.tube(k===0 ? oak : cane,[[-.185,.113,d],[-.217,.194,d],[-.203,.354,d],[-.172,.403,d],
      [-.093,.421,d],[.084,.423,d],[.176,.409,d],[.211,.347,d],[.222,.201,d],[.183,.123,d]],
    .008,8,54)
  }
  for(const k of signs) {
    m.at([k*.217,.2,0],[0,0,k*.033],()=>{
      for(let i=0;i<4;++i) m.hoop(knot,[0,.007*i,0],.024,.0038,21)
    })
  }
}

/** Real drupelets in the visible top two layers, not an unbroken red disk.
 * Keep the very last hole free for the berry taken on the word itself. */
export function berryBasket(h: Home, basket: Group) {
  h.stamp(basket,'A square gathering basket',origin,origin,creel)
  const rng=random(931)
  for(let j=0;j<3;++j) for(let i=-2;i<=2;++i) {
    const x=i*.066, z=(j-1)*.079
    h.stamp(basket, 'Bramble · purple drupelets',[x,.158+.014*rng(),z],[.32*rng(),5*rng(),rng()],
      m=>blackberry(m,.04),[.94,1.08,.98],.83+.36*rng())
    if(abs(i)<2 && j<2) h.stamp(basket,'Bramble · purple drupelets',
      [x+.022,.221,z+.04],[rng(),j,1],m=>blackberry(m,.04))
  }
  carve(basket,m=>{
    m.bead(ink,[0,.077,0],[.171,.08,.115],23,9)
    m.tube(knot,[[.071,.147,.104],[.097,.208,.163],[.224,.177,.223],[.281,.026,.235],
      [.413,.013,.265]],[.007,.006,.003],7,17)
    for (let i=0;i<4;++i) m.at([.214+i*.047,.151-.132*Math.min(1,i),.223+i*.012],
      [1.67,-.52+i*.77,.12*sin(i)],()=>blade(m,i%2?olive:leaf,.136,.056,-.016))
  })
}

export function bun(m: Workshop) {
  m.turn(crust,origin,[[0,.058],[.008,.083],[.025,.094],[.043,.096],[.068,.084],[.085,.066],[.093,.045],[.098,0]],34,.91)
  radial(17,(a,i)=>{
    const r=.071*(.19+.81*abs(sin(i*6.9)))
    m.bead(i%3?knot:ink,[r*sin(a),.097-5.7*r*r,r*cos(a)*.91],[.008,.006,.012],11,5)
  })
  m.tube(crumb,[[-.07,.064,.026],[-.034,.089,.018],[0,.098,.002],[.039,.088,-.018],
    [.063,.066,-.032]],[.002,.005,.001],6,17)
}

export function brownLoaf(m: Workshop) {
  m.turn(tone(crust,.81),origin,[[0,.161],[.018,.197],[.068,.211],[.095,.214],
    [.126,.199],[.148,.182],[.184,.141],[.205,.096],[.217,0]],42,.59)
  const rand=random(610)
  for(let i=0;i<96;++i) {
    const a=tau*rand(), r=.152*rand()
    const x=r*cos(a), z=.59*r*sin(a)
    m.bead(i%4 ? tone(crumb,.91) : burnt,[x,.216-1.66*r*r,z],[.003,.002,.006],7,4)
  }
  for(let i=-1;i<=1;++i) {
    const line=sequence<P>(21,j=>{
      const f=j*.1-1, x=i*.079+.035*f, z=f*.084
      return [x,.218-1.78*(x*x+2.94*z*z),z]
    })
    m.tube(tone(crumb,.81),line,[.001,.012,.003],8)
    m.tube(burnt,line.map(([x,y,z])=>[x+.009,y+.003,z]),[.002,.007,.001],6)
  }
}

export function morsel(m: Workshop) {
  m.at(origin,[.01,.14,.08],()=>{
    m.block(crumb,origin,[.087,.077,.063],.01,.012)
    m.block(crust,[.039,.001,0],[.019,.075,.065],.008,.011)
    const rand=random(93)
    for(let i=0;i<28;++i) {
      const k=i%2?1:-1
      m.bead(tone(crumb,.46+rand()*.64),[(rand()-.5)*.061,.037*k,(rand()-.5)*.041],
        [.005*rand()+.001,.002,.0019],8,4)
    }
  })
}

/** The washed turnips and long pink stems in the foreground of plate 55.
 * A bristling fan of roots grows out of the pale, fluted base. */
export function turnip(m: Workshop) {
  m.turn(milk,origin,[[-.169,.011],[-.116,.043],[-.094,.089],[-.055,.127],
    [.017,.146],[.064,.134],[.102,.09],[.115,.044],[.112,.01]],38,.96)
  for(let j=0;j<16;++j) {
    m.at(origin,[0,j*pi/8,0],()=>{
      m.tube(tone(birch,.84),[[0,-.136,.027],[.004,-.091,.092],[.018,-.041,.136],
        [.021,.028,.14],[.005,.102,.082],[0,.113,.035]],[.001,.003,.002,.0008],5,14)
      m.tube(burnt,[[0,-.107,.031],[0,-.161,.014],[.009*sin(j*7),-.197,.014*cos(j)]],
        [.0025,.0015,.0004],5,8)
    })
  }
  radial(5,(a,j)=>m.at([0,.111,0],[0,a,0],()=>{
    const l=.122+.061*sin(a)
    m.tube(j%2?cream:poppy,[[0,0,0],[0,.071,.006],[0,l,.061]],[.017,.009,.008],8,11)
    m.at([0,l,.061],[.79,0,.18*cos(a)],()=>blade(m, j%2 ? olive : leaf, .219,.077,.068))
  }))
}

function onion(m: Workshop) {
  m.turn(cane,origin,[[-.077,.015],[-.071,.045],[-.054,.069],[-.026,.08],[.024,.073],
    [.062,.046],[.079,.019],[.13,.012]],24)
  radial(9,(a,i)=>m.at(origin,[0,a,0],()=>{
    m.tube(i%2?oak:birch,[[0,.121,.011],[.009,.079,.017],[.016,.023,.071],
      [.003,-.023,.079],[0,-.071,.041]],[.002,.0026,.0014],5,12)
    m.rod(knot,[0,-.07,.01],[0,-.101,.024],.003,.0007)
  }))
}

export function braid(h: Home, rack: Group, x: number, y: number, z: number) {
  carve(rack,m=>{
    m.tube(cane,sequence<P>(34,i=>[x+.014*sin(i*2),y-i*.024,z+.023*cos(i)]),.023,9,0,false,.113)
    m.at([x,y+.034,z],[half,0,0],()=>m.hoop(knot,origin,.051,.008))
  })
  for(let j=0;j<11;++j){
    const a=j*2.4
    h.stamp(rack,'Pantry · strings of onions',[x+.072*sin(a),y-.147-j*.066,z+.07*cos(a)],
      [-.41*cos(a),a,.47*sin(a)],onion,[1,1,1],.81+.18*cos(j))
  }
}

export function herbs(h: Home, rack: Group, x: number, y: number, z: number, up=false) {
  function stem(m: Workshop) {
    m.tube(olive,[[0,0,0],[.019,.18,.043],[.033,.236,.076],[.004,.366,.142]],[.004,.003,.0018],6,16)
    for(let i=0;i<4;++i) m.at([.022,.13+.048*i,.034*i],[.54,0,i%2?.93:-.94],
      ()=>blade(m,i%2 ? leaf : olive,.084,.023,.019,2))
    m.at([.004,.368,.142],[-.61,.18,.27],()=>daisy(m,origin,.038))
  }
  for(let j=0;j<13;++j) {
    const a=j*tau/13, f=mix(.66,1.18,.5+.5*sin(13*j))
    h.stamp(rack,'Camomile · silver petals',[x+.023*sin(a),y,z+.024*cos(a)],
      [up ? .23*cos(j) : pi-.16*sin(j),a,.12*cos(a*3)],stem,[f,f,f],.81+.29*f)
  }
  carve(rack,m=>{
    for(let j=0;j<4;++j) m.hoop(j%2 ? poppy : cane,[x,y+(up?.04:-.04)+.007*j,z],.057,.005)
  })
}
