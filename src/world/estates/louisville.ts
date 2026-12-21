import { half, PI } from '../workshop'
import { handrail, spindle } from './balustrade'
import { basket, climber, windowBox } from './climbers'
import { brass, buff, ivory, limestone, paint, verdigris } from './finishes'
import { entrance, roundel, Wall, windowBay } from './joinery'
import { both, Mason, oval, rect, seq, tau, type XY } from './mason'
import { cornice, cyma, flower, frieze, pendant, pinnacle, spiral, steps } from './ornament'
import { basement, chimney, dormer, drain, facets, gable, hip, pitch } from './roof'
import { clapboard, fishScale } from './timber'

const eave=7.564
const cream=paint('chalk',0xfae9c6,2.23)
const green=paint('cut',0x43665e)
const celadon=paint('cut',0x87a092)
const plum=paint('cut',0x79483b)
const slate=paint('slate',0x7a8c91,4.31)
const shingles=[celadon,paint('cut',0x79998d),paint('cut',0x97aa9a),paint('cut',0x77907f)]

function rail(m: Mason, span: number) {
  const n=Math.round(span/.171)
  for (let i=0;i<n;i++) {
    const x=span*((i+.5)/n-.5)
    spindle(m.at(x,.196),true)
  }
  m.block(cream,0,.162,0,span,.097,.103,.011)
  m.block(ivory,0,.812,0,span,.089,.111,.011)
  handrail(m.at(0,.883),green,span+.022,.079)
  for (const s of both) m.block(plum,0,.785,s*.056,span,.014,.011,.003)
}

function post(m: Mason, height: number) {
  m.block(ivory,0,.442,0,.272,.887,.276,.013)
  m.block(green,0,.092,0,.344,.091,.341,.011)
  m.block(ivory,0,.917,0,.331,.113,.327,.019)
  for (let j=0;j<4;j++) {
    const g=m.at(0,0,0,j*half)
    g.rim(celadon,rect(.158,.531,0,.488),[[0,.136],[0,.151],[.02,.155],[.037,.133]])
    g.rim(green,[[0,.283],[.058,.486],[0,.691],[-.058,.486]],
      [[0,.134],[.007,.152],[.011,.154],[.015,.133]])
    flower(g,ivory,0,.486,.141,.064,6)
  }
  m.turn(ivory,0,0,0,[
    [.128,.944],[.14,.996],[.116,1.044],[.11,1.086],[.088,1.112],[.139,1.17],
    [.14,1.218],[.096,1.292],[.082,1.399],[.083,height-.644],
    [.116,height-.612],[.117,height-.553],[.081,height-.515],[.086,height-.429],
    [.133,height-.311],[.14,height-.237],[.085,height-.211],[.142,height-.181],[.158,height-.12],
  ],18)
  for (const y of [1.021,height-.562]) m.turn(plum,0,y,0,[[.12,0],[.133,.019],[.131,.041],[.114,.061]],16)
  for (let i=0;i<8;i++) {
    const g=m.at(0,0,0,i*tau/8)
    g.tube(celadon,[[0,1.331,.079],[0,1.381,.085],[0,height-.669,.085],[0,height-.631,.084]],.009,.009,6)
  }
  m.block(cream,0,height-.073,0,.372,.169,.374,.019)
}

/** Fret-sawn corner brackets and the comb of little turned drops under
 * either gallery. The space below the brackets remains an open arch. */
function lace(m: Mason, w: number) {
  m.block(cream,0,-.122,0,w,.077,.118,.009)
  m.block(plum,0,-.359,0,w,.06,.116,.009)
  const n=Math.floor(w/.153)
  for (let i=0;i<n;i++) {
    const x=w*((i+.5)/n-.5)
    m.at(x,-.481).stamp('gallery drop',[1,1,1],master=>{
      master.turn(ivory,0,0,0,[[0,0],[.017,.012],[.033,.032],[.037,.046],[.034,.065],
        [.02,.083],[.024,.097],[.026,.125],[.019,.139],[.038,.168],[.039,.202],
        [.035,.217],[.017,.239],[.017,.282],[.03,.302],[.031,.338],[.055,.356]],14)
    })
  }
  for (const s of both) {
    const g=m.at(s*w/2,-.371)
    const contour: XY[]=[[0,0],[-s*.841,0],[-s*.711,-.09],[-s*.469,-.162],[-s*.313,-.302],
      [-s*.196,-.544],[-s*.077,-.684],[0,-.69]]
    g.panel(celadon,s>0 ? contour : contour.reverse(),-.052,.053,.017)
    g.tube(ivory,[[-.816*s,-.025,.067],[-.51*s,-.139,.067],[-.266*s,-.38,.067],
      [-.069*s,-.699,.067]],.021,.021,7,12)
    spiral(g,ivory,-s*.174,-.132,.067,.121,s)
  }
}

