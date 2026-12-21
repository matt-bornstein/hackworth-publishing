import { tone } from '../../../furniture/finishes'
import { oval, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { bolt } from '../../../world/boroughs/relief'
import { half, random } from '../../../world/workshop'
import { ash, board, brass, bronze, china, flax, indigo, iron, nail, oak, scarlet,
  shale, string, whipping, zero, type Lodge } from './atelier'
import { cut } from './bark'
import { basket, bent, pillow, stocking } from './textiles'

const { cos,sin } = Math

function stool(m: Detail) {
  m.turn(ash,zero,[[.286,.154],[.29,.204],[.316,.22],[.329,.219],[.336,.196]],45)
  m.hoop(bronze,[0,.31,0],.219,.0028,46,7)
  radial(3,a=>m.at(zero,[0,a,0],()=>{
    m.at([0,0,.172],[-.19,0,0],()=>{
      m.turn(oak,zero,[[0,.025],[.011,.029],[.017,.022],[.031,.017],
        [.061,.018],[.084,.025],[.105,.023],[.124,.014],[.191,.018],
        [.223,.026],[.241,.031],[.251,.026],[.289,.032],[.311,.029]],19)
      m.hoop(brass,[0,.256,0],.027,.003)
      whipping(m,[0,.096,0],.025,.0035,7)
    })
    m.rod(ash,[0,.093,.15],[.131,.093,-.076],.014,.014,11)
  }))
  m.turn(indigo,zero,[[.326,.165],[.335,.193],[.346,.195],[.36,.154],[.37,.06]],43)
  m.hoop(flax,[0,.344,0],.193,.0039,54,6)
  radial(29,a=>m.at(zero,[0,a,0],()=>{
    m.rod(flax,[-.006,.353,.176],[.006,.353,.176],.0015)
  }))
}

function spool(m: Detail, at: P, index: number) {
  m.at(at,zero,()=>{
    m.turn(ash,zero,[[0,.026],[.008,.027],[.011,.014],[.052,.014],[.055,.027],[.062,.026]],18)
    const dye=[indigo,scarlet,flax,string][index]
    m.turn(dye,zero,[[.009,.019],[.015,.021],[.034,.022],[.053,.019]],21)
    m.tube(tone(dye,1.14),sequence(183,j=>{
      const a=tau*j/14
      return [.022*sin(a),.012+.038*j/182,.021*cos(a)]
    }),.0014,5)
    m.disc(tone(oak,.41),[0,.062,0],.006,.001)
  })
}

function workbasket(m: Detail) {
  basket(m,.478,.467,.354,101)
  // A shallow second tray above the tangled stockings. Leave its right
  // side free for the patch which the performer returns to the basket.
  m.at([-.161,.397,0],[0,.063,.056],()=>{
    m.block(ash,zero,[.119,.024,.31],.009,.032)
    for(let i=0;i<4;i++) spool(m,[-.014,.012,.081-i*.054],i)
    m.bead(scarlet,[0,.052,.123],[.048,.035,.035],24,12)
    for(let i=0;i<12;i++) {
      const a=tau*i/12, tip: P=[.046*cos(a),.113-.013*cos(i*9),.123+.037*sin(a)]
      m.rod(brass,[.017*cos(a),.074,.123+.013*sin(a)],tip,.00085)
      m.bead(i%2?china:indigo,tip,.0034)
    }
  })
  const rand = random(710)
  for (let i=0;i<8;i++) {
    const x = -.119+.077*(i%4), z=(i<4?-.087:.081)
    // Heel uppermost, so the hole reads even at a standing observer's eye.
    m.at([x,.478+rand()*.062,z],[.13,.27*i,Math.PI-.29+rand()*.5],
      ()=>stocking(m,[flax,scarlet,indigo][i%3],.76+.12*rand()))
  }
  for(const k of signs) {
    bent(m,ash,[0,.321,k*.175],[[-.147,0],[-.088,.094],[.092,.094],[.147,0]],.008)
    for(const j of signs) m.bead(bronze,[.147*j,.321,k*.175],.011)
  }
  // A runaway skein and the thread that still connects it to the work.
  m.tube(scarlet,[[.153,.416,.134],[.221,.399,.124],[.25,.246,.111],
    [.251,.048,.076],[.267,.026,.056]],.002,6,21)
  m.bead(scarlet,[.251,.046,.038],.045,22,13)
  for(let i=0;i<18;i++) m.at([.251,.046,.038],[i*.07,i*.72,.36],()=>m.hoop(scarlet,zero,.045,.0021))
}

function school(m: Detail) {
  m.block(board,[0,.729,0],[.964,.082,.563],.014,.028)
  m.block(ash,[0,.686,0],[.85,.052,.416],.009)
  m.block(oak,[0,.22,0],[.868,.036,.41],.009)
  for(const k of signs) for(const j of signs) {
    m.turn(ash,[k*.396,0,j*.199],[[0,.037],[.019,.045],[.044,.046],[.068,.036],
      [.128,.028],[.217,.034],[.266,.038],[.414,.028],[.63,.046],[.72,.047]],17)
    nail(m,[k*.396,.768,j*.199],.011)
  }
  function slate(at:P, turn:P, crosses:number) {
    m.at(at,turn,()=>{
      m.block(tone(shale,.64),zero,[.272,.014,.19],.004,.01)
      m.outline(ash,zero,oval(.273,.193,.017),.0088,11)
      m.outline(tone(oak,.59),[0,.006,0],oval(.25,.17,.012),.0021)
      for (let i=0;i<crosses;i++) for (const sign of signs) {
        const x = -.099+(i%5)*.037, z = -.043+.044*Math.floor(i/5)
        m.rod(flax,[x-.009,.008,z-.013*sign],[x+.008,.008,z+.009*sign],.0013,.0011)
      }
      m.outline(bronze,zero,oval(.282,.201,.019),.0038)
    })
  }
  for(let i=0;i<5;i++) slate([-.209,.785+.018*i,.051],[0,.07*sin(4*i),0],0)
  slate([.186,.784,.029],[0,-.18,0],7)
  m.block(oak,[0,.908,-.234],[.904,.247,.041],.008)
  slate([-.087,.882,-.176],[1.26,0,.01],9)
  for(let i=-2;i<=2;i++) {
    m.at([i*.052+.194,.779,.196],[0,.2*sin(17*i),0],()=>{
      m.rod(china,[-.018,0,0],[.016,0,0],.006,.005,11)
    })
  }
  for(let i=0;i<6;i++) {
    m.at([-.192,.257+.038*i,0],[0,.14*sin(i*4),0],()=>{
      m.block(tone(ash,.64+.057*i),zero,[.323,.037,.237],.009)
      m.rod(flax,[-.151,0,.113],[.151,0,.113],.004)
    })
  }
  // A bundle of narrow split-stone blanks for newly arrived pupils.
  for(let i=0;i<7;i++) m.at([.169+.023*i,.38,0],[0,0,.076],()=>{
    m.block(tone(shale,.72+.13*sin(47*i)),zero,[.022,.305,.226],.003)
  })
  m.tube(string,[[.154,.389,-.115],[.147,.375,.112],[.212,.378,.126],
    [.308,.382,.119],[.312,.38,-.11]],.005,8,23)
}

function bench(m: Detail) {
  m.block(oak,[0,.307,0],[.617,.06,.403],.008,.036)
  for(const k of signs) for(const j of signs) {
    const x = .244*k, z=.146*j
    m.tube(ash,[[x,0,z],[x*.93,.146,z*.73],[x,.311,z]],[.025,.019,.026],14,15)
    m.rod(iron,[x,.035,z],[0,.307,0],.008)
    m.at([x,0,z],zero,()=>whipping(m,[0,.046,0],.026,.0034,4))
    cut(m,[x,.338,z],.022,k+j)
  }
  pillow(m,indigo,[0,.35,0],[.579,.062,.377],24,scarlet)
  for(const i of signs) {
    m.tube(oak,[[i*.25,.298,-.171],[i*.28,.494,-.192],[i*.272,.619,-.209]],.023,12,12)
    bolt(m,brass,[i*.26,.294,.205],.007)
  }
  m.block(ash,[0,.564,-.204],[.562,.096,.034],.01)
}

export function chores(lodge: Lodge) {
  lodge.piece('Wendy’s sewing stool',[-2.91,0,.46],0,stool,.441,.441)
  lodge.piece('All the heels out',[-3.04,0,1.05],0,workbasket,.57,.482)
  lodge.piece('The examination · chalk and crosses',[-4.08,0,2.54],half,school,.964,.563)
  // Wendy perches on the forward half, leaving the dance lane clear.
  lodge.piece('One seat at the extreme end',[3.95,0,3.05],-half,bench,.617,.42)
}
