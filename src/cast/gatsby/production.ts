import type { Role } from '../index'
import type { Object3D } from 'three'
import type { GatsbySetting } from '../../story/settings'
import type { Stage } from '../../world/stage'
import { cody, horsewoman, K, michaelis, Owl, sloane, stella, Wolf } from './associates'
import { witness } from './august'
import { N, senior, T } from './east'
import { G, H } from './gatz'
import { blueDriver, buchananButler, butler, edgar, ferdie, Finn, Gardener, protege } from './households'
import { D, J } from './louisville'
import { escort, swoon, Twins } from './music'
import { producer } from './mansion'
import { roses } from './timetable'
import './autumn'
import './bridge'
import './city'
import './suppers'
import './vigil'
import './westward'
import { C, M, McKee, W } from './wilsons'
import { names, type Appearance } from './sitting'

type Visit = GatsbySetting['id']

// Keep scene names out of the portrait keys. A cut to the opposite end
// of the same drive, room or car mustn't turn into an impromptu change.
function nick(id: Visit) {
  switch (id) {
    case 'east': case 'parlor': case 'supper': case 'veranda': case 'crimson': case 'light': return N.supper
    case 'ashes': case 'garage': case 'taxi': case 'apartment': case 'lift': case 'mckee': return N.sunday
    case 'penn': return N.station
    case 'party': case 'library': case 'meeting': case 'singing': case 'ditch': return N.flannel
    case 'bonds': case 'club': case 'avenue': case 'rolls': case 'ride': case 'bridge': case 'cellar':
    case 'plazaTea': case 'park': case 'invitation': case 'office': return N.bonds
    case 'driving': case 'riders': case 'steps': return N.driving
    case 'preparations': case 'arrival': case 'tea': case 'kitchen': case 'garden': case 'reunion':
    case 'tour': case 'gallery': case 'shirts': case 'piano': return N.tea
    case 'dance': case 'departure': case 'past': case 'kiss': return N.second
    case 'train': case 'salon': case 'sound': case 'lunch': case 'cars': case 'pursuit': case 'fuel':
    case 'astoria': case 'plaza': case 'homeward': case 'crowd': case 'vigil': case 'watch': return N.hot
    case 'cody': case 'sleepless': case 'fay': case 'parting': case 'dawn': case 'goodbye':
    case 'phone': case 'wilson': case 'pool': return N.dawn
    case 'reporters': case 'calls': case 'father': return N.calls
    case 'schedule': case 'cemetery': return N.black
    case 'winter': return N.winter
    case 'jordan': case 'october': case 'empty': case 'beach': return N.october
    default: return N.west
  }
}

function jay(id: Visit) {
  switch (id) {
    case 'party': case 'library': case 'meeting': case 'singing': case 'ditch':
    case 'dance': case 'past': case 'departure': return G.black
    case 'guests': case 'reporter': case 'riders': case 'steps': case 'silent': return G.lawn
    case 'rolls': case 'ride': case 'bridge': case 'cellar': case 'invitation': return G.caramel
    case 'roadster': case 'kiss': case 'fay': case 'parting': return G.taylor
    case 'louisville': case 'office': return G.major
    case 'preparations': case 'arrival': case 'tea': case 'kitchen': case 'garden': return G.tea
    case 'reunion': case 'tour': case 'gallery': case 'shirts': case 'piano': return G.reunion
    case 'cody': case 'schedule': return G.boy
    case 'salon': case 'sound': case 'lunch': case 'cars': case 'pursuit': case 'fuel':
    case 'astoria': case 'plaza': case 'homeward': case 'accident': return G.plaza
    case 'vigil': case 'watch': case 'sleepless': case 'dawn': case 'goodbye': return G.vigil
    case 'pool': case 'calls': case 'reporters': return G.pool
    default: return G.moon
  }
}

function daisy(id: Visit) {
  switch (id) {
    case 'roadster': case 'fay': case 'kiss': return D.fay
    case 'parting': return D.farewell
    case 'bridal': return D.bridal
    case 'coast': return D.coast
    case 'arrival': case 'tea': case 'kitchen': case 'garden': return D.rain
    case 'reunion': case 'tour': case 'gallery': case 'shirts': case 'piano': return D.tour
    case 'dance': return D.party
    case 'departure': return D.collar
    case 'salon': case 'sound': case 'lunch': return D.lunch
    case 'cars': case 'pursuit': case 'fuel': case 'astoria': case 'homeward': case 'accident': return D.car
    case 'plaza': case 'vigil': case 'eastKitchen': return D.plaza
    default: return D.june
  }
}

function jordan(id: Visit) {
  switch (id) {
    case 'party': case 'library': case 'meeting': case 'singing': case 'ditch': return J.night
    case 'driving': case 'phone': return J.warwick
    case 'jordan': return J.links
    case 'plazaTea': case 'park': return J.plaza
    case 'roadster': return J.roadster
    case 'bridal': return J.bridal
    case 'coast': return J.coast
    case 'salon': case 'sound': case 'lunch': case 'plaza': return J.white
    case 'cars': case 'pursuit': case 'fuel': case 'astoria': case 'homeward': case 'crowd': case 'vigil': return J.silver
    default: return J.june
  }
}

