import { Color, Group, SkinnedMesh, type MeshPhysicalMaterial } from 'three'
import type { Actor } from '../index'
import { fitHair } from '../fitting/hair'
import { finish } from '../fitting/wardrobe'
import { ease } from '../fitting/pattern'
import { portrait, type PortraitFit, type PortraitRole } from '../portrait'
import type { Visit } from '../../volumes/time-machine/story'
import { anatomy } from './anatomy'
import { silk, workskin } from './descendants'
import { features } from './features'
import { hair, type Dressing } from './hair'
import { bindings, foot, looseHeel } from './lasts'
import { town, type Event } from './richmond'
import { company, isEloi, isMorlock, sitter, studies, topology, type Player, type Sitter } from './studies'
import { traveller, type Trip } from './traveller'

type Look = Trip | Event | 'silk' | 'workskin'
type Change = [before: Look, ...later: Look[]]

// The journey is a story inside the second Thursday. The two cuts to
// that evening are deliberately not consecutive with the expedition.
function looks(v: Visit, id: Sitter, hat: boolean): Change {
  if (isEloi(id)) return ['silk']
  if (isMorlock(id)) return ['workskin']
  const { beat, line } = v
  if (id !== 'traveller') {
    if (id === 'editor' && beat === 'cab') return ['evening', 'outside']
    if (id === 'narrator' && beat === 'lever' && !hat) return ['outside', 'nightshirt', 'day']
    if (id === 'narrator' && beat === 'waiting') return ['day', 'later']
    if (id === 'narrator' && beat === 'mallow') return ['later']
    if (hat && (id === 'doctor' || id === 'narrator' || id === 'editor')) return ['outside']
    if ((id === 'narrator' || id === 'doctor') && (beat === 'linnaean' || line >= 160019)) return ['day']
    return ['evening']
  }
  if (line < 30001) return ['host']
  if (beat === 'door' || beat === 'displaced' || beat === 'limp') return ['home']
  if (beat === 'headlines') return ['home', 'tale']
  if (line >= 160019) return ['camera']
  if (line < 40001 || beat === 'pause' || line >= 160001) return ['tale']
  if (line < 40007) return ['laboratory']
  if (line < 50001) return ['rain']
  if (line < 70007) return ['garden']
  if (beat === 'rescue') return ['brambles', 'sleeves']
  if (line < 100004) return ['brambles']
  if (beat === 'stars') return ['loose', 'sleeves']
  if (beat === 'dawn') return ['loose', 'stockings']
  if (line < 100012) return ['loose']
  if (line < 120009) return ['stockings']
  if (beat === 'ashes') return ['smoke', 'bound']
  if (line < 120016) return ['smoke']
  return ['bound']
}

function barber(look: Look): Dressing {
  switch (look) {
    case 'later': return 'later'
    case 'rain': return 'wet'
    case 'garden': case 'brambles': case 'sleeves': case 'loose': case 'stockings': return 'wind'
    case 'smoke': case 'bound': case 'home': return 'ash'
    default: return 'brushed'
  }
}

function dress(f: PortraitFit, id: Sitter, look: Look, cloth: number, custom?: number) {
  if (isEloi(id)) finish(silk(f, id, custom))
  else if (isMorlock(id)) finish(workskin(f, id))
  else if (look === 'day' || look === 'outside' || look === 'later' || look === 'evening' || look === 'nightshirt') {
    if (id === 'traveller') throw new Error('Missing travelling coat')
    finish(town(f, id, look, custom ?? cloth))
  } else {
    if (look === 'silk' || look === 'workskin') throw new Error('Wrong century')
    finish(traveller(f, look))
    if (look === 'loose') looseHeel(f)
  }
}

const hosiery = (name: string) => name === 'Nail in the loose heel' || name === 'Shoe eyelets'

/** Cut the alternate clothes first. Copy only the affected skinned
 * pieces under the same armature. Refine both sets under one appearance
 * key: the grip objects, face, fingers, step and lap never change owners. */
function outfit(f: PortraitFit, id: Sitter, change: Change, hat: boolean, dye: number, custom?: number) {
  anatomy(f, id)
  const [first, second] = change
  const root = f.face.parent!, fittings = root.getObjectByName('Fittings')!
  root.userData.sitter = id
  root.userData.look = first
  for (const [i, look] of change.slice(1).entries()) {
    const standby = new Group()
    standby.name = i ? 'Next morning' : 'Change of clothes'
    standby.userData.look = look
    standby.visible = false
    root.add(standby)
    const copy = (mesh: SkinnedMesh) => {
      const other = mesh.clone(false)
      other.name = `${i ? 'Morning' : 'Change'} · ${mesh.name}`
      other.userData.refineAs = mesh.name
      standby.add(other)
    }
    if (look === 'bound') bindings(f)
    else if (look === 'stockings') {
      const { normalMap, roughnessMap } = f.fabric.material
      f.stitch('Change · Jewels', foot(f, 'sock', 0x8c7e69, 193, 49), { roughness: .9, normalMap, roughnessMap })
      fittings.getObjectByName('Change · Jewels')!.userData.refineAs = 'Jewels'
    } else {
      dress(f, id, look, dye, custom)
      copy(f.fabric)
      if (look !== 'sleeves') { copy(f.trim); copy(f.jewels) }
    }
    if (barber(first) !== barber(look)) {
      const original = f.hair.geometry
      fitHair(f, hair(id, barber(look)))
      copy(f.hair)
      f.hair.geometry = original
    }
    standby.add(...fittings.children.slice())
  }
  dress(f, id, first, dye, custom)
  if (second) {
    const initial = new Group()
    initial.name = 'First fittings'
    for (const part of fittings.children.slice()) {
      if (second === 'bound' || second === 'stockings' && !hosiery(part.name)) continue
      if (second === 'sleeves' && hosiery(part.name)) continue
      initial.add(part)
    }
    fittings.add(initial)
  }
  features(f, id, hat || second === 'nightshirt')
  if (second === 'nightshirt') fittings.getObjectByName('First fittings')!.add(fittings.getObjectByName('Millinery · narrator')!)
}

