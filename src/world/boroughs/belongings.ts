import { paint, tone, type Paint } from '../../furniture/finishes'
import { oval, sequence, signs, tau, type P, type XY } from '../../furniture/workshop'
import { half, PI } from '../workshop'
import { black, brass, Detail, glass, iron, matte, nickel, plates, trim } from './detail'

const { sin, cos } = Math
const hide = paint('lacquer', 0x612e1b), binding = paint('lacquer', 0x36211b)
const reed = paint('veneer', 0xc78c4c), canvas = paint('batiste', 0xe3cfab)

/** Bellows camera, unfolded on its bed rails. The pleats really fold around
 * the square lens board; the shutter has a cable release and folding finder. */
export function camera(m: Detail) {
  const mahogany = paint('veneer', 0x803821)
  m.block(binding, [0,.128,-.109], [.284,.256,.089], .018)
  m.block(mahogany, [0,.025,.042], [.264,.038,.294], .008)
  m.block(black, [0,.134,-.062], [.245,.208,.03], .009)
  m.tube(hide, [[-.086,.253,-.109],[-.057,.283,-.11],[.061,.283,-.11],[.084,.253,-.11]], .012, 8, 13)
  for (const k of signs) {
    m.block(nickel, [.084*k,.05,.05], [.015,.014,.262], .003)
    m.beam(nickel, [.131*k,.191,-.086], [.127*k,.056,.091], .014, .009, .002)
    m.beam(nickel, [.131*k,.099,-.091], [.128*k,.093,.042], .013, .008)
    for (const y of [.098,.192]) m.bead(brass, [.132*k,y,-.081], .009)
  }
  m.at([0,.136,-.046], [half,0,0], () => {
    m.mould(paint('batiste',0x4a1e18), [0,0,0], sequence(21, i => {
      const w = .19 - i*.003 + (i%2 ? .015 : 0)
      return [i*.0084, oval(w,w*.879,.012,2), i%2 ? 1 : .56]
    }))
  })
  m.block(mahogany, [0,.136,.126], [.155,.166,.023], .004)
  m.at([0,.139,.136], [half,0,0], () => {
    m.turn(black, [0,0,0], [[0,.061],[.009,.07],[.021,.066],[.029,.039],[.059,.033]], 32)
    for (const y of [.023,.034,.057]) m.hoop(brass,[0,y,0], y===.023 ? .062 : .038, .004, 28)
    m.disc(paint('lacquer',0x25313e), [0,.062,0], .029, .008, 32)
    m.bead(glass, [0,.066,0], [.027,.008,.027], 20, 7)
    for(let i=0;i<11;i++) m.bead(nickel, [.055*sin(i*.29),.025,.055*cos(i*.29)], .0028)
  })
  m.tube(black, [[.052,.165,.152],[.118,.163,.186],[.153,.052,.166],[.188,.012,.073],[.164,.012,-.022]], .004, 6, 20)
  m.rod(brass,[.164,.012,-.022],[.176,.012,-.064],.009)
  m.block(black,[-.06,.238,.106],[.042,.036,.049],.005)
  m.bead(glass,[-.06,.236,.135],[.018,.015,.01])
}

export function boater(m: Detail, color = 0x822839) {
  const straw = paint('batiste',0xe5c485), ribbon = paint('batiste',color)
  m.turn(straw, [0,0,0], [[0,.174],[.012,.179],[.017,.127],[.025,.115],[.114,.114],
    [.121,.109],[.124,.09],[.121,0]], 40, 1.118)
  for (let j=0;j<8;j++) {
    const r = .127+j*.007
    m.tube(tone(straw,j%2 ? .97 : .75),sequence(38,i=>[r*sin(i*tau/38),.015,r*1.118*cos(i*tau/38)]),
      .0024,4,0,true)
  }
  m.turn(ribbon,[0,0,0],[[.018,.116],[.071,.116]],40,1.126,false)
  for (const y of [.029,.059]) m.turn(canvas,[0,y,0],[[0,.117],[.005,.117]],40,1.128,false)
  for (const k of signs) m.at([.033*k,.047,.129],[0,k*.21,k*.062],()=>{
    m.block(ribbon,[0,0,0],[.066,.047,.013],.006)
  })
  m.block(ribbon,[0,.047,.138],[.023,.046,.009],.004)
}

