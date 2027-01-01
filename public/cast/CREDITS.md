# The Great Gatsby — wardrobe and ensemble

These are original stage interpretations of characters in F. Scott
Fitzgerald's 1925 novel. No film scans, portraits of performers, or assets
from screen adaptations were used.

The principal and supporting performers in `src/cast/gatsby/` have shaped
faces, hairlines and fitted wardrobes based on the novel. Daisy’s daughter,
Pammy, is a separate, hand-built jointed figure with modeled ringlets,
dress, stockings and shoes (`src/cast/pammy.ts`). The millinery, eyewear
and other fittings are original procedural models.

The underlying MakeHuman data used for the adult rigs was released under
[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/):

- MakeHuman Team, Data Collection AB, Joel Palmius and Jonas Hauquier:
  [HM08 reference mesh](https://github.com/makehumancommunity/makehuman/tree/master/makehuman/data/3dobjs),
  [default joint locations and weights](https://github.com/makehumancommunity/makehuman/tree/master/makehuman/data/rigs),
  and the CC0 shape and expression targets from MakeHuman 1.3.2.
- [MakeHuman system assets](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html):
  adult skin maps, short01–04, bob01–02 and afro01 hair, brows, eyelashes,
  high-poly eye geometry, teeth_base, shoes01/03/04, male_worksuit01.
- Margaret Toigo, [suits01](https://static.makehumancommunity.org/assets/assetpacks/suits01.html):
  suit with tie and jacket, male suit 3, double-breasted suit and dinner jacket.
- Æthelraed Unræd, flapper dress; Margaret Toigo, shift dress, tiered skirt
  dress and camisole dress with full skirt, from
  [dress01](https://static.makehumancommunity.org/assets/assetpacks/dress01.html).

Modifications include individual facial and body shapes, garment fitting and
cutouts, skin and hair grading, makeup, irises, textile patterns, dress shoes,
spectacles, jewelry, baked contact shading, and adaptation to a shared
54-joint stage rig with six facial blend shapes. Each GLB is self-contained:
one WebP atlas, meshopt-compressed geometry and no external resource URLs.
The underlying rigs are shared across books. `src/cast/portrait.ts` builds
individual looks from isolated copies, refitting eyes, expression targets,
hair, clothes and accessories. The CC0 terms apply to the underlying
source assets.

# Verne and Wells — portraits and creatures

The casts for *Twenty Thousand Leagues Under the Sea* and *The Time Machine*
use the same credited CC0 source rigs.
The character studies, silhouettes, hair and clothing are in each book’s
`src/cast/` directory. The corresponding `src/volumes/` directory contains
source references, scene fittings and performances. The sea creatures and
the giant crabs of the far future use original procedural models. These
are interpretations of the books, not likenesses of screen performers.

# The Cask of Amontillado — portraits and carnival company

Montresor and Fortunato are original studies after Poe’s 1846 story.
Each has a visiting and a carnival wardrobe. The sixteen people in the
square are inventions for the staging. None depicts a real performer.

The two principals in `src/cast/amontillado/` and the supporting company
in `src/volumes/amontillado/masque/` use the CC0 anatomy, expression
targets, skin and joint data credited above. Modifications include new
body proportions and portraits, fitted hair and whiskers, period shoes,
knitted and embroidered fabrics, masks, jewelry and musical instruments.
The skin relief, vascular and iris plates, wet eyelid margins, cloth
motion, cap, five suspended bells and clappers are built for this reading.
See `src/volumes/amontillado/CHARACTERS.md` for evidence and design choices.

# Peter Pan — the Darlings, the island company and the crew

Original interpretations of J. M. Barrie’s 1911 novel, with no actor
likenesses or designs from screen adaptations. The underlying CC0 source
anatomy, joint data, expression targets and atlases are credited above.
For this production the portraits in `src/cast/peter-pan/` have their own
sculpted proportions, fitted skeletons, hairstyles, garments and accessories.
These include Wendy at successive ages, Peter’s skeleton-leaf clothing,
Hook’s working iron hand, the fairies’ veined wings and the mermaids’ tails.
Eye, skin, scale and textile detail is generated in code.

Nana, the Never bird, the crocodile and the other animals are original
jointed models made for this reading. See `src/volumes/peter-pan/CHARACTERS.md`
for the evidence, artistic choices and links to the individual studies.

# The Tale of Peter Rabbit — the family and the kitchen garden

Based on Beatrix Potter’s text and pictures in the [1902 edition](https://www.gutenberg.org/cache/epub/14838/pg14838-images.html).
The family, birds, wood mouse, white cat and goldfish are original jointed
models in `src/cast/peter-rabbit/`. Their fur, feathers, scales, eyes,
fabric, shoes and surface washes are generated in code.

Mr. McGregor and the baker use the CC0 MakeHuman sources credited above.
Each has a separately sculpted head and build, fitted hair, clothing,
shoes, work implements and gestures. The models do not depict screen
performers. See `src/volumes/peter-rabbit/CHARACTERS.md` for the plate
references and design choices.
