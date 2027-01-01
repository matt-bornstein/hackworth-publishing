# Mrs. Rabbit’s flower press

Twenty small paper-and-brass plays, one per visit. Each card in
[the cabinet](index.ts) records the source paragraph and a phrase in it,
then the engraved title, marginal joke, period in seconds and builder.
Only the title and joke belong to the reader-facing discovery. The toys
run on elapsed time, so pausing the story leaves them working.

- [The lane](lane.ts): four burrow windows, mischief on a pocket spring,
  five buns riding a wheel, a blackberry cradle and a key that ducks.
- [The garden](garden.ts): a sprig that tips the balance, cabbages
  surrendering, dancing shoe-pots, a trampoline for a button and a
  watering-can that sneezes daisies.
- [The pond](pond.ts): one ear shelters from the other, a mouse’s
  signpost disagrees with itself, and two fish try to catch a tail.
- [The race](race.ts): a hoe plays four onions and a tail comes second.
- [Home](home.ts): blackbirds dine out of shoes, the fir-tree travels
  by rail and a counting frame carries the missing clothes.
- [Bedtime](supper.ts): a tablespoon tucks itself in; three
  blackberry sailors race across a bowl of milk.

The [press](press.ts) is drawn in millimetres, +Z towards the reader.
The table is Y=0, the top sheet Y=60. Use `press.m` for all fixed pieces
and `press.joint` for each independently moving assembly, with its origin
at the hinge. Mesh positions and UVs are converted to metres before the
volume’s brush and the shared relief pass. [Wash](wash.ts) supplies the
base pigment, cold-pressed grain and polish; colour changes are per vertex.

`npx tsx --test tests/peter-rabbit-curios.test.ts` measures the raised,
rotated stand and lamp, every pose at 120 intervals, the loop join, rewind,
and a contact or sightline specific to each invention. The twenty models
total 1,067,462 triangles (38,468–84,072 each), 8–22 finish batches and
3–11 independently moving joints per model, excluding the shared stand.
