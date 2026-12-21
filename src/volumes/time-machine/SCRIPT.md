# The Time Machine — rehearsal notes

The 105 visits cover divisions I–XVI and the epilogue of the local Gutenberg 35
edition. `story.ts` owns the cuts and guide changes. To find an action, look up
its `beat` there, then find the corresponding `r.script(...)` in the production.
The 1,620 directions are working cues, never captions or additional narration.

## Reading the score

Use one-based paragraphs in `text.json`. The fractional part is the UTF-16
offset divided by paragraph length. For example, `vanish` begins in II at `6`;
the borrowed finger depresses the control at `6.522`, the candle goes out at
`6.707`, and the model is gone at `6.923`. To rehearse the middle event on
the loaded stage, use `s.tick(0, 20006.707)` and `s.scene.updateMatrixWorld()`.
The division prefix belongs on the stage input, not the local cue sheet.

`blocking.ts` installs the score before fitting the performers. Each sample
places bodies, runs the fitted cast’s detail callbacks, adjusts posture, solves
contact and prop motion, then updates guides and collision footprints. `play`'s
optional `fit` passes the measured stride and gesture stroke into the rig.
`touch.ts` resolves a target in the fitted body’s coordinates; if a hand is
following a moving prop, register the prop’s motion before the grip. Reverse
that order when the hand carries the prop. Leave unrelated ambient movement
and the hidden miniature on the independent stage clock.

## Continuity checks

- **Richmond** (`salon`, `richmond`, `laboratory`, `london`): check the empty
  chair before the host arrives, the two draughts, and the change of clothes.
  Mrs. Watchett traverses the same workshop path backwards on the return.
  In XVI:19 the same narrator rides in the cab, lies awake and visits the lab.
- **Valley** (`land`, `lawn`, `hillside`, `chambers`, `weena`, `wells`):
  the frame overturns before the hail; its handles come off only after the
  Eloi approach. Check both shoulder grips through the river rescue. Follow
  the flowers from Weena’s gift in X:5 to the interruption in X:6, the
  examination in XVI:8–15 and the pressed pair in the epilogue.
- **Below and beyond** (`underworld`, `galleries`, `wilderness`, `twilight`):
  check the buckling rung, the four remaining matches, the lever breaking
  away from its stand, the two fires and the unlit match in the vault.
  On the beach the second crab’s antenna reaches the cheek, then the hand.
  The shoal creature stops moving before the eclipse and moves again after it.

## Offline checks

Run `npx tsx --test tests/time-machine-script.test.ts` for every cue and
midpoint, hold, rewind, word-position seeks and contact checks. For a focused
run prefix it with `TIME_MACHINE_BEATS=vanish,rescue,studs,antennae,mallow`.
Run `VOLUME_SCENES=time-machine npx tsx --test tests/volume-stages.test.ts`
for the complete entrance, lighting, route and discovery survey.