function tom(id: Visit) {
  switch (id) {
    case 'east': case 'parlor': case 'supper': case 'veranda': case 'crimson':
    case 'riders': case 'steps': return T.riding
    case 'roadster': case 'bridal': case 'parting': return T.wedding
    case 'coast': return T.coast
    case 'dance': case 'departure': return T.dress
    case 'salon': case 'sound': case 'lunch': case 'cars': case 'pursuit': case 'fuel':
    case 'astoria': case 'plaza': case 'homeward': case 'crowd': case 'eastKitchen': case 'vigil': return T.heat
    case 'october': return T.october
    default: return T.city
  }
}

const company: Record<string, Appearance | Appearance[]> = {
  'Nick’s father': senior,
  'James Gatz': G.boy,
  'Gatsby in yachting clothes': G.yacht,
  'Henry without his ulster': H.suit,
  'Henry in shirtsleeves': H.shirt,
  'Myrtle in muslin': M.muslin,
  'Dan Cody': cody,
  'Michaelis': michaelis,
  'Mrs. McKee': McKee.wife,
  'Mr. Sloane': sloane,
  'Mrs. Sloane': horsewoman,
  'Klipspringer doing his exercises': K.floor,
  'Ewing Klipspringer': K.keys,
  'Stella': stella,
  'Nick’s Finnish housekeeper': Finn.in,
  'Nick’s housekeeper': Finn.out,
  'Gatsby’s groundsman': Gardener.mow,
  'A servant answering the bell': butler,
  'A servant on duty': edgar,
  'A second servant': protege,
  'At the piano': Twins.lucille,
}

export function installPortraits(s: Stage) {
  const id = s.id as Visit
  const counts = new Map<string, number>()
  const hotelStaff = ['silent', 'sleepless', 'dawn', 'goodbye', 'pool', 'reporters',
    'calls', 'father', 'schedule', 'cemetery'].includes(id)
  if (id === 'meeting') s.company.push(() => {
    let ruffs: Object3D[] | undefined
    s.script?.details.push((_, line) => {
      ruffs ??= s.live.getObjectsByProperty('name', 'Music hall ruff')
      for (const ruff of ruffs) ruff.visible = line >= 1591.661 && line < 1591.768
    })
  })
  s.portrait = (role: Role, name?: string) => {
    // Several older calls use a principal's rig for an unrelated person.
    // The name comes first, including on a return with a different alias.
    if (name) {
      switch (name) {
        case 'Lucille': return id === 'meeting' ? Twins.first : Twins.lucille
        case 'Lucille’s companion': return id === 'meeting' ? Twins.second : Twins.companion
        case 'Owl Eyes': return id === 'ditch' ? Owl.ditch : id === 'cemetery' ? Owl.rain : Owl.library
        case 'Catherine': return id === 'apartment' ? C.party : id === 'wilson' ? C.night : C.mourning
        case 'Mr. McKee': return id === 'mckee' ? McKee.portfolio : id === 'lift' ? McKee.lift : McKee.soap
        case 'Klipspringer': return id === 'guests' ? K.guest : id === 'father' ? K.phone : K.keys
        case 'The butler': return hotelStaff ? edgar : buchananButler
        case 'The gardener': return id === 'cemetery' ? Gardener.rain : Gardener.work
        case 'The chauffeur': return hotelStaff ? protege : blueDriver
      }
      if (name === 'A chauffeur' && id === 'invitation') return blueDriver
      if (name === 'A witness' && id === 'crowd') return witness
      const group = name === 'A chauffeur' && id === 'cars' ? [ferdie, protege] :
        name === 'A chauffeur' && id === 'departure' ? [blueDriver, ferdie] : names.get(name)
      const who = company[name] ?? (group?.length === 1 ? group[0] : group)
      if (Array.isArray(who)) {
        const n = counts.get(name) ?? 0
        counts.set(name, n + 1)
        return who[n] ?? role
      }
      if (who) return who
    }
    if (!name && role === 'guest' && id === 'arrival') return ferdie
    if (!name && (role === 'guest' || role === 'lady') && (id === 'meeting' || id === 'guests' || id === 'dance')) {
      // Three pairs on the canvas, a pair at the bar, then the woman who
      // asks Gatsby for a rose. The adjoining garden is cast afterwards.
      const n = counts.get(role) ?? 0
      counts.set(role, n + 1)
      if (id === 'meeting' && n === 0) return role === 'guest' ? escort : swoon
      if (id === 'guests' && role === 'lady' && n === 4) return roses
      if (id === 'dance' && role === 'guest' && n === 3) return producer
    }
    if (!name && id === 'steps') {
      if (role === 'guest') return sloane
      if (role === 'lady') return horsewoman
    }
    switch (role) {
      case 'nick': return nick(id)
      case 'gatsby': return jay(id)
      case 'jordan': return jordan(id)
      case 'daisy': return daisy(id)
      case 'tom': return tom(id)
      case 'myrtle': return id === 'taxi' ? M.muslin : id === 'apartment' ? M.chiffon :
        id === 'garage' || id === 'ride' ? M.garage : M.waist
      case 'george': return id === 'garage' ? W.shop : id === 'fuel' || id === 'upstairs' ? W.sick : W.night
      case 'wolfshiem': return id === 'office' ? Wolf.office : Wolf.lunch
      case 'henry': return id === 'father' ? H.ulster : id === 'cemetery' ? H.mourning : H.suit
      default: return role
    }
  }
}
