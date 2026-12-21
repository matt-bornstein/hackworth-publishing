import {
  type Chapter, boys, curly, george, hook, john, liza, lost, mary, michael, nibs, onDeck, peter,
  silent, slightly, smee, starkey, stress, tink, tootles, twin1, twin2, unquoted, voices, wendy,
} from './parts'

const bill = voices('bill'), cecco = voices('cecco'), mullins = voices('mullins')
const noodler = voices('noodler'), cookson = voices('cookson'), sailor = voices('sailor')

// XIV. Only one half of Hook's argument is audible. The school taps
// and his reflections on Smee have no speaker on deck.
const prisoners: Chapter = {
  9: [silent], 10: [hook.cry], 11: [silent], 12: [hook.plead, hook.proud], 13: [silent],
  18: [hook.cry, hook.grief], 19: [hook.grief],
  22: [silent], 26: [silent], 27: [silent],
  30: [hook.cry, hook.command, hook.ask], 31: [voices(...onDeck).snap], 32: [hook.command],
  34: [hook.snap, stress(hook.coax, 'six', 'two')],
  35: [wendy.hush], // her actual instruction in the hold, recalled by Tootles
  36: [tootles.coax], 37: [slightly.grief, slightly.ask],
  38: [twin1.grief, twin1.ask], 39: [hook.fury, hook.command, hook.coax],
  41: [john.hush], 42: [hook.coax], 43: [john.ask], 44: [michael.ask], 45: [hook.proud],
  46: [michael.wonder], 47: [john.ask], 48: [hook.grim], // the oath is Hook's, not John's
  50: [john.cry], 51: [michael.cry], 52: [curly.cry], 53: [hook.fury],
  55: [silent], // written in the dirt on the portholes
  56: [hook.coax, hook.mock], 58: [wendy.grim], 59: [hook.grim, hook.cry, hook.mock],
  60: [wendy.command, stress(wendy.proud, 'real', 'gentlemen')],
  61: [tootles.cry], 62: [nibs.command], 63: [twin2.command],
  65: [hook.cry], 66: [smee.hush, smee.hush], 67: [wendy.dry],
  73: [silent], // a “ghastly thought”; Hook cannot speak yet
  75: [hook.plead],
}

const outsideCabin = onDeck.filter(name => name !== 'bill')
const afterCecco = outsideCabin.filter(name => name !== 'cecco')
const mutineers = voices(...afterCecco.filter(name => name !== 'starkey'))

// XV. Jukes has gone into the cabin when the others join Hook singing.
// Thin out the chorus after Cecco follows him and Starkey jumps.
const duel: Chapter = {
  3: [silent], 5: [silent], // Peter is ticking, not repeating his oath aloud
  7: [slightly.snap], 9: [smee.worry, smee.hush],
  11: [hook.cry], 12: [hook.song], 13: [hook.mock], 14: [boys.plead],
  15: [hook.command, hook.dry], 17: [bill.glee],
  18: [voices('hook', ...outsideCabin).song],
  20: [hook.cry], 21: [slightly.grim],
  23: [hook.grim], 24: [cecco.weary], 25: [voices(...afterCecco).gasp],
  26: [cecco.worry, cecco.gasp], 28: [hook.grim, hook.command], 29: [cecco.plead],
  30: [hook.coax], 32: [slightly.grim], 33: [hook.fury, hook.command],
  34: [voices(...afterCecco).grim], // Starkey and those taking up his cry
  35: [hook.coax], 36: [starkey.cry], 37: [hook.dry, hook.coax],
  38: [starkey.grim], 39: [hook.warm, hook.cry], 40: [starkey.plead], 41: [hook.dry],
  43: [slightly.grim], 44: [hook.warm, hook.coax, hook.proud],
  45: [silent], // Slightly only longs to say “Five.”
  46: [hook.worry], 47: [mullins.gasp], 48: [noodler.snap], 49: [hook.snap],
  50: [cookson.cry], 51: [mullins.hush, mullins.worry],
  52: [sailor.grim, sailor.snap], // “another” besides Cookson and Mullins
  53: [cookson.mock, mutineers.cry],
  54: [hook.cry, hook.coax], 56: [hook.command],
  57: [silent], // the same oath, remembered again
  59: [hook.coax, hook.plain], 60: [mutineers.grim, mutineers.snap], 61: [hook.plead],
  62: [voices('noodler', 'smee').worry], 63: [hook.command],
  64: [mullins.mock], 65: [peter.grim], 66: [mullins.ask], 67: [peter.cry],
  68: [hook.weary],
  69: [peter.command, unquoted('five—six—seven—eight—nine—ten—eleven', slightly.plain)],
  71: [peter.cry, stress(peter.command, 'mine')],
  74: [hook.grim, hook.worry], 75: [peter.grim, peter.proud],
  76: [hook.grim, hook.command], 77: [peter.proud, peter.command],
  79: [boys.cry], 81: [hook.worry], 82: [peter.glee, peter.tale], 84: [hook.cry],
  88: [hook.cry, hook.mock], 97: [hook.mock], 99: [slightly.cry],
  100: [silent], // the watch reads half past one
}

