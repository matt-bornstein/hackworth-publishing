import type * as T from 'three'
import { paint, type Paint } from '../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../furniture/workshop'
import { half, PI, surface } from '../workshop'
import { black, brass, Detail, glass, iron, matte, nickel, trim } from './detail'
import { Masonry } from './masonry'
import { archivolt, bolt, hinge, panel, rivet, rosette, scroll, surround, voussoirs } from './relief'

const { sin,cos }=Math
const bronze=iron(0x503a22), ironwork=iron(0x263931), walnut=paint('veneer',0x582918)
const ivory=paint('alabaster',0xcbb999), pale=matte(0xcfc3aa), gold=paint('metal',0xc09045)

function fanlight(m:Detail, w:number, rise:number, bars:number) {
  // The radial leads actually sit on a semicircular glass field, including
  // the small curved lights that meet the centre and the hammered boss.
  m.patch(matte(0x41505a),32,3,(u,v)=>[
    -.5*w*v*cos(PI*u),rise*v*sin(PI*u),.011,.37+.41*v+.176*cos(PI*u*bars),
  ])
  for(let i=1;i<bars;i++) {
    const a=i*PI/bars
    m.rod(brass,[0,0,.036],[w*.5*cos(a),rise*sin(a),.036],.014,.01)
  }
  for(const scale of [.376,.863]) m.tube(bronze,sequence(25,i=>[
    .5*w*scale*cos(PI*i/24),rise*scale*sin(PI*i/24),.044,
  ]),.017,7)
  m.beam(gold,[-w*.5,0,.043],[w*.5,0,.043],.043,.041,.008)
  rosette(m,brass,[0,.04,.058],.088,7)
}

function firstStorey(m:Detail,width:number) {
  const rise=.559
  m.at([0,1.054,.082],[0,0,0],()=>{
    fanlight(m,width,rise,9)
    voussoirs(m,pale,[0,0,.061],width+.053,rise+.019,.199,13)
    archivolt(m,ivory,[0,0,.164],width-.046,rise-.039,.092)
    rosette(m,trim,[0,rise+.144,.244],.081,6)
  })
  surround(m,ivory,[0,0,.174],width-.109,1.913,.093)
  surround(m,bronze,[0,0,.103],width-.141,1.829,.028,true)
  m.block(pale,[0,-1.112,.196],[width+.571,.139,.434],.029)
  m.block(trim,[0,-1.217,.106],[width+.384,.092,.289],.011)
  for(const k of signs) {
    const x=width*.445*k
    m.at([x,-1.259,.123],[0,0,0],()=>{
      // A little scroll bracket carries the sill, with a thickened nose.
      m.block(pale,[0,-.049,.063],[.183,.244,.201],.022)
      m.tube(trim,[[0,-.184,0],[0,-.111,.094],[0,-.008,.261],[0,.086,.397]], [.057,.083,.1,.067],10,8)
      m.at([0,.008,.227],[0,0,-half],()=>m.turn(ivory,[0,0,0],[[-.114,.064],[-.086,.086],[0,.077],[.086,.086],[.114,.064]],14))
    })
  }
}

function balcony(m:Detail) {
  // The scrolls overlap the bowed pickets only at their fastening straps.
  for(let i=-4;i<=4;i++) {
    const x=i*.173
    scroll(m,bronze,[x,-.626,.673],.079,half,i%2 ? -1 : 1)
    scroll(m,bronze,[x,-.862,.679],.079,-half,i%2 ? 1 : -1)
    m.rod(gold,[x,-.78,.682],[x,-.711,.679],.024)
  }
  m.block(bronze,[0,-.756,.682],[1.792,.037,.039],.007)
  m.block(gold,[0,-.337,.624],[1.869,.039,.076],.013)
  for(const k of signs) {
    m.turn(ironwork,[k*.883,-1.062,.622],[[0,.079],[.074,.079],[.133,.047],
      [.551,.034],[.617,.062],[.753,.061],[.777,.038]],13)
    m.bead(brass,[.883*k,-.246,.622],.049,10,5)
    m.rod(ironwork,[k*.881,-.396,.616],[k*.881,-.396,.084],.029)
  }
}

