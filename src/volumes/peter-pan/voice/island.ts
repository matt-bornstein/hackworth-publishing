import {
  type Chapter, allBoys, boys, brothers, crew, crewNames, curly, hook, john, lost, lostNames, michael,
  mimic, nibs, peter, silent, slightly, smee, starkey, stress, tink, tootles, twin1, twin2, twins, unquoted,
  voices, wendy,
} from './parts'

const beforeSkylightsFalls = voices(...crewNames, 'skylights')
const captainAndMate = voices('hook', 'smee')
const withoutNibs = voices(...lostNames.filter(name => name !== 'nibs'))
const withoutTootles = voices(...lostNames.filter(name => name !== 'tootles'))

// V. Hook doesn't even take out his cigars at the killing. His first
// audible words come only after the crew's second song, to Starkey.
const procession: Chapter = {
  8: [peter.command], 10: [stress(beforeSkylightsFalls.song, 'go', 'below')],
  21: [lost.worry], 22: [slightly.proud, slightly.worry],
  25: [nibs.tale, nibs.warm], // Nibs supplies his mother's voice too.
  27: [stress(crew.song, 'bones', 'Jones')],
  31: [starkey.cry], 32: [hook.grim], 33: [starkey.plead], 34: [hook.dry],
  35: [smee.ask, smee.glee], 36: [smee.coax], 37: [hook.grim, hook.command],
  39: [unquoted('Peter', hook.grim)], // the one word Smee makes out
  40: [hook.cry, hook.grim, stress(hook.fury, 'this', 'tear')],
  41: [smee.plain, smee.warm], 42: [hook.proud, stress(hook.mock, 'this', 'that')],
  43: [hook.grim, hook.tale], 44: [smee.plain, smee.ask],
  45: [hook.snap, stress(hook.grim, 'one'), hook.hush],
  46: [smee.dry, smee.coax], 47: [hook.snap, hook.fury],
  48: [hook.worry, stress(hook.worry, 'tick', 'bolt')],
  49: [smee.tale, smee.plain], 50: [hook.hush, hook.worry],
  51: [hook.ask, hook.gasp, hook.cry], 52: [captainAndMate.gasp],
  55: [smee.hush], 56: [smee.cry],
  57: [hook.grim, stress(hook.mock, 'cake', 'gobble', 'damp'), hook.glee],
  59: [smee.glee],
  // The whole stanza is printed; the very next paragraph says the two
  // never finish it. Lose the final cadence to the approaching clock.
  60: [{...captainAndMate.song, interruptAt:'when you'}],
  64: [hook.gasp],

  // Nibs stays on the ground while his five rescuers face the wolves.
  67: [nibs.cry], 68: [withoutNibs.worry], 70: [withoutNibs.cry],
  71: [withoutNibs.gasp], 72: [withoutNibs.command],
  75: [nibs.gasp, nibs.wonder], 76: [tootles.ask], 77: [nibs.hush, nibs.wonder],
  78: [withoutNibs.ask], 79: [slightly.snap, slightly.proud], 80: [curly.cry],
  82: [lost.cry], 83: [stress(tink.command, 'shoot')], 84: [lost.cry, lost.command],
  86: [tink.cry, tink.coax], 87: [tootles.cry],
}

