import { lineAt, type Chapter, type VolumeVisit } from '../contract'

// Poe's single uninterrupted tale, including the last Latin sentence.
export const chapters: Chapter[] = [{ number: '·', title: 'The Cask of Amontillado' }]
export const paragraphCounts = [89]

type Setting = VolumeVisit<'amontillado'>
type Venue = 'salon' | 'campo' | 'palazzo' | 'vaults' | 'crypt'
type Cut = [paragraph: number, focus: number, title: string, venue: Venue, light: Setting['light'],
  horizon: Setting['horizon'], stand: Setting['stand'], ambience: Setting['ambience']]

const score = {
  vow:        [1, 2, 'A smile for Fortunato', 'salon', 'morning', 'city', 'ebony', 'hall'],
  carnival:   [4, 23, 'The madness of carnival', 'campo', 'dusk', 'city', 'crate', 'street'],
  descent:    [24, 25, 'The deserted palazzo', 'palazzo', 'blue', 'city', 'desk', 'hall'],
  nitre:      [26, 37, 'The white web-work', 'vaults', 'blue', 'cave', 'trunk', 'depths'],
  arms:       [44, 47, 'The arms of the Montresors', 'vaults', 'night', 'cave', 'stone', 'depths'],
  sign:       [52, 65, 'A sign of the brotherhood', 'vaults', 'night', 'cave', 'crate', 'depths'],
  trap:       [68, 71, 'The granite recess', 'crypt', 'night', 'cave', 'stone', 'depths'],
  wall:       [75, 77, 'The seventh tier', 'crypt', 'night', 'cave', 'ebony', 'depths'],
  midnight:   [78, 85, 'The last stone', 'crypt', 'night', 'cave', 'trunk', 'depths'],
} satisfies Record<string, Cut>

export type Beat = keyof typeof score
export type Visit = Setting & { venue: Venue; beat: Beat }
export const settings: Visit[][] = [(Object.keys(score) as Beat[]).map((beat): Visit => {
  const [p, change, title, venue, light, horizon, stand, ambience] = score[beat]
  return { id: `amontillado-1-${p}`, volume: 'amontillado', beat, venue, title, light, horizon, stand,
    ambience, line: lineAt(1,p), turn: lineAt(1,change) }
})]
