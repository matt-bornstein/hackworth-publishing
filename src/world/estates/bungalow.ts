import { half, PI, random, type XYZ } from '../workshop'
import { handrail, picket, pierced } from './balustrade'
import { basket, climber, windowBox } from './climbers'
import { pier } from './coursing'
import { ashlar, brass, brick, buff, chalk, iron, paint, verdigris, wood } from './finishes'
import { entrance, panelled, shutter, Wall, windowBay } from './joinery'
import { both, Mason, oval, rect, seq } from './mason'
import { cyma, pendant } from './ornament'
import { basement, chimney, drain } from './roof'
import { eaves, flashing } from './slater'
import { clapboard, fishScale, knee, shakes } from './timber'

const siding = paint('chalk',0xb3bfb0,1.95)
const moss = paint('chalk',0x30504a,1.71)
const trim = paint('chalk',0xe5dbc7,1.92)
const floor = paint('timber',0x795035,1.94)
const shade = paint('timber',0x3d2318,1.84)
const shingles = [siding,paint('chalk',0x9daba2,1.9),paint('chalk',0xb4b7a1,1.9),paint('chalk',0xadad94,1.9)]

function porchPost(m: Mason) {
  pier(m.at(0,.233),brick,.394,.394,.432)
  for (const [p,w,y,h] of [
    [buff,.473,.176,.146],[chalk,.491,.707,.104],[moss,.427,.789,.061],
    [trim,.343,.858,.089],[moss,.269,2.327,.062],[trim,.331,2.403,.098],
  ] as const) m.block(p,0,y,0,w,h,w,.012)
  for (let j=0;j<4;j++) {
    const g=m.at(0,0,0,j*half)
    g.quad(trim,[-.145,.887,.145,.69],[.145,.887,.145,.69],[.093,2.307,.093],[-.093,2.307,.093])
    g.block(trim,0,.911,.109,.31,.034,.123,.005)
    g.block(trim,0,2.278,.083,.243,.052,.074,.007)
    g.bead(iron,0,2.206,.104,.023,.023,.017,8)
    const inset=g.at(0,1.541,.122,0,0,-.0366)
    inset.rim(trim,[[-.069,-.497],[.069,-.497],[.049,.498],[0,.553],[-.049,.498]],
      [[0,0,.64],[.006,.012],[.014,.016],[.021,.014],[.027,-.004,.61]])
    for (const y of [-.429,.409]) inset.bead(brass,0,y,.003,.01,.01,.006)
  }
  for (const s of both) knee(m.at(0,2.473,.019),.416,.371*s,trim)
}

function parapet(m: Mason, w: number) {
  m.block(moss,0,.286,0,w,.067,.087,.009)
  m.block(chalk,0,.795,0,w,.075,.107,.012)
  handrail(m.at(0,.853),moss,w,.082)
  for (const s of both) {
    m.block(iron,s*(w/2-.071),.302,.046,.138,.033,.016,.005)
    m.bead(brass,s*(w/2-.083),.302,.056,.011,.011,.006)
  }
  const n=Math.floor(w/.151)
  for (let j=0;j<n;j++) {
    const x=w*((j+.5)/n-.5)
    if (j%3===1) pierced(m.at(x,.52),trim,moss)
    else picket(m.at(x,.281),trim)
  }
}

function doorFurniture(m: Mason) {
  // A stamped, hinged post box, escutcheon and bell beside the rental door.
  const mail=m.at(-.984,1.319,.089)
  mail.panel(moss,[[-.188,-.158],[.188,-.158],[.168,.124],[-.168,.124]],-.04,.121,.009)
  mail.at(0,.155,.053,0,0,.255).block(iron,0,0,0,.423,.041,.252,.004)
  mail.rim(brass,rect(.267,.101),[[0,.124],[.008,.13],[.018,.129],[.019,.112]])
  mail.beam(brass,[-.133,.051],[0,-.014],.129,.011,.008)
  mail.beam(brass,[.133,.051],[0,-.014],.129,.011,.008)
  for (const s of both) {
    const h=mail.at(s*.126,-.148,0,half)
    h.tube(iron,[[0,0,0],[-.03,-.113,0],[-.142,-.127,0],[-.168,-.028,0]],.01,.011,7,14)
  }
  const bell=m.at(.769,1.392)
  bell.panel(wood,oval(.061,.131,16),0,.077,.012)
  bell.panel(brass,oval(.042,.091,20),.073,.097,.006)
  bell.bead(chalk,0,0,.101,.029,.029,.022)
  const mat=m.at(0,.145,.517,0,0,-half)
  mat.block(shade,0,0,0,1.121,.577,.021,.009)
  if (m.fine) {
    const scraper=m.at(-.872,.135,1.66)
    scraper.block(iron,0,.087,0,.267,.028,.028,.003)
    for (const s of both) {
      scraper.turn(iron,s*.123,0,0,[[.037,0],[.041,.011],[.015,.032],[.015,.136],[0,.148]],10)
      scraper.tube(iron,seq(13,i=>[s*(.165-.042*Math.cos(i*PI/6)),.09+.042*Math.sin(i*PI/6),0]),.009)
    }
    for (let j=-26;j<=26;j++) {
      mat.tube(floor,[[-.512,j*.009,.008],[.512,j*.009,.008]],.004,.004,4)
    }
    mat.rim(moss,rect(.941,.391),[[0,.01],[.017,.014],[.029,.014],[.033,.01]])
    for (let i=-3;i<=3;i++) mat.rim(moss,[[.11*i,-.101],[.11*i+.053,0],[.11*i,.101],[.11*i-.053,0]],
      [[-.008,.014],[.001,.016],[.011,.013]])
  }
}

