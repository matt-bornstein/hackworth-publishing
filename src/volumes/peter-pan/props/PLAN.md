# The hand-property room · contact sheet

`import { prop, type Prop } from '../props'`. `const item = prop(d.s, 'sword')`
is **already on `s.live`**, identity, visible. One independent Group per call.
No wearers, marks, timers or script callbacks. Set transforms and visibility
absolutely in contact/after. Metres, XYZ, +Y up along a blade or stick, +Z
front. For a point use `point(item.getObjectByName('tip')!)` after placing
the parent. Every item has `grip` at (0,0,0); the names in backticks below
are additional sockets or movable children (rotations in radians).

## Island and ship

| Key | Offsets from hand / controls |
| --- | --- |
| `sword` | Peter’s short sword. `tip` (0,.60,0), guard Y=.055, pommel Y=−.086. |
| `dagger` | `tip` (0,.29,0), guard Y=.045, pommel Y=−.075. |
| `cutlass` | `tip` (0,.76,0), guard Y=.068, pommel Y=−.098. Bowed blade curves toward −X then comes back to centre. |
| `rapier` | Captain’s reach: `tip` (0,.96,0), guard Y=.07… .115, pommel Y=−.115. Blade flats face ±Z on all four. |
| `pistol` | Points **+Z**. `muzzle` (0,.072,.31), `hammer` and `trigger` rotate about local X. |
| `bow` | Ends Y≈±.50, shoots **+Z**. `bow.userData.draw(u)` 0…1 sets limbs, cord and `nock` (.018,.05,−.14−.315*u) every sample. `rest` (.018,.05,0). No arrow included. |
| `arrow` | +Y towards target. `tip` (0,.34,0), `nock` (0,−.27,0). To fit, X rotation π/2 in bow space, centre .27 ahead of bow nock along +Z. |
| `lantern` | Grip on bail, hangs below. `body` swings on X about Y=−.105. `base` Y=−.365. `flame` (0,−.267,0) includes real warm `light` (PointLight); hide `flame` to snuff **both**. `shield` turns about Y at flame; opening faces +Z at rest. |
| `rope` | A .90 m length of laid hemp, `end` at (0,−.84,0), `tip` at (0,.06,0). Scale Y for loose lengths. No bindings on actors. |
| `satchel` | Bindle: stick from Y=−.14 to +.76; `bundle` pivots at (0,.67,0) and hangs along local −Y offset +Z. Tip stick back over shoulder (X≈−1.8), counter-rotate bundle X to keep falling under gravity. |
| `pipes` | Peter’s reed array, .145 wide; `mouth` (0,.08,−.008), other reeds at X=.016*i, i=−4…4. Hold +Z out from player. |
| `flute` | Slightly’s carved tree whistle. `mouth` (0,.11,0), bell Y=−.145, holes on +Z. |

## Hats, button and housewife

Hats have origin at the **centre of the head opening**. Use `brim` for
a hand on the front edge, or turn the whole hat over (X=π) for a vessel.
No dummy heads or baked shadows across the hollows.

| Key | Fit and moving parts |
| --- | --- |
| `topper` | John’s black Sunday hat. Inner radii (.083,.099) XZ, `brim` (0,0,.142), `inside` (0,.166,0). Invert for Tink. Knock out `crown` (set visible false or displace child) for chimney; opens a real through-hole. Scale ×1.15 for George. |
| `hat` | Starkey’s deep watertight tarpaulin. Inner radii (.11,.122); `brim` (0,0,.22), `inside` (0,.15,0). Floating upside down, set root Y=sea+.085, eggs tucked into crown near local Y=.115, bird over opening. |
| `hookHat` | Loose cocked hat. Inner radii (.119,.14), `brim` (0,0,.22). Hide the lead’s `Hook hat` when using this. |
| `acorn` | Brass button, .026 wide × .036 high centred at chest. `face` (0,0,.012) for arrow impact. **`chain` child hidden by default**, set `.visible=true` to wear, silk loop rising to `nape` (0,.134,−.12); scale chain independently for fitting. |
| `thimble` | Open below; .019 bore, rim Y=−.011, top Y=.014. |
| `needle` | `tip` (0,.038,0), `eye` (0,−.022,0). No thread to duplicate director’s moving stitch. |
| `sewing` | Folded work in progress .235 × .19 in XY, patch to +Z, `stitch` (0,.03,.012). Separate needle. |
| `handkerchief` | Pinched at origin, hem Y≈−.19. |
| `pillow` | .48 × .11 × .32 XYZ, centred, `corner` (.21,0,.13), piping at equator. |
| `umbrella` | Closed. Handle Y=−.12…+.03, `tip` (0,.77,0). Turn sideways for Nana’s mouth. |
| `comb` | .16 wide along X; teeth point down to Y=−.046. |
| `ball` | Stitched ball radius .046, centred. |

## Doses, light and lessons

| Key | Offsets |
| --- | --- |
| `bottle` | Medicine, radius .033. `base` Y=−.063, `mouth` Y=.096; `cork` child visible, lift/hide to pour. |
| `cup` | Peter’s draught. Grip around bowl, centre at origin, `handle` (.074,.011,0). `base` (0,−.045,0), `rim` (0,.045,−.043), `mouth` (0,.045,0). Ledge root Y=1.095. Surface Y=.026, radius .0403. |
| `glass` | George’s milk-coloured medicine. `base` Y=−.047, `rim` (0,.051,−.033), `mouth` Y=.051. |
| `spoon` | Bowl faces +Z, `dose` (0,.107,0), `tip` (0,.137,0). Rotate X=−π/2 to face +Y. |
| `candle` | Hand taper. `base` Y=−.072, `flame` Y=.128 includes real `light`; `.visible=false` on flame to snuff. |
| `book` | Cloth ledger .17 × .22 × .034, front +Z. `cover` pivot at left, rotate Y from 0 to −π to open. |
| `slate` | .28 × .20 in XY. Blank writing face `surface` (0,0,.005), use X±.118 Y±.078; `crosses` hidden, toggle for examination. |
| `pen`, `pencil` | `tip` (0,.048,0); long end Y≈−.12. |
| `coin` | Silver piece, radius .02, heads +Z. |
| `leaf` | Loose skeleton leaf, stem in hand, `tip` (0,.126,0), .063 wide. |

`bottle`, `cup`, `glass`, `spoon` each contain a visible `liquid` child;
hide it for empty, or `item.userData.fill(f, t=0)` 0…1 after posing for a level
surface (1 = normal dose). No falling drops or streams. Extras beyond the
shared list: `glass`, `pencil`, `leaf`. Directors supply chapter-only pieces.

Both lights have optional `item.userData.burn(t, level=1, wind=0)` for
gravity, flicker and fading, after moving the prop. Level 0 hides `flame`
and sets all intensities to 0. The lantern’s extra `beam` (SpotLight)
points through the open side of `shield` and goes out with `flame`.