/** The wicker settee in chapter VIII, fitted into the left-hand porch bay. */
function caneSeat(m: Mason) {
  const cane=paint('timber',0xce985c,.91)
  const fabric=paint('fabric',0xc9b29a)
  for (const s of both) {
    const x=s*.728
    m.tube(cane,[[x,.007,.261],[x,.321,.216],[x,.63,.244],[x,.682,.082],[x,.669,-.193],
      [x,.811,-.28],[x,.949,-.297]],.031,.033,8,24)
    m.tube(cane,[[x,.012,-.211],[x,.39,-.196],[x,.651,-.224],[x,.948,-.297]],.027,.026,8)
    m.tube(cane,[[x,.138,-.201],[x,.13,.236]],.016)
  }
  m.block(cane,0,.344,0,1.484,.098,.482,.017)
  m.block(fabric,0,.432,.023,1.447,.113,.512,.038)
  m.tube(cane,[[-.733,.921,-.296],[-.434,.997,-.296],[0,1.021,-.296],
    [.434,.997,-.296],[.733,.921,-.296]],.034,.034,9,27)
  const g=m.at(0,.48,-.228,0,0,-.128)
  for (const s of both) for (let i=-19;i<20;i++) {
    const a=i*.051,b=a+.459
    if (b<-.715 || a>.715) continue
    const x=Math.max(a,-.715), y=Math.min(b,.715)
    g.tube(cane,[[s*x,x-a,0],[s*y,y-a,0]],.006,.006,4)
  }
  g.block(cane,0,.462,0,1.447,.057,.036,.011)
}

function galleries(m: Mason) {
  steps(m,5.45,2.384)
  m.block(cream,0,.156,.759,11.671,.342,1.592,.017)
  for (const s of both) {
    m.block(buff,3.997*s,.337,.848,3.825,.046,1.822,.011)
    m.block(green,3.997*s,.234,1.608,3.821,.14,.061,.007)
  }
  m.block(cream,0,3.857,.839,11.938,.309,1.868,.017)
  m.block(cream,0,7.186,.841,11.862,.157,1.864,.017)
  for (const [floor,h] of [[.356,3.372],[4.019,3.101]]) {
    const g=m.at(0,floor,1.538)
    for (const s of both) {
      for (const x of [1.827,5.119]) post(g.at(x*s),h)
      lace(g.at(s*3.473,h),3.152)
      rail(g.at(s*3.473),3.108)
      rail(g.at(s*5.119,0,-.822,s*half),1.452)
    }
    if (floor>1) rail(g,3.419)
    lace(g.at(0,h),3.502)
    g.block(green,0,h-.036,0,11.776,.151,.217,.013)
    frieze(g,0,h-.021,.116,11.645,.104,3,0xffdeb4)
  }
  for (const s of both) {
    basket(m.at(s*4.173,3.589,1.543),.799,s>0 ? 0xedb6b9 : 0xebd6ef,s*281)
    m.block(celadon,5.193*s,3.73,.747,.249,.251,1.712,.014)
  }
  pendant(m.at(0,0,.996),3.715,.709,.971)
  pendant(m.at(0,0,.945),7.157,.656,.812)
  cornice(m.at(0,0,1.752),ivory,11.893,4.019,.234,3)
  cornice(m.at(0,0,1.789),cream,11.969,7.354,.284,2)
  hip(m.at(0,7.305,.759),[[12.143,2.504,0],[11.839,2.143,.167],[9.376,.337,.716]],slate)
  caneSeat(m.at(-3.408,.356,.758))
}

