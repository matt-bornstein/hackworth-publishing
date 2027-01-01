import type { VolumeId } from './contract'

export const publisher = 'Hackworth Publishing'

// Imprints date the original work, not the transcription or translation.
export const catalog = {
  leagues: {
    title: 'Twenty Thousand Leagues Under the Sea', author: 'Jules Verne', imprint: 'Paris  ·  1869–70',
    cloth: '#076064', height: 1450, breadth: 296, accent: '#a9f5e4',
    source: 'https://www.gutenberg.org/cache/epub/164/pg164-images.html',
  },
  'time-machine': {
    title: 'The Time Machine', author: 'H. G. Wells', imprint: 'London  ·  1895',
    cloth: '#533321', height: 1406, breadth: 202, accent: '#ffdf91',
    source: 'https://www.gutenberg.org/cache/epub/35/pg35-images.html',
  },
  amontillado: {
    title: 'The Cask of Amontillado', author: 'Edgar Allan Poe', imprint: 'Philadelphia  ·  1846',
    cloth: '#4a1019', height: 1398, breadth: 184, accent: '#ffcf94',
    source: 'https://www.gutenberg.org/cache/epub/1063/pg1063-images.html',
  },
  'peter-pan': {
    title: 'Peter Pan', author: 'J. M. Barrie', imprint: 'London  ·  1911',
    cloth: '#102c45', height: 1432, breadth: 244, accent: '#f5d99b',
    source: 'https://www.gutenberg.org/cache/epub/16/pg16-images.html',
  },
  'peter-rabbit': {
    title: 'The Tale of Peter Rabbit', author: 'Beatrix Potter', imprint: 'London  ·  1902',
    cloth: '#a4c6ad', height: 1408, breadth: 198, accent: '#d4edbe',
    source: 'https://www.gutenberg.org/cache/epub/14838/pg14838-images.html',
  },
} satisfies Record<VolumeId, {
  title: string; author: string; imprint: string
  cloth: string; height: number; breadth: number; accent: string
  source: string
}>
