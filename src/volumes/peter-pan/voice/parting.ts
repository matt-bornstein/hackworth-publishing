import {
  type Chapter, boys, brothers, curly, john, lost, lostNames, michael, nibs, peter, silent,
  slightly, smee, stress, tink, tootles, twin1, twin2, twins, unquoted, voices, wendy,
} from './parts'

const lily = voices('lily')
const sentries = voices('lily', 'panther', 'guard', 'guard2', 'guard3', 'guard4')
const refuseTrick = voices('john', 'michael', ...lostNames.filter(name => name !== 'tootles'))

// X. The supper rule is an example, not one of the complaints. For the
// seven unlabelled ones give every boy except the now-silent Tootles a
// grievance. Neither a culprit nor his full mouth should be accusing him.
const supper: Chapter = {
  3: [peter.proud, peter.command], 4: [lily.proud, lily.warm], 5: [peter.dry],
  6: [peter.proud, sentries.plain], 7: [wendy.plain],
  9: [silent], 10: [wendy.command, wendy.warm], 11: [slightly.coax],
  12: [nibs.snap], 14: [slightly.cry], 16: [wendy.ask], 17: [john.coax],
  18: [wendy.gasp, wendy.snap], 19: [john.grim, john.proud], 20: [twins.cry],
  22: [tootles.hush, tootles.plead], 23: [wendy.warm],
  25: [tootles.weary, tootles.ask], 26: [michael.snap],
  27: [tootles.grief, tootles.plead], 28: [twins.snap, twins.proud],
  29: [tootles.weary, tootles.coax], 30: [refuseTrick.snap], 31: [tootles.grief],
  33: [nibs.snap], 34: [john.cry], 35: [twin1.cry], 36: [slightly.snap],
  37: [michael.cry], 38: [twin2.snap], 39: [curly.cry],
  40: [wendy.cry, wendy.weary], 42: [michael.plead, michael.proud],
  43: [wendy.snap, wendy.coax], 46: [wendy.command], 48: [peter.command],

  51: [wendy.coax], 52: [peter.warm], 53: [michael.hush], 54: [curly.snap],
  55: [twin1.plead], 56: [peter.glee], 57: [stress(twin1.plead, 'you')],
  59: [peter.mock], 60: [twin1.glee], 61: [wendy.gasp, wendy.mock], 62: [slightly.coax],
  64: [wendy.warm], 65: [peter.mock], 66: [wendy.coax], 67: [peter.dry],
  69: [peter.warm, peter.tale], 70: [wendy.glee, wendy.warm], 71: [peter.warm],
  73: [wendy.warm, wendy.worry], 74: [peter.plain], 76: [wendy.worry],
  77: [peter.hush, stress(peter.worry, 'make-believe')], 78: [wendy.dry],
  79: [peter.worry, peter.plead], 80: [stress(wendy.warm, 'ours', 'yours', 'mine')],
  81: [peter.worry], 82: [wendy.grief, wendy.hush, wendy.ask],
  83: [stress(peter.warm, 'son')], 84: [wendy.grief],
  85: [peter.ask, peter.plain], 86: [stress(wendy.snap, 'not')], 87: [peter.ask],
  88: [wendy.grim], 89: [peter.snap, peter.plain], 90: [wendy.mock, wendy.grim],
  92: [peter.plain], 93: [peter.ask], 94: [tink.fury], 96: [wendy.snap],
  98: [slightly.weary],
}