// VI. The two unnamed mourners are the twins blocking the view.
// Three different boys watch for signs of life just before the songs.
const littleHouse: Chapter = {
  2: [tootles.proud, tootles.glee], 3: [tink.cry], 4: [slightly.worry, slightly.hush],
  5: [tootles.gasp], 6: [nibs.grim], 8: [curly.gasp, curly.grief],
  9: [twin1.grief, twin1.cry], 12: [tootles.grim, stress(tootles.grief, 'mother', 'shot')],
  14: [withoutTootles.plead], 15: [tootles.grim, tootles.worry],
  17: [lost.gasp], 18: [withoutTootles.hush], 19: [peter.glee],
  21: [peter.snap, peter.command], 23: [peter.cry, peter.glee],
  25: [peter.worry, peter.plain], 26: [twin1.gasp, twin2.grief],
  27: [tootles.hush, tootles.plain, tootles.command],
  29: [peter.worry, peter.weary], 32: [peter.command], 33: [tootles.grim],
  34: [peter.fury], 35: [tootles.command, tootles.grim],
  36: [peter.gasp, peter.wonder], 38: [nibs.cry, nibs.glee],
  39: [nibs.hush], // “Poor Tootles” is quoted by Nibs. Wendy is still in a faint.
  40: [peter.snap], 41: [slightly.cry], 43: [peter.glee, peter.proud],
  44: [slightly.proud, slightly.dry], 46: [curly.hush, curly.worry],
  48: [peter.cry, peter.command], 49: [stress(peter.grim, 'week')],
  52: [curly.plain], 53: [slightly.plain, slightly.proud], 54: [peter.snap, peter.grim],
  55: [slightly.proud, slightly.dry], 56: [tootles.worry, tootles.grief],
  57: [slightly.weary, slightly.grim], 58: [peter.cry, peter.glee],
  59: [peter.snap, peter.command],

  61: [michael.cry, michael.weary], 62: [john.weary], 64: [brothers.warm],
  65: [peter.warm], 66: [brothers.ask], 67: [peter.plain],
  68: [michael.weary, michael.coax, michael.gasp],
  69: [peter.command, peter.command], 70: [curly.snap],
  71: [john.gasp], 72: [curly.plain], 73: [john.gasp, john.snap],
  74: [curly.proud, curly.plain], 75: [john.gasp],
  76: [peter.grim, peter.command], 77: [peter.command, peter.plain],
  78: [slightly.plain, slightly.proud],
  79: [peter.cry, peter.command], 80: [slightly.snap], 81: [peter.plead, peter.ask],
  84: [slightly.worry], 85: [peter.plead, peter.worry],
  87: [slightly.dry, slightly.ask], 88: [peter.grim], 89: [slightly.proud],
  90: [peter.worry], 91: [slightly.dry, slightly.proud], 92: [peter.glee],
  93: [slightly.plain, slightly.command],
  95: [tootles.worry, tootles.ask], 96: [twin2.cry, twin2.gasp], 97: [nibs.cry, nibs.wonder],
  98: [peter.wonder, peter.coax],
  // Builders, including John and Michael, sing *to* their captain as
  // well as to Wendy: they must head off Peter's next order for babies.
  100: [stress(wendy.song, 'seen', 'green')], 102: [stress(boys.song, 'door', 'more')],
  104: [stress(wendy.song, 'about', 'out')], 106: [peter.command],
  110: [stress(boys.song, 'door', 'before')],
  112: [peter.grim], 115: [peter.snap, peter.command], 116: [john.proud],
  118: [peter.command, peter.proud],
  124: [wendy.wonder], 125: [slightly.snap, slightly.proud], 126: [nibs.plead],
  127: [wendy.warm], 128: [twins.cry], 129: [allBoys.plead],
  130: [wendy.glee, wendy.coax], 131: [peter.dry, peter.plain],
  132: [wendy.gasp, wendy.warm], 133: [allBoys.glee, allBoys.cry],
  134: [wendy.warm, stress(wendy.command, 'inside', 'Cinderella')],
}

// VII. Three written examination questions; three actual challenges.
const underground: Chapter = {
  8: [wendy.glee], 11: [silent, silent, silent], 16: [peter.cry, tootles.cry, nibs.cry],
}

const oarsmen = voices('smee', 'starkey')
const boat = voices('hook', 'smee', 'starkey')

