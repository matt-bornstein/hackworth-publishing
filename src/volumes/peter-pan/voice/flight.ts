import {
  type Chapter, brothers, children, george, john, liza, mary, michael, mimic, peter, silent, star, stress,
  tink, unquoted, wendy,
} from './parts'

// I. The hand to the heart; George trying to make the sums agree.
const nursery: Chapter = {
  1: [stress(mary.warm, 'ever')],
  8: [george.plead], 9: [stress(george.worry, 'nine', 'child', 'quiet')], 10: [mary.glee],
  11: [george.grim, stress(george.command, 'mumps', 'speak', 'waggle')],
  16: [stress(mary.coax, 'tremendously')],

  22: [wendy.worry], 23: [mary.ask], 24: [wendy.plain],
  26: [mary.dry, mary.plain], 27: [wendy.proud, wendy.warm],
  28: [george.proud, george.dry],
  31: [wendy.glee], 32: [mary.gasp], 33: [wendy.dry],
  35: [mary.coax], 36: [wendy.plain], 37: [mary.warm], 38: [wendy.ask],
  41: [mary.cry, mary.worry], 42: [wendy.glee],
}

// II. The empty nursery and the events the parents relive there.
const shadow: Chapter = {
  4: [silent], // What Nana means by hanging up the shadow.
  5: [silent], // What George *would* say.
  8: [mary.grief], 9: [george.snap, stress(george.grief, 'culpa')],
  11: [mary.grief], 12: [george.grief], 13: [silent], // Nana's wet eyes
  14: [mary.weary], 15: [george.grim], 16: [silent], 17: [silent], // Nana again
  18: [george.fury],

  20: [michael.cry, stress(michael.fury, 'won’t', 'bathed')],
  23: [mimic('john', george.proud)], // playing Father, not Father
  26: [michael.grief], 27: [mary.warm, mary.coax], 28: [michael.worry], 29: [mary.warm],
  32: [george.grim], 35: [mary.ask],
  36: [george.fury, george.snap, stress(george.mock, 'neck', 'no')],
  37: [stress(george.command, 'starve', 'streets')], 38: [mary.warm],
  39: [mary.glee], 40: [george.grief],
  41: [mary.warm], // Mary quotes Michael's question in her own voice.
  42: [george.cry], 43: [mary.warm], 44: [stress(george.grief, 'ours')],
  46: [mary.coax], 47: [george.worry], 48: [mary.warm],
  49: [george.ask, george.worry], 50: [george.dry, george.grim],
  51: [george.plain, george.grief],

  52: [george.command], 53: [michael.snap], 54: [george.cry, george.proud],
  55: [wendy.coax], 56: [george.proud, george.dry], 58: [wendy.glee, wendy.cry],
  59: [george.worry, george.grim], 60: [john.glee], 61: [wendy.gasp],
  62: [george.mock, george.command], 63: [michael.grim], 64: [george.grim],
  65: [john.coax], 66: [george.snap], 67: [wendy.ask],
  68: [george.snap, george.proud, stress(george.plead, 'fair')],
  69: [michael.grim], 70: [george.snap], 71: [michael.mock], 72: [george.mock],
  73: [michael.proud], 74: [george.proud], 75: [michael.command], 76: [stress(george.snap, 'you')],
  77: [wendy.glee], 78: [george.proud, george.worry],
  79: [unquoted('one, two, three', wendy.command)],
  80: [wendy.gasp], 81: [george.snap, george.worry], // including his imitation of Wendy
  82: [george.plead, george.coax], 83: [george.worry], 84: [george.coax, george.coax],
  86: [mary.gasp, mary.grim], 87: [george.fury, george.grim, george.grief],
  88: [george.cry, stress(george.fury, 'why')], 89: [mary.plead, mary.hush],
  90: [george.cry, george.fury], 91: [george.cry, george.command], 92: [mary.hush, mary.hush],
  94: [john.grief], 95: [wendy.plain, wendy.grim],
  97: [mary.worry], 98: [wendy.plain], 99: [mary.cry], 100: [michael.weary],
  101: [mary.coax, mary.warm], 102: [michael.cry, michael.warm],
  104: [star.cry],
}

