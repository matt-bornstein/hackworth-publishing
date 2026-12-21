# Peter Pan · production book

The 17 chapters play in the order of [Gutenberg 16](https://www.gutenberg.org/cache/epub/16/pg16-images.html).
Run `node src/volumes/peter-pan/extract.mjs /path/to/pg16-images.html` to
reproduce the [reading](text.json). The extractor checks the byline, edition,
chapter anchors against the contents, nine song stanzas, all other prose in
the chapter bodies and a fingerprint of the normalized paragraphs. The
printer's final **THE END** is not Barrie's last sentence.

The [cut sheet](story.ts) lists each visit, its opening, its change of
attention, its place and its light. Chapter and paragraph numbers start
at one. There are 1,653 paragraphs, 3,058 player captions, 193 visits
and 616 narration takes. Only the published words reach the reader. The
[casting book](CHARACTERS.md) and the directions below are production notes.

## Playing order

Each prompt book gives the marks and action for its own visits. The
adjacent TypeScript scripts contain the precise phase changes, contact
points and effects. The same set can have several independent directors.

| Chapters | Performance |
| --- | --- |
| I–II | [The flower, the cab and Miss Fulsom’s](streets/PLAN.md) · [first nights at No. 14](firsts/PLAN.md) · [the three maps](flying/PLAN.md) · [George’s dose](friday/PLAN.md) |
| III | [In the drawer and at the bedside](friday/PLAN.md) · [the two gifts and the flying lesson](lessons/PLAN.md) · [Nana’s dash and the figures upstairs](streets/PLAN.md) |
| IV | [The spire, crossing and landfall](flying/PLAN.md) |
| V–VI | [The procession and the shot](procession/PLAN.md) · [the little house](builders/PLAN.md) |
| VII | [The tree fitting, gulch and cake](raid/PLAN.md) · [the household and the slates](hearth/PLAN.md) · [the cast of the coin](tides/PLAN.md) |
| VIII–IX | [Games, prisoners and two captains](oars/PLAN.md) · [the fight, the kite and the nest](tides/PLAN.md) · [late to bed](hearth/PLAN.md) |
| X–XI | [The sentries](raid/PLAN.md) · [tea and Saturday night](hearth/PLAN.md) · [Wendy’s story](storytime/PLAN.md), with excursions to [London Station](streets/PLAN.md) and [the barred window](firsts/PLAN.md) |
| XII–XIII | [The bluff, signal and abduction](raid/PLAN.md) · [below the battle](storytime/PLAN.md) · [the draught and Tink’s light](rescue/PLAN.md) · [tracks in the snow](raid/PLAN.md) |
| XIV–XV | [Smee’s machine, the prisoners and the plank](watch/PLAN.md) · [the clock on shore](raid/PLAN.md) · [the cabin and the cloak](cabin/PLAN.md) · [the duel, last request and bunks](duel/PLAN.md) |
| XVI–XVII | [Captain Pan](watch/PLAN.md) · [George’s cab and the grown boys](streets/PLAN.md) · [two homecomings and a missed year](return/PLAN.md) · [the house in the trees](builders/PLAN.md) · [the next three generations](springs/PLAN.md) |

## Working the sets

- [London square](london/PLAN.md). From the garden cross the road to 14;
  the service gap leads back into the yard. The school, basement, station,
  church and table at 27 have different approaches.
- [The two nurseries](nursery/PLAN.md). Take the central aisle back from
  the landing. The day-room piano is visible through the open doorway.
  Look up from the floor for the casement, the drawer and the cuckoo clock.
  The house returns with fewer beds in Jane’s time.
- [Above the ground](flight/PLAN.md). Walk the lead roof, the keeper’s
  lookout and the island crag. The observer has footing even when the
  performers have none. The sea below and the distant island are modeled
  in the same coordinates as the flights.
- [Forest](forest/PLAN.md). Separate the ring of entrances from its
  conspicuous clearing. Follow the verge back to the chimney. The
  [little house](cottage/PLAN.md) is built around a sleeper, carried by
  four people, then seen again among the boughs.
- [The home under the ground](burrow/PLAN.md). Return from the caves to
  the great bed. The private room catches its own light when Tink enters.
  The full door belongs to Peter, the low one to Slightly.
- [Lagoon](lagoon/PLAN.md). The rock is accessible on the shallow
  north–south axis, with free water either side for the keel, swimmers and
  nest. The [rising water](lagoon/soundings.ts) continues across the
  chapter boundary even when the reader goes straight to Chapter IX.
- [The brig](ship/PLAN.md). From the stern gallery return by the cabin
  or port walk. The two escape routes over the rails are deliberately
  different. So are the bunk spaces and the sleeping place by Long Tom.

## Time, light and contact

The stage loads [one set and its script](stage.ts). [Direction](direction.ts)
first places the company, then fits the pose and collects the centres of
both eyes on every performer. Only then do gazes turn. Changes of age
and wardrobe are selected before resolving a grip. Hands and carried
objects are solved against the [current sockets](props/PLAN.md), even
when the scene is first opened in the middle of a transfer. Boots plant
in world coordinates. Once airborne, the [balance pass](balance.ts)
works in the flier’s banked frame. Hands can still catch someone.

[Dialogue](voice/README.md) is keyed to individual words, including
borrowed voices and interruptions. The [music and foley](audio/PLAN.md)
follow the same reading cursor without synthesizing replacement speech.
The applause has its own cue; no input from the observer is required.
The [working miniatures](curios/PLAN.md) alone keep running when the
actors pause, alongside ambient scenery.

The [scan ledger](../../../public/scene/peter-pan/CREDITS.md) records
source materials and processing. The fire, gas bracket and oil lamp
are real fixtures even in the direct renderer. The [optical pass](air.ts)
uses the same shadow maps to scatter light, and drifting fibres pick up
the hand-sized moving light. In the lagoon the instantaneous wave field
also determines the wet edge on exposed rock.
