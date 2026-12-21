# Animals of Barrie’s island and London

Source: the seventeen chapters in [text.json](text.json), the printing matched
by [extract.mjs](extract.mjs). Citations below are **chapter:paragraph**, both
one-based. The designs, hair, fittings and movements are original. No film
models, reference downloads or prerecorded motion.

## The text and the casting

**Nana.** A prim Newfoundland, originally nobody’s dog, thorough at baths,
carrying an umbrella, shouldering children back into line, lying on the
basement floor while the other nurses take the forms (1:12–13). She springs
at Peter and gets the shadow, not the boy (2:1–4). Look for wet eyes,
consolation, Michael on her back, a shed coat on the trouser braid, and the
bottle and spoon in her mouth (2:8–19, 45, 51–52). Her tail moves **before**
she knows what is in the dish. Her great red tear is specifically not anger
(2:84–85). She is chained, barks at danger, strains against **Liza** and
breaks the chain; throwing up both paws is communication (2:93–95;
3:145–151). The memory in 11:27, deference at the kennel, the comforting
single paw, rushing back to the children, fastening the new boys’ ankles and
her final absence matter too (16:13–17, 22, 81; 17:55, 76).

I gave her a broad, short stop, pendant triangular ears, pendulous flews,
webbed forefeet, a deep black-brown double coat and a small pale bib. The
gathered cambric cap, slate ties and stitched oxhide collar are this
production’s interpretation of her office and chain; Barrie explicitly
describes a maid’s cap on **Liza** (1:16), not a uniform on Nana. The collar
has its own moving brass D. The robe of longer fur breaks at the collar and
cap. The wet edges of the eyelids, the roots of the lashes and the red bead
move with the lids; the tongue has a separate forward reach and curl.

**The last in the circle.** The gigantic crocodile is called *she* at 5:17
and *him* elsewhere. It is one animal, following the taste of Hook’s arm,
with a clock **inside** (5:43–49, 62–65; 8:136; 10:8). The clock has run
down by the silent crossing (13:68). Peter is making the noise heard aboard
the brig, and the animal follows **him** (14:70–78; 15:1–5, 94–98). I chose
a long, waisted rostrum, paired nuchal ridges, a projecting fourth lower
tooth, two lines of caudal blades merging to one, five fore and four hind
digits. There is no dial on the outside. A small alternating compression
of the flank and a check in the neck mark the escapement.

**The Never bird.** A tree nester that stays aboard after the fall (7:19;
8:54–57). She looks like floating paper, learns to steer with her wings,
quacks, loses patience, flies up to demonstrate, then watches the fate of
two white eggs through her own feathers. She accepts the tarpaulin. The
young later promenade on the brim (9:2–23). I read her as a compact
white waterbird, pale sea-glass on the mantle, a breaking-wave crest, a
broad blue bill with an ochre nail, and webbed feet. The fans are jointed
down to the individual primaries and secondaries. *Wendy*, mistaken for a
white bird in 5:75–87, is not an additional Never bird (6:4).

**Other studies.** The wolf forsaken by its parents (1:19), the whelps in
the brush (4:42), the baying pack with tongues out and tails dropping
(5:66–73; 6:135), and the reunion (7:10) suggest a round-browed cub with a
blaze and much longer, darker-saddled adults. The procession names lions,
tigers and bears (5:16); the lions refuse to cross a line at 7:19. I used
a heavy two-colour mane, branching stripes with white ear spots, and a
high-shouldered bear with a broad heel and long claws respectively. Swallows
listen at the eaves (3:110); birds consult charts and exchange food, including
John’s eagle (4:2, 7, 23). The coin-hunting gulls are specified at **9:21**;
7:19 mentions Peter’s bird friends more generally. John’s bird is a flamingo,
including one with a broken leg (1:19; 4:39). There is no ostrich.

The London cab is mentioned in 1:3 and 16:17. The bay horse with a blaze,
one white sock, a pulled mane, a harness and a shod trot is a period inference.
For the shark tails brushed like railings (4:14) I used a much longer upper
lobe, high enough to emerge without the dorsal fin. The egg-burying turtles
(4:38) are olive marine turtles; the shorter rear paddles sweep the sand.

## Sockets and controls

`import { animal, type Pose, type Species } from './fauna'`. Call `animal(s, kind)`
once per performer. It mounts `root` on `s.live`; place it on the ground facing
+Z, then call `sample({phase, ...})` from the script **before** resolving
contacts. `phase` is seconds on the reading cursor, `stride` is cycles by
distance, `pitch` is +X radians (positive looks down), `turn` is +Y radians
(positive looks towards +X). Other controls are weights, 0–1. Every sample
is complete, even when seeking backwards. Attach cargo to `jaw` or use its
world transform for hand-offs. Scenery and carried objects belong to the scene.

| Kind | Placement and controls |
| --- | --- |
| `nana` | 1.05 m to `bonnet`; closed `jaw` (0,.75,.729), `back` (0,.751,0), `collar` (0,.897,.179). `paw:1` offers `pawL` to Mary at (.177,.555,.704); `rear:1` lifts both paws to (±.213,1.281,.293). `lap:1, pitch:.143` dips `tongueTip` into the creamware dish at local Z .769, Y .028. `tear` grows `tearL`. |
| `wolf`, `whelp`, `lion`, `tiger`, `bear` | As for Nana: `walk` with `stride`, `crouch`, `bite` to open the mouth, `tail` to lift the brush and wag (zero to drop it), `shake`, `sleep`. Track the pup at `withers`. |
| `crocodile` | 6.3 m from +2.45 at the nose to −3.85 at the tail, `jaw` near (0,.52,2.34). Set root Y to water **minus .59** for `swim:1`. `tick` defaults to 1; pass 0 from 13:68. |
| `never` | .43 m high standing, .33 m seated, span ~1.26 m. `crouch:1` to brood. `wings` to fly; add `swim` for rowing the nest. `bite` for each syllable. `cover:1` screens both eyes; ease down to `.42` to peep on the right. |
| `gull`, `eagle`, `swallow`, `flamingo` | `wings` to fly; the food or coin grip is `jaw`. `broken:1` draws up the flamingo’s right leg and keeps the other planted while the wings balance. |
| `horse` | Reins at X ±.108 in the bit frame `jaw` (0,1.402,1.276 at rest). The shaft tugs stay at the cab as the shoulder moves. |
| `shark`, `turtle` | `swim` for propulsion; align the fingertip with `tailTip` on the upper caudal lobe. The turtles dig with `walk`, `stride`, `crouch`; the scoops are `paddle hindL` and `paddle hindR`. |

Use metres travelled divided by the following cycle lengths for `stride`:
Nana .74, wolf .92, whelp .39, lion 1.29, tiger 1.33, bear 1.12, horse
1.87, ticking crocodile 1.19, silent crocodile 1.03. Include any stage
scale. Stance cancels the forward travel linearly, then the limb folds to
bring the foot back. No animal registers an ambient tick.

[Rehearsal](../../../tests/peter-pan-fauna.test.ts) checks the actual packed
skin, eyes, working joints and cargo points. Batched sections share a
skeleton per animal; packs share immutable cuts only. The near tier adds
loose guard hairs and free feather barbs, leaving all joints and the
silhouette in place. Only the raw texture engravings outlive a set.
