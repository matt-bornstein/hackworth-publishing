import { at, phase } from './phrasing'
import { settings, type Beat } from './story'
import { chamber } from './audio/acoustics'
import { courante } from './audio/courante'
import { foley, type Cue } from './audio/foley'

// On the same paragraph axis as the actors. Decimal marks are contacts in
// the blocking (e.g. both neck fractures in wine.ts), not estimated seconds.
// Pan is from the entrance, level in thousandths of full scale, before room
// reflections. Leave space for the reader, especially in the last gallery.
export const cues: Record<Beat, Cue[]> = {
  vow: [
    [at(1,'thousand'), 'air', -.48, 11],
    [at(1,'borne'), 'silk', -.31, 13],
    [at(1,'impunity'), 'shoe', -.29, 17],
    [at(2,'given'), 'air', -.36, 8],
    [at(3,'prided'), 'glass', .23, 23],
    [at(3,'enthusiasm'), 'air', .36, 9],
    [at(3,'myself'), 'glass', -.23, 18],
  ],
  carnival: [
    [at(4,'dusk'), 'air', -.52, 18],
    [at(4,'supreme madness'), 'passing', -.77, 23],
    [at(4,'accosted'), 'silk', .07, 19],
    [at(4,'motley'), 'lap', .67, 22],
    [at(4,'bells'), 'bells', .22, 39],
    [at(4,'wringing'), 'silk', -.04, 17],
    [at(5,'looking'), 'passing', .84, 19],
    [at(6,'middle'), 'air', .41, 13],
    [at(7,'pay the full'), 'lap', .68, 17],
    [at(13,'on my way'), 'shoe', -.21, 21],
    [at(15,'some fools'), 'passing', -.82, 17],
    [at(16,'let us'), 'shoe', .09, 23],
    [at(19,'good nature'), 'air', -.58, 15],
    [at(21,'severe cold'), 'lap', .74, 22],
    [at(23,'drawing'), 'silk', -.12, 24],
    [at(23,'hurry'), 'steps', .07, 32],
  ],
  descent: [
    [at(24,'no attendants'), 'air', .67, 9],
    [at(24,'absconded'), 'key', -.28, 18],
    [at(24,'explicit orders'), 'key', -.22, 14],
    [at(24,'disappearance'), 'flame', -.43, 13],
    [at(25,'sconces'), 'sconce', -.37, 34],
    [at(25,'two flambeaux'), 'sconce', -.27, 30],
    [at(25,'giving'), 'flame', .05, 22],
    [at(25,'several'), 'steps', -.09, 35],
    [at(25,'archway'), 'steps', .14, 32],
    [at(25,'passed down'), 'steps', .27, 29],
    [at(25,'cautious'), 'shoe', -.11, 36],
    [at(25,'followed'), 'steps', -.23, 24],
    [at(25,'foot of the descent'), 'steps', .09, 22],
    [at(25,'damp ground'), 'drop', -.62, 17],
  ],
  nitre: [
    [at(26,'gait'), 'steps', .24, 29],
    [at(26,'jingled'), 'bells', .23, 41],
    [at(28,'web-work'), 'drop', -.69, 18],
    [at(29,'filmy'), 'flame', -.39, 13],
    [at(33,'many minutes'), 'drop', .58, 12],
    [at(35,'beloved'), 'trickle', .77, 15],
    [at(36,'will not'), 'flame', -.17, 11],
    [37.912, 'rack', -.42, 31],
    [38.14, 'neck', -.41, 69],
    [38.242, 'skip', -.34, 31],
    [40.198, 'sip', .17, 14],
    [at(40,'bells'), 'bells', .21, 34],
    [43.114, 'catch', -.42, 25],
    [at(43,'proceeded'), 'steps', .06, 19],
  ],
  arms: [
    [at(44,'vaults'), 'steps', -.12, 26],
    [at(45,'numerous'), 'drop', -.77, 16],
    [at(47,'field azure'), 'flame', .23, 16],
    [at(51,'bells'), 'bells', .18, 36],
    [at(51,'passed'), 'steps', -.11, 26],
    [at(51,'puncheons'), 'drop', .69, 11],
    [at(51,'seize'), 'silk', .08, 19],
  ],
  sign: [
    [at(52,'upon the vaults'), 'river', .56, 23],
    [at(52,'drops'), 'trickle', .62, 27],
    [53.898, 'rack', -.4, 29],
    [54.038, 'neck', -.38, 65],
    [54.08424, 'skip', -.33, 29],
    [54.26, 'wine', .16, 24],
    [54.825, 'catch', .12, 22],
    [55.57, 'silk', .18, 17],
    [at(58,'brotherhood'), 'river', .71, 13],
    [60.71, 'catch', .29, 25],
    [at(62,'Impossible'), 'drop', -.51, 16],
    [at(65,'producing'), 'trowel', -.24, 21],
    [at(66,'recoiling'), 'steps', .31, 32],
    [at(67,'replacing'), 'silk', -.13, 14],
    [at(67,'low arches'), 'steps', .07, 23],
    [at(67,'descending again'), 'steps', -.08, 17],
    [at(67,'flambeaux'), 'flame', .18, 14],
  ],
  trap: [
    [at(68,'remote end'), 'shoe', .19, 13],
    [at(68,'vault overhead'), 'drop', .66, 15],
    [at(68,'upon the earth'), 'river', .57, 9],
    [at(68,'supports'), 'drop', -.52, 11],
    [at(69,'uplifting'), 'flame', .19, 12],
    [at(70,'Luchesi'), 'sconce', .29, 22],
    [at(71,'stepped unsteadily'), 'steps', .19, 29],
    [at(71,'immediately'), 'steps', -.19, 23],
    [at(71,'extremity'), 'palm', -.03, 31],
    [at(71,'rock'), 'shoe', .04, 22],
    [at(71,'short chain'), 'links', -.12, 29],
    [at(71,'links'), 'links', -.04, 46],
    [at(71,'secure it'), 'lock', .11, 57],
    [at(71,'key'), 'key', .1, 28],
    [at(71,'stepped back'), 'steps', -.17, 22],
    [at(72,'very damp'), 'drop', -.52, 12],
    [73.39, 'links', -.02, 17],
  ],
  // work.ts: bedding ends at .95 of the individual block's travel,
  // not on the first syllable of a course number. Leave the first cry bare.
  wall: [
    [at(75,'pile of bones'), 'bones', -.36, 27],
    [at(75,'Throwing'), 'bones', -.47, 38],
    [at(75,'trowel'), 'rasp', -.25, 34],
    [75.942, 'stone', -.09, 39],
    [76.034, 'stone', .08, 37],
    [at(76,'laid the second'), 'rasp', -.17, 32],
    [76.3964, 'stone', .07, 39],
    [76.4233, 'stone', .07, 36],
    [at(76,'furious'), 'struggle', .01, 78],
    [at(76,'several minutes'), 'struggle', -.03, 63],
    [at(76,'more satisfaction'), 'struggle', .06, 47],
    [at(76,'sat down'), 'bones', -.34, 19],
    [at(76,'clanking'), 'links', -.01, 29],
    [76.711, 'rasp', -.22, 37],
    [76.7896, 'stone', .09, 32],
    [76.8085, 'stone', .09, 31],
    [at(76,'flambeaux'), 'flame', -.09, 12],
    [at(77,'violently'), 'shoe', -.24, 37],
    [at(77,'Unsheathing'), 'draw', -.28, 38],
    [at(77,'about the recess'), 'point', .04, 23],
    [at(77,'solid fabric'), 'palm', -.08, 14],
  ],
  midnight: [
    [78.155, 'stone', .08, 29],
    [at(78,'ninth'), 'rasp', -.18, 28],
    [78.223, 'stone', .07, 31],
    [78.3166, 'stone', .09, 25],
    [at(78,'struggled'), 'slide', -.23, 29],
    [78.584, 'stone', -.04, 35],
    // No reply, no underscoring, no drip under the last calls.
    [at(89,'torch'), 'flame', .07, 17],
    [89.2156, 'fall', .09, 27],
    [at(89,'jingling'), 'reply', .06, 28],
    [at(89,'forced'), 'slide', -.08, 26],
    [89.635, 'stone', 0, 36],
    [at(89,'plastered'), 'rasp', -.06, 23],
    [at(89,'old rampart'), 'bones', -.16, 14],
  ],
}