// VIII. Mark the body, not the voice heard across the lagoon.
const lagoon: Chapter = {
  14: [peter.cry], 15: [peter.command], 20: [smee.cry, smee.plain],
  24: [mimic('peter', hook.command)], 25: [oarsmen.gasp], 26: [starkey.worry], 27: [smee.cry],
  28: [mimic('peter', hook.command)], 29: [smee.gasp], 30: [mimic('peter', hook.command)],
  31: [smee.plead], 32: [mimic('peter', hook.command), mimic('peter', hook.fury)],
  33: [smee.gasp], 34: [starkey.worry], 35: [smee.plain],
  36: [hook.cry], 38: [hook.cry], 40: [stress(peter.hush, 'wonder')],
  43: [oarsmen.worry], 44: [smee.hush], 45: [starkey.hush], 46: [smee.worry],
  48: [hook.cry, hook.grief], 50: [starkey.grief], 51: [smee.ask],
  52: [wendy.gasp], 53: [hook.cry], 54: [starkey.plain],
  55: [hook.grim, stress(hook.warm, 'mother', 'no')],
  57: [starkey.worry], 58: [hook.hush, hook.grief],
  60: [smee.cry, smee.glee], 61: [hook.glee, hook.proud],
  63: [wendy.cry], 64: [hook.gasp], 65: [hook.ask], 66: [oarsmen.proud], 67: [hook.command],
  69: [hook.snap], 71: [smee.dry, smee.warm], 72: [hook.cry],
  73: [smee.worry], 74: [starkey.plead],
  75: [hook.fury, hook.fury, hook.hush, hook.worry], 76: [smee.worry],

  77: [hook.cry, hook.worry], 79: [mimic('peter', hook.mock)],
  81: [hook.command], 82: [mimic('peter', hook.proud), mimic('peter', hook.command)],
  83: [hook.cry], 84: [mimic('peter', hook.fury), mimic('peter', hook.command)],
  85: [hook.coax, hook.plead], 86: [mimic('peter', hook.dry), mimic('peter', hook.mock)],
  87: [hook.gasp], 88: [oarsmen.hush, oarsmen.grim],
  89: [hook.hush], // Hook really does whisper to his departing ego.
  91: [hook.cry, hook.ask], 92: [peter.glee], // back to his own voice
  93: [hook.ask], 94: [peter.plain], 95: [hook.ask], 96: [peter.snap],
  97: [hook.ask], 98: [peter.dry], 99: [hook.ask], 100: [peter.proud],
  101: [hook.ask], 102: [peter.mock], 103: [hook.ask], 104: [peter.glee],
  105: [hook.ask], 106: [peter.cry], 107: [hook.coax], 108: [peter.proud],
  109: [hook.ask], 110: [peter.snap], 111: [hook.ask], 112: [peter.glee],
  113: [hook.weary], 114: [smee.worry], 115: [peter.glee, peter.mock],
  117: [boat.glee], 118: [peter.cry, peter.proud],
  121: [hook.cry, hook.command], 123: [peter.glee], 124: [boys.cry], 125: [peter.command],

  136: [boys.cry, boys.plain], 138: [peter.weary], // Wendy has fainted
  141: [peter.weary, peter.grim], 143: [wendy.warm], 144: [peter.weary], 145: [wendy.ask],
  147: [peter.worry], 150: [wendy.worry], 151: [peter.weary],
  152: [wendy.gasp], 153: [peter.grim],
  154: [silent], // “as if saying” — the tail of the kite brushes him
  156: [peter.weary], 157: [peter.cry, peter.plead], 158: [wendy.cry],
  159: [peter.grim], 160: [wendy.command], 161: [peter.proud, peter.warm],
  163: [silent], // the beating drum *within* Peter, not a declaration
}

// IX. The bird and Peter slow down for each other, then lose patience.
// The two retorts have separate paragraphs, in the preceding turn order.
const bird = voices('never')
const nest: Chapter = {
  6: [bird.command, bird.plead], 7: [peter.ask, peter.snap], 8: [bird.command],
  10: [peter.command], 12: [bird.fury, bird.cry], 14: [peter.snap],
  16: [bird.snap], 17: [peter.snap], 24: [wendy.command],
}

export const island = [procession, littleHouse, underground, lagoon, nest]
