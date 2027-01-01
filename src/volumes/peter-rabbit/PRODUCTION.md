# The Tale of Peter Rabbit · production book

The [illustrated edition](https://www.gutenberg.org/cache/epub/14838/pg14838-images.html)
reads straight through. One unnumbered contents entry, 36 paragraphs,
60 captions, 20 visits, 308 directions. For a visit starting at paragraph
`n`, the ID is `peter-rabbit-1-n`. The [extractor](extract.mjs) checks
the edition and text digest; give it a local copy of the HTML. The original
illustrations are references, not flat scenery. See the [casting notes](CHARACTERS.md)
for the plate numbers.

## Reading the pictures

The viewpoint is down among the cabbages. Keep the silhouettes legible
against pale paths: a small blue coat under a grey-white paling, a red
root against the cool green leaves, a white tail vanishing into a green
can. The large blank margins in the illustrations become breathing room
around the action, with paths leading out to further detail.

[Ink and wash](watercolour.ts) puts the first strokes in the coordinates
of the unposed model, so a brush mark travels with an ear or a sleeve.
The stock underneath still matters: dry marks follow the grain of the
fir, clay has a tide mark and zinc a cooler bloom. The same relief,
shadow maps and motion work in direct and HDR rendering. The HDR lens
adds broken sepia edges on the near side of depth changes and a light
paper grain. The [pond](garden/pond.ts) retains the reflected world but
lets the submerged stones, scales and moving shadows show through.

## Cue sheet

Each row gives a **source** mark and a staging decision. Directions live
with the individual performances, not in the reading. Follow the last
subject named in the guide column after a change of focus. The toys in
the last column have their own [flower-press drawings](curios/PLAN.md);
they never receive a guide marker.

| ¶ | Place and light | Mark and action | Guide | Miniature |
| --- | --- | --- | --- | --- |
| 1–3 | Fir, morning | “their names” · butterfly visits four noses in order; Mother emerges | Children → root | Roll Call at the Fir |
| 4–5 | Fir, morning | “accident” · a paper gate shuts; Mother finishes fastening the blue coat | Mother → Peter | Buttoned Up |
| 6 | Village, morning | “bought” · the baker tips a brown loaf and five buns into the basket | Mother | Five Little Risers |
| 7 | Lane, morning | “gather” · the three sisters pick from different canes; the blackbird takes wing | Pickers | Blackberry Jam |
| 8 | White gate, morning | “squeezed” · two sparrows look down as the shoes and tail follow the ears | Peter | The Low Road |
| 9–10 | Vegetable beds, morning | “French beans” · a pod and two radishes follow the leaf; the robin hops | Peter and robin → parsley | A Heavy Lunch |
| 11–12 | Cucumber frame, sun | “jumped up” · the dibber stays behind and McGregor takes up the rake | Peter → gardener | At Attention! |
| 13–14 | Two beds, sun | “one of his shoes” · kick one into the cabbages, the next among the potatoes | Peter → bare feet | Sole Mates |
| 15–17 | Gooseberries, sun | “caught” · the stud pulls the mesh; sparrows rally Peter; the sieve comes down too late | Peter → sparrows and Peter | Flying Lessons |
| 18–21 | Shed, sun | “Kertyschoo!” · two pots inspected, a missed stamp and three geraniums through the window | Can → wet escape | The Can Has a Cold |
| 22–23 | Outside the sill, sun | “damp” · drops shake off, then the first hesitant bounds | Peter → path | An Earful of Rain |
| 24–25 | Blue door, sun | “shook” · the key won't turn; the pea moves with the mouse's head | Peter → mouse | A Pea of Advice |
| 26 | Pond, sun | “twitched” · only the tail-tip moves while fish turn under the lilies | Peter at the pond | Fishing for Cats |
| 27 | Onions, sun | “scr-r-ritch” · four strokes, a dash for cover, a climb and a view of the gate | Peter and barrow | A Peal of Onions |
| 28–29 | Currant walk, sun | “slipped” · the barrow settles, McGregor turns and Peter slides out barefoot | Barrow → gate | A Little Behind |
| 30 | Hazel stake, dusk | “hung up” · sleeves on the crosspiece, shoes on strings, robin on the sleeve | Jacket | The Scare-crow Café |
| 31 | Fir, dusk | “never stopped” · kick up grit along the original fork, eyes ahead | Peter | The Fir Express |
| 32 | Kitchen, dusk | “flopped” · Peter skids to a halt; Mother checks the empty pegs | Peter | Counting Clothes |
| 33–35 | Warm recess, blue | “to bed” · lift Peter, pull up the quilt, pour and give one spoonful | Patient → spoon | A Drowsy Dose |
| 36 | Milk room, blue | “bread and milk” · a crumb, a sip and a last blackberry while Peter sleeps | Sisters | The Bread Regatta |

## Continuity and walks

- [Wood](wood/index.ts): from the fluted fir root the fork divides the
  sisters from Peter. Both paths lead out to the well, bee bench and
  sawyer's trestle. The return uses the same fork at dusk. The village
  opens the view to the bakehouse, stalls and handcart. The local light
  comes from an iron path lantern or the lamp under the shop awning.
- [Garden](garden/index.ts): all twelve visits, including the
  [tool-shed](shed/index.ts), share a plan. Go through the yew arch
  beside the low gate. Follow the forked beds to the glass frame, pear
  espaliers and net. Walk into the shed through the tall doors, back
  around the sill and past the pond to the blue door. The straight walk
  beside the currants brings you back to the gate. Look for the shoes
  after ¶14, the coat after ¶17 and the overturned plants after ¶21.
  They are already there on direct entry. At ¶30 the two beds and net
  have been cleared. The shed pendant takes over from the garden lantern
  for ¶18–21.
- [Burrow](warren/index.ts): five open tunnels connect the fir stump,
  kitchen, pantry, sleeping recess, quilt room and milk room. Follow
  the roots above the openings back to the kitchen. The cowslip lamp
  over the action casts the local shadows; the remaining lamps and fire
  bowls light the surrounding rooms.

[Play](play.ts) converts each phrase to a paragraph and UTF-16 fraction.
It samples the blocking, solves the people and fittings, then places
passengers such as the bread. Distances drive steps. The [music and
effects](audio.ts) use 83 marks on the same text, including the four
attacks shared with the hoe. Pause holds the play but leaves the
observer, breeze, water and hidden toy free to move.

## Rehearsal

After `npm run press`, run:

```sh
VOLUME_SCENES=peter-rabbit npx tsx --test tests/volume-stages.test.ts tests/peter-rabbit-*.test.ts
```

Use `SCENE_BUDGET=peter-rabbit-1-1,peter-rabbit-1-18,peter-rabbit-1-36`
to print individual desktop counts. The [tour](../../../tests/tour.ts)
measures the entrance-connected floor, not the bounding box. Counts
include the visible detail levels with instancing, not all levels at
once. Repeated visits count the same ground again.

At the 20 entrances: 204.32–1,197.80 m² connected, 6.98–15.16 million
triangles, 19,438.48 m² and 218.57 million triangles summed over visits.
All 20 have a clear path from the local light to a performer and on to a
shadow receiver. These are geometry measurements, not frame rates.