export function soundtrack(c: AudioContext, bed: GainNode, opening: number) {
  const visits = settings[0], index = visits.findIndex(v => v.line === opening)
  const end = visits[index + 1]?.line ?? 10000 + at(89, 'For the half')
  const { beat } = visits[index]
  const band = beat === 'carnival' ? courante(c) : undefined
  let space: ReturnType<typeof chamber> | undefined
  const room = () => space ??= chamber(c, bed, beat)
  let closed = false, previous = 0, time = 0

  function hold() {
    band?.hold()
    space?.stop()
    space = undefined
    previous = 0
  }
  return {
    stop() {
      closed = true
      hold()
    },
    follow(line: number, playing: boolean) {
      if (closed) return
      if (!playing || c.state !== 'running' || !(line >= opening && line < end)) return hold()
      if (line === previous) return
      const p = line - 10000, now = c.currentTime
      if (previous) {
        // Normally scrubbing and holds arrive as playing=false. A same-set
        // chapter jump or a stalled frame can also arrive without a preview.
        // Never play a backlog, and ignore sub-word clock jitter on rewind.
        const elapsed = now - time, position = phase(p)
        const distance = position - phase(previous - 10000)
        if (distance < 0 && distance > -.04) return
        if (distance < 0 || distance > Math.min(4, 1 + 2 * elapsed)) hold()
        else {
          // At very low frame rates the skip can still be current even if
          // the original fracture is no longer visible.
          const cue = cues[beat].findLast(([mark]) => 10000 + mark <= line)
          if (cue && 10000 + cue[0] > previous && position - phase(cue[0]) < 1) {
            room().play(foley(c, cue))
          }
        }
      }
      band?.follow(p, room)
      previous = line
      time = now
    },
  }
}
