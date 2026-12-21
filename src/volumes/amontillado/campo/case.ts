import * as T from 'three'
import { brass, bronze, gilt, tone, type Paint } from '../../../furniture/finishes'
import { garland, rosette, shell } from '../../../furniture/ornament'
import { front, pi, sequence, signs, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { half, random } from '../../../world/workshop'
import { losses, quoins, roof } from './masonry'
import { lettering } from './pigment'
import { balcony, door, foldingShutter, goods, seat, shopwindow, table, upperWindow, type Trade } from './shops'
import { carve, chestnut, copper, cornice, cotto, dye, frame, iron, istria, oak, panel, piercing,
  plaster, porphyry, rectangle, rim, rosso, station, stone, vault, verde, zero } from './stonework'

const { cos,sin } = Math
type Front = [centre:number, width:number, wash:number, floors:number, sign:string, trade?:Trade]
const west: Front[] = [
  [-17.95,7.1,0xc98568,2,'LA CAMPANA','chandler'],
  [-10.85,7.1,0xe8d4a6,3,'LIBRERIA','books'],
  [6.71,10.02,0xb5b7a0,2,'ALLE DUE LUNE','porcelain'],
]
const east: Front[] = [
  [-17.66,7.68,0x9d786d,3,'ALLA BILANCIA','inks'],
  [-9.6,8.44,0xedbb7e,2,'STAMPE','books'],
  [-1.06,8.64,0xbb795c,3,'MERLETTI','silk'],
  [7.49,8.46,0xe2d8bd,2,'CERERIA','chandler'],
]
const south: Front[] = [
  [-9.75,6.5,0xd9ab86,2,'SPEZIERIA','inks'],
  [-2.45,8.1,0xb66c58,3,'ALLA MASCHERA','masks'],
  [5.3,7.4,0x8da19a,2,'CAFFÈ DELL’ALBA','porcelain'],
  [19.7,7.4,0xe0b474,2,'SETERIA','silk'],
]
const north: Front[] = [
  [-9.3,7.4,0x9f6b54,2,'House of the chandler'],
  [0,11.2,0xe6bf9f,3,'Palazzo · doors at the end of the garden'],
  [7.3,3.4,0xb7794d,2,'Boathouse'],
  [19.7,7.4,0xcab69d,3,'ALLA STELLA','books'],
]

/** Collect all of a street's fittings by trade, so the many shutters are
 * independent of the glass and the ironwork but require few draw calls. */
class Street {
  readonly windows: T.Matrix4[][] = [[],[]]
  readonly shutters: T.Matrix4[][] = [[],[],[]]
  readonly doors: T.Matrix4[][] = [[],[]]
  readonly balconies: T.Matrix4[] = []
  readonly shops: T.Matrix4[] = []
  readonly merchandise = new Map<Trade,T.Matrix4[]>()

  fit(g: T.Group) {
    const paint = [dye(oak,0x376557),dye(oak,0x5e8090),dye(oak,0x7a382a)]
    this.shutters.forEach((places,i)=>carve(g,'Louvered scuri · separate blades',m=>foldingShutter(m,paint[i]),places))
    this.doors.forEach((places,i)=>carve(g,'Portone · studded chestnut and fanlight',m=>door(m,!!i),places))
    this.windows.forEach((places,i)=>carve(g,'Casements · curtains behind leaded panes',m=>upperWindow(m,!!i),places))
    carve(g,'Poggioli · hammered scrolls',balcony,this.balconies)
    carve(g,'Botteghe · recessed shelves',shopwindow,this.shops)
    for (const [shop,places] of this.merchandise) {
      carve(g,`Behind the glass · ${shop}`,m=>goods(m,shop),places)
    }
  }
}

function downpipe(m: Workshop,w:number,h:number,k:number) {
  const x = (w/2-.177)*k
  m.tube(copper,[[x,.09,.344],[x,.181,.212],[x,.538,.198],[x,h-.311,.198],
    [x,h-.124,.356],[x,h+.012,.35]],.042,10)
  for (let j=0;j<h-1;j++) {
    m.hoop(bronze,[x,.65+j,.195],.051,.005)
    m.block(iron,[x,.653+j,.131],[.119,.025,.081])
  }
}

function familyGate(m: Workshop) {
  // Iron bosses, stops for two immense leaves, and an almost concealed
  // coiling-serpent knocker. Do not bring the vaults' overt arms outside.
  const arch = vault(0,.008,3.09,1.57)
  rim(m,istria,arch,[[0,-.326],[0,.095],[.052,.13],[.074,.095],[.126,.096],[.147,.139],
    [.21,.133],[.231,.091],[.234,-.009]])
  for (const k of signs) {
    for (let j=0;j<10;j++) {
      const y = (j+.5)*.313
      m.block(j%3?stone:rosso,[k*1.901,y,.082],[.458,.306,.341],.015)
    }
    m.block(verde,[k*1.901,3.136,.107],[.573,.131,.397],.016)
    for (const y of [.217,1.031,1.995,2.913]) {
      m.block(iron,[k*1.165,y,-.083],[.638,.083,.09],.006)
      for (let j=0;j<6;j++) m.bead(bronze,[k*(.914+j*.094),y,-.039],.017)
    }
    m.at([k*.237,1.551,-.073],zero,()=>{
      rosette(m,zero,.129,brass)
      m.at([0,-.117,.059],front,()=>m.hoop(iron,zero,.126,.016,38,8))
      m.tube(brass,sequence(41,i=>{
        const a = 1.65*pi*i/40
        return [k*.126*sin(a),-.117+.126*cos(a),.074+.009*sin(4*a)]
      }),[.018,.012,.008,.004],8)
      m.bead(gilt,[0,.022,.092],[.031,.041,.029],14)
    })
  }
  m.block(istria,[0,.098,.132],[4.123,.196,.406],.021)
  for (let i=0;i<19;i++) {
    const wedge = (t:number,r:number):XY => [r*cos(pi*t),3.09+r*sin(t*pi)]
    const a = (i+.033)/19, b = (i+.967)/19
    panel(m,i%2?rosso:stone,[wedge(a,1.73),wedge(a,2.071),wedge(b,2.071),wedge(b,1.73)],.071,.217)
  }
  shell(m,[0,4.831,.217],.32,stone)
  garland(m,[0,5.239,.089],1.53,brass)
  for (const k of signs) {
    m.at([k*2.609,1.814,.072],front,()=>{
      m.disc(verde,zero,.242,.141)
      m.hoop(brass,[0,.07,0],.216,.014)
    })
    rosette(m,[k*2.609,1.814,.144],.178,istria)
  }
}

// The four houses on the corners of the canal have a second public
// elevation. Guests arriving by boat use the broad portal on the water.
function waterDoor(m: Workshop, st: Street, position: T.Matrix4, tint: Paint, h: number, n: number, seed: number) {
  const openings = [vault(0,.061,2.52,1.055,.758)]
  st.doors[0].push(frame(0,.052).scale(new T.Vector3(1.55,1.095,1)).premultiply(position))
  for (let j=0;j<n;j++) {
    const y = 4.27+j*(h-3.987)/n
    for (const k of signs) {
      const x = k*1.236
      openings.push(vault(x,y,y+1.52,.52))
      const window = frame(x,y).premultiply(position)
      st.windows[j%2].push(window)
      if (j===0) st.balconies.push(window)
      for (const side of signs) st.shutters[seed%3].push(window.clone()
        .multiply(frame(.57*side,0,.148,-.287*side)).multiply(frame(.242*side)))
    }
    cornice(m,stone,5.421,y-.28,0,.161)
  }
  piercing(m,tint,rectangle(0,h*.5,5.385,h),-.276,0,openings)
  for (const k of signs) {
    losses(m,k*1.973,.212,.005,.741,.917,seed*13+k)
    for (let j=0;j<11;j++) {
      m.block(stone,[k*1.273,.134+j*.226,.091],[.244,.211,.197],.009)
    }
    for (const y of [.132,.676]) {
      m.rod(iron,[k*1.714,y,0],[k*1.714,y,.136],.021)
      m.at([k*1.714,y-.112,.149],front,()=>m.hoop(iron,zero,.123,.016,28,7))
    }
  }
  for (let j=0;j<5;j++) {
    m.block(tone(porphyry,1-.14*j),[0,-.068-.176*j,.142+j*.061],[2.84,.17,.353+.123*j],.012)
  }
  garland(m,[0,3.557,.056],2.408,stone)
}

function house(s:Stage, st:Street, [along,w,tint,n,name,trade]:Front, edge:number, yaw:number, seed:number) {
  const across = Math.abs(sin(yaw))>.5
  const x = across?edge:along, z = across?along:edge
  const origin = frame(x,0,z,yaw), tr = (u:number,y=0,d=0,a=0)=>frame(u,y,d,a).premultiply(origin)
  const g = station(s.fixed,name,x,z,yaw)
  const rand = random(seed*4947)
  const palace = !trade && along===0
  const h0 = palace?5.835:3.987, storey = 2.923+rand()*.393
  const h = h0+n*storey, cut: XY[][] = []
  const count = Math.max(1,Math.floor(w/2.056))
  const pitch = w/count, deep = 5.64
  if (palace) {
    st.doors[1].push(tr(0,0,.018).scale(new T.Vector3(2.308,1.527,1.36)))
    cut.push(vault(0,.009,3.445,1.569,1.039))
    s.block(0,-21.323,4.14,.351)
  } else {
    st.doors[seed%2].push(tr(0))
    cut.push(vault(0,.01,2.255,.68))
  }
  for (const k of signs) {
    if (trade) {
      const u = k*(w/2-1.378)
      cut.push(vault(u,.539,2.212,.844))
      const at = tr(u)
      st.shops.push(at)
      if (!st.merchandise.has(trade)) st.merchandise.set(trade,[])
      st.merchandise.get(trade)!.push(at)
    } else if (w>5) {
      const u = k*(w/2-1.519)
      const y = palace?1.26:.737
      cut.push(vault(u,y,y+1.52,.52))
      st.windows[0].push(tr(u,y))
      st.balconies.push(tr(u,y+.03,-.04))
      s.block(x+u,z+.32,1.724,.637)
    }
  }
  for (let row=0;row<n;row++) {
    const y = h0+.261+row*storey
    for (let j=0;j<count;j++) {
      const u = (j+.5)*pitch-w/2
      cut.push(vault(u,y,y+1.52,.52))
      st.windows[rand()<.47?1:0].push(tr(u,y))
      const balcony = row===0 && ((j+seed)%2===0 || palace)
      if (balcony) st.balconies.push(tr(u,y))
      const open = balcony || rand()>.27
      for (const k of signs) {
        const angle = k*(open?-.184-.49*rand():pi-.068-.19*rand())
        const hinge = frame(.57*k,0,.15,angle).multiply(frame(k*.242))
        st.shutters[seed%3].push(tr(u,y).multiply(hinge))
      }
    }
  }
  carve(g,'Hot lime, rustication and exposed brick',m=>{
    const colour = dye(plaster,tint)
    piercing(m,colour,rectangle(0,h/2-.014,w,h+.028),-.323,0,cut)
    m.block(tone(cotto,.61),[0,h*.5,-deep+.15],[w,h,.31])
    for (const k of signs) {
      const bank = x+k*w*.5*cos(yaw)
      if (!across && (Math.abs(bank-9)<.01 || Math.abs(bank-16)<.01)) {
        const offset = -deep/2-.139
        m.at([k*w/2,0,offset],[0,k*half,0],()=>{
          waterDoor(m,st,tr(k*w/2,0,offset,k*half),colour,h,n,seed)
        })
      } else {
        m.block(tone(colour,.791),[k*(w/2-.076),h*.5,-deep/2-.014],[.138,h,deep-.029])
      }
      const span = w/2-(palace?2.01:.838)
      m.block(porphyry,[k*(w-span)*.5,.197,.041],[span,.405,.156],.017)
      m.block(stone,[k*(w-span)*.5,.416,.053],[span,.078,.199],.011)
    }
    quoins(m,w,h-.326)
    downpipe(m,w,h,seed%2?1:-1)
    for (let j=0;j<n;j++) cornice(m,j%2?stone:istria,w-.018,h0+j*storey,-.01,j===0 ? .277 : .112)
    for (const k of signs) {
      const u = k*(trade?1.083:w/2-.573)
      losses(m,u,.539+rand()*.483,.005,.284+rand()*.13,.37+rand()*.366,seed*51+k)
      if (count>=2) losses(m,k*(w/2-pitch),h0+.31+.48*rand(),.005,.55,.46+rand()*.75,seed*32+k)
    }
    if (palace) familyGate(m)
    if (trade) {
      m.block(chestnut,[0,3.43,.079],[3.474,.548,.128],.023)
      rim(m,brass,rectangle(0,3.43,3.28,.45),[[0,.14],[.009,.155],[.037,.155],[.052,.142]])
      for (const k of signs) {
        rosette(m,[k*1.865,3.449,.034],.12,stone)
        for (const j of signs) {
          const u = k*(w/2-1.378)+j*.732
          m.block(verde,[u,.319,.213],[.192,.235,.138],.012)
        }
      }
    }
  })
  if (trade) lettering(g,name,0,3.43,.146,3.291,.455,seed%2?'#492425':'#253934')
  roof(g,w,h,deep,seed)
}

export function houses(s:Stage) {
  let seed = 81
  for (const [fronts,wall,yaw] of [[west,-13,half],[east,23.4,-half],[north,-21.5,0],[south,11.72,pi]] as const) {
    const st = new Street()
    for (const dwelling of fronts) house(s,st,dwelling,wall,yaw,seed++)
    st.fit(s.fixed)
  }
  const terrace = station(s.fixed,'Caffè dell’Alba · outdoor service')
  const positions = [], chairs = []
  for (const [x,z,yaw] of [[2.562,9.068,.29],[6.289,8.92,-.14],[-10.87,8.53,.016]]) {
    s.block(x,z,1.056,.907)
    positions.push(frame(x,0,z,yaw))
    for (const k of signs) {
      const u = x+.856*k*sin(yaw), v = z+.856*k*cos(yaw)
      s.block(u,v,.655,.651)
      chairs.push(frame(u,0,v,(k>0?pi:0)+yaw+.206*k))
    }
  }
  carve(terrace,'Saucers and paring dishes',table,positions)
  carve(terrace,'Cabriole legs and pierced backs',seat,chairs)
}
