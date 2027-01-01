import { at, type Play } from '../play'

// Potter 1:18–21. Keep the same marks for the figures, the splash,
// the turned crocks and the things that go flying through the window.
export const jump = at(18, 'jumped'), plunge = at(18, 'can.'), hide = at(18, 'hide in')
export const water = at(18, 'water')
export const perhaps = at(19, 'perhaps'), flowerpot = at(19, 'flower-pot')
export const first = at(19, 'began'), turnOver = at(19, 'turn them')
export const setDown = at(19, 'over carefully'), carefully = at(19, 'carefully')
export const lookUnder = at(19, 'looking'), each = at(19, 'each')
export const sneeze = at(20, 'Kertyschoo!'), after = at(20, 'after him')
export const clog = at(21, 'foot'), launch = at(21, 'who jumped'), window = at(21, 'window,')
export const strikes = [window - .002, window - .0185, window - .039]
// The three clay notes in the score, indexed along the sill; Peter
// reaches the salmon flowers at the positive Z end first.
export const landings = [21.476, 21.444, 21.41]
export const tooSmall = at(21, 'too small'), tired = at(21, 'tired'), back = at(21, 'back to')

export const cues: Play['cues'] = [
  [18, 'Peter shoots through the two folded doors, down on all fours.'],
  [at(18, 'tool-shed'), 'Veer round the spade; gather his hind legs under him.'],
  [jump, 'Spring towards the open half of the water-can.'],
  [at(18, 'into a can'), 'Turn nose first; his white tail is highest.'],
  [plunge, 'Strike the water. A crown of drops clears the rolled lip.'],
  [at(18, 'would'), 'Roll upright and come up for air, blinking.'],
  [at(18, 'beautiful'), 'The hoop is just high enough to shelter him.'],
  [hide, 'Sink down till only the two ear-tips give him away.'],
  [at(18, 'if it'), 'The long ears fold back; he tries to keep his nose above water.'],
  [water, 'Cold! Hunch his shoulders and lift his nose out of the water.'],
  [19, 'McGregor follows the trail through the doorway.'],
  [at(19, 'sure'), 'Check the far end under the potting bench.'],
  [at(19, 'somewhere'), 'Turn back to the row of inverted crocks.'],
  [perhaps, 'His eyes settle on the drain holes.'],
  [flowerpot, 'Bend over the first pot, reaching for its side.'],
  [first, 'Take hold of the first one.'],
  [turnOver, 'Roll it up to the light, looking into the mouth.'],
  [setDown, 'Set it down right way up. The other hand reaches for the next.'],
  [lookUnder, 'Turn the second one and peer underneath.'],
  [each, 'Lower it gently onto the flags; still no rabbit.'],
  [20, 'Behind him two wet ears begin to tremble.'],
  [at(20, 'Peter'), 'Draw breath, tip up the muzzle and squeeze the eyes shut.'],
  [sneeze, 'The sneeze doubles Peter over and throws a second ring of spray.'],
  [at(20, 'Mr.'), 'McGregor wheels round at the noise.'],
  [after, 'Peter springs clear of the handle as McGregor rounds the can.'],
  [at(20, 'no time'), 'Water beads behind him. Cut hard towards the little window.'],
  [21, 'McGregor catches up and puts his weight on his left leg.'],
  [clog, 'Up goes the studded clog. Peter draws himself into a spring.'],
  [at(21, 'upon'), 'The little rabbit darts from under the sole.'],
  [launch, 'The sole hits the flags behind him. Launch from the last dry patch.'],
  [strikes[2], 'Fold the ears and brush the spray of salmon flowers nearest his paws.'],
  [strikes[1], 'The next stem bends away from the flying rabbit.'],
  [strikes[0], 'His nose catches the last of the variegated leaves.'],
  [at(21, 'upsetting'), 'The three pot rims tumble clear of the sill.'],
  [at(21, 'three'), 'Petals and earth scatter beyond the brickwork.'],
  [at(21, 'plants.'), 'Peter lands among the fallen pots.'],
  [tooSmall, 'McGregor stops at the opening, too broad and tall to pass.'],
  [tired, 'He heaves a breath; the shoulders drop.'],
  [at(21, 'He went'), 'Turn away and retrace the way past the post.'],
  [back, 'Back through the broad doorway; Peter is left damp and quaking.'],
]
