import { Vector3, type Matrix4 } from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { front, pi, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import { Growth, leaves, plant, radial as offset, spiral } from '../../../world/botany/growth'
import { leaf } from '../../../world/botany/lamina'
import type { Stage } from '../../../world/stage'
import { contact, half, random } from '../../../world/workshop'
import { ash, brass, chalk, draw, frame, granite, impressions, iron, lake, oak, origin, sage, sepia } from '../wood/ink'

const { sin, cos } = Math
const slate = paint('alabaster',0x687783), straw = paint('batiste',0xd6a05f)
const fruit = paint('satin',0xe7994a)

/** Fan-trained pears against the west wall. Each fruit has a bent stalk,
 * a warm cheek and the dry star of the blossom still at the broad end. */
function pears(s: Stage) {
  const rand=random(655)
  const branches=new Growth(p=>.023*Math.max(0,p.x+20.31)), ripe:Matrix4[]=[]
  for (const z of [-9.5,.8,10.3,18.3]) {
    s.block(-20.37,z,.79,4.78)
    draw(s.fixed,'Pear wires and stakes',m=>{
      for (const k of signs) m.block(oak,[2.191*k,1.258,0],[.094,2.52,.11],.009)
      for (let j=0; j<5; j++) {
        const y=.67+j*.401
        m.rod(iron,[-2.21,y,.061],[2.21,y,.061],.006)
        for (const k of signs) m.bead(brass,[2.183*k,y,.068],.019)
      }
    },[-20.65,0,z],half)
    const point=(y:number,d=0,x=0)=>new Vector3(-20.34+.034*sin(6*y)+x,y,z+d)
    const trunk=sequence(30,j=>point(j*.084))
    branches.sweep(trunk,sequence(30,j=>.099-.0032*j),13,0x765339)
    for (let j=0;j<5;j++) for (const k of signs) {
      const y=.64+j*.405
      const limb=(t:number)=>point(y-.21*(1-t)**12+.157*t**6+.018*sin(t*17),k*2.21*t,.069*sin(t*12))
      branches.sweep(sequence(24,i=>limb(i/23)),sequence(24,i=>.037-.00143*i),9,0x795332)
      for (let i=0;i<18;i++) {
        const fork=limb((i+.5)/18)
        const tip=fork.clone().add(offset(1.28+cos(i*4),.12+.1*rand(),.11+.29*rand()))
        branches.sweep([fork,tip],[.009,.003],6,0x887745)
        for (let n=0;n<7;n++) {
          const a=i+spiral*n
          leaf(branches,'rose',tip.clone().lerp(fork,n*.123),offset(a,.162,.034+.09*sin(a*3)),
            .049+.027*rand(),n%3 ? 0x658050 : 0x91ab69,a)
        }
        if (rand()<.29) ripe.push(frame(tip.toArray(),[.21*sin(i),i,.13*cos(i)],.77+.39*rand()))
      }
    }
  }
  plant(s.fixed,branches.finish('Pears · tied fans and fruit spurs'),leaves())
  impressions(s.fixed,'Pears · honey cheeks',m=>{
    m.tube(oak,[[0,0,0],[.022,-.031,.014],[0,-.083,0]],.006,7,9)
    m.patch(fruit,24,19,(u,v)=>{
      const a=tau*u, r=.085*(1.23-.7*v)*sin(pi*v)**.61+.002
      return [r*cos(a),-.266+.192*v,r*sin(a),.67+.37*v+.17*sin(a+v)]
    },true,true)
    radial(5,a=>m.rod(sepia,[0,-.266,0],[.017*sin(a),-.273,.017*cos(a)],.004,.001))
  },ripe)
}

function beeHouse(s:Stage) {
  const x=14.4,z=14.09
  s.block(x,z,3.7,1.68)
  draw(s.fixed,'The bee bole · slate shelter',m=>{
    for (const k of signs) {
      for (const j of signs) {
        m.block(granite,[k*1.524,.247,j*.582],[.297,.494,.286],.03)
        m.block(chalk,[k*1.524,.482,j*.582],[.349,.092,.335],.018)
        m.block(sage,[k*1.524,1.44,j*.582],[.162,1.861,.145],.019)
        m.beam(sage,[k*1.524,1.72,j*.582],[k*1.036,2.317,j*.582],.071,.083,.01)
      }
      m.block(sage,[0,2.31,k*.582],[3.48,.162,.174],.017)
      m.at([0,2.554,k*.488],[k*.489,0,0],()=>{
        m.block(oak,origin,[3.81,.087,1.142],.016)
        for (let j=0;j<4;j++) for (let i=0;i<12;i++)
          m.block(tone(slate,.84+.28*cos(4*i+7*j)),[(i-5.5)*.322,.066-.011*j,(j-1.5)*.277*k],[.317,.046,.325],.008)
      })
    }
    m.block(chalk,[0,.583,0],[3.6,.144,1.651],.021)
    m.rod(lake,[-1.966,2.89,0],[1.966,2.89,0],.078,.078,26)
    for (let i=0;i<18;i++) m.block(ash,[(i-8.5)*.186,1.458,-.607],[.164,1.681,.067],.009)
  },[x,0,z],pi)
  // The coiled rope is a continuous helix. A raised perch and a black
  // oval opening sit on its first two coils.
  impressions(s.fixed,'Straw skeps',m=>{
    const r=(v:number)=>.399*Math.sqrt(1-.93*v**3)
    m.turn(straw,origin,sequence(22,j=>[j*.05,r(j/21)-.019]),45)
    m.tube(straw,sequence(1073,j=>{
      const t=j/1072,a=20*tau*t
      return [r(t)*sin(a),.027+t*1.017,r(t)*cos(a)]
    }),.029,9)
    radial(19,a=>m.tube(oak,sequence(49,i=>{
      const t=i/48
      return [(r(t)+.027)*sin(a),.033+t,(r(t)+.027)*cos(a)]
    }),.006,5))
    m.tube(ash,[[-.068,1.018,0],[0,1.197,0],[.068,1.018,0]],.017,9,17)
    m.bead(sepia,[0,.171,.42],[.094,.069,.018],18,9)
    m.block(ash,[0,.111,.467],[.278,.041,.176],.008)
  },[-1,0,1].map(i=>frame([x+i,.655,z],pi,.93+.09*cos(i*4))))
  const wing=paint('glass',0xffedc2)
  const bees=sequence(11,i=>draw(s.live,`Honeybee ${i+1}`,m=>{
    m.bead(sepia,origin,[.023,.025,.051],12,8)
    for (let k=0;k<3;k++) m.at([0,0,k*.021-.027],front,()=>m.hoop(brass,origin,.022,.005,15))
    for (const k of signs) m.bead(wing,[k*.037,.025,-.013],[.037,.009,.03],10,6)
  }))
  s.ticks.push(t=>bees.forEach((bee,i)=>{
    const a=t*(.86+.021*i)+i*1.55
    bee.position.set(x+i%3-1+.46*sin(2*a),1.12+.42*sin(a*4+i),z-1.443+.72*cos(a))
    bee.rotation.set(.19*sin(4*a),Math.atan2(.92*cos(2*a),-.72*sin(a)),.29*cos(16*a))
  }))
}

function seat(s: Stage, x:number,z:number,yaw:number) {
  s.block(x,z,3.31,1.02)
  const bench = draw(s.fixed,'The apple pickers’ bench',m=>{
    for (const k of signs) {
      const a=1.37*k
      m.beam(oak,[a,.041,-.359],[a,1.662,-.518],.138,.128,.017)
      m.beam(oak,[a,.041,.39],[a,1.121,.303],.129,.121,.018)
      m.beam(oak,[a,.67,.449],[a,.67,-.457],.133,.123,.016)
      m.beam(sage,[a,1.111,-.478],[a,1.111,.437],.136,.085,.018)
      for (const j of signs) {
        m.block(granite,[a,.058,j*.38],[.237,.117,.223],.016)
        m.beam(oak,[a,.245,j*.345],[a-k*.427,.665,j*.345],.06,.072,.009)
      }
    }
    for (let i=0; i<7; i++) {
      const z=i*.127-.376
      m.block(tone(ash,.87+.12*sin(i)),[0,.768,z],[3.18,.08,.121],.013)
      for (const k of signs) m.bead(iron,[1.37*k,.809,z],[.014,.004,.014],11,5)
    }
    for (let i=-8;i<=8;i++) {
      const y=1.356+.174*cos(i*.217)
      m.beam(sage,[i*.143,.786,-.363],[i*.143,y,-.456],.107,.057,.008)
    }
    m.tube(ash,sequence(23,j=>[(j-11)*.138,1.426+.15*cos((j-11)*.24),-.449]),.069,15)
  },[x,0,z],yaw)
  contact(bench,0,0,0,4.7,1.77)
}

function orchardCottage(s: Stage, at: P, yaw:number, roof:number, shutters:boolean) {
  const terracotta=paint('alabaster',0xa75940), pane=paint(s.light==='dusk'?'filament':'satin',s.light==='dusk'?0xffdc81:0x6c8988)
  const tileshade=paint('alabaster',roof)
  const villa=draw(s.fixed,'Beyond the wall · the farmhouse',m=>{
    m.block(chalk,[0,3,0],[11,9,6.9],.066)
    for(const k of signs) {
      m.at([0,8.608,1.87*k],[k*.57,0,0],()=>{
        m.block(tileshade,origin,[11.82,.22,4.69],.04)
      })
      m.patch(chalk,1,1,(u,v)=>[5.462*k,7.141+2.66*v,(u-.5)*7.055*(1-v)],false,k===1)
      m.block(terracotta,[k*4.105,9.32,0],[.981,3.842,1.089],.031)
      m.block(oak,[k*4.105,11.202,0],[1.285,.27,1.348],.057)
      for (const j of signs) m.turn(terracotta,[k*4.105,11.282,j*.324],
        [[0,.231],[.109,.253],[.152,.208],[.794,.179],[.82,.239],[.934,.229]],14)
      m.rod(lake,[-5.915,7.325,3.807*k],[5.915,7.325,3.807*k],.119,.119,12)
      m.tube(lake,[[5.253*k,7.32,3.804],[5.263*k,7.103,3.522],[5.263*k,.33,3.522]],.084)
      for (let i=0;i<18;i++) {
        m.block(granite,[k*5.387,.229+i*.405,3.329],[i%2 ? .357 : .61,.384,.438],.031)
      }
    }
    m.rod(terracotta,[-6.01,10.01,0],[6.01,10.01,0],.144,.144,16)
    for (let i=-2;i<=2;i++) for(const y of [2.513,5.812]) {
      const x=i*2.26
      if (i===0 && y<4) {
        m.block(lake,[0,2.097,3.494],[1.69,4.23,.318],.021)
        for (const k of signs) {
          m.block(chalk,[k*.971,2.19,3.636],[.221,4.433,.4],.016)
          for (const h of [1.54,3.18]) m.block(sage,[.375*k,h,3.681],[.637,1.253,.077],.033)
        }
        m.block(granite,[0,4.316,3.816],[2.661,.24,1.12],.037)
        continue
      }
      m.block(ash,[x,y,3.54],[1.336,2.174,.246],.026)
      m.block(pane,[x,y,3.674],[1.149,2.092,.045])
      m.block(granite,[x,y-1.116,3.618],[1.521,.18,.511],.02)
      m.block(terracotta,[x,y+1.14,3.489],[1.47,.197,.243],.03)
      if (shutters) for (const k of signs) {
        m.block(sage,[x+k*.889,y,3.521],[.393,2.144,.115],.01)
        for (let j=-6;j<=6;j++) m.block(lake,[x+k*.889,y+j*.147,3.606],[.337,.068,.082])
      }
      for(const k of [-1,0,1]) {
        m.block(chalk,[x,y+.494*k,3.737],[1.208,.058,.089])
        m.block(chalk,[x+.567*k,y,3.722],[.049,2.1,.083])
      }
    }
  },at,yaw)
  if (!shutters) {
    for (const x of [-2.26,2.26]) draw(villa,'Gabled casement',m=>{
      m.block(chalk,[0,0,0],[1.78,1.91,1.833])
      m.block(pane,[0,0,.963],[1.362,1.46,.16])
      for (const side of signs) {
        m.beam(tileshade,[1.128*side,.779,.25],[0,1.662,.25],.163,2.069)
        m.block(ash,[0,side*.391,1.078],[1.366,.057,.064])
      }
      m.patch(chalk,1,1,(u,v)=>[(u-.5)*1.81*(1-v),.941+.701*v,.922])
      m.block(chalk,[0,0,1.078],[.088,1.523,.073])
    },[x,8.371,2.411])
  }
  const tiles:Matrix4[]=[]
  for(const k of signs) for(let j=0;j<14;j++) for(let i=0;i<26;i++) {
    const f=(j-6.5)*.343
    tiles.push(frame([(i-12.5)*.448,8.747-.535*f,k*(1.898+.846*f)],[.517*k,0,0]))
  }
  impressions(villa,'Slates on the farmhouse',m=>m.block(tileshade,origin,[.445,.059,.403],.01),tiles)
}

export function orchard(s: Stage) {
  pears(s)
  beeHouse(s)
  seat(s,-11.25,-17.3,0)
  seat(s,9.68,19.815,pi)
  orchardCottage(s,[-1,.65,-29],-.33,0x828493,false)
  orchardCottage(s,[26,.52,14],-1.45,0x9c5753,true)
  orchardCottage(s,[-31,1.51,-5],1.732,0x55847b,true)
}