// III. Tink speaks for herself only when Barrie gives her own words.
// Explanations of the tinkling are Peter's; reported insults are not lines.
const invitation: Chapter = {
  4: [peter.hush, peter.hush], 5: [peter.plead],
  10: [wendy.warm, wendy.ask], 12: [peter.ask], 13: [wendy.proud, wendy.ask],
  14: [peter.proud], 16: [wendy.ask], 17: [peter.snap], 18: [wendy.worry],
  19: [peter.grief], 21: [peter.plain, peter.tale], 22: [wendy.glee],
  24: [peter.grim], 25: [wendy.warm, wendy.ask], 27: [peter.dry],
  28: [wendy.ask], 29: [peter.dry], 30: [wendy.grief],
  31: [peter.snap, stress(peter.proud, 'wasn’t')], 32: [wendy.gasp], 33: [peter.plain],
  34: [wendy.worry], 35: [wendy.proud], 36: [peter.ask], 37: [wendy.mock],
  38: [peter.snap], 39: [wendy.glee], 40: [wendy.coax], 41: [peter.proud],
  42: [wendy.plain, peter.glee, stress(peter.glee, 'me')],
  44: [wendy.snap, wendy.mock], 45: [peter.dry], 46: [wendy.gasp, wendy.proud],
  47: [peter.hush, peter.plead, peter.coax, stress(peter.coax, 'one', 'twenty')],
  49: [wendy.ask], 50: [peter.warm], 51: [wendy.warm, wendy.glee],
  52: [wendy.gasp], 53: [peter.grim], 54: [peter.plain, peter.ask, wendy.proud],

  56: [peter.worry, peter.proud, peter.tale],
  58: [peter.hush, peter.hush, stress(peter.cry, 'ever', 'man'), peter.proud],
  60: [peter.tale], 62: [peter.warm, peter.tale], 63: [wendy.ask],
  64: [stress(peter.tale, 'dead')], // he quotes the unbelieving child
  65: [peter.worry], 66: [wendy.cry, wendy.wonder], 67: [peter.snap, peter.ask],
  68: [wendy.hush, wendy.wonder], 69: [peter.plain], 71: [peter.hush, peter.coax],
  72: [peter.snap, peter.plead], 73: [wendy.cry, wendy.plead],
  74: [peter.dry, wendy.wonder], 75: [peter.warm, peter.coax],
  77: [wendy.ask], 78: [peter.dry], 79: [peter.plain],
  80: [tink.snap, peter.worry, peter.plain],
  82: [wendy.ask], 83: [peter.plain], 84: [wendy.ask], 85: [peter.proud],
  86: [wendy.ask], 87: [stress(peter.tale, 'captain')], 88: [wendy.glee],
  89: [peter.glee, peter.coax], 90: [wendy.ask], 91: [peter.coax],
  92: [wendy.warm, wendy.glee], 93: [wendy.warm, wendy.coax],
  94: [peter.grim], 95: [wendy.worry, wendy.coax], 96: [peter.ask], 97: [wendy.warm],
  98: [peter.grim, peter.ask], 99: [wendy.proud], 100: [peter.worry],
  101: [wendy.gasp], 102: [peter.worry], 104: [peter.plain],
  105: [wendy.ask], 106: [peter.ask], 107: [tink.fury],

  108: [peter.plain], 109: [wendy.worry], 110: [peter.ask, peter.wonder],
  111: [wendy.ask], 112: [peter.tale], 113: [wendy.cry, wendy.glee],
  115: [wendy.worry], 116: [peter.glee], 117: [wendy.plead, wendy.coax],
  120: [wendy.glee], 121: [wendy.command], 122: [peter.plead],
  123: [wendy.worry], 124: [peter.proud], 125: [wendy.wonder],
  126: [peter.glee], 127: [wendy.wonder], 128: [peter.coax], 129: [wendy.gasp],
  130: [peter.coax], 131: [wendy.wonder], 132: [stress(peter.tale, 'long')],
  133: [wendy.wonder, wendy.plead], 134: [peter.hush, peter.coax],
  137: [peter.coax, peter.plead], 138: [wendy.gasp], 139: [peter.grief],
  140: [wendy.warm], 141: [peter.plead], 142: [wendy.glee, wendy.ask],
  143: [peter.dry, wendy.cry, wendy.glee], 144: [john.weary, john.gasp, john.glee],
  146: [john.command], 148: [liza.snap, liza.mock], 150: [liza.command, liza.grim],

  154: [john.plain, john.ask], 156: [brothers.glee], 157: [wendy.cry],
  158: [stress(peter.glee, 'sweet')], 160: [john.ask], 161: [peter.coax, peter.tale],
  163: [john.warm, john.plead], 164: [john.cry], 166: [peter.command, peter.plain],
  168: [michael.cry],
  // Unlabelled cries. Wendy's “lovely”, John's slang, then give each of
  // the three a turn in the air, starting with the first to let go.
  170: [wendy.wonder], 171: [john.glee], 172: [michael.cry], 173: [wendy.glee], 174: [john.proud],
  176: [unquoted('Heavenly', wendy.wonder)],
  177: [john.cry, john.ask], 180: [peter.coax], 181: [wendy.wonder],
  182: [peter.coax], 183: [john.cry, john.command],
  189: [star.cry], 190: [peter.command],
}

