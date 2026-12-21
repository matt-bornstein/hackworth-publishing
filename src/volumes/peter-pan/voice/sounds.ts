import type { Line, Word } from './dialogue'
import { diction } from './diction'
import { delivery } from './parts'

export type Mouth = [jaw: number, round: number, spread: number]
interface Stop { at: number; mouth: Mouth }

// Timings are relative weights WITHIN a printed word. A wide vowel
// takes more of that word than a tongue tap; nothing moves a word onset.
const phones: Record<string, [...Mouth, duration: number]> = {}
function shape(keys: string, jaw: number, round: number, spread: number, weight: number) {
  for (const key of keys) phones[key] = [jaw, round, spread, weight]
}
shape('bp',   0,    .025,  0,    .77)
shape('m',    0,    .026,  0,    .88)
shape('fv',   .057, .048,  .128, .72)
shape('T',    .113, .037,  .077, .59)
shape('td',   .141, .063,  .072, .47)
shape('n',    .168, .046,  .081, .57)
shape('kg',   .226, .083,  .044, .48)
shape('N',    .211, .093,  .045, .6)
shape('sz',   .093, .072,  .146, .69)
shape('S',    .146, .429, -.048, .76)
shape('l',    .238, .111,  .085, .58)
shape('r',    .204, .305, -.015, .59)
shape('h',    .302, .123,  .035, .37)
shape('w',    .148, .753, -.158, .58)
shape('y',    .169, .034,  .201, .47)
shape('i',    .193, .028,  .232, 1.21) // tea
shape('I',    .248, .047,  .162, .88)  // Tink
shape('e',    .402, .054,  .185, 1.03) // Wendy
shape('a',    .628, .044,  .136, 1.19) // Pan
shape('A',    .687, .102,  .032, 1.34) // father
shape('V',    .505, .116,  .063, 1.08) // mother
shape('@',    .286, .109,  .034, .68)  // a
shape('3',    .357, .187,  .025, 1.16) // bird
shape('Q',    .537, .412, -.051, 1.07) // John
shape('O',    .487, .586, -.087, 1.25) // dawn
shape('o',    .377, .634, -.112, 1.08) // across o → U in “home”
shape('U',    .269, .528, -.081, .89)  // Hook
shape('u',    .197, .777, -.157, 1.23) // Tootles

const vowel = /[ieaAIV@3QOoUu]/
const weak: Record<string, string> = {
  am:'@m', an:'@n', and:'@nd', are:'@', as:'@z', at:'@t', been:'bIn', but:'b@t',
  can:'k@n', could:'k@d', for:'f@', from:'fr@m', had:'h@d', has:'h@z', have:'h@v',
  her:'h@', must:'m@st', of:'@v', shall:'S@l', should:'S@d', than:'T@n', them:'T@m',
  to:'t@', was:'w@z', were:'w@', would:'w@d', your:'y@',
}

function linked(w: Word) {
  return /^[ ‘’]+$/u.test(w.after) || /^(mr|mrs|jas)$/.test(w.key)
}

// Strong forms at a pause or on an accent, lighter linking words in
// between. The schoolboy warning “Cave!” isn't Michael's cave, nor is
// “she lives” the noun in “for their lives”.
function pronunciation(w: Word, i: number, words: Word[]) {
  const before = words[i-1], next = words[i+1], key = w.key
  if (key === 'cave' && next?.key === 'peter') return 'keIvi'
  if (key === 'lives' && (before?.key === 'their' || before?.key === 'our')) return 'laIvz'
  if (!w.accent && next && linked(w)) {
    if ((key === 'the' || key === 'to') && vowel.test(diction[next.key][0])) {
      return key === 'the' ? 'Ti' : 'tu'
    }
    if (weak[key]) return weak[key]
  }
  if (!diction[key]) throw new Error(`No visible pronunciation for ${key}`)
  return diction[key]
}

const rest: Mouth = [0, 0, 0]

/** Two lips close and stay closed for a finite time. Allow a little
 * preparation for the next vowel without breaking that seal. For sounds
 * made further back, the lips are free to move much earlier. */
function consonant(stops: Stop[], key: string, before: string, after: string, at: number, width: number) {
  let [jaw, round, spread] = phones[key]
  const prev = phones[before] ?? rest, next = phones[after] ?? rest
  if (jaw === 0) {
    stops.push(
      {at:at + width * .13, mouth:[0, round + prev[1] * .09, 0]},
      {at:at + width * .78, mouth:[0, round + next[1] * .2, 0]},
    )
    return
  }
  // An aspirate borrows most of the vowel. A velar or a tongue-tip
  // stop can round into the next word, still carrying some of the last.
  const free = key === 'h' ? .75 : /[kgN]/.test(key) ? .53 : /[tdnl]/.test(key) ? .39 : 0
  if (free) {
    jaw += free * .52 * (next[0] - jaw)
    round += free * Math.max(0, next[1] - round) + .38 * free * Math.max(0, prev[1] - round)
    spread += free * (.78 * next[2] + .22 * prev[2] - spread)
  }
  const mouth: Mouth = [jaw, round, spread]
  if (key === 'f' || key === 'v') {
    // Lower lip to upper teeth, not a second /p/.
    stops.push({at:at + width * .25, mouth}, {at:at + width * .62, mouth})
  } else {
    stops.push({at:at + width * .47, mouth})
  }
}

// Fit a word's whole gesture, with its own contacts and releases, into
// its interval. Coarticulate across white space, but not a punctuation
// break. In particular, give the bird's painstaking dashes real silence.
export function shapeLine(line: Line): Stop[] {
  const { words, tone } = line
  const [energy, smile, rounding, sustain] = delivery[tone]
  const utterance = words.map(pronunciation)
  const stops: Stop[] = []
  for (const [i, word] of words.entries()) {
    const left = i > 0 && linked(words[i-1])
    const right = i+1 < words.length && linked(word)
    if (!left) stops.push({at:word.start, mouth:rest})

    const phonesHere = utterance[i]
    const stress = word.accent ? 1.13 : word.after.includes('!') ? 1.06 : 1
    const vowelWeight = sustain * stress
    const weights = Array.from(phonesHere, key => phones[key][3] * (vowel.test(key) ? vowelWeight : 1))
    let time = word.start - (left ? .12 : 0)
    const finish = word.end + (right ? .54 : 0)
    const unit = (finish - time) / weights.reduce((sum, w) => sum + w, 0)
    for (const [j, weight] of weights.entries()) {
      const key = phonesHere[j], span = weight * unit
      const prev = phonesHere[j-1] ?? (left ? utterance[i-1].slice(-1) : '')
      const next = phonesHere[j+1] ?? (right ? utterance[i+1][0] : '')
      if (vowel.test(key)) {
        const [jaw, round, spread] = phones[key]
        const mouth: Mouth = [
          jaw * energy * stress,
          round * rounding,
          spread + smile * (1 - .82 * round),
        ]
        // Glide promptly to the second target in “I”, “boy”, “now”;
        // let the sung vowels hang between crisp onsets and codas.
        const glide = vowel.test(phonesHere[j-1] ?? '') || vowel.test(phonesHere[j+1] ?? '')
        const hold = glide ? .02 : tone === 'song' ? .46 : word.accent ? .26 : .12
        const centre = time + span * .47
        stops.push({at:centre - span * hold / 2, mouth}, {at:centre + span * hold / 2, mouth})
      } else {
        consonant(stops, key, prev, next, time, span)
      }
      time += span
    }
    if (!right) stops.push({at:Math.min(word.end + .32, line.end), mouth:rest})
  }
  return stops
}
