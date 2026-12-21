import type { SpokenTitle } from './voices.js'

type Passage = { text: string; offsets: number[] }
const maxDepth = 10 // Up to 1,024 takes per chapter.

async function hash(value: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return btoa(String.fromCharCode(...new Uint8Array(bytes)))
}

// Leaf data begins with '['; internal nodes are pairs of fixed-width base64
// hashes. Sort each pair so a proof needs no extra left/right instructions.
function leaf(book: SpokenTitle, { text, offsets }: Passage) {
  return hash(JSON.stringify([book, text, offsets]))
}

function pair(a: string, b: string) {
  return hash(a < b ? a + b : b + a)
}

/** Built offline to approve a chapter and in the reader only when playing it.
 * The server gets one passage and sibling hashes, never the rest of the text. */
export async function chapterProofs(book: SpokenTitle, takes: Passage[]) {
  if (!takes.length || takes.length > 2 ** maxDepth) throw new Error('Invalid chapter length')
  let level = await Promise.all(takes.map(take => leaf(book, take)))
  const levels: string[][] = []
  while (level.length > 1) {
    levels.push(level)
    const parents = []
    for (let i = 0; i < level.length; i += 2) {
      parents.push(pair(level[i], level[i+1] ?? level[i]))
    }
    level = await Promise.all(parents)
  }
  return {
    root: level[0],
    proof(index: number) {
      return levels.map((nodes, depth) => {
        const at = index >>> depth
        return nodes[at ^ 1] ?? nodes[at]
      })
    },
  }
}

export async function passageRoot(book: SpokenTitle, take: Passage, proof: unknown) {
  if (!Array.isArray(proof) || proof.length > maxDepth ||
    !proof.every(h => typeof h === 'string' && /^[A-Za-z0-9+/]{43}=$/.test(h))) return
  let root = await leaf(book, take)
  for (const sibling of proof) root = await pair(root, sibling)
  return root
}
