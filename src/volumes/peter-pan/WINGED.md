# The light in the drawer and the singers on the rock

Notes for the [six fitted performers](../../cast/peter-pan/winged/index.ts).
References are **chapter:paragraph** in the [included 1911 text](text.json),
counting from one. Chapters I–XVII correspond directly to reading divisions
1–17; a song stanza is one paragraph. These are production notes, not dialogue.

## What Barrie supplies

- **Tinker Bell.** The first sight is a fist-sized moving light (1:51).
  Stop it and there is a hand-length fairy, still growing, slightly stout,
  in a square-cut skeleton leaf (3:2). Dust comes off on Peter's hand
  (3:3, 3:165); her *language* sounds like golden bells (3:6, 3:68–69).
  She can fit in a jug or drawer (3:4–7) and is still furious when she
  alights on the clock (3:72–74). She mends pots and kettles (3:80).
- **Visibility and feeling.** She sleeps on a shoulder, flies circles
  because she cannot fly slowly enough, and pinches first affectionately,
  then quite otherwise (4:56, 4:99, 4:108–114). Sleep extinguishes the
  light. The black hat *hides* it (4:110–118). Only one feeling fits at a
  time (4:129). Watch the rubbing hands, the wail, the entreaty on Peter's
  shoulder and the later sneer (5:81–87, 6:45–50, 6:120).
- **Home and return.** She lights her own exquisitely furnished room,
  values its privacy, listens through the curtain and resents being sent
  as courier (7:5, 10:89–94, 11:87–94, 11:125–128). Her face is flushed
  and her dress muddy when she reports the capture (13:29–31). She drains
  the cup, reels, barely keeps her wings going, bites Peter's nose and
  offers a finger for his tears. The light wanes. Her voice recovers before
  the flash of flight (13:43–53, 13:56–63). The same fairy helps bar the
  window, leaves with Peter and calls from around the corner (16:36–49,
  17:44). His later failure to remember her is not a further entrance
  (17:61–64).
- **Other fairies.** First laughter, disbelief and the short span of fairy
  lives recur at 3:60–64 and 17:39,64. Some unsteady travellers climb
  over Peter and tweak his nose (6:135); street fairies help move Wendy's
  floating leaf (7:19). Wendy distinguishes mauve, white and blue nest
  dwellers (17:36–39). **Queen Mab** at 7:5 describes a couch, not an
  identified speaker. Neither of the two supporting fairies is named in
  these passages.
- **Mermaids.** Long tails are promised (3:130–133), and scales cling to
  Peter (4:26). The singers bask, comb their hair, dive and splash Wendy
  on purpose. Peter sits on their tails and gives away a comb. In the
  rainbow game they strike bubbles with their tails; only keepers use
  their hands. They copy John's header (8:1–5). They laugh at the search
  party; one catches Wendy by the feet (8:136, 8:140). The moon call gives
  way to the bells of separate coral bedrooms (8:162, 9:1). The prose
  supplies neither personal names nor a description of their clothing.

## Portrait decisions for this production

All six are played as adults. Ages below are apparent ages for sculpting,
not fictional lifespans. Costumes, species references, colours, faces and
the two street names are original interpretations. The body studies use
the [credited rigs](../../../public/cast/CREDITS.md) for topology and
articulation, not their hair, clothing or finished likenesses.

| Mark · look | Silhouette and identifying action |
| --- | --- |
| `tink:beech` · 33 | Compact, full cheeks, wide warm eyes, a high left arch and a lopsided mouth. Short, dark copper curls held with a barrette of pierced washers. The beech skeleton is raised gold venation sewn over eight lined gores. The square is an ivory bib **over** a closed, long-sleeved bodice. Boots, a leather tool pouch, rivets and a peening hammer belong to her trade. Quickest wingbeat, with a sharp check at landing. |
| `mab:hawthorn` · 57 | Tall vaulted head, high cheek plane, warm dark skin, narrow jaw, two cables of silver and dark hair. Hawthorn flowers, two tiers of silk petals, a pale gown and broad, scalloped blue-white wings. The slower, more heavily loaded flyer. |
| `cobweb:shuttle` · 38 | Lean frame, long asymmetric ridge to the nose, wiry swept crest and a quick, sidelong grin. Open silver radii and drooping capture threads over a solid mauve jerkin, wrapped boots, long narrow violet wings. The pair of coat tails opens like a shuttle. |
| `mermaid:wrasse` · 31 | The jade singer: strong shoulders and jaw, short chin, green irises, mahogany-black waves. An asymmetric kelp mantle, spiral shell clasp, broken gold side stripe and rounded paired lobes. |
| `mermaid2:lionfish` · 42 | The coral keeper: the tallest, long nose and wide-set amber eyes, reddish rope curls. A fluted cockle clasp and short frilled cape repeat the stripes, deeply scalloped fin and long, fast tail. |
| `mermaid3:moonfish` · 49 | The silver singer: a narrow, high forehead, long chin and blue-grey eyes. Pale wet locks fall over one shoulder. Crescent clasp, blue and pearl ripples, a wide fork and a slower stroke. |

The flying anatomy is a four-wing dragonfly study, not a claim about the
species in the text. Each forewing and hindwing turns independently on
the thorax. Its curved film, veins and dark weight near the leading edge
flex together. Only the ribs and fittings cast opaque shadows. On the
swimmers, light catches individual shingled scales, the rays of the fins,
the short webs between adjacent fingers and salt drops on the hair.
The woven kelp crosses over a high-necked, opaque tunic with full sleeves.
There is no human leg, stocking or shoe mesh under a tail.

## Blocking and contact

Use `winged[mark].role` and set the **outer** pivot to `winged[mark].scale`
once. The pivot remains at the common sole datum; +Z faces forward.
Tink is about 17 cm tall at `.100` (eyes about +.156 m, chest about
+.11 m). Mab is `.105`, Cobweb `.090`. All swimmers are `1`. For a
vertical swimmer put the pivot **.96 m below water** for a waist-deep
reading. In a seated pose the waist is at +.633 m and the underside
of the tail at approximately +.42 m. Let the length fall clear of the rock.

Call `animateWinged(actor, state)` **after** the body, hand and facial
solves, before reading `fluke` for a bubble strike. The six former leg
joints now form a single continuous tail. `fluke` is on the central notch
of the moving fan. `Tear perch` is on Tink's right index nail. Both are
local Object3D anchors. The production supplies the drops, combs, bubbles,
flights and moving light.

- `phase` is the reading clock in seconds. `flight` opens the wings or
  drives the swimmer's stroke. The pivot's pitch already accounts for a
  dive. `swing` from 0 to 1 cups the tail and brings it forward for contact;
  a signed bank and `wind` also move the loose hair and cloth.
- `glow` controls luminous ribs and thread. Zero means no emission. Tink's
  mud appears above `.6` damp; dry readings remove it. The three swimmers
  keep a damp base even before a splash.
- `pupil` is radius in millimetres (1.35–3.25). `flush`, `tears` and `damp`
  drive the vascular wash, wet lower lids and surface film. The gill fans
  take their cue from the live mouth shape. The costume pass never writes
  a syllable or a grip. All controls are sampled absolutely for rewinds.

[Offline rehearsal](../../../tests/peter-pan-winged.test.ts):
`npx tsx --test tests/peter-pan-winged.test.ts`.