function porch(m: Mason) {
  m.block(shade,0,.057,1.002,8.321,.143,1.983)
  const rnd=random(137)
  for (let i=0;i<16;i++) {
    const g=m.at(0,.114,.071+.124*i)
    g.block(i%3 ? floor : wood,0,0,0,8.339,.039,.121,.004)
    if (m.fine) for (let j=-3;j<=3;j++) {
      g.turn(iron,j*1.327+rnd()*.03,.019,0,[[.006,0],[.006,.003],[0,.003]],6)
    }
  }
  m.block(floor,0,.056,2.005,8.36,.153,.067,.008)
  m.block(trim,0,.077,2.043,8.412,.052,.043,.004)
  m.block(floor,0,.035,2.167,2.467,.082,.293,.009)
  m.block(trim,0,.048,2.322,2.504,.049,.03,.006)
  for (const s of both) {
    porchPost(m.at(s*1.34,0,1.83))
    porchPost(m.at(s*3.8,0,1.83))
    parapet(m.at(s*2.57,0,1.83),2.044)
    parapet(m.at(s*3.8,0,.816,s*half),1.614)
    m.block(moss,s*3.8,2.536,.937,.143,.204,1.9,.017)
    basket(m.at(s*3.173,2.456,1.824),.556,s>0 ? 0xf5d1a6 : 0xcb5f60,s*251)
  }
  m.block(moss,0,2.57,1.83,8.525,.247,.169,.016)
  for (const y of [2.471,2.657]) m.block(chalk,0,y,1.866,8.534,.047,.147,.008)
  pendant(m.at(0,0,1.117),3.014,.583,.658)
  doorFurniture(m)
}

function barge(m: Mason, w: number, h: number) {
  const r=w/2
  for (const s of both) {
    const x=s*r
    m.beam(moss,[x,-.069],[0,h-.069],0,.241,.136,.013)
    m.beam(trim,[x,-.051],[0,h-.051],.076,.131,.077,.011)
    m.beam(trim,[x,.021],[0,h+.021],.019,.04,.207,.004)
    m.block(moss,.849*x,.018,0,.113,.142,.228,.011)
    m.bead(iron,.849*x,.011,.118,.026)
  }
}

function porchGable(m: Mason) {
  shakes(m.at(0,2.829,2.261),8.734,2.613,.77)
  // Notched exposed tails and board soffit, visible from the steps.
  const soffit=m.at(0,2.819,2.271,0,0,.284)
  for (let i=0;i<23;i++) soffit.block(siding,0,-.144,-.109*i,8.561,.047,.105,.004)
  for (let i=-10;i<=10;i++) {
    const g=m.at(i*.418,2.809,2.287,0,0,.284)
    g.block(trim,0,-.136,-1.133,.088,.127,2.34,.007)
    g.block(moss,0,-.138,.044,.099,.151,.044,.008)
  }
  m.block(moss,0,2.723,2.26,8.774,.142,.113,.007)
  m.block(trim,0,2.783,2.326,8.828,.077,.043,.006)
  for (const s of both) eaves(m.at(3.042*s,2.761,2.368),2.688)
  const g=m.at(.002,2.846,2.322)
  g.panel(siding,[[-1.579,0],[1.579,0],[0,1.187]],-.113,0)
  fishScale(g,3.147,1.211,shingles)
  for (const s of both) {
    shakes(g.at(s*1.773,0,-1.739,s*half),3.8,1.773,1.31)
    g.beam(trim,[s*1.073,.024],[s*.366,.525],.083,.073,.117,.008)
  }
  barge(g.at(0,0,.168),3.546,1.31)
  g.block(moss,0,0,.089,3.369,.104,.142,.013)
  g.block(trim,0,.048,.187,3.431,.056,.073,.006)
  g.block(moss,0,.519,.098,.984,.514,.127,.015)
  shutter(g.at(0,.323,.144),trim,.871,.378,1)
  g.block(trim,0,1.121,.17,.148,.522,.173,.008)
  g.tube(moss,[[0,1.331,.142],[0,1.331,-3.717]],.052,.052,9)
  flashing(g,[0,1.331,.142],[0,1.331,-3.717],.052)
}

