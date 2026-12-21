import * as T from 'three'
import { brass, bronze, ebony, gilt, ivory, mahogany, paint, rosewood, silver, tone, walnut, type Paint } from '../../furniture/finishes'
import { front, oval, pi, radial, sequence, signs, tau, Workshop, type P } from '../../furniture/workshop'
import { garland, leaf, rosette, screw, shell } from '../../furniture/ornament'
import type { Stage } from '../stage'
import { canvasMap, contact, group, half, material, plane, random, spark } from '../workshop'

const { sin,cos } = Math
const iron = paint('metal',0x465566), steel = paint('metal',0x839ba4)
const black = paint('satin',0x172531)
const turquoise = paint('prism',0x59ccc0), light = paint('filament',0x8fffdd)
const zero: P = [0,0,0]

// An identical top height across the different workshops keeps the moving
// parts at arm's length. The supports belong to the room, not to a HUD.
export const tableHeight = .78

function top(m: Workshop, veneer: Paint, edge: Paint, corner: number) {
  m.block(veneer,[0,.751,0],[.847,.058,.732],.008,corner)
  m.outline(edge,[0,.742,0],oval(.845,.731,corner,8),.0045,8)
  m.outline(edge,[0,.78,0],oval(.817,.698,corner,8),.0023)
  for (const k of signs) for (const j of signs) screw(m,[k*.396,.78,j*.334],.0046,edge)
}

/** A card table with a cockbeaded till, drop pulls, reeded legs and
 * individual marquetry lozenges. The ebony version has a red interior. */
function escritoire(m: Workshop, dark: boolean) {
  const outer = dark ? ebony : walnut, inner = dark ? paint('lacquer',0x982526) : rosewood
  for (const k of signs) for (const j of signs) {
    const x=k*.334, z=j*.276
    m.turn(brass,[x,0,z],[[0,.024],[.021,.034],[.033,.029],[.04,.024],[.066,.023]],24)
    m.flutes(outer,[x,0,z],16,[[.049,.024,0],[.102,.026,.003],[.424,.039,.006],[.483,.04,0]],.38*k)
    m.turn(outer,[x,.477,z],[[0,.037],[.022,.047],[.031,.049],[.041,.038],[.081,.044],[.104,.038]],36)
    for(const h of [.067,.458,.49,.519,.547]) m.hoop(gilt,[x,h,z], h<.1?.025:.041,.0034,32,7)
    m.block(outer,[x,.639,z],[.093,.173,.088],.006)
    rosette(m,[x,.641,z+j*.044],.036)
  }
  for (const k of signs) {
    m.block(outer,[k*.33,.642,0],[.071,.154,.519],.006)
    m.block(outer,[0,.642,k*.273],[.607,.168,.067],.005)
    m.block(inner,[0,.642,k*.307],[.569,.14,.028],.008)
    m.at([0,.642,k*.322],[0,k<0?pi:0,0],()=>{
      m.at(zero,front,()=>m.outline(brass,zero,oval(.549,.116,.011),.0027))
      for (const j of signs) {
        m.bead(brass,[j*.234,0,.007],[.017,.021,.011],19,9)
        m.at([j*.234,-.019,.019],front,()=>m.hoop(gilt,zero,.019,.0032,25,7))
      }
    })
  }
  m.block(outer,[0,.562,0],[.766,.029,.634],.007)
  m.block(inner,[0,.715,0],[.794,.022,.665],.004)
  for (let i=-17;i<=17;i++) {
    m.at([i*.021,.712,.333],[0,0,pi/4],()=>m.block(i%2?ivory:gilt,zero,[.011,.011,.002]))
  }
  garland(m,[0,.531,.313],.49,brass)
  top(m,outer,gilt,.034)
}

function gardenStone(m: Workshop) {
  const chalk = paint('alabaster',0xffedc9), verdigris = paint('metal',0x5b8f77)
  m.block(chalk,[0,.035,0],[.687,.07,.604],.017,.026)
  m.turn(chalk,zero,[[.064,.291],[.092,.295],[.107,.284],[.114,.222],[.137,.209],[.159,.186]],64)
  m.flutes(chalk,zero,36,[[.147,.177,0],[.195,.166,.015],[.307,.169,.014],[.444,.178,.014],[.488,.183,0]])
  for (const h of [.148,.462,.493]) m.hoop(verdigris,[0,h,0],.183,.008,56,9)
  radial(18,a=>m.at(zero,[0,a,0],()=>{
    leaf(m,chalk,[0,.446,.176],.134,.03)
    leaf(m,tone(chalk,.81),[0,.192,.164],.127,.019,.011)
    m.bead(verdigris,[0,.491,.182],.007)
  }))
  m.turn(chalk,zero,[[.49,.181],[.533,.202],[.559,.247],[.568,.268],[.611,.291]],56)
  m.block(chalk,[0,.638,0],[.71,.157,.64],.016,.029)
  for (const k of signs) {
    m.at([k*.352,.607,0],[0,half*k,0],()=>shell(m,zero,.106,verdigris))
    m.outline(chalk,[0,.632+k*.068,0],oval(.721,.649,.033,6),.018,9)
  }
  top(m,chalk,verdigris,.042)
}