function pilaster(m:Detail) {
  // Rusticated plinth, concave channels in the shaft and paired volutes.
  for(const [y,h,w,z,d] of [[.191,.282,.391,.192,.246],[.353,.066,.413,.223,.208],
    [.437,.116,.378,.194,.213],[.576,.094,.329,.181,.196],[2.794,.088,.351,.218,.126],
    [3.137,.081,.417,.215,.261],[3.221,.088,.419,.225,.241]]) {
    m.block(ivory,[0,y,z],[w,h,d],.012)
  }
  m.patch(pale,56,6,(u,_v,_i,j)=>{
    const y=[.58,.615,.664,1.814,2.714,2.751,2.794][j]
    const groove=(1-cos(u*tau*7))*.5
    const depth=groove*[0,.015,.025,.027,.025,.015,0][j]
    return [(u-.5)*.32,y,.272-depth,.997-depth*8.9,u,y]
  })
  m.block(pale,[0,1.696,.215],[.332,2.219,.056],.007)
  for(const k of signs) {
    m.block(trim,[k*.164,1.674,.254],[.029,2.214,.053],.009)
    scroll(m,bronze,[.088*k,3.002,.298],.089,half,k)
    m.beam(trim,[k*.127,2.846,.228],[k*.161,3.093,.28],.061,.093,.008)
  }
  m.block(pale,[0,2.952,.231],[.366,.298,.113],.013)
  rosette(m,gold,[0,2.899,.297],.068,5)
  for(let i=0;i<5;i++) {
    m.block(i%2 ? trim : pale,[0,3.84+i*.486,.201],[.382,.469,.126],.019)
  }
}

function doorway(m:Detail) {
  // Three nested planes: glass stop, timber leaf and an outer marble reveal.
  surround(m,walnut,[0,1.599,-.493],1.493,2.924,.081)
  surround(m,brass,[0,1.599,-.451],1.516,2.971,.024,true)
  for(const k of signs) {
    const x=.369*k
    surround(m,walnut,[x,1.596,-.476],.558,1.788,.063)
    surround(m,brass,[x,1.596,-.439],.581,1.819,.017,true)
    m.panel(glass,[x,1.589,-.47],.543,1.764)
    m.block(bronze,[x,1.016,-.441],[.568,.036,.043],.008)
    for(const y of [.238,1.394,2.348]) hinge(m,bronze,[k*.717,y,-.427],.159)
    panel(m,walnut,brass,[x,.431,-.444],.629,.316,.044)
    for(const d of signs) {
      bolt(m,nickel,[x+d*.252,.216,-.429],.012,true)
      m.block(bronze,[x+d*.252,.421,-.417],[.021,.127,.018],.006)
    }
    m.block(bronze,[k*.136,1.216,-.439],[.121,.59,.047],.011)
    surround(m,gold,[k*.136,1.218,-.411],.09,.558,.014,true)
    for(const y of [1.014,1.431]) {
      m.at([k*.138,y,-.411],[half,0,0],()=>{
        m.turn(brass,[0,0,0],[[0,.056],[.016,.053],[.029,.029],[.042,.023]],18)
      })
      m.rod(brass,[k*.136,y,-.364],[k*.177,1.211+(y-1.21)*.61,-.36],.015)
    }
    m.flutes(gold,[.18*k,1.071,-.364],11,[[0,.022,0],[.031,.027,.004],[.217,.027,.004],[.241,.021,0]],.326)
    rivet(m,black,[.135*k,1.287,-.413],.012)
    m.block(black,[.135*k,1.273,-.408],[.012,.028,.008])
    // Deeply recessed bronze panels in the soffit returns.
    m.at([k*.776,1.471,-.147],[0,-k*half,0],()=>{
      panel(m,walnut,bronze,[0,0,0],.478,2.471,.054)
      rosette(m,brass,[0,.828,.041],.107,8)
      for(const s of signs) m.block(gold,[.127*s,-.204,.03],[.023,1.579,.019],.006)
    })
    m.flutes(bronze,[k*.787,0,.172],14,
      [[.271,.102,0],[.347,.091,.01],[.431,.093,.011],[2.449,.093,.012],[2.586,.104,.01],[2.642,.129,0]])
    for(const y of [.264,.421,2.531,2.616]) m.hoop(brass,[k*.787,y,.172],.101,.009,22)
    for(const y of [1.218,1.943]) m.hoop(brass,[k*.787,y,.172],.091,.007,22)
  }
  m.at([0,2.564,-.441],[0,0,0],()=>{
    fanlight(m,1.377,.413,11)
    archivolt(m,brass,[0,0,.036],1.379,.421,.051)
  })
  // Top and bottom mouldings return across the recessed passage.
  surround(m,bronze,[0,1.583,.187],1.446,2.907,.086)
  for(let i=-3;i<=3;i++) m.block(brass,[0,.126,-.196+i*.068],[1.312,.011,.015],.003)
}