function attic(m: Mason, w: number, rise: number, depth: number) {
  const r=w/2
  m.panel(green,[[-r,-.177],[r,-.177],[0,rise]],-depth,.011)
  fishScale(m,w,rise,shingles)
  m.block(cream,0,.034,.083,w+.103,.191,.193,.013)
  gable(m.at(0,0,.23),w+.37,depth+.29,rise+.116,ivory,slate)
  roundel(m.at(0,rise*.339,.116),w*.121,w*.127,ivory,m.bright)
  for (const s of both) {
    m.beam(cream,[s*r,-.151],[0,rise-.153],.164,.124,.159,.015)
    m.beam(plum,[s*r,-.059],[0,rise-.057],.244,.052,.179,.009)
    for (let i=1;i<=8;i++) {
      const t=i/9
      const g=m.at(s*r*t,rise*(1-t)-.234,.132,0,-s*Math.atan2(rise,r))
      g.rim(ivory,oval(.102,.106,13),[[0,-.093],[0,.055],[.029,.064],[.038,-.033]])
      g.bead(plum,0,-.079,.019,.035,.067,.038)
    }
    flower(m,cream,r*.549*s,.417,.097,.213)
  }
  pinnacle(m,0,rise+.047,.271,1.124,verdigris)
}

function front(m: Mason) {
  const wall=new Wall(m,11.88,eave)
  entrance(wall,'fay')
  // Petal-shaped panes of coloured glass in the fan above the front door.
  const fan=m.at(0,2.896,-.074)
  for (let i=0;i<12;i++) {
    const a=PI*(i+.5)/12
    const path=seq<XY>(16,k => {
      const angle=a+.076*Math.cos(tau*k/16)
      const r=.734-.148*Math.sin(tau*k/16)
      return [.976*r*Math.cos(angle),.704*r*Math.sin(angle)]
    })
    fan.face(paint(m.bright ? 'lamp' : 'cut',i%3 ? 0xde9b59 : 0x678a89),path)
    fan.rim(brass,path,[[0,.011],[.009,.013],[.012,0]])
  }
  for (const s of both) {
    windowBay(wall,1.331*s,.559,.419,2.285,{small:true,light:m.bright ? .78 : 0,view:4})
    windowBay(wall,3.469*s,.777,1.686,2.452,{french:true,arch:.551,trim:ivory,view:s<0 ? 4 : 0})
    const upper=windowBay(wall,s*3.426,4.787,1.527,1.962,{shutters:green,view:s<0 ? 0 : 4})
    windowBox(upper,1.639,ivory,0xf9cec7,s*377)
    m.block(cream,s*5.899,3.796,-.143,.09,eave,.327)
  }
  windowBay(wall,0,4.23,1.691,2.564,{french:true,arch:.566,view:1})
  clapboard(wall,cream)
  basement(m,11.88,limestone,ivory,.312)
  galleries(m)
  attic(m.at(0,7.325,1.906),4.629,2.793,6.067)
  for (const s of both) {
    dormer(m.at(s*3.477,8.447,-1.031),false,1.561,.613,slate)
    climber(m,[[s*5.102,.097],[s*5.283,2.375],[s*4.788,3.511],[s*5.136,5.312],[s*4.988,7.243]],.231)
  }
}

/** The parlour's bay projects below a gabled cross-wing. Its leaded hipped
 * cap stops under the paired upstairs windows. */
function musicRoom(m: Mason) {
  const wing=new Wall(m,4.56,eave)
  for (const s of both) windowBay(wing,s*.776,4.791,1.147,2.165,{arch:.471,trim:ivory})
  clapboard(wing,cream)
  attic(m.at(0,eave,.071),4.806,3.081,4.628)
  const bay=m.at(0,0,-.242)
  const plan: XY[]=[[-1.896,.229],[-1.051,1.571],[1.051,1.571],[1.896,.229],[1.877,-.798],[-1.877,-.798]]
  for (let i=0;i<3;i++) {
    const [x,z]=plan[i], [a,b]=plan[i+1]
    const g=bay.at((x+a)/2,0,(z+b)/2,-Math.atan2(b-z,a-x))
    const w=Math.hypot(a-x,b-z), wall=new Wall(g,w,3.828)
    windowBay(wall,0,.836,w-.526,2.247,{arch:.461,trim:ivory,french:i===1,view:i===1 ? 4 : 2})
    clapboard(wall,celadon)
    basement(g,w,limestone,ivory,.43)
    cornice(g,ivory,w+.153,3.862,.297,0)
    if (i===1) windowBox(g.at(0,.834),1.709,cream,0xedd0a5,981)
  }
  facets(bay,plan,[[1.143,3.864],[.958,3.979],[.721,4.478]],verdigris)
  for (const [x,z] of plan.slice(0,4)) {
    bay.turn(green,x,0,z,[[.143,0],[.139,.437],[.094,.491],[.086,3.339],[.119,3.451],[.163,3.624]],12)
  }
  drain(m,-2.092,eave-.164)
  climber(m,[[-1.966,0],[-2.117,2.74],[-2.23,4.923],[-1.77,6.821],[-.832,7.161]],.232)
}

