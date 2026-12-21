import { Color, Group, SkinnedMesh, type MeshPhysicalMaterial } from 'three'
import type { Player, Visit } from '../../volumes/leagues/story'
import type { Stage } from '../../world/stage'
import { finish, type Suit } from '../fitting/wardrobe'
import { ease, fade, v } from '../fitting/pattern'
import type { Actor, Role } from '../index'
import { Fitting } from '../fitting/cut'
import { portrait, type PortraitFit, type PortraitRole, type Study } from '../portrait'
import { whiskers } from './barber'
import { apparatus, pressure } from './diving'
import { dressing, hat, mask, spectacles } from './millinery'
import { harpooner, officer, professor, respite, shirtsleeves, shore, valet, washed, winter } from './passengers'
import { islandCrew, islander, swimmer } from './shores'
import { principals, type Style } from './studies'
import { civilian, command, dress, infirmary, working } from './uniforms'
import { cards, identity, type Identity } from './watches'

export type Look = 'ordinary'|'travel'|'wet'|'linen'|'rest'|'sleeves'|'yard'|'shore'|'polar'|'flight'|'recovery'|'haven'|
  'masked'|'submerged'|'bank'|'period'|'ink'|'worn'
export type Change = { from: Look; to?: Look; at?: number; until?: number }
export type Part = [name:string, body:Role, coat:string, stature:number, hair:number, skin:number, style:Style]
const {sin,cos,PI,abs}=Math
const registered=new Map<string,PortraitRole>(), wearers=new Map<Role,Identity>()
const diving=(look:Look)=>look==='submerged'||look==='bank'

function suit(f: PortraitFit, id: Identity, look: Look): Suit {
  const travel=look==='travel'||look==='wet'
  if(diving(look))return pressure(f,id,look==='bank')
  if(look==='polar'||look==='flight'||look==='haven')return winter(f,id,look==='flight',look==='haven')
  if(look==='linen'||look==='rest')return washed(f,id,look==='rest')
  if(look==='sleeves')return shirtsleeves(f)
  if(look==='shore'||look==='yard')return shore(f,id,look==='yard')
  if(look==='recovery')return respite(f,id)
  if(look==='period')return ['Widow','Shawl','Bonnet','Fan'].includes(id)?dress(f,id,true):working(f,id,true)
  switch(id) {
    case 'Aronnax': return professor(f,travel)
    case 'Land': return harpooner(f,travel,look==='worn')
    case 'Conseil': return valet(f,travel)
    case 'Mate': case 'Nemo': case 'Farragut': return officer(f,id,look==='worn')
    case 'Seaman': return infirmary(f)
    case 'Baker': case 'Watch': case 'Higginson': case 'Anderson': case 'Dillon':
    case 'Perouse': case 'Langle': case 'Urville': case 'Renaud': case 'Vigo':
      return command(f,id)
    case 'Trader': case 'Guide': return islandCrew(f,id)
    case 'Pesca': case 'Diver': return swimmer(f,id)
    default: return cards[id].style==='island'?islander(f,id):civilian(f,id)
  }
}

function headdress(f: PortraitFit,id: Identity,look: Look) {
  if (diving(look)||look==='wet'||look==='linen'||look==='rest'||look==='ink'||look==='recovery')return
  if (look==='polar'||look==='flight'||look==='haven')return hat(f,id,'otter')
  if (look==='masked')mask(f)
  if (look==='period') {
    if(cards[id].style!=='frock') hat(f,id,'sail')
    return
  }
  if (look==='yard')return hat(f,id,'watch')
  if (id==='Nemo'||id==='Mate')return hat(f,id,'otter')
  if (id==='Renaud'||id==='Vigo'||id==='Perouse'||id==='Langle')return hat(f,id,'tricorn')
  if (id==='Urville')return hat(f,id,'bicorne')
  if (id==='Seaman')return hat(f,id,'wrap')
  if (id==='Watch'||id==='Higginson'||cards[id].style==='captain')return hat(f,id,'captain')
  if (cards[id].style==='wool')return hat(f,id,'wool')
  if (cards[id].style==='mariner'&&id!=='Frenchman'&&id!=='Helm')hat(f,id,'watch')
}