const keys = new Map<string, PortraitRole>()
export function appearance(v: Visit, who: Player, variant = 0, hat = false, colour?: string) {
  const id = sitter(who, variant, v.beat === 'terrace')
  const change = looks(v, id, hat)
  const style = barber(change[0])
  const custom = colour ? new Color(colour).getHex() : undefined
  const key = `time-machine:${id}:${change.join('-')}${hat ? ':hat' : ''}${custom === undefined ? '' : ':' + custom.toString(16)}`
  const known = keys.get(key)
  if (known) return known
  const [name, , cloth] = company[who]
  const role = portrait(key, {
    ...studies[id], name, donor: topology(who, id), young: id === 'small', hair: hair(id, style),
    stubble: id === 'traveller' ? 1 : id === 'cabman' ? .68 : id === 'porter' ? .43 : 0,
    wardrobe: f => outfit(f, id, change, hat, cloth, custom),
  })
  keys.set(key, role)
  return role
}

export function local(v: Visit, line: number) {
  return Math.round((line - Math.floor(v.line / 10000) * 10000) * 1e8) / 1e8
}

function changed(v: Visit, p: number) {
  switch (v.beat) {
    case 'headlines': return p >= 12.906
    case 'rescue': return p >= 7.594 && p < 7.861
    case 'stars': return p >= 10.063
    case 'dawn': return p >= 12.956
    case 'ashes': return p >= 16.542
    case 'cab': return p >= 18.202
    case 'lever': return p >= 19.191
    case 'waiting': return p >= 27.819
    default: return false
  }
}

export function continuity(a: Actor, v: Visit) {
  const { root } = a
  const part = (name: string) => root.getObjectByName(name)!
  const alternate = part('Change of clothes'), first = root.userData.look
  const host = root.userData.sitter === 'traveller'
  if (!host && !alternate && first !== 'later') return
  const morning = part('Next morning')
  const fabric = part('Fabric') as SkinnedMesh
  const other = [part('Change · Fabric'), part('Morning · Fabric')].filter(o => o instanceof SkinnedMesh)
  const before = [part('First fittings')]
  for (const name of ['Hair', 'Fabric', 'Trim', 'Jewels']) if (part(`Change · ${name}`)) before.push(part(name))
  const skin = (part('Face') as SkinnedMesh).material as MeshPhysicalMaterial
  const chin = part('Half-healed cut'), cheek = part('Mark on the cheek'), hands = part('Scars on the knuckles')
  const after = v.line >= 50001 && v.line < 160001 && v.beat !== 'pause'
  const flush = new Color(0xe6b29c)
  return (_t: number, line: number) => {
    const p = local(v, line)
    if (alternate) {
      if (morning) morning.visible = p >= 19.299
      alternate.visible = changed(v, p) && !morning?.visible
      for (const obj of before) obj.visible = !alternate.visible && !morning?.visible
      root.userData.look = morning?.visible ? morning.userData.look : alternate.visible ? alternate.userData.look : first
      for (const coat of other) {
        coat.morphTargetInfluences![0] = fabric.morphTargetInfluences![0]
        coat.morphTargetInfluences![1] = fabric.morphTargetInfluences![1]
      }
    }
    if (root.userData.sitter === 'narrator') {
      const late = root.userData.look === 'later'
      skin.color.set(late ? 0xc29a80 : studies.narrator.study.pigment[0])
      skin.normalScale.setScalar(late ? .479 : .371)
    }
    if (!host) return
    const look = root.userData.look as Trip
    chin.visible = after || look === 'home' || v.beat === 'greeting' && p >= 11.888
    cheek.visible = after && (v.line > 70004 || v.beat === 'stolen' && p >= 4.293) || look === 'home'
    hands.visible = look === 'home' || look === 'tale' || look === 'camera' ||
      after && (v.line > 70007 || v.beat === 'search' && p >= 7.367)
    const beard = skin.userData.stubble
    beard.value = look === 'home' || look === 'bound' || look === 'smoke' ? .86
      : after ? ease(60001, 110001, line) * .678 : 0
    if (look === 'home') {
      skin.color.set(0xe2d3c4).lerp(flush, v.beat === 'door' ? .489 * ease(8.62, 8.744, p)
        : v.beat === 'headlines' ? .489 : 0)
    } else skin.color.set(look === 'tale' ? 0xe8cbbb : look === 'host' ? 0xe5b39e : studies.traveller.study.pigment[0])
  }
}