function turret(m: Mason) {
  const r=2.152, w=2*r*Math.tan(PI/12)
  const plan: XY[]=[]
  for (let i=-6;i<6;i++) {
    const a=tau*i/12, b=a-PI/12
    plan.push([r*Math.sin(b)/Math.cos(PI/12),r*Math.cos(b)/Math.cos(PI/12)])
    const g=m.at(0,0,0,a).at(0,0,r)
    const wall=new Wall(g,w,8.171)
    if (Math.abs(i)<3) {
      windowBay(wall,0,.829,.793,2.459,{arch:.376,small:true,sash:green,view:i+3})
      windowBay(wall,0,4.593,.783,2.357,{arch:.367,small:true,sash:green,view:2-i})
    }
    if (Math.abs(i)<4) clapboard(wall,cream)
    else wall.close(cream)
    if (Math.abs(i)<4) {
      basement(g,w,limestone,ivory,.448)
      g.block(green,w/2,3.859,.021,.101,7.169,.157,.007)
      for (const y of [3.641,4.166,7.173]) cyma(g,ivory,w+.071,y,.143)
      g.block(celadon,0,3.841,.049,w+.061,.338,.141,.011)
      frieze(g,0,3.849,.123,w+.049,.239,3)
      flower(g,ivory,0,7.441,.106,.201,7)
    }
    cornice(g,ivory,w+.127,8.189,.306,0)
  }
  facets(m,plan,[[1.155,8.191],[1.023,8.418],[.846,8.832],[.321,11.131],[.132,12.066]],slate)
  m.turn(verdigris,0,0,0,[[.332,11.99],[.306,12.089],[.128,12.367],[.106,12.442]],18)
  pinnacle(m,0,12.298,0,1.539)
  m.bead(brass,0,13.624,0,.083,.127,.083)
}

function side(m: Mason, width: number) {
  const wall=new Wall(m,width,eave)
  const n=Math.floor(width/2.43)
  for (let j=0;j<n;j++) {
    const x=width*((j+.5)/n-.5)
    windowBay(wall,x,.841,1.319,2.373,{arch:.519,trim:ivory,view:j})
    windowBay(wall,x,4.799,1.147,1.979,{shutters:green})
    if (j%2===1 && width>11) dormer(m.at(x,7.613,.314),false,1.544,.712,slate)
  }
  clapboard(wall,cream)
  basement(m,width,buff,ivory,.454)
  m.block(green,0,3.958,.079,width,.161,.166,.012)
  cyma(m,cream,width+.129,4.071,.238)
  cornice(m,ivory,width+.261,eave,.369,0)
  for (const s of both) drain(m,s*(width/2-.185),7.322)
}

export function louisville(root: Mason) {
  const m=root.closeUp()
  front(m)
  musicRoom(m.at(-8.22,0,-.284))
  turret(m.at(8.216,0,-.792))
  m.block(cream,8.212,3.746,-.448,4.599,7.631,.304)
  const rear=m.at(0,0,-8,PI)
  side(rear,21)
  for (const s of both) {
    side(m.at(10.5*s,0,-4.142,s*half),7.716)
    chimney(m.at(5.578*s,8.865,-4.772,half),1.163,3.003,3)
    climber(rear,[[5.07*s,0],[5.226*s,1.49],[5.043*s,3.584],[6.491*s,4.139]],.217)
    pitch(rear.at(3.984*s,3.291,.473),1.893,.574,.298,verdigris)
  }
  hip(m.at(0,eave,-4.166),[[21.919,8.607,0],[17.053,.217,3.07]],slate)
  for (const x of [-7.379,0,7.379]) pinnacle(m,x,10.617,-4.166,.996)
}
