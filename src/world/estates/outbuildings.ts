import { half, PI, random } from '../workshop'
import { brass, brick, buff, chalk, iron, ivory, limestone, paint, slate, verdigris, wood, type Paint } from './finishes'
import { panelled, roundel, Wall, windowBay } from './joinery'
import { both, Mason } from './mason'
import { gable, hip } from './roof'

const blue = paint('cut', 0x496264)
const umber = paint('slate', 0xad7554, 2.7)
const glow = paint('lamp', 0xffc575, 1, 2.5)
const greenery = paint('fabric', 0x29482d)
const terracotta = paint('cut', 0xad6541)

/** A second-order silhouette: enough profile to be seen between trunks
 * or reflected across water. Ornament is concentrated on the sky line. */
function cupola(m: Mason, r: number) {
  m.turn(ivory, 0, 0, 0, [[r,0],[r,.183],[r*.86,.24]], 8)
  for (let j = 0; j < 8; j++) {
    const a = (j+.5)*PI/4
    const fin = m.at(r*.78*Math.sin(a), .24, r*.78*Math.cos(a), a)
    fin.block(ivory,0,.618,0,.125,1.236,.125)
    fin.block(m.bright ? glow : blue,-r*.29,.603,-.129,r*.6,1.11,.055)
  }
  m.turn(verdigris, 0, 1.43, 0, [[r,0],[r*1.088,.129],[r*.847,.238],[r*.63,.763],[r*.26,1.09],[.051,1.21]], 16)
  m.turn(brass, 0, 2.52, 0, [[.092,0],[.057,.424],[.014,.95]], 9)
  m.bead(brass,0,2.747,0,.157)
  m.block(brass,0,3.134,0,.814,.062,.065)
}

function stack(m: Mason, h: number) {
  m.block(brick,0,h/2,0,.662,h,.934)
  m.block(buff,0,h,0,.778,.166,1.071)
  for (const k of both) {
    m.turn(terracotta,0,h,k*.227,[[.128,0],[.124,.369],[.144,.39],[.145,.465]],10)
  }
}

function bays(m: Mason, width: number, levels: number, bays: number, finish: Paint, carriage = false) {
  const wall = new Wall(m,width,levels*3.37)
  for (let col=0; col<bays; col++) {
    const x = width*((col+.5)/bays-.5)
    for (let row=0;row<levels;row++) {
      if (carriage && row===0 && col>0 && col<bays-1) {
        const frame = m.at(x,.016,0)
        const w = width/bays-.436
        frame.block(blue,0,1.212,.046,w,2.424,.089)
        for (const k of both) {
          const u = k*w*.251
          frame.block(ivory,u,1.181,.119,w*.468,2.35,.057)
          frame.block(wood,u,.927,.168,w*.402,1.632,.074)
          frame.block(m.bright ? glow : iron,u,2.021,.177,w*.408,.414,.062)
          frame.beam(ivory,[u-w*.191,.141],[u+w*.191,1.76],.216,.066,.048)
          frame.beam(ivory,[u+w*.191,.141],[u-w*.191,1.76],.216,.066,.048)
        }
        frame.block(buff,0,2.531,.105,w+.325,.221,.235)
      } else if (!col && !row && levels === 1) {
        m.block(blue,x,1.323,.057,1.382,2.62,.114)
        panelled(m,ivory,x,1.12,.867,1.541,.123)
        m.block(m.bright ? glow : iron,x,2.189,.129,.852,.364,.057)
      } else {
        const lit = m.bright && (col+row*3)%4 !== 2
        windowBay(wall,x,3.37*row+.719,Math.min(1.183, width/bays*.578),1.998, {
          small:true, trim:ivory, sash:chalk, arch:row===0 ? .341 : 0,
          light:lit ? .54+col*.063 : 0,
        })
      }
    }
  }
  wall.close(finish)
  m.block(buff,0,.121,.072,width+.104,.248,.18)
}