function clothe(f:PortraitFit,id:Identity,look:Look) {
  const s=suit(f,id,look)
  if (look==='ink') {
    for(const field of [s.body,...s.arms.map(a=>a.at)]) for(let i=0;i<(id==='Nemo'?34:16);i++){
      const a=1.32*sin(i*7), h=.569+.31*cos(i*11), w=.14+.092*cos(i*5)
      s.coat.patch(5,4,(u,t)=>[field(a+(u-.5)*w+.074*t,h+(.5-t)*w*.384,4+1.1*sin(PI*u)),
        fade(0x211922,.81+.21*sin(i))])
    }
  }
  finish(s)
  if (look==='wet') {
    for(const mesh of [f.fabric,f.trim,f.jewels]) {
      mesh.material.roughness=.372
      mesh.material.color.multiplyScalar(.517)
    }
  }
  if (cards[id].style==='naturalist'&&look!=='wet'&&look!=='linen'&&look!=='rest')spectacles(f,id)
  if (id==='Aronnax'&&look==='recovery')dressing(f)
  headdress(f,id,look)
}

// Use the same actual bone references, not a parallel performance. Only
// the three wardrobe streams and their small fitted parts get a second
// cut. The worker sees the alternative streams under their original class.
function wardrobe(f:PortraitFit,id:Identity,from:Look,to?:Look) {
  const card=cards[id], root=f.face.parent!
  const common=new Group()
  common.name='Personal fittings'
  if(card.beard&&from!=='masked') {
    whiskers(f,card.name,card.hair.dye,card.beard)
    common.add(root.getObjectByName(`Nautilus · Whiskers · ${card.name}`)!)
    root.add(common)
  }
  if(id==='Nemo'||id==='Land'||id==='Hercules'||id==='Mate') {
    const {position,normal}=f.face.geometry.attributes, point=v()
    for(let i=0;i<position.count;i++) {
      if(abs(position.getX(i))<f.p.handL.x-.017)continue
      const finger=ease(f.p.handL.z-.016,f.p.handL.z+.122,position.getZ(i))
      const delta=id==='Nemo'?-.00109*finger:id==='Hercules'?.00244:.00163
      point.fromBufferAttribute(normal,i).multiplyScalar(delta)
      position.setXYZ(i,position.getX(i)+point.x,position.getY(i)+point.y,position.getZ(i)+point.z)
    }
  }
  clothe(f,id,from)
  if (!to)return
  const spare=new Group()
  for (const part of [f.face,f.hair,f.eyes,f.fabric,f.trim,f.jewels])spare.add(part.clone())
  const next=new Fitting(spare,f.role)
  clothe(next,id,to)
  spare.remove(next.face,next.eyes,next.hair)
  for(const cloth of [next.fabric,next.trim,next.jewels]) {
    cloth.userData.refineAs=cloth.name
    cloth.name=`Change · ${cloth.name}`
  }
  spare.name='Second cut'
  spare.visible=false
  root.add(spare)
}

function study(id: Identity,look:Look): Study {
  const face=cards[id].study
  if(look!=='worn')return face
  if(id==='Land')return {...face,planes:[6,5,8,12,8,3],orbit:[1,-4,.7,2,-6,2],
    mouth:[12,-17,0,-5,1],pigment:[0xbe8464,face.pigment[1],47]}
  return {...face,planes:[7,3,9,-3,5,10],orbit:[5.3,-2,1.4,7,1,4],
    mouth:[8,9,1,-3,-.5],pigment:[0xc79878,face.pigment[1],51]}
}