function trunk(m: Workshop) {
  const leather = paint('damask',0x713d2c), canvas = paint('batiste',0x374b42)
  for(const k of signs)for(const j of signs)m.disc(bronze,[k*.327,.011,j*.256],.031,.022,22)
  for(const [base,h,colour] of [[.017,.342,canvas],[.373,.352,leather]] as const) {
    m.block(colour,[0,base+h/2,0],[.763,h,.626],.024,.043)
    for (const k of signs) {
      m.block(walnut,[k*.344,base+h/2,0],[.052,h+.011,.65],.008,.017)
      m.block(tone(leather,.63),[k*.229,base+h/2,0],[.052,h+.014,.658],.007,.022)
      m.at([k*.229,base+h*.67,.33],front,()=>{
        m.outline(brass,zero,oval(.061,.087,.009),.004,7)
        m.block(gilt,[0,.002,.009],[.005,.005,.046])
      })
      for(let i=0;i<14;i++)for(const j of signs) m.bead(ivory,[k*.229+j*.019,base+.036+i*.021,.329],.0019)
      for(const j of signs)for(const q of [base+.031,base+h-.031]) {
        m.block(brass,[k*.341,q,j*.299],[.097,.057,.073],.015)
        for (const side of signs) m.bead(gilt,[k*.341+side*.026,q,j*.337],.006)
      }
    }
    m.outline(bronze,[0,base+h*.641,0],oval(.758,.624,.038),.005,7)
  }
  for(const k of signs) {
    m.tube(leather,[[k*.117,.19,.318],[k*.101,.213,.355],[k*.053,.233,.372],[0,.233,.372]],.011,11,24)
    m.bead(brass,[k*.117,.19,.32],.022,17,7)
  }
  top(m,mahogany,bronze,.025)
}

function packingCase(m: Workshop) {
  const pine = paint('veneer',0xc99252), tar = paint('satin',0x35302b)
  for (const k of signs) {
    for (const j of signs) m.block(walnut,[k*.341,.371,j*.27],[.069,.741,.069],.005)
    for(let i=0;i<8;i++) {
      const y = .054+i*.09, timber = tone(pine,.88+.115*cos(i*71))
      m.block(timber,[0,y,k*.327],[.816,.082,.044],.004)
      m.block(timber,[k*.385,y,0],[.032,.082,.607],.003)
      for (const j of signs) m.bead(iron,[k*.356,y,j*.35],.005)
    }
    m.at([k*.409,.359,0],[pi*.217,0,0],()=>m.block(rosewood,zero,[.035,.081,.837],.004))
    m.block(tar,[k*.271,.362,0],[.034,.722,.714],.004)
    for (let i=0;i<6;i++) m.bead(brass,[k*.271,.048+.118*i,.357],.0055)
  }
  // A coil of three-strand cord tied through a pair of grommets.
  for(let j=0;j<3;j++)m.tube(j===1?pine:ivory,sequence(125,i=>{
    const u=i/124, a=u*tau*12+j*tau/3
    return [(u-.5)*.303,.29-.131*sin(pi*u)+.004*sin(a),.361+.004*cos(a)]
  }),.0046,6)
  for(const k of signs)m.at([k*.151,.29,.353],front,()=>m.hoop(iron,zero,.017,.004))
  top(m,walnut,iron,.017)
}

function lattice(m: Workshop) {
  m.block(black,[0,.021,0],[.627,.04,.603],.01,.061)
  m.hoop(light,[0,.05,0],.26,.004,80)
  radial(16,(a,i)=>m.at(zero,[0,a,0],()=>{
    const point=(t:number):P=>[.09*sin(pi*t),.044+.658*t,.251-.164*sin(pi*t)]
    m.tube(turquoise,sequence(17,j=>point(j/16)),[.026,.01,.024],7)
    m.tube(i%4 ? silver : light,sequence(17,j=>{
      const [x,y,z]=point(j/16)
      return [x,y,z+.022]
    }),.003,6)
    for (const k of signs) m.rod(light,[0,.054,.269],[.092*k,.283,.151],.0018)
  }))
  m.turn(turquoise,zero,[[.171,0],[.342,.112],[.378,.112],[.566,0]],7)
  for(let n=0;n<6;n++)m.hoop(n%2?light:steel,[0,.223+.057*n,0],.19+.008*sin(n),.003,44)
  m.block(iron,[0,.651,0],[.671,.127,.611],.027,.074)
  top(m,black,light,.081)
}

