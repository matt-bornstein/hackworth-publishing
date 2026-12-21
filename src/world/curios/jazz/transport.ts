import {
  O, brass, bronze, cherry, china, coal, cos, ebony, gilt, glass, ink, ivory, jade,
  marigold, oval, pi, radial, ring, rosewood, sequence, signs, silver, sin, tone,
  type P, type Paint, type Workshop,
} from './clockwork'
import { wheel } from './contraptions'

/** Side elevation, heading to the right. Deliberately little tin toys,
 * right down to the bent fenders, rolled edges and steering spokes. */
export function roadster(m: Workshop, body: Paint, leather = cherry) {
  m.block(ebony,[0,8,0],[51,3,17],.58,1.7)
  m.block(body,[-8,12,0],[32,7.5,18],1.21,3.4)
  m.block(body,[13,15,0],[19,13,15.3],2.18,2.2)
  m.block(leather,[-9,16,0],[11,3.3,15],1.16)
  m.at([-15,19,0],[0,0,.224],()=>m.block(leather,O,[3.93,10,17],1.37))
  for(const k of signs) {
    for(const x of [-16,16]) {
      m.at([x,7,k*10.61],[0,k===1?0:pi,0],()=>wheel(m,O,7,body))
      m.tube(body,sequence(27,i=>[x+8.2*cos(pi*i/26),7+8.1*sin(pi*i/26),k*10.33]),1.039,9)
      m.tube(silver,sequence(27,i=>[x+8.3*cos(pi*i/26),7+8.3*sin(pi*i/26),k*11.27]),.323,6)
    }
    m.block(body,[0,6,k*10.46],[17,1.11,4.4],.331)
    m.block(brass,[-8,13,k*9.16],[3,.643,.551],.23)
    for(let i=0;i<7;i++) m.at([9+i*1.69,18,k*7.673],[0,0,-.198],()=>{
      m.block(bronze,O,[.577,4,.377],.157)
    })
    m.rod(brass,[4,17,k*8],[1,29,k*8],.513)
    m.at([22,16.5,k*8],[0,0,-pi/2],()=>{
      m.turn(brass,O,[[-2,1],[.5,3.089],[2,3.089],[3,2.69]],20)
      m.bead(china,[0,3,0],[2.44,.718,2.44],16,8)
      m.hoop(silver,[0,2.93,0],2.787,.358)
    })
  }
  m.at([2.31,24,0],[0,0,.242],()=>m.block(glass,O,[.43,9,15.9]))
  m.rod(gilt,[1,29,8],[1,29,-8],.56)
  m.block(brass,[22.5,15,0],[2.4,13,11.2],.9)
  for(let i=-5;i<=5;i++) m.block(coal,[23.77,15,.847*i],[.44,10.4,.47],.158)
  m.block(silver,[25,7,0],[2,2,22],.567)
  m.rod(bronze,[4,14,4],[-1,22,4],.664)
  m.at([-1,22,4],[0,0,.71],()=>{
    m.hoop(rosewood,O,4.267,.491)
    radial(3,a=>m.rod(silver,O,[4.25*sin(a),0,4.25*cos(a)],.29))
  })
}

/** Wood-and-brass railway toy with a lantern in front of the smokebox. */
export function locomotive(m: Workshop, paint = jade) {
  m.block(ebony,[0,7,0],[47,3,14],.63)
  m.at([7,16,0],[0,0,-pi/2],()=>{
    m.disc(paint,O,7.29,28,32)
    for(const y of [-11,-7,3,10,14]) m.hoop(brass,[0,y,0],7.24,.632,29,7)
    m.disc(coal,[0,14,0],6.67,1.61,26)
    m.disc(bronze,[0,15,0],3.6,2)
    m.bead(marigold,[0,16,0],[2.95,1.3,2.95],18,9)
  })
  m.turn(ebony,[14,21,0],[[0,3],[5,3],[9,5],[10,5],[10,4],[7,3]],27)
  m.hoop(gilt,[14,30,0],4.965,.47)
  m.bead(brass,[0,23,0],[4,4.29,4],20,9)
  m.block(paint,[-14,13,0],[16,10,15],.879)
  m.block(paint,[-14,26,0],[19,2.33,20],.769)
  for(const k of signs) {
    for(const j of signs) m.block(rosewood,[-14+6*j,21,6*k],[2,9,2],.257)
    for(const x of [-15,-2,13]) m.at([x,6,8.1*k],[0,k<0?pi:0,0],()=>wheel(m,O,6,cherry,true))
    m.rod(brass,[-16,5,k*10.18],[14,5,k*10.18],.539)
    m.rod(brass,[-24,7,k*7],[24,7,k*7],.611)
  }
}