export function appearance(id:Identity,from:Look='ordinary',to?:Look):PortraitRole {
  const key=`leagues:${id}:${from}${to?`+${to}`:''}`
  const found=registered.get(key)
  if(found)return found
  const {name,donor,hair,motion,beard}=cards[id]
  const [pitch,tempo,stance,smile,lap]=motion
  const worn=from==='worn'
  const soaked=from==='wet'||from==='linen'
  const role=portrait(key,{
    name,donor,study:study(id,from),
    hair:soaked?{...hair,loft:[hair.loft[0]*.51,hair.loft[1]*.387],sweep:hair.sweep*.32}:hair,
    stubble:worn?.59:beard?.41:0,
    motion:worn?[pitch+.021,tempo*.923,stance,smile-.048,lap]:
      diving(from)?[pitch+.017,tempo*.963,stance+.009,smile,lap+.03]:motion,
    wardrobe:f=>wardrobe(f,id,from,to),
  })
  registered.set(key,role)
  wearers.set(role,id)
  return role
}

export function ticket(id:Identity,name=cards[id].name):Part {
  const card=cards[id]
  return [name,appearance(id),'#'+card.coat.toString(16).padStart(6,'0'),card.scale,
    card.hair.dye[0],card.study.pigment[0],card.style]
}
export const roster=Object.fromEntries((Object.keys(principals) as Player[]).map(id=>[id,ticket(id)])) as Record<Player,Part>
export function character(v:Visit,part:Part):Identity {
  const key=wearers.get(part[1])
  if(!key)throw new Error(`Missing Leagues casting for ${part[0]}`)
  return identity(v,key)
}

// Paragraphs plus fractions, not elapsed time. Only a *cut* is selected
// here; an actor's position, hands, speech and posture remain the script's.
export function changes(v:Visit,id:Identity,suit:boolean):Change {
  const {motif:m,line}=v, d=Math.floor(line/10000)
  const professor=id==='Aronnax', valet=id==='Conseil', ned=id==='Land', chief=id==='Nemo'
  const guest=professor||valet||ned, leads=guest||chief
  if(id==='Diver'||id==='Pesca')return {from:'ordinary'}
  if(m==='boots')return ned||!leads&&id!=='Hercules'?{from:'ordinary'}:
    {from:'ordinary',to:'submerged',at:10.605}
  if(m==='shallow'&&leads)return {from:'ordinary',to:'bank',at:professor?18.502:chief?18.678:valet?18.717:19.11}
  if(m==='noLight'&&(chief||professor))return {from:'ordinary',to:'submerged',at:chief?27.173:27.277}
  if(m==='sharks'&&suit)return {from:'submerged',to:'ordinary',at:25.22}
  if(m==='vermilion'&&suit)return {from:'ordinary',to:'submerged',at:44.197}
  if(m==='thanks'&&leads)return {from:'bank'}
  if(m==='cutters'&&ned)return {from:'ordinary',to:'submerged',at:15.05,until:15.555}
  if(m==='narrow'&&suit&&(professor||chief))return {from:'submerged',to:'ordinary',at:17.397,until:18.978}
  if(m==='lastWatch'&&suit&&guest)return {from:'submerged',to:'ordinary',at:42.54}
  if(suit)return {from:d===26?'bank':'submerged'}
  if(m==='knock'&&!guest&&id!=='Mate')return {from:'masked'}
  if(m==='island')return {from:'yard'}
  if((m==='perouse'||m==='convoy')&&!['Renaud','Vigo','Perouse','Langle'].includes(id))return {from:'period'}
  if((d===36||d===37)&&v.horizon==='snow')return {from:'polar'}
  if(m==='under'&&guest)return {from:'polar',to:'ordinary',at:35.5}
  if(m==='inkCloud')return {from:'ordinary',to:'ink',at:61.36}
  if(m==='mourning'&&chief)return {from:'ink'}
  if((ned||chief)&&line>=420004&&d<46&&m!=='escape'&&m!=='maelstrom')return {from:'worn'}
  if(!guest)return {from:'ordinary'}
  if(d<=6)return {from:'travel'}
  if(m==='swimmer')return {from:'wet',to:'linen',at:professor?24.733:25.399}
  if(m==='monogram')return {from:ned?'wet':'linen',to:'ordinary',at:professor?43.546:valet?43.641:43.69}
  if(d<=8)return {from:ned?'wet':'linen'}
  if(professor) {
    if(m==='journal')return {from:'rest',to:'ordinary',at:2.265}
    if(m==='air')return {from:'rest',to:'ordinary',at:34.787}
    if(m==='beforeDawn')return {from:'rest',to:'ordinary',at:1.815}
    if(m==='heat')return {from:'ordinary',to:'sleeves',at:82.552}
    if(m==='santorin')return {from:'sleeves',to:'ordinary',at:105.682}
    if(m==='delay')return {from:'ordinary',to:'flight',at:29.291}
    if(m==='barren')return {from:'flight'}
    if(m==='bankers')return {from:'rest'}
    if(m==='westward')return {from:'rest',to:'ordinary',at:13.419}
    if(m==='mud')return {from:'rest',to:'ordinary',at:1.61}
    if(m==='list')return {from:'ordinary',to:'rest',at:1.608}
    if(m==='whisper')return {from:'rest'}
    if(m==='notes')return {from:'ordinary',to:'flight',at:15.057}
    if(m==='enough')return {from:'flight'}
  }
  if(m==='hunger'||d===20||m==='picnicEnds'||m==='blackKeys'||m==='caldera'||m==='honey'||m==='miners')return {from:'shore'}
  if(m==='escape'||m==='maelstrom')return {from:'flight'}
  if(d===46)return {from:m==='answer'?'haven':'recovery'}
  return {from:'ordinary'}
}