export function summerHouse(m: Mason, variant: number) {
  const tall = variant===0 || variant===3
  const stable = variant===1
  const width = [13.44,16.8,7.9,9.16][variant]
  const h = tall ? 6.74 : 3.37
  const depth = tall ? 6.46 : 4.742
  const finish = [brick,brick,chalk,limestone][variant]
  const tile = variant===2 ? umber : slate
  bays(m,width,tall ? 2 : 1,variant<2 ? 5 : 3,finish,stable)
  for (const k of both) {
    const x = k*width*.5
    bays(m.at(x,0,-depth*.5,k*half),depth,tall ? 2 : 1,2,finish)
    m.block(ivory,x,h*.5,0,.19,h,.208)
    if (variant!==2) stack(m.at(x*.719,h-.43,-depth*.46),3.491)
    if (variant<2) {
      const g = m.at(x*.596,h+.461,-.461)
      g.block(ivory,0,.441,-.713,1.237,1.027,1.51)
      g.block(blue,0,.491,.06,.72,.763,.055)
      gable(g.at(0,.959,.17),1.608,1.711,.774,ivory,tile)
    }
  }
  m.block(finish,0,h*.5,-depth,width,h,.141)
  m.block(ivory,0,h-.044,-depth*.5,width+.269,.224,depth+.373)
  hip(m.at(0,h,-depth*.5),[[width+.713,depth+.716,0],[width+.677,depth+.663,.167],
    [width-4.262,.203,tall ? 3.127 : 2.406]],tile)
  if (stable || variant===0) cupola(m.at(0,h+(tall ? 2.878 : 2.207),-depth*.5),.906)
  if (!stable) {
    const porch = width*.916
    const roof = tall ? 3.387 : 2.934
    m.block(buff,0,.072,.771,porch,.172,1.674)
    m.block(ivory,0,roof-.139,.782,porch,.254,1.644)
    hip(m.at(0,roof,.787),[[porch+.372,1.983,0],[porch-1.444,.174,.743]],verdigris)
    for (let i=0;i<6;i++) {
      const u = porch*(i/5-.5)*.951
      m.turn(ivory,u,.1,1.449,[[.163,0],[.158,.174],[.104,.22],[.091,roof-.522],[.146,roof-.401],[.163,roof-.346]],12)
    }
    for (const end of both) {
      m.block(ivory,end*porch*.291,.981,1.435,porch*.38,.082,.08)
      for(let i=0;i<11;i++) m.block(ivory,end*porch*(.111+i*.035),.553,1.434,.049,.861,.049)
    }
  }
}

/** Wrought frame, clerestory roof, planting benches and citrus trees
 * remain separable in parallax behind the old wavy sheets of glass. */
export function orangery(m: Mason) {
  const pane = paint('glass',0xbddfd5)
  m.block(buff,0,.248,0,12.923,.61,4.781)
  m.block(brick,0,.73,0,12.772,.632,4.592)
  m.block(iron,0,1.057,0,12.821,.114,4.692)
  m.block(verdigris,0,4.668,0,13.114,.19,.54)
  const rng=random(4841)
  for(const k of both) {
    m.block(chalk,0,3.431,k*2.301,12.992,.193,.19)
    m.block(verdigris,0,2.46,k*2.287,12.804,.087,.081)
    m.block(pane,0,2.22,k*2.301,12.69,2.253,.013)
    for (let i=-10;i<=10;i++) {
      const u=i*.641
      const post = i%2 === 0 ? .089 : .04
      m.block(chalk,u,2.204,k*2.302,post,2.36,post)
      m.tube(verdigris,[[u,3.49,k*2.384],[u,4.69,0]],.043,.042,7)
      if (i%2===0) {
        const h=.68+rng()*.88
        m.turn(terracotta,u,1.107,k*1.435,[[.229,0],[.308,.454],[.348,.478],[.348,.543]],12)
        m.block(wood,u,1.617+h/2,k*1.436,.087,h,.087)
        m.bead(greenery,u,1.557+h,k*1.436,.467,.593,.51)
      }
    }
    m.at(0,4.075,k*1.197,0,0,k*.467).block(pane,0,0,0,12.756,.036,2.656)
    m.block(pane,k*6.394,2.254,0,.026,2.341,4.614)
    for(let i=-4;i<=4;i++) m.block(chalk,k*6.402,2.184,.552*i,.081,2.299,.081)
    m.turn(brass,k*6.433,4.56,0,[[.084,0],[.074,.343],[.163,.441],[.077,.612],[.009,.946]],13)
  }
  for(let i=-8;i<=8;i++) m.turn(verdigris,i*.709,4.67,0,[[.05,0],[.089,.242],[.008,.476]],8)
  if (m.bright) for(let i=-2;i<=2;i++) {
    m.block(iron,i*2.423,4,0,.022,1.257,.026)
    m.bead(glow,i*2.423,3.303,0,.171,.221,.181)
  }
  gable(m.at(0,3.472,1.344),4.28,3.28,2.024,ivory,verdigris)
  roundel(m.at(0,4.071,1.319),.432,.432,iron,m.bright)
}