function bay(m:Detail) {
  surround(m,bronze,[0,1.616,.204],2.654,1.942,.076)
  surround(m,brass,[0,1.616,.239],2.697,1.988,.026,true)
  for (const y of [.093,.456,.522,.624,2.604,2.676,3.081]) {
    m.block(y<.4 ? bronze : gold,[0,y,.239],[2.863,.03,.079],.009)
  }
  // Raised stall-riser panels, divided into three fields rather than a
  // single colour rectangle below a display.
  for(let i=-1;i<=1;i++) {
    const x=i*.871
    surround(m,brass,[x,.284,.217],.731,.216,.029)
    surround(m,bronze,[x,.284,.216],.631,.131,.024,true)
    rosette(m,gold,[x,.284,.223],.061,6)
    for(const k of signs) {
      m.beam(gold,[x+k*.07,.281,.229],[x+k*.242,.281,.229],.012)
      rivet(m,brass,[x+k*.273,.281,.226],.023)
    }
  }
  for(const k of signs) {
    m.block(bronze,[1.384*k,1.587,.219],[.094,2.953,.094],.016)
    for(const y of [.611,2.629,3.094]) m.block(brass,[k*1.383,y,.229],[.129,.119,.136],.012)
    m.rod(gold,[k*1.381,.644,.269],[k*1.381,2.579,.269],.016,.016,12)
  }
  // Lead cames meet around a bevelled lozenge in every transom.
  for(let i=-2;i<=2;i++) {
    const x=i*.527
    surround(m,bronze,[x,2.874,.104],.471,.331,.027,true)
    for(const k of signs) {
      m.beam(brass,[x,2.726,.137],[x+.211*k,2.881,.137],.014,.014)
      m.beam(brass,[x,3.029,.137],[x+.211*k,2.881,.137],.014,.014)
    }
    m.at([x,2.877,.139],[0,0,PI/4],()=>{
      m.block(ironwork,[0,0,0],[.101,.101,.027],.009)
      m.block(brass,[0,0,.013],[.081,.081,.029],.008)
      m.bead(glass,[0,0,.039],[.041,.041,.026],10,6)
    })
  }
}

/** Cast the repeated ornamental units once for each side of the street.
 * All placements use the same +Z-facing coordinate system as the shops. */
export function shopfronts(row:T.Object3D,shops:number[],pitch:number) {
  const piers:P[]=[], doors:P[]=[], bays:P[]=[], windows:P[][]=[[],[]], rails:P[]=[]
  const lots=[
    new Masonry('stone',surface('stone')),
    new Masonry('ivory',surface('ivory',0xc0b8a7)),
    new Masonry('brick',surface('brick',0xd4c4b6)),
    new Masonry('gray',surface('gray')),
  ]
  for(let i=1;i<shops.length-1;i++) {
    const x=(i-4)*pitch, style=shops[i]%4, wide=style===1
    const w=wide ? 1.591 : 1.439
    const holes:[number,number,number,number][]=[]
    for(let j=-1;j<=1;j++) {
      windows[Number(wide)].push([x+j*2.474,5.685,0])
      if (style!==2) rails.push([x+j*2.474,5.685,0])
      for(let n=0;n<2;n++) holes.push([j*2.474,4.729+n*3.09,w-.062,1.936])
    }
    lots[style].wall([x,4.171,0],7.467,5.721,0,holes)
    for(const k of signs) piers.push([x+k*3.888,0,0])
    if(shops[i]===1) continue
    doors.push([x,0,0])
    for(const k of signs) bays.push([x+k*2.246,0,0])
  }
  for(const lot of lots) lot.mount(row)
  const m=new Detail()
  pilaster(m)
  m.mount(row,'fluted shop piers',{},piers)
  doorway(m)
  m.mount(row,'double entrance doors',{},doors)
  bay(m)
  m.mount(row,'leaded display bays',{},bays)
  balcony(m)
  m.mount(row,'forged balconies',{},rails)
  for(let i=0;i<2;i++) {
    firstStorey(m,i ? 1.591 : 1.439)
    m.mount(row,'archivolts and console brackets',{},windows[i])
  }
}

export function fascia(m:Detail,p:Paint) {
  surround(m,p,[0,3.648,.352],7.382,.751,.064)
  surround(m,brass,[0,3.648,.358],7.351,.719,.018,true)
  for(const k of signs) for(const d of signs) bolt(m,brass,[k*3.534,3.648+d*.281,.358],.023,true)
  for(let i=-16;i<=16;i++) m.block(ironwork,[i*.221,4.138,.207],[.129,.111,.266],.011)
}