export function costume(s: Stage, visit: Visit, person: Actor, id: Identity, change: Change, handheld: boolean) {
  const {root}=person
  const {from,to,at,until}=change
  const next=root.getObjectByName('Second cut'), original=['Fabric','Trim','Jewels','Fittings'].map(n=>root.getObjectByName(n)!)
  if(next) {
    const alternate=next.getObjectByName('Change · Fabric') as SkinnedMesh
    alternate.morphTargetInfluences=(original[0] as SkinnedMesh).morphTargetInfluences
  }
  const gear=diving(from)||to&&diving(to)?apparatus(s,visit,person,id,handheld):undefined
  const jewels=root.getObjectByName('Nautilus · Amulet bracelet')
  const dressing=root.getObjectByName('Nautilus · Outer dressing')
  const face=(root.getObjectByName('Face') as SkinnedMesh).material as MeshPhysicalMaterial
  const base=face.color.clone()
  const blue=visit.motif==='loan'&&id==='Aronnax'?new Color(0x795776):undefined
  const pale=visit.motif==='blackFlag'&&id==='Nemo'?new Color(0xe7c6a2):undefined
  const sample=(_:number,line:number)=>{
    const p=Math.round(line%10000*1e8)/1e8
    // 39:19 compresses several watches into one paragraph. Aronnax comes
    // in for air, returns to the trench, and walks below with the captain.
    const relief=visit.motif==='narrow'&&(id==='Aronnax'&&p>=19.17&&p<19.61||p>=19.971)
    const changed=!!to&&at!==undefined&&(relief||p>=at&&(until===undefined||p<until))
    const look=changed?to:from
    root.userData.leaguesLook=look
    if(next) {
      for(const part of original)part.visible=!changed
      next.visible=changed
    }
    gear?.(p,diving(look))
    if(jewels)jewels.visible=line<210043.92
    if(dressing)dressing.visible=p<23.296||p>=24.827
    if(blue)face.color.copy(base).lerp(blue,.81*ease(48.45,48.211,p)+.19*ease(48.97,48.68,p))
    if(pale)face.color.copy(base).lerp(pale,ease(23,23.13,p))
  }
  sample(0,visit.line)
  const details=s.script?.details??s.ticks
  if(next||gear||jewels||dressing||blue||pale)details.push(sample)
}