// XI. Peter is on the stool, not in the chorus of story-loving children.
// He speaks only to quiet them and then, finally, to dispute the ending.
const story: Chapter = {
  1: [wendy.warm, wendy.tale], 2: [curly.ask], 3: [nibs.wonder],
  4: [wendy.snap, wendy.tale], 5: [twin1.cry, twin1.worry], 6: [wendy.warm],
  7: [tootles.glee, tootles.ask], 8: [john.plain], 9: [tootles.ask], 10: [nibs.glee],
  11: [tootles.ask], 12: [twins.glee], 13: [wendy.weary], 14: [peter.command],
  15: [wendy.tale, wendy.tale], 16: [john.mock], 17: [michael.worry],
  18: [wendy.tale, wendy.coax], 19: [nibs.cry], 20: [wendy.dry],
  21: [tootles.wonder], 22: [wendy.command], 23: [twin2.ask], 24: [wendy.plain],
  25: [twin2.proud], 26: [john.dry], 27: [wendy.weary, wendy.tale],
  28: [nibs.glee], 29: [wendy.tale, wendy.tale], 30: [curly.gasp, curly.glee],
  31: [tootles.cry, tootles.ask], 32: [wendy.warm], 33: [tootles.glee],
  34: [wendy.grim], 35: [boys.grief], 36: [wendy.cry], 37: [boys.grief],
  38: [twin1.glee], 39: [twin2.worry, twin2.ask], 40: [nibs.worry],
  41: [wendy.proud, wendy.warm], 42: [tootles.glee, tootles.mock], 43: [nibs.glee],
  44: [wendy.coax, wendy.tale], 45: [michael.ask],
  46: [wendy.warm, wendy.tale, stress(wendy.tale, 'who')],
  47: [nibs.cry], 48: [wendy.glee], 49: [boys.wonder],
  50: [wendy.proud], 51: [boys.wonder],
  52: [wendy.tale], // she quotes her older self, even voicing “says Wendy”

  56: [wendy.cry, wendy.worry], 57: [peter.grim], 58: [wendy.ask], 59: [peter.grim],
  61: [peter.hush, stress(peter.grief, 'moons', 'barred', 'another', 'my')],
  63: [wendy.worry], 64: [peter.grim], 66: [brothers.cry], 67: [wendy.gasp],
  68: [lost.worry], 69: [wendy.command, silent], // the second is her “horrible thought”
  70: [wendy.snap], 71: [peter.dry],
  // The collective objection gives way to individual proposals. Tootles
  // doesn't advocate chaining her; he is about to take her part.
  75: [lost.cry], 76: [twins.command], 77: [curly.cry], 78: [slightly.snap],
  80: [wendy.cry, wendy.plead], 83: [tootles.grim, stress(tootles.command, 'first', 'blood')],
  85: [peter.plain, peter.dry], 86: [wendy.plain], 87: [peter.snap, peter.command],
  89: [tink.fury], 90: [nibs.cry, nibs.command], 92: [nibs.gasp],
  93: [peter.snap, peter.grim], 94: [tink.cry], 97: [wendy.warm, wendy.coax],
  99: [nibs.ask], 100: [wendy.warm, wendy.tale], 101: [lost.plead], 102: [peter.dry],
  103: [wendy.warm, wendy.glee], 104: [wendy.cry], 105: [peter.dry, peter.plain],
  106: [wendy.plead], 107: [peter.snap], 109: [wendy.coax], 111: [peter.command, peter.proud],
  112: [wendy.plead], 113: [peter.grim], 115: [wendy.grief],
  117: [peter.grim, peter.dry], 119: [peter.cry, peter.glee],
  121: [wendy.warm], 122: [peter.plain], 123: [wendy.worry], 124: [peter.grim],
  125: [peter.cry], 126: [tink.snap], 127: [peter.command],
}

// XII. The next paragraph explicitly says the waiting boys put this
// question. Smee's mutter is inaudible below, but he does mouth it.
const drum: Chapter = {
  15: [unquoted('Which side had won?', boys.worry)],
  17: [peter.grim, peter.plain], 18: [smee.hush], 20: [peter.cry, peter.glee],
}

// XIII. Tink's long report isn't given verbatim. Compare her last
// “silly ass” with the bursts of temper in the nursery and at the hearth.
const poison: Chapter = {
  21: [peter.hush], 23: [peter.ask], 26: [peter.cry], 28: [tink.plead], 30: [peter.ask],
  31: [tink.glee, peter.command], 33: [peter.cry], 35: [tink.cry], 36: [peter.ask],
  37: [tink.grim], 38: [peter.gasp], 39: [tink.snap], 40: [peter.dry],
  42: [peter.proud, stress(peter.proud, 'never')], 44: [peter.snap],
  46: [peter.cry], 47: [tink.hush, tink.weary], 48: [peter.gasp],
  49: [tink.weary], 50: [peter.plead], 51: [tink.hush],
  55: [stress(peter.cry, 'believe')], 58: [tink.worry],
  59: [peter.cry, stress(peter.cry, 'clap', 'die')],
  64: [peter.command], 69: [peter.grim],
}

export const parting = [supper, story, drum, poison]