// IV. Directions recalled, then the crossing. The title of the game
// isn't a command, and no one mouths the sound of Long Tom.
const crossing: Chapter = {
  1: [peter.tale], 9: [peter.glee], 10: [wendy.cry], 12: [wendy.hush, silent],
  13: [john.grim], 15: [wendy.command, wendy.worry], 16: [michael.plain],
  17: [wendy.worry], 18: [john.plain], 19: [wendy.grim], 22: [wendy.ask],
  23: [john.proud], 24: [wendy.dry, wendy.worry], 27: [wendy.worry, wendy.plead],
  29: [wendy.cry], 30: [peter.hush, peter.hush], 31: [peter.command],
  32: [peter.plain], 33: [children.gasp], 34: [peter.plain],
  // Trade sightings in pairs, using the addressees and the children's
  // private versions of the island. Michael claims the wreck for his own.
  37: [wendy.glee], 38: [john.cry], 39: [michael.gasp], 40: [john.glee],
  41: [wendy.ask], 42: [john.wonder], 43: [michael.cry], 44: [john.snap],
  45: [michael.glee], 46: [john.proud], 47: [michael.cry], 48: [john.grim],

  54: [peter.grim], 55: [wendy.hush], 58: [peter.dry, peter.ask],
  59: [wendy.snap], 60: [john.worry], 61: [peter.plain, peter.coax],
  62: [john.worry], 63: [peter.plain], 64: [john.hush, john.worry],
  65: [stress(peter.snap, 'sleeping', 'wake')], 66: [john.ask], 67: [peter.dry],
  68: [john.worry], 69: [john.ask], 70: [peter.grim], 71: [john.gasp], 72: [peter.grim],
  74: [john.hush, john.hush], 75: [peter.plain], 76: [john.ask], 77: [peter.dry],
  78: [john.ask], 79: [peter.proud], 80: [john.gasp], 81: [peter.snap],
  82: [john.worry], 83: [peter.dry], 84: [john.ask], 85: [peter.grim],
  86: [john.ask], 87: [peter.snap], 88: [john.ask], 89: [peter.grim], 90: [john.gasp],
  91: [peter.command], 92: [john.plain], 93: [peter.command], 94: [john.proud],
  95: [peter.grim, peter.command], 97: [stress(peter.command, 'me')], 98: [john.grim],
  100: [peter.plain, peter.grim], 101: [john.gasp], 102: [peter.grim],
  103: [michael.cry], 104: [wendy.cry], 105: [john.cry], 106: [children.cry],
  107: [peter.grim, peter.snap], 109: [wendy.plead, wendy.plead], 110: [peter.plain],
  111: [john.command], 112: [peter.dry], 113: [john.grim, john.grim],
  115: [peter.worry, peter.plain], 119: [michael.cry], 121: [silent],
  124: [john.hush], 125: [michael.hush],
  129: [silent], // Tink's untranslated words may be insults. The promise is in her flight.
}

export const flight = [nursery, shadow, invitation, crossing]