function design(s: Stage) {
  if ('volume' in s.setting) {
    const style = s.setting.stand
    switch (style) {
      case 'ebony': case 'desk': return (m: Workshop) => escritoire(m,style==='ebony')
      case 'stone': return gardenStone
      case 'trunk': return trunk
      case 'crate': return packingCase
      case 'lattice': return lattice
    }
  }
  if (['garage','fuel','accident','wilson','ashes','walk','crowd','cody','beach','coast'].includes(s.id)) return packingCase
  if (['train','penn','louisville','winter','lift','bridal','mckee','plaza','upstairs','taxi','avenue','october',
    'ride','driving','pursuit','homeward','astoria','bridge','ditch','cars'].includes(s.id)) return trunk
  if (!s.inside) return gardenStone
  return (m: Workshop) => escritoire(m,false)
}

function nameplate(title: string, future: boolean) {
  const rng = random(title.length*115)
  const map = canvasMap(1024,192,c=>{
    c.fillStyle = future ? '#102025' : '#30261e'
    c.fillRect(0,0,1024,192)
    for(let i=0;i<3200;i++){
      c.fillStyle=i%2?'#ffeece0a':'#03070419'
      c.fillRect(rng()*1024,rng()*192,2+38*rng(),.5+2*rng())
    }
    c.strokeStyle = future ? '#66acaf' : '#c99e5a'
    c.lineWidth = 2.25
    c.strokeRect(7,7,1010,178)
    c.strokeRect(13,13,998,166)
    for(const x of [74,950]) {
      for (const k of signs) {
        c.beginPath()
        c.moveTo(x,61)
        c.lineTo(x+16*k,96)
        c.lineTo(x,131)
        c.stroke()
      }
    }
    c.textAlign='center'
    c.textBaseline='middle'
    c.font=future?'bold 76px monospace':'bold 81px Georgia, serif'
    c.fillStyle=future?'#a5fff4':'#ffe2a0'
    c.fillText(title,512,99,774)
  })
  map.name = 'Engraved title'
  return new T.MeshStandardMaterial({
    map, roughness:.49, metalness:.21, emissiveMap:map,
    emissive:0xffffff, emissiveIntensity:future?.6:.27,
  })
}

export function stand(s: Stage, where: NonNullable<Stage['secret']>, title: string) {
  const { x,y,z,yaw } = where
  const g = group(s.fixed,x,y,z,yaw)
  const future = 'volume' in s.setting && s.setting.stand === 'lattice'
  g.name = 'Cabinet of curiosities'
  const m = new Workshop()
  design(s)(m)
  const frame = future ? silver : brass
  // A brass or chrome swan neck carries a real miniature reading light.
  m.tube(frame,[[-.376,.749,-.318],[-.376,1.371,-.318],[-.375,1.5,-.274],
    [-.367,1.573,-.174],[-.349,1.578,-.075],[-.328,1.546,-.041]],.008,11,32)
  m.disc(frame,[-.376,.787,-.318],.027,.023)
  m.turn(frame,[-.376,.784,-.318],[[.004,.018],[.022,.016],[.041,.012]],20)
  m.at([-.328,1.546,-.041],[0,0,.531],()=>{
    m.turn(frame,zero,[[-.053,.058],[-.041,.056],[-.022,.042],[0,.019],[.02,.012]],34)
    m.hoop(bronze,[0,-.05,0],.056,.003,36)
    m.bead(light,[0,-.058,0],[.041,.021,.041],24,11)
  })
  // Recessed enamel plate and real slotted screws.
  m.block(frame,[0,.64,.357],[.53,.11,.018],.006)
  for (const k of signs) m.at([k*.245,.641,.367],front,()=>screw(m,zero,.0059,frame))
  const glow = material('curio:lamps',()=>new T.MeshBasicMaterial({vertexColors:true,
    color:new T.Color(future?0xc2f5ff:0xffd891).multiplyScalar(2.48)}))
  const parts = group(g)
  parts.name=g.name
  for(const [key,batch] of m.batches) {
    const part: T.Mesh = batch.mesh(key)
    if(key==='filament')part.material=glow
    parts.add(part)
  }
  plane(g,nameplate(title,future),.512,.096,0,.64,.367)
  contact(g,0,0,0,1.19,1.05)
  const at = new T.Vector3(-.296,1.489,-.041).applyAxisAngle(new T.Vector3(0,1,0),yaw)
  const hue = future ? 0xc3f6ff : 0xffdead
  s.lightAt(x+at.x,y+at.y,z+at.z,hue,s.late?.65:.43,1.46)
  spark(g,-.3,1.489,-.041,hue,.251,.33)
}
