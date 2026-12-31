import { Color, Vector3 as V } from 'three'
import { atlas, type Dye } from '../../../world/botany/growth'
import { arc, radial, sepia, type Sprout } from './brush'

const { abs, cos, floor, min, PI, sin } = Math
const sap = new Color(0x526d52), lime = new Color(0xe1e89d), bloom = new Color(0xe4f0ce)

// Drawn half-widths, from the stalk to the tip. In particular, the radish's
// two pairs of round side lobes below a large terminal one (pl. 20), and
// the long constriction and cloud-like margin of the young cabbage (28).
const edges = {
  lettuce:   [.06,.15,.32,.51,.69,.86,.84,.94,.97,.94,1,.93,.87,.76,.61,.44,.07],
  cabbage:   [.06,.08,.13,.26,.41,.39,.58,.76,.71,.85,.98,.94,.98,.89,.78,.57,.06],
  radish:    [.06,.08,.12,.49,.51,.22,.18,.66,.74,.33,.31,.74,.97,.89,1,.82,.49,.04],
  parsley:   [.05,.2,.82,.97,.42,.49,1,.81,.34,.67,.46,.06],
  bean:      [.12,.73,.96,1,.99,.91,.84,.69,.51,.32,.18,.09,.02],
  cucumber:  [.12,.76,.94,1,.69,.77,.94,.83,.62,.42,.47,.34,.19,.03],
  potato:    [.05,.51,.71,.86,.95,1,.92,.78,.58,.34,.23,.03],
  gooseberry:[.1,.51,.83,.91,.67,.72,1,.95,.73,.44,.56,.48,.33,.05],
  currant:   [.1,.78,.96,.64,.76,1,.8,.51,.34,.46,.32,.18,.03],
  bramble:   [.06,.45,.71,.93,1,.91,.84,.66,.54,.34,.21,.03],
}
type Blade = keyof typeof edges
const halfRows = [
  [0,.076,.22,.35,.52,.67,.78,.87,.94,.982,1],
  [0,.097,.25,.42,.59,.76,.88,.966,1],
  [0,.14,.41,.66,.84,.958,1],
  [0,.29,.65,.933,1],
  [0,.52,1],
]

/** Each cross-row bows towards the tip. Its vertices are also the path of
 * the raised vein, so the two cannot part company even on a rolled leaf.
 * 'bow' arches the spine up; 'lean' pushes its belly away from the stem. */
export function leaf(g: Sprout, kind: Blade, base: V, a: number, reach: number, rise: number,
  width: number, colour: Dye, bow = .16*width, lean = 0, roll = .26*cos(3*a)) {
  const lettuce = kind === 'lettuce', cabbage = kind === 'cabbage'
  const large = lettuce || cabbage || kind === 'cucumber'
  const palmate = kind === 'gooseberry' || kind === 'currant' || kind === 'cucumber'
  const lobed = kind === 'radish' || kind === 'parsley'
  const teeth = kind === 'currant' || kind === 'bramble'
  const rows = large ? g.steps(42,28,18) : lobed ? g.steps(30,22,13) : g.steps(20,14,9)
  const cols = halfRows[large ? g.lod : kind==='radish' ? g.steps(2,2,3) : g.steps(3,3,4)]
  const half = cols.length-1
  const f = edges[kind], phase = 7*base.y + 4.79*a + 85*width
  const path = arc(base,a,reach,rise,bow,lean)
  const axis: V[] = []
  const veins: [V[],number,number][] = []
  let previous: V[] = []
  const tone = new Color(colour), c = new Color()
  const rib = tone.clone().lerp(cabbage ? bloom : lime, cabbage ? .77 : .47)
  const curl = lettuce ? .43 : cabbage ? .27 : palmate ? .12 : .19
  const ruffle = lettuce ? .14 : lobed ? .1 : cabbage ? .075 : .059
  for (let j=0; j<=rows; j++) {
    const t = j/rows, wave = sin(t*PI)
    const centre = path(t).addScaledVector(radial(a+PI/2),width*.11*wave*cos(phase+t*2.5))
    const tangent = path(t+.001).sub(path(t-.001)).normalize()
    const side = radial(a+PI/2).applyAxisAngle(tangent, roll*(1.63*t-.53) + .11*sin(6*t+phase))
    const normal = new V().crossVectors(tangent,side)
    const k = t*(f.length-1), l = min(f.length-2,floor(k)), u = k-l
    const w = width*(f[l]+(f[l+1]-f[l])*u)
    const row: V[] = []
    for (let i=-half; i<=half; i++) {
      const edge = cols[abs(i)], s = i<0 ? -edge : edge
      const gather = edge**3, lip = gather*edge
      const fold = sin(11*s + 3*t + phase) + .44*cos(22*s - 5*t)
      const ripple = sin(34*t + 5*s + phase) + .48*sin(61*t + 2*s - phase)
      const tooth = teeth && !(j%2) ? .107 : 0
      const span = w*s*(1 + .04*fold + gather*(.61*ruffle*ripple - tooth))
      const notch = palmate || kind === 'bean' ? .63*(1-t)**3 : 0
      const forward = w*(.28*edge - .091*edge**2 - notch*edge + .044*lip*ripple)
      const corrugation = .052*fold*edge + ruffle*lip*ripple + .055*sin(6*t+phase)*s
      const p = centre.clone().addScaledVector(side,span).addScaledVector(tangent,forward)
        .addScaledVector(normal,w*(corrugation + curl*edge**1.8 - .055*(1-edge)**9))
      row.push(p)

      // Cold wet-in-wet at the heel, yellow reserves on the puckers. The
      // thin last interval carries a varying nib line, not a black border.
      const wet = .5 + .25*sin(13*t+7*s+phase) + .25*cos(19*s-17*t)
      c.copy(tone).lerp(sap,.31*(1-t)**2).lerp(cabbage ? bloom : lime, .045 + .11*wet**2)
      if (!i) c.lerp(rib, g.lod===2 ? .26 : .69)
      if (abs(i)===half || j===rows) c.lerp(sepia,g.steps(.61,.39,.12)*(.76+.46*wet))
      const gain = .84 + .29*t + .057*fold + .091*ripple*lip
      g.point(p,c,gain,...atlas(0,.5+.493*s*(.2+.8*w/width),t))
    }
    if (j) g.row(2*half+1)
    axis.push(row[half])

    // On the large salad leaves the ivory laterals split before the margin.
    const interval = large ? 7 : 5
    if (j && j<rows-1 && (g.lod===0 || large && g.lod===1) && j%interval===0) {
      for (const sign of [-1,1]) {
        const vein = Array.from({length: half}, (_,i) => row[half+i*sign])
        const r = w*(cabbage ? .021 : .015)
        veins.push([vein,r,large || lobed ? g.steps(5,3,3) : 3])
        if (large && !g.lod) {
          const fork = vein.slice(4).map((q,i) => q.clone().lerp(previous[half+(i+4)*sign],i/5))
          veins.push([fork,r*.45,3])
        }
      }
    }
    previous = row
  }
  for (const [path,r,sides] of veins) {
    g.sweep(path,path.map((_,i) => r*(1-i/path.length)),sides,rib)
  }
  if (g.lod===0 || large || lobed) {
    const r = width*(cabbage ? .064 : .049)
    g.sweep(axis,axis.map((_,i) => r*(1-.976*i/rows)**1.36),large || lobed ? g.steps(7,5,3) : 4,rib)
  }
}
