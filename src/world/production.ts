import type { GatsbySetting, Setting } from '../story/settings'
import { Stage } from './stage'
import { illuminate } from './atmosphere'
import { breeze } from './garden'
import { surfaceDetail } from './patina'
import { attendance } from './attendance'
import { curioFor, mountCurio } from './curios'

// Load only the family of models required by the selected setting. In
// particular, the first view of West Egg needn't load Manhattan or the rooms.
function from<Module>(load: () => Promise<Module>) {
  return <Key extends keyof Module>(name: Key) => async () => (await load())[name]
}
const shore = from(() => import('./shore'))
const travel = from(() => import('./travel'))

// Dress the rooms after the principal furniture and actor marks are known.
// Keep these collections off the critical path for outdoor settings.
function interiors(key: keyof typeof import('./rooms')) {
  return async () => {
    const [rooms, { heirlooms }, { collections }] = await Promise.all([
      import('./rooms'),
      import('./interiors/heirlooms'),
      import('./interiors/collections'),
    ])
    return (stage: Stage) => {
      rooms[key](stage)
      heirlooms(stage)
      collections(stage)
    }
  }
}

const cemetery = shore('cemetery'), frontDrive = shore('frontDrive'), gardenParty = shore('gardenParty')
const pool = shore('pool'), shoreline = shore('shoreline'), veranda = shore('veranda'), westEgg = shore('westEgg')
const apartment = interiors('apartment'), bedroom = interiors('bedroom'), cafe = interiors('cafe')
const drawingRoom = interiors('drawingRoom'), elevator = interiors('elevator'), greatHall = interiors('greatHall')
const kitchen = interiors('kitchen'), nickHome = interiors('nickHome'), plaza = interiors('plaza'), study = interiors('study')
const avenue = travel('avenue'), riding = travel('riding'), station = travel('station')
const suburb = travel('suburb'), valley = travel('valley')

// Locations that recur later in the novel share architecture and furniture,
// but take their light, cast, blocking and focus cues from the particular visit.
const stages: Record<GatsbySetting['id'], () => Promise<(stage: Stage) => void>> = {
  west: westEgg, cottage: westEgg, east: veranda, parlor: drawingRoom,
  supper: veranda, veranda, crimson: drawingRoom, light: westEgg,

  ashes: valley, garage: valley, taxi: avenue, apartment, lift: elevator,
  mckee: bedroom, penn: station,

  party: gardenParty, library: study, meeting: gardenParty, singing: greatHall,
  ditch: frontDrive, bonds: study, club: cafe, avenue, driving: riding,

  guests: gardenParty, rolls: westEgg, ride: riding, bridge: riding, cellar: cafe,
  plazaTea: cafe, roadster: suburb, bridal: bedroom, coast: shoreline, park: suburb,

  invitation: westEgg, preparations: nickHome, arrival: westEgg, tea: nickHome,
  kitchen, garden: westEgg, reunion: nickHome, tour: frontDrive,
  gallery: greatHall, shirts: bedroom, piano: greatHall,

  reporter: frontDrive, cody: shoreline, riders: greatHall, steps: frontDrive,
  dance: gardenParty, departure: frontDrive, past: gardenParty, kiss: suburb,

  silent: westEgg, train: station, salon: drawingRoom, sound: veranda,
  lunch: drawingRoom, cars: frontDrive, pursuit: riding, fuel: valley, astoria: riding,
  plaza, homeward: riding, upstairs: apartment, accident: valley, crowd: valley,
  vigil: frontDrive, eastKitchen: kitchen, watch: frontDrive,

  sleepless: greatHall, fay: suburb, parting: bedroom, dawn: greatHall,
  louisville: station, goodbye: frontDrive, phone: study, wilson: valley, walk: valley, pool,

  reporters: frontDrive, calls: study, father: greatHall, office: study,
  schedule: study, cemetery, winter: station, jordan: apartment, october: avenue,
  empty: frontDrive, beach: shoreline,
}

async function companyFor(setting: Setting) {
  if ('volume' in setting) {
    const { build,curio } = await setting.load()
    return [build,mountCurio(curio)] as const
  }
  return Promise.all([
    import('./gatsby').then(module => module.production(setting,stages[setting.id]())),
    curioFor(setting),
  ])
}

export async function buildStage(setting: Setting, line = setting.line, characters?: number) {
  const [build,curio] = await companyFor(setting)
  const stage = new Stage(setting)
  try {
    build(stage)
    if (!('volume' in setting)) attendance(stage)
    for (const populate of stage.company) populate()
    if (!stage.script?.cues.length) throw new Error(`Missing action script for ${setting.id}`)
    curio(stage)
    breeze(stage)
    illuminate(stage)
    await stage.prepare(line, characters)
    surfaceDetail(stage)
    return stage
  } catch (error) {
    await Promise.allSettled(stage.cast)
    stage.dispose()
    throw error
  }
}
