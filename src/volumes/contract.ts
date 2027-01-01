import type { Light } from '../story/settings'

export type VolumeId = 'leagues' | 'time-machine' | 'amontillado' | 'peter-pan' | 'peter-rabbit'
export type Chapter = { number: string; title: string; part?: string }

// Keep the printed part for duplicated chapter numbers and the title for
// unnumbered entries such as the epilogue.
export function division({ number, title, part }: Chapter) {
  if (number === '·') return title
  return `${part ? part + ' · ' : ''}Chapter ${number}`
}

// Chapters and paragraphs are both one based.
export function lineAt(chapter: number, paragraph: number) {
  return chapter * 10000 + paragraph
}

export type VolumeVisit<Id extends VolumeId = VolumeId> = {
  volume: Id
  id: `${Id}-${string}`
  title: string
  line: number
  light: Light
  turn?: number
  horizon: 'fields' | 'village' | 'city' | 'coast' | 'sea' | 'desert' | 'mountains' | 'snow'
    | 'underwater' | 'cave' | 'forest' | 'custom'
  stand: 'desk' | 'trunk' | 'stone' | 'crate' | 'lattice' | 'ebony'
  ambience: 'sea' | 'garden' | 'street' | 'wind' | 'engine' | 'space' | 'hall' | 'depths'
}