export function gladstone(m: Detail, color = 0x8a4221) {
  const p = paint('lacquer',color)
  const profile = [[0,.484,.201],[.022,.515,.233],[.136,.497,.213],
    [.193,.477,.189],[.244,.443,.067],[.256,.431,.041]]
  m.mould(p,[0,0,0],profile.map(([y,w,d])=>[y,oval(w,d,.041,5)]))
  for (const k of signs) {
    m.block(binding,[0,.254,k*.021],[.438,.026,.015],.005)
    m.block(brass,[0,.265,k*.019],[.146,.024,.014],.003)
    m.tube(binding,[[-.091,.261,k*.024],[-.067,.341,k*.026],[.067,.341,k*.026],[.091,.261,k*.024]],.012,9,15)
    m.block(brass,[k*.16,.249,.037],[.048,.066,.022],.006)
    for(const d of signs) {
      m.tube(binding,profile.map(([y,w,b])=>[k*(w*.5-.06),.006+y,d*(b*.5+.001)]),.007,7)
      m.bead(brass,[k*.217,.018,.097*d],.012)
    }
  }
  m.block(brass,[0,.168,.106],[.071,.044,.009],.003)
  m.bead(black,[0,.168,.112],.005)
  m.tube(reed,[[.095,.28,.027],[.135,.266,.033],[.118,.194,.12]],.003)
  m.at([.129,.154,.129],[-.053,.037,.197],()=>m.print(plates.ticket,[0,0,0],.068,.103))
}

/** A plaid travelling rug in a shawl strap, rolled around the long axis. */
export function rug(m: Detail, tint: number) {
  const wool = paint('batiste',tint)
  m.at([0,.125,0],[0,0,-half],()=>{
    m.patch(wool,64,24,(u,v,i,j)=>{
      const r = .117+.004*cos(u*8*PI)+.002*sin(v*PI*9)
      return [r*sin(tau*u),.707*(v-.5),r*cos(tau*u),i%8===1 || j%6===2 ? .49 : .96,u,v]
    },true)
    for(let j=-2;j<=2;j++) {
      m.disc(canvas,[0,.147*j,0],.122,.009)
      m.disc(tone(wool,.4),[0,.147*j+.016,0],.123,.014)
    }
    for(const k of signs) {
      m.disc(wool,[0,.347*k,0],.118,.012,32)
      m.tube(tone(wool,.48),sequence(82,i=>{
        const r = .017+i*.00127
        return [r*sin(i*.357),.357*k,r*cos(i*.357)]
      }),.005,5)
      m.disc(binding,[0,.227*k,0],.126,.041,28)
      m.block(brass,[0,.227*k,.127],[.061,.065,.012],.004)
      m.block(hide,[0,.227*k,.133],[.044,.043,.009])
    }
  })
  m.tube(hide,[[-.233,.244,0],[-.092,.273,0],[0,.305,0],[.092,.273,0],[.233,.244,0]],.017,8,17)
}

export function parcel(m: Detail, w: number, h: number, d: number, christmas = false) {
  const wrap = paint('batiste',christmas ? 0x75262b : 0xb98e58)
  const cord = christmas ? brass : canvas
  m.block(wrap,[0,h/2,0],[w,h,d],.009)
  for (const k of signs) {
    m.at([w*.5*k,h*.5,0],[0,0,-half*k],()=>{
      const edges: XY[] = [[-h/2,-d/2],[h/2,-d/2],[h/2,d/2],[-h/2,d/2]]
      m.face(tone(wrap,.8),[0,.002,0],edges)
      m.face(wrap,[0,.003,0],[edges[0],edges[3],[0,0]])
      m.face(wrap,[0,.003,0],[edges[1],edges[2],[0,0]])
    })
  }
  m.at([0,h/2,0],[half,0,0],()=>m.outline(cord,[0,0,0],oval(w+.011,h+.009,.011),.004))
  m.at([0,h/2,0],[0,0,half],()=>m.outline(cord,[0,0,0],oval(h+.013,d+.01,.01),.004))
  for(const k of signs) m.tube(cord,[[0,h+.009,0],[k*.079,h+.051,.014],[k*.086,h+.027,-.011],
    [0,h+.014,.004],[k*.081,h+.009,k*.067]], christmas ? .008 : .004,6,14)
  m.at([-.122,h+.005,-.051],[-half,0,.317],()=>m.print(plates.ticket,[0,0,0],.067,.101))
}

