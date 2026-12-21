# Watches · continuity into XV:4

All marks here are **(x,z)** on the deck (y=0). Keep the cabin **open,
dark**, plank **fully out**, helm **0**. At the last tick, XIV:78:

* `peter` at **(4.88,−1.65)** facing port (−π/2), wet, dagger in right
  hand down at his outside. Left forefinger raised for silence on
  “signed”, lowered again on “went on ticking”.
  No crocodile on deck. Approached via the ladder at (5.89,−1.65).
* `wendyCloak` at **(0,−3.08)** yaw 0, looking at Peter, tied to
  mainmast (0,−3.55). `hook` (hat & cloak, holder out) on his knees
  at **(−5.04,1)** yaw π/2; right claw limp. The crew are shielding
  him, all looking in toward him, not out at the water:

| Role | x | z | Role | x | z |
| --- | ---: | ---: | --- | ---: | ---: |
| `smee` | −4.16 | 1.06 | `starkey` | −4.54 | .29 |
| `bill` | −3.48 | .73 | `cecco` | −3.55 | 1.51 |
| `cookson` | −4.59 | 1.82 | `noodler` | −3.81 | −.05 |
| `giant` | −2.88 | 1.19 | `mullins` | −2.99 | .07 |
| `sailor` | −3.05 | 2.04 | `sailor2` | −4.03 | 2.05 |

`teynte` is below in the fo’c’sle. The boys wear `johnIsland`,
`michaelIsland` and the six ordinary skins, still in wrist irons.
They've made an alley around the landing and are watching Peter:

| Role | x | z | Role | x | z |
| --- | ---: | ---: | --- | ---: | ---: |
| `johnIsland` | 4.07 | −1.82 | `michaelIsland` | 4.41 | −1.04 |
| `tootles` | 4.35 | −2.56 | `nibs` | 3.59 | −2.36 |
| `slightly` | 3.35 | −1.54 | `curly` | 3.83 | −.93 |
| `twin1` | 5.02 | −2.55 | `twin2` | 5.04 | −.72 |

Shared exports for XV (optional, already on stage, no callbacks):

* `machine(s)` from `../watch/machine` includes stationary cabinet
  (−3.4,3.2) **1.12 × .56** and stool (−3.4,2.72) **.42 × .38**;
  both blocked. Leave it stopped; the constructor sets the final state.
* `const irons = manacles(s)` from `../watch/bonds`, one per boy,
  `irons.fit(boy)` in `d.after` follows **current** wrists, no IK. Hide
  `irons.root.visible` after unlocking. Small lock on left wrist.
* `const rope = lashing(s)` from `../watch/bonds`; call `rope.fit(1)`
  in `d.after` for finished turns, `rope.fit(1, cut)` for release where
  `cut` goes 0→1. Knot at **(.21,.77,−2.90)** on the cloak; falls to
  the foot of the mast. No duplicate binding on Wendy's costume.

## Cue sheet

Night at Kidd's Creek, each row `peter-pan-14-<first paragraph>`.
The waist is open between the hatch, wheel and starboard boarding ladder;
return from the gallery by the port walk. Marks follow the actors.

| Passage | Action and attention |
| --- | --- |
| 1–3 | The green eye, a machine whirring. Follow Smee, then the hem; dice and cards at the gaming cask. Four exhausted carriers roll away from Hook in their sleep. |
| 4–16 | Hook's solitary circuit between the sleepers and the machine. Victory gives no lift. The three taps, house question, two attempts to wipe a trickle from his face. |
| 17–24 | His farewell turns into a study of Smee, an echo of Michael trying the spectacles, the unspoken verdict. |
| 25–32 | The right iron stops over the bo’sun. Hook folds; the men dance, snap to. Teynte goes below on the order to hoist. |
| 33–38 | Teynte leads the procession of irons while cards and a glowing cigar hold Hook’s attention. Tootles makes a polite advance and a private wink; the evasion travels from Slightly to one twin to Nibs. |
| 39–52 | Hook silences the line; the brothers try on names. An oath changes John’s mind. Strike on the barrel, Michael answers; Curly defies the crew. |
| 53–58 | The crew cut off the shout. Jukes and Cecco run out the plank, Wendy emerges, sees the grime, meets the boys. The captain hides his stained ruff too late. |
| 59–68 | Wendy speaks, a short relay of answers. Smee winds the rope; the boys can only stare along the plank. |
| 69–74 | A smile advances, stops. The sound. Every gaze swings to Hook. His knees go, the men part, he crawls to port. |
| 75–78 | The men close around Hook; the children rush to starboard. Over the cap comes Peter; a quiet sign and another tick. |

Morning / sun, `peter-pan-16-<first paragraph>`.

* **1–2** From the fo’c’sle into the roll of the sea. Tootles, rope and
  new kit; the two mates take station. Follow the pipe to the wheel and
  the coordinated about-turn under Peter.
* **3–4** Captain and chart, the unpresented round robin, Slightly's
  lead line, Wendy’s reluctant cutting and fitting. Night in the cabin:
  new clothes, candle and an empty holder. A small hand recalls the iron.
