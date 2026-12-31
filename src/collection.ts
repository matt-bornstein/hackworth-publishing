import type { Edition } from './binding'
import { gatsby, type Book } from './story/books'
import { volumes } from './volumes/library'

// Every binding opens its own playable edition, in left-to-right shelf order.
export function collection(
  read: (book: Book, chapter: number, pointerType: string, scene: number) => void,
  about: (book: Book) => void,
): [Edition, ...Edition[]] {
  const production = (book: Book) => ({
    book,
    read: (chapter: number, pointerType: string, scene = 0) => read(book, chapter, pointerType, scene),
    about: () => about(book),
  })
  return [
    {
      title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', imprint: 'New York  ·  1925',
      artwork: '/binding', cloth: '#102631', height: 1450, breadth: 242,
      ...production(gatsby),
    },
    ...volumes.map(({ book,...binding })=>({ ...binding, ...production(book) })),
  ]
}