// XVI. No one in the room is having the narrator's hypothetical
// conversation. Nor does Mary sing the tune she plays on the piano.
const home: Chapter = {
  5: [silent], 7: [silent], 8: [silent], 9: [silent], 10: [silent], 11: [silent],
  14: [george.grief], 18: [silent], // society's dinner invitation
  21: [mary.grief], 24: [george.warm, george.proud], 25: [liza.mock],
  26: [george.worry], 27: [george.proud, george.gasp], 28: [mary.hush, mary.worry],
  29: [george.proud], 30: [mary.ask], 31: [george.gasp],
  33: [george.weary, george.warm, george.plain], 34: [stress(mary.plead, 'always')],
  38: [peter.hush, stress(peter.hush, 'bar', 'me')], 40: [peter.hush],
  42: [silent, silent, peter.glee], 44: [silent, silent], // “thought Peter”
  46: [peter.hush], 47: [peter.plead], // private aside, then the appeal to the “lady”
  49: [peter.grief, peter.cry, peter.mock],
  51: [michael.worry, michael.ask], 52: [john.dry], 53: [michael.weary],
  54: [john.cry, john.gasp], 55: [wendy.ask], 56: [john.gasp, john.wonder],
  57: [wendy.cry], 58: [michael.plead, michael.grief], 60: [john.worry, john.ask],
  61: [wendy.hush, wendy.worry], 63: [john.grim, john.dry],
  65: [wendy.cry], 66: [john.glee], 67: [michael.weary], 68: [wendy.gasp, wendy.grief],
  69: [john.hush, john.glee], 71: [wendy.hush],
  75: [wendy.cry], 76: [mary.weary], 77: [john.cry], 78: [mary.warm],
  79: [michael.cry], 80: [mary.wonder], 81: [mary.cry],
}

const jane = voices('jane')

// XVII. The same Wendy grows up. She speaks both halves of her old
// conversations in the tent. Jane eventually takes the old opening line.
const springs: Chapter = {
  3: [george.grim, george.dry], 4: [twin1.proud], 5: [wendy.gasp],
  6: [nibs.coax], 7: [wendy.plead], 8: [mary.cry],
  10: [tootles.snap, tootles.ask], 11: [curly.snap], 12: [slightly.proud],
  14: [lost.cry], 15: [george.glee, george.glee], 16: [lost.glee],
  18: [peter.plain], 19: [wendy.worry], 20: [peter.plain],
  21: [wendy.hush, wendy.coax], 22: [peter.dry], 23: [wendy.plead], 24: [peter.snap],
  26: [peter.coax], 27: [mary.warm], 28: [peter.ask], 29: [mary.plain],
  30: [peter.worry], 31: [mary.warm], 32: [peter.cry, stress(peter.gasp, 'beard')],
  33: [wendy.warm, wendy.coax], 34: [peter.command], 35: [mary.worry],
  36: [peter.proud], 37: [wendy.wonder], 38: [mary.ask], 39: [wendy.proud, wendy.tale],
  40: [peter.coax], 41: [wendy.grief, wendy.weary], 42: [peter.plain], 43: [wendy.snap],
  44: [tink.cry], 45: [peter.dry], 46: [wendy.plead], 47: [peter.coax],
  48: [wendy.ask], 49: [mary.command], 50: [wendy.plead], 51: [mary.warm],
  52: [peter.dry], 53: [wendy.plead],
  58: [peter.ask], 59: [wendy.gasp, wendy.ask], 60: [peter.dry],
  61: [peter.ask], 62: [wendy.gasp], 63: [peter.plain, peter.dry],
  67: [michael.worry], 68: [wendy.grim], 69: [michael.hush],

  78: [jane.hush], 79: [wendy.weary], 80: [jane.coax, jane.warm],
  81: [wendy.warm, wendy.wonder], 82: [jane.coax, jane.ask],
  83: [wendy.ask], 84: [jane.proud], 85: [wendy.wonder], 86: [jane.ask],
  87: [wendy.warm], 88: [jane.ask], 89: [wendy.tale], 90: [jane.wonder],
  92: [wendy.hush, wendy.tale], 93: [jane.wonder, jane.command],
  95: [wendy.warm, wendy.tale], 96: [jane.snap, jane.ask],
  97: [wendy.tale], 98: [jane.gasp], 99: [wendy.tale], 100: [jane.glee],
  101: [wendy.warm], 102: [jane.ask], 103: [wendy.tale], 104: [jane.hush],
  105: [wendy.warm], 106: [jane.ask], 107: [wendy.plain], 108: [jane.grim, jane.proud],
  109: [wendy.gasp], 110: [jane.plain], 111: [wendy.proud], 112: [jane.wonder],

  116: [peter.glee], 117: [wendy.hush, silent], // “Woman, Woman” is inside her
  118: [peter.ask], 119: [wendy.gasp], 120: [peter.ask],
  121: [wendy.hush], 122: [wendy.snap], 123: [peter.wonder],
  124: [wendy.hush], 125: [peter.ask], 126: [wendy.plain],
  128: [wendy.hush, wendy.worry], 129: [peter.plain, peter.grim],
  131: [wendy.plead, wendy.grief], 132: [peter.coax], 133: [wendy.plead],
  134: [peter.cry], 135: [wendy.warm, wendy.plain], 136: [peter.cry],
  139: [peter.gasp], 141: [stress(wendy.weary, 'old', 'twenty')],
  142: [peter.cry], 143: [wendy.grief], 144: [peter.snap],
  145: [wendy.warm], 146: [peter.grief],
  149: [jane.warm, jane.ask], 151: [peter.weary], 152: [jane.warm],
  153: [peter.proud], 154: [jane.glee], 155: [peter.grief, peter.plain],
  156: [jane.warm, jane.wonder], 158: [peter.proud], 159: [jane.plead],
  160: [wendy.weary, wendy.grief], 161: [peter.plain], 163: [wendy.cry],
  164: [jane.coax, jane.proud], 165: [wendy.weary], 166: [jane.plain],
  // Margaret only tells stories in report, never in direct quotation.
}

export const returnHome = [prisoners, duel, home, springs]
