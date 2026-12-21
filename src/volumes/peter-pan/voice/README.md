# Barrie · who speaks

The [1911 text](../text.json) has **1,653 paragraphs in 17 chapters**.
1,069 contain performed words. Of 1,462 pairs of double quotes, 40 are
deliberately silent. The other 1,422, plus five unquoted cues, give **1,427
speech spans**, including nine songs and 64 shared lines. That is 9,447 words
(1,408 distinct spellings), or 11,451 counting every performer in a chorus.
There are 40 speaking keys. No lines are invented for Margaret or Nana.

- [I–IV](flight.ts), [V–IX](island.ts), [X–XIII](parting.ts) and
  [XIV–XVII](return.ts) assign each quotation separately. The person quoting
  someone else keeps the line: Mary quotes Michael, Peter imitates Hook,
  grown Wendy quotes Peter. The smallest star is `star`; the Never bird uses
  `never` (jaw only). `sailor` and `sailor2` are separate hands. Davy Jones
  occurs in a lyric, not the cast.
- Unquoted cues: Wendy counts at 2:79 and says “Heavenly” at 3:176; Smee
  catches one word at 5:39; the boys ask the question at 12:15; Slightly
  counts at 15:69. His earlier, merely hoped-for “Five” stays silent.
- Staging choices where the book leaves room: give each child a “Look at
  me!”, the twins the two laments at 6:26, and seven different boys the
  complaints at 10:33–39. Cut Hook and Smee off after “bones” at 5:60
  (the print supplies the whole verse, then says they never finished it).
  Treat the dinner invitation at 16:18 as written and Peter's 16:46–47 as
  a muttered aside, distinct from his explicit thought at 16:44.

Call `speaking(chapter, p, who)` and `articulation(chapter, p, who)` with a
one-based chapter and local paragraph plus UTF-16 fraction. `speaking` stays
true through a lip seal or breath within a turn. Apply `[jaw, round, spread]`
to speak, round and additive smile. [Diction](diction.ts) and
[curves](sounds.ts) are a visible reading, not an audio transcription. They
follow the same text cursor with or without sound; no provider is involved.

`npx tsx --test tests/peter-pan-articulation*.test.ts` checks the source
inventory, speaker changes, closures, vowel holds, continuity, split captions
with uneven simulated word starts, scene ends and reverse seeks.