export function parasol(m: Detail, tint: number) {
  const silk=paint('batiste',tint)
  m.rod(nickel,[0,0,0],[0,.802,0],.009)
  m.patch(silk,72,24,(u,v)=>{
    const a=u*tau
    const t=cos(a*10-v*4)
    const r=.019+.053*v+.012*t*v+.029*v**11
    return [r*sin(a),.101+v*.633+.023*t*v**9,r*cos(a),.73+.24*t,u,v]
  },true)
  m.disc(hide,[0,.511,0],.068,.031)
  m.bead(brass,[0,.515,.065],.012)
  m.tube(reed,[[0,.743,0],[0,.898,0],[.042,.95,0],[.092,.916,0],[.092,.878,0]],.014,9,22)
  m.disc(brass,[0,.763,0],.023,.039,16)
}

function hamper(m: Detail) {
  const contour = (a:number,r:number,y:number): P=>{
    const dist=(cos(a)**6+sin(a)**6)**(-1/6)
    return [.243*r*dist*sin(a),y,.159*r*dist*cos(a)]
  }
  m.turn(tone(reed,.63),[0,0,0],[[0,.182],[.218,.235]],18,.63)
  for(let i=0;i<36;i++) {
    const a=tau*i/36
    m.rod(reed,contour(a,.896,0),contour(a,1.01,.229),.007)
  }
  for(let j=0;j<12;j++) {
    m.patch(j%3 ? reed : tone(reed,.79),108,2,(u,v)=>{
      const lift=cos(PI*(36*u+j))
      const r=.91+.009*j+.043*lift+.008*sin(v*PI)
      return [...contour(tau*u,r,.019*j+.018*v),.866+.13*lift,u,v]
    },true)
  }
  m.tube(reed,sequence(46,i=>contour(tau*i/46,1.021,.226)),.012,7,0,true)
  m.tube(tone(reed,.8),sequence(32,i=>[0,.226+.235*sin(i*PI/31),.168*cos(i*PI/31)]),.013,8)
  m.patch(canvas,19,11,(u,v)=>[.5*(u-.5),.247+.017*cos(19*u+v*4)-.135*(1-v)**5,.223-.314*v])
  m.at([.085,.281,.03],[.033,.26,.128],()=>{
    m.bead(matte(0xc78337),[0,0,0],[.187,.062,.049],20,9)
    for(let j=-2;j<=2;j++) m.rod(trim,[.064*j,.048,-.016],[.064*j+.02,.053,.025],.006)
  })
  for(const [x,z] of [[-.165,.093],[-.119,-.054],[-.049,.104]]) {
    m.bead(paint('lacquer',0xb74523),[x,.298,z],[.056,.062,.052],16,8)
    m.rod(hide,[x,.35,z],[x+.012,.375,z],.003)
  }
}

export function teacup(m: Detail, at: P, p: Paint = paint('lacquer',0xf1e5c9)) {
  const [x,y,z] = at
  m.disc(p,[x,y+.007,z],.088,.014)
  m.hoop(brass,[x,y+.015,z],.072,.002)
  m.turn(p,[x,y+.014,z],[[0,.029],[.013,.031],[.034,.041],[.084,.049],[.086,.041],[.022,.027]],24)
  m.hoop(brass,[x,y+.1,z],.045,.002)
  m.disc(matte(0x492619),[x,y+.087,z],.04,.004)
  m.tube(p,[[x+.04,y+.084,z],[x+.071,y+.093,z],[x+.075,y+.072,z],[x+.04,y+.034,z]],.006,7,10)
}

export function picnic(m: Detail) {
  hamper(m)
  m.at([.329,0,-.013],[0,0,0],()=>{
    m.turn(iron(0x3d674d),[0,0,0],[[0,.062],[.029,.066],[.25,.064],[.266,.049],[.297,.046]],22)
    for(const y of [.021,.074,.189,.248]) m.disc(nickel,[0,y,0],.067,.009)
    m.disc(nickel,[0,.307,0],.052,.078)
    m.disc(trim,[0,.119,0],.065,.047)
  })
}