function mainRoof(m: Mason) {
  for (const s of both) {
    const g=m.at(0,3.088,s>0 ? .477 : -5.477,s>0 ? 0 : PI)
    shakes(g,9.623,2.977,2.195)
    g.block(moss,0,-.073,.022,9.702,.141,.122,.008)
    g.block(trim,0,-.038,.083,9.701,.068,.046,.008)
    if (s<0) eaves(g.at(0,-.069,.115),9.587)
    for (let i=-11;i<=11;i++) g.block(trim,i*.419,-.197,-.182,.104,.109,.483,.008)
  }
  m.tube(verdigris,[[-4.883,5.309,-2.5],[4.883,5.309,-2.5]],.067,.067,12)
  flashing(m,[-4.883,5.309,-2.5],[4.883,5.309,-2.5],.067)
  chimney(m.at(-3.399,4.127,-2.761),.814,1.837,2)
  // Small shed dormer on the kitchen slope, with copper cheeks.
  const g=m.at(1.816,3.758,-4.81,PI)
  const dormer = new Wall(g,2.38,.915)
  for (const s of both) {
    windowBay(dormer,s*.533,.112,.814,.623,{trim,small:true,light:m.bright ? .45 : 0})
    g.block(verdigris,s*1.161,.404,-1.116,.061,1.067,2.213)
  }
  dormer.close(siding)
  shakes(g.at(0,1.024,.153),2.753,2.258,.377)
}

function side(m: Mason, s: number) {
  const side = new Wall(m,5,3.319)
  for (const x of [-1.213,1.213]) {
    windowBay(side,x,.951,1.071,1.462,{trim:chalk,shutters:moss,view:x>0 ? 3 : 1})
  }
  clapboard(side,siding)
  basement(m,5,ashlar,trim,.325)
  const g=m.at(0,3.315)
  g.panel(siding,[[-2.5,-.04],[2.5,-.04],[0,1.954]],-.066,0)
  fishScale(g,5,1.951,shingles)
  g.block(moss,0,0,.073,5.179,.154,.151,.008)
  g.block(trim,0,.071,.088,5.221,.051,.187,.005)
  g.block(moss,0,.731,.056,1.291,.756,.209,.017)
  shutter(g.at(0,.421,.161),trim,1.183,.601,1)
  cyma(g,trim,1.298,1.179,.149,.121)
  barge(m.at(0,3.084,.414),5.954,2.196)
  for (const x of [-1.804,0,1.804]) {
    knee(m.at(x,x ? 3.708 : 5.008,.048,-half),.56,.337,trim)
  }
  climber(m,[[s*2.114,.03],[s*2.134,.747],[s*2.263,2.67],[s*1.183,2.921]],.205)
}

function elbow(m: Mason, top: number, reach: number, bottom: number) {
  const r=.102
  m.tube(verdigris,[
    ...seq<XYZ>(10,i=>[0,top-r*Math.sin(i*half/9),reach-r+r*Math.cos(i*half/9)]),
    ...seq<XYZ>(10,i=>[0,bottom+r*Math.cos(i*half/9),.14+r-r*Math.sin(i*half/9)]),
    [0,bottom-.119,.14],
  ],.052,.052,14)
}

/** Eighty dollars a month: a little, sun-bleached Craftsman rental. */
export function bungalow(root: Mason) {
  const m=root.closeUp()
  const front = new Wall(m,8.8,3.383)
  const rear = new Wall(m.at(0,0,-5,PI),8.8,3.383)
  entrance(front,'nick')
  for (const s of both) {
    const window=windowBay(front,s*2.571,.962,1.535,1.434,{trim:chalk,shutters:moss,view:s>0 ? 3 : 1})
    windowBox(window,1.722,siding,s<0 ? 0xd76677 : 0xe7b798,300+s)
    windowBay(rear,s*2.625,1.077,1.256,1.361,{trim,shutters:moss,view:s===1 ? 3 : 1})
    drain(m,s*4.272,2.446)
    elbow(m.at(s*4.272),2.71,2.417,2.467)
    drain(rear.frame,s*4.27,2.775)
    elbow(rear.frame.at(s*4.27),2.974,.634,2.768)
    side(m.at(s*4.4,0,-2.5,s*half),s)
  }
  // Back service door and its rain hood.
  const back=rear.frame
  back.block(moss,0,1.161,.091,1.035,2.16,.121,.018)
  back.rim(trim,rect(1.033,2.153,0,1.161),[[0,0],[0,.172],[.099,.172],[.099,-.024]])
  panelled(back,trim,0,.64,.739,.712,.157)
  shutter(back.at(0,1.21,.096),siding,.747,.788,1)
  back.bead(brass,.404,1.172,.211,.044,.044,.076)
  for (const s of both) knee(back.at(s*.476,2.435,.047,-half),.331,.345,trim)
  shakes(back.at(0,2.428,.547),1.606,.614,.176)
  clapboard(front,siding)
  clapboard(rear,siding)
  basement(m,8.8,ashlar,trim,.116)
  basement(back,8.8,ashlar,trim,.253)
  climber(m,[[-4.003,.021],[-3.97,1.165],[-4.079,2.787],[-3.084,2.728]],.193)
  mainRoof(m)
  porch(m)
  porchGable(m)
}