/** A spoon-bowed hull, longitudinal planking, a boot stripe and rub rail. */
export function hull(m: Workshop, paint = ink) {
  const beam = (w: number, d: number) => ring(w,44).map(([x,z]):[number,number] =>
    [x,z*d/w*(1-.16*x/w-.24*(x/w)**2)])
  m.mould(paint,O,[[0,beam(18,6)],[1.5,beam(21,7)],[6,beam(27,9.5)],[10,beam(30,11)],[12,beam(30.6,11)]])
  m.outline(rosewood,[0,12,0],beam(30.6,11),.822,9)
  m.outline(china,[0,10,0],beam(30,11),.489,8)
  m.outline(cherry,[0,2,0],beam(21.9,7.34),.621)
  m.face(rosewood,[0,12.047,0],beam(30,10.8))
  for(let i=-4;i<=4;i++) {
    const z=i*1.948, x=Math.sqrt(1-(z/11)**2)*26
    m.rod(tone(rosewood,1.49),[-x,12.09,z],[x-2,12.09,z],.106)
  }
  for(const k of signs) for(let i=-2;i<=2;i++){
    const x=i*8, z=10.59*(1-.16*x/30-.24*(x/30)**2)*Math.sqrt(1-(x/30)**2)
    m.at([x,8,k*z],[pi/2*k,x*.017*k,0],()=>{
      m.disc(ebony,O,1.298,.738,20)
      m.hoop(gilt,[0,.4,0],1.396,.341)
    })
  }
}

export function sail(m: Workshop,p: P,w: number,h: number,color = ivory) {
  m.at(p,O,()=>{
    m.rod(brass,O,[w,0,0],.563)
    for(const k of signs) m.patch(color,16,12,(u,v)=>{
      const x=w*u*(1-v)
      return [x,h*v,Math.abs(w)*.194*sin(pi*u)*(1-v)+k*.071,.846+.147*sin(u*pi)]
    },false,k*w<0)
    m.rod(rosewood,[w,0,0],[0,h,0],.169)
    for(let i=1;i<4;i++) {
      const v=i/4
      m.tube(tone(color,.661),sequence(17,j=>[w*j/16*(1-v),h*v,Math.abs(w)*.194*sin(pi*j/16)*(1-v)+.079]),.126)
    }
  })
}

/** Flared bell of a brass instrument or gramophone. Throat at the origin,
 * bell in +Y, height 1.7r. */
export function horn(m: Workshop,p: P,r: number,metal = brass) {
  m.at(p,O,()=>{
    m.turn(metal,O,[[0,.181*r],[.571*r,.221*r],[r,.309*r],[1.236*r,.454*r],
      [1.472*r,.696*r],[1.674*r,.991*r],[1.698*r,.941*r],[1.489*r,.669*r,.78],
      [1.251*r,.419*r,.6],[r,.279*r,.38],[.477*r,.168*r,.163]],44)
    m.hoop(gilt,[0,1.68*r,0],.969*r,.047*r,44,8)
    m.hoop(bronze,[0,.177*r,0],.189*r,.024*r,28,6)
    radial(10,a=>m.at(O,[0,a,0],()=>{
      m.tube(gilt,[[0,.568*r,.22*r],[0,r,.311*r],[0,1.236*r,.454*r],[0,1.472*r,.696*r],
        [0,1.674*r,.99*r]],.014*r,5,11)
    }))
  })
}

export function gramophone(m: Workshop,paint = rosewood) {
  m.block(paint,[0,8,0],[43,16,34],1.33,3.1)
  for(const y of [2,13,15]) m.outline(brass,[0,y,0],oval(43,34,3.1),.633,7)
  for(let i=-4;i<=4;i++) m.block(ebony,[i*2.817,8,17],[1.43,7,1.48],.59)
  m.disc(bronze,[0,16.57,0],16,1.16,37)
  m.tube(brass,[[-17,13,-13],[-22,20,-16],[-20,34,-16],[-12,37,-11]],2.94,13,27)
  m.at([-12,37,-11],[1.028,0,-.413],()=>horn(m,O,15.66))
  m.rod(gilt,[18,16,-9],[18,22,-9],1.47)
  m.tube(gilt,[[18,22,-9],[15,23,-4],[11,22,1],[9,19,3]],1.09,11,16)
  m.rod(silver,[9,19,3],[9,17.79,3],.314)
}

export function disc(m: Workshop,label = cherry) {
  m.disc(ebony,O,15.34,.71,48)
  m.disc(label,[0,.356,0],5.82,.119,34)
  for(let i=0;i<11;i++) m.hoop(i%2 ? ink : coal,[0,.354,0],6.29+i*.831,.106,48)
  m.disc(brass,[0,.674,0],.72,1.62,22)
  m.hoop(gilt,[0,.424,0],4.32,.144)
  m.bead(ivory,[1.67,.41,1.37],[1.34,.084,1.03],13,5)
}
