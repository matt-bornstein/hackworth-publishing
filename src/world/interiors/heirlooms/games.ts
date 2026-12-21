import { brass, bronze, ebony, gilt, ivory, mahogany, rosewood, satinwood, tone, type Paint } from '../../../furniture/finishes'
import { front, oval, pi, radial, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import { fabric, flat, velvet } from '../studio'
import { jade, oxblood, stand } from './bench'

const { sin, cos } = Math

function table(m: Workshop) {
  stand(m, .927, .761, .69, rosewood)
  m.face(velvet(0x285147), [0,.692,0], oval(.826,.666,.029))
  m.outline(gilt, [0,.693,0], oval(.832,.674,.033), .0028)
  for (const k of signs) for (const j of signs) {
    m.at([.403*k,.692,.321*j], [0,0,0], () => {
      radial(8, a => m.bead(brass, [.013*sin(a),0,.013*cos(a)], .004, 7))
    })
  }
}

const men = ['rook','knight','bishop','queen','king','bishop','knight','rook']

function chessman(m: Workshop, p: P, kind: string, finish: Paint, facing: number) {
  const pawn = kind === 'pawn', length = pawn ? .03 : kind === 'king' || kind === 'queen' ? .058 : .043
  m.at(p, [0,facing,0], () => {
    m.turn(finish,[0,0,0],[[0,.022],[.005,.023],[.008,.022],[.01,.018],[.013,.019],
      [.016,.015],[.022,.011],[length-.003,.008],[length,.013],[length+.004,.013]],16)
    m.hoop(finish, [0,.012,0], .018, .0016, 16, 5)
    m.at([0,length+.003,0],[0,0,0],()=>{
      switch (kind) {
        case 'rook':
          m.disc(finish, [0,.008,0], .016,.014,16)
          radial(5,a=>m.at([.013*sin(a),.018,.013*cos(a)], [0,a,0], () =>
            m.block(finish,[0,0,0],[.009,.009,.006],.0007)))
          break
        case 'knight':
          m.tube(finish, [[0,0,0],[-.005,.015,0],[0,.027,0],[.018,.021,0]], [.013,.009,.011,.006], 10, 9)
          m.bead(finish,[.018,.02,0],.006,9)
          m.rod(finish,[-.003,.024,0],[-.006,.038,0],.004,.0004)
          break
        case 'king':
          m.turn(finish,[0,0,0],[[0,.008],[.012,.014],[.016,.011],[.021,.006]],14)
          m.block(finish,[0,.027,0],[.004,.019,.004])
          m.block(finish,[0,.03,0],[.016,.005,.004])
          break
        case 'queen':
          m.turn(finish,[0,0,0],[[0,.009],[.012,.016],[.018,.013],[.023,.006]],16)
          radial(8,a=>m.bead(finish,[.014*sin(a),.017,.014*cos(a)],.0032,6))
          m.bead(finish,[0,.024,0],.005)
          break
        default:
          m.bead(finish,[0,.013,0],[.012,pawn ? .012 : .017,.012],14,8)
          if(!pawn) m.bead(finish,[0,.032,0],.004)
      }
    })
  })
}

export function chess(m: Workshop) {
  table(m)
  m.block(mahogany, [0,.709,0], [.623,.031,.623],.004,.012)
  m.outline(brass,[0,.725,0],oval(.595,.595,.012),.003)
  // The position after the first exchanges of the Queen's Gambit.
  for(let i=0;i<8;i++) for(let j=0;j<8;j++) {
    const x=(i-3.5)*.071, z=(j-3.5)*.071
    m.face((i+j)%2 ? satinwood : jade,[x,.726,z],oval(.0707,.0707,0))
    if(j===0 || j===7) chessman(m,[x,.728,z],men[i],j===0 ? ebony : ivory,j===0 ? .68 : -2.29)
    if(j===1 && i!==3) chessman(m,[x,.728,z],'pawn',ebony,0)
    if(j===6 && i!==2 && i!==3) chessman(m,[x,.728,z],'pawn',ivory,0)
  }
  chessman(m,[-.036,.728,.036],'pawn',ivory,0)
  chessman(m,[-.107,.728,.033],'pawn',ebony,0)
  chessman(m,[.363,.693,-.224],'pawn',ivory,0)
}

function card(m: Workshop, p: P, a: number, red: boolean, reverse=false) {
  m.at(p,[0,a,0],()=>{
    m.block(ivory,[0,0,0],[.066,.001,.09],.0003,.003)
    const ink=red ? oxblood : ebony
    if(reverse) {
      m.face(oxblood,[0,.0007,0],oval(.057,.082,.002))
      for(let j=-2;j<=2;j++) m.outline(gilt,[0,.001,.012*j],oval(.041,.008,.002),.0007)
      return
    }
    for(let i=-1;i<=1;i++) for(const k of signs) {
      const x=.014*k, z=.022*i
      if(red) m.face(ink,[x,.0007,z],[[0,.009],[-.006,0],[0,-.009],[.006,0]])
      else {
        for(let h=0;h<3;h++) m.disc(ink,[x+.004*sin(h*2.094),.0007,z-.004*cos(h*2.094)],.004,.0003,10)
        m.block(ink,[x,.0008,z+.005],[.002,.0002,.009])
      }
    }
  })
}

export function bridge(m: Workshop) {
  table(m)
  const red=flat(0xb3342c), navy=flat(0x39465f)
  radial(4, a=>m.at([0,.693,0],[0,a+.073,0],()=>{
    for(let j=-2;j<=2;j++) card(m,[.031*j,.002+.0011*j,.246+.006*j*j],-.123*j,a>pi/2,a>0)
    card(m,[.018,.005+.002*a,.057],.127*sin(a),a>2)
    for(let j=0;j<9;j++) {
      const x=.147+.042*(j%3), z=.171+.021*(j%3), y=.003+.005*Math.floor(j/3)
      const p=[red,navy,ivory][j%3]
      m.disc(p,[x,y,z],.018,.005,18)
      m.hoop(tone(p,.56),[x,y+.003,z],.013,.001,16,4)
    }
  }))
  m.block(ivory,[-.341,.708,.074],[.073,.031,.098],.003)
  card(m,[-.341,.726,.074],.018,true,true)
  // Brass lorgnette folded against the baize, a little past the dealer.
  m.at([.287,.697,.054],[0,.473,0],()=>{
    for(const k of signs) m.hoop(gilt,[k*.035,0,0],.03,.002,26)
    m.rod(brass,[-.009,0,0],[.009,0,0],.002)
    m.rod(ebony,[.062,0,0],[.104,0,.134],.004,.009)
  })
}

export function mahjong(m: Workshop) {
  table(m)
  const tile=(n:number,face:boolean)=>{
    m.block(jade,[0,.007,0],[.028,.013,.038],.002)
    m.block(ivory,[0,.014,0],[.028,.01,.037],.002)
    if(!face) return
    for(let i=0;i<n;i++) {
      const a=n===1 ? 0 : 2*pi*i/n
      m.disc(i%2 ? oxblood : jade,[.007*sin(a),.0196,.01*cos(a)],.0034,.001,8)
    }
  }
  radial(4,a=>m.at([0,.693,0],[0,a,0],()=>{
    m.block(rosewood,[0,.011,.254],[.439,.019,.051],.003)
    m.block(brass,[0,.019,.234],[.431,.014,.005])
    for(let i=-6;i<=6;i++) {
      m.at([i*.031,.038,.252],[1.02,0,0],()=>tile((13+i)%6+1,true))
      if(i>4)continue
      m.at([i*.031+.031,.001,.159],[0,0,0],()=>tile(0,false))
      m.at([i*.031+.031,.02,.159],[0,0,0],()=>tile(0,false))
    }
  }))
  for(let i=0;i<12;i++) m.at([.039*(i%4-1.5),.694,.049*(Math.floor(i/4)-1)],[0,.124*cos(i),0],()=>tile(1+i%6,true))
}

/** Snapped wood, gut crosses bounded by the actual oval and a leather grip. */
function racket(m: Workshop) {
  m.at([0,.469,0],front,()=>{
    m.outline(satinwood,[0,0,0],sequence(54,i=>[.125*sin(i*pi/27),.168*cos(i*pi/27)]),.011,10)
    m.outline(oxblood,[0,.008,0],sequence(54,i=>[.125*sin(i*pi/27),.168*cos(i*pi/27)]),.002,6)
    const gut=fabric(0xe2c99b)
    for(let i=-8;i<=8;i++) {
      const u=i/9,v=Math.sqrt(1-u*u)
      m.rod(gut,[.125*u,0,-.168*v],[.125*u,0,.168*v],.0009,.0009,4)
      m.rod(gut,[-.125*v,.001,.168*u],[.125*v,.001,.168*u],.0009,.0009,4)
    }
    for(const k of signs) m.tube(satinwood,[[.117*k,0,.068],[k*.091,0,.132],[.012*k,0,.246],
      [.008*k,0,.409]],.011,8,16)
    m.rod(rosewood,[0,0,.319],[0,0,.472],.021,.023,14)
    for(let j=0;j<9;j++) m.at([0,0,.336+.016*j],front,()=>m.hoop(bronze,[0,0,0],.022,.0018,16))
  })
}

export function racquets(m: Workshop) {
  for(const k of signs) m.at([k*.164,.012,.037],[.079,0,-.171*k],()=>racket(m))
  m.block(mahogany,[0,.031,0],[.779,.057,.301],.012,.051)
  for (const x of [-.326,0,.326]) m.block(mahogany,[x,.168,-.077],[.036,.293,.036],.005)
  m.rod(brass,[-.373,.299,0],[.373,.299,0],.016)
  for (const k of signs) {
    m.bead(ivory,[k*.049,.092,.067],.034,18,9)
    m.at([k*.049,.092,.067],[0,.2,-.427*k],()=>m.hoop(bronze,[0,0,0],.034,.0018))
  }
}
