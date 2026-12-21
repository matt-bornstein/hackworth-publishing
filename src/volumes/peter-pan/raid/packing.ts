import { paint } from '../../../furniture/finishes'
import { model } from '../../../furniture/workshop'
import { cottage } from '../cottage'
import { clamp, ease, hold, mix, peak, point, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { boys, bundle, children, shore, travelling, type Child } from './company'
import { cord } from './cord'
import { drum } from './instruments'
import { aboutWaist, cos, fold, half, holdAt, mark, outside, PI, placeFlat, settle, sin, type Wood } from './marks'
import { carry } from './porters'

function score(d: Direction) {
  d.cue(d.start,'The tall hand has doubled a coil on the grass. Wendy sits last, facing her brothers.')
  const bundle = d.word(4,'doubled up','One after another the knees come up. Michael buries his nose in his sleeves.')
  const cut = d.word(4,'cut a rope','A knife travels across the bights. Keep the severed ends on the turf.')
  const nine = d.word(4,'nine equal','Lift all nine from the same measure; leave one pair of ends in plain view.')
  const tryIt = d.word(4,'Slightly’s turn','The tall man kneels and gathers the last two ends.')
  const parcel = d.word(4,'irritating parcels','He looks at his neighbour’s short tails, then tries to imitate them.')
  const draw = d.word(4,'all the string','Pull the coils tight on the back; the front gives.')
  const fail = d.word(4,'no tags','Thumbs miss one another by a handspan. Keep the ends separate.')
  const snap = d.word(4,'kicked','Starkey’s boot darts out; the boy flinches and the string takes the blow.')
  const shame = d.word(4,'kick the string','A second swing catches a loose end. Hook sees it.')
  const stay = d.word(4,'belay','Lay an open hand against the raised arm. No second command.')
  const smile = d.word(4,'His lip','Hold them off with the crook, the left lip curling up.')
  const haul = d.word(4,'sweating','The kneeling man bears down again. His mate ducks to see.')
  const swell = d.word(4,'bulged','The boy’s other knee comes loose. The men give up, not the captain.')
  const guess = d.word(4,'probing','Follow the diameter of the clothes, then look straight across to the cut wood.')
  const pale = d.word(4,'white to the gills','Slightly follows that glance and understands.')
  const tree = d.word(4,'a tree wherein','Turn the boy away from the others. His eyes go back to the great aperture.')
  const fear = d.word(4,'panic about Peter','Now look to Peter’s shaft. The connection costs the boy a sob.')
  const recall = d.word(4,'Madly addicted','Bring up the memory in the pool of light at the foot of the tree.')
  const drink = d.word(4,'drinking of water','He tips a water bottle almost vertical, then thinks better of another swallow.')
  const knife = d.word(4,'reducing himself','Before the others can see, test the tight place. A little paring should do it.')
  const nick = d.word(4,'whittled','Slide the edge down the blond cheek; the shaving curls at his feet.')
  const returnTo = d.cue(5,'End the memory on the same boy, still trying to cover for Peter.')
  const sign = d.word(5,'merely signed','Hook dispatches them without saying what he knows.')
  const alone = d.word(5,'alone','Hold up one finger. Once the line moves, this place belongs to him.')
  d.cue(6,'The tall man considers the road out. There is no cart.')
  const roll = d.word(6,'rolled down','He gives a parcel an experimental quarter turn; the answer is no.')
  const mud = d.word(6,'morass','Follow the wet tracks; their boots would catch in that.')
  const order = d.word(6,'indicated','A sweep of iron from the children to the roof. Smee gets the door.')
  const open = d.word(6,'little house','Open a clear way through the threshold. Four men make for the staves.')
  const load = d.word(6,'conveyance','Load the far corners first. Turn the last two to keep the hearth clear.')
  d.word(6,'flung into it','One pair of hands catches from the rolling line; another guides the throw through the opening.')
  d.word(6,'four stout','Four sets of fingers curl beneath the projecting ends.')
  const raise = d.word(6,'raised','Shut the door. All four bend their knees together.')
  const shoulder = d.word(6,'shoulders','Set the staves on the inner shoulders. Keep the weight there even in the bog.')
  const file = d.word(6,'fell in behind','Smee falls in first, the two tired guards take up the rear.')
  const song = d.word(6,'pirate chorus','One common intake of breath. The little blind stirs.')
  const march = d.word(6,'set off','Take the house west and let its near end pitch with the first slow step.')
  const sink = d.word(6,'crying','The pace falters on wet ground. Keep the children level with the hearth.')
  const vanish = d.word(6,'disappeared','Only the glint of a window and the hat above the line remain.')
  const smoke = d.word(6,'jet of smoke','A single small jet, high enough to show against the trunks.')
  return { bundle, cut, nine, tryIt, parcel, draw, fail, snap, shame, stay, smile, haul, swell, guess, pale, tree, fear,
    recall, drink, knife, nick, returnTo, sign, alone, roll, mud, order, open, load, raise, shoulder, file, song,
    march, sink, vanish, smoke }
}
type Cues = ReturnType<typeof score>

// This is Slightly's recollection. Use his actual look and the actual
// enlarged jamb. Light on the cut and flying chips, not a second boy.
function memory(d: Direction, set: Wood, a: Performer, c: Cues) {
  const t = set.trees.slightly
  const drink = prop(d.s,'bottle'), blade = prop(d.s,'dagger')
  blade.name = 'Whittling knife'
  const chip = model('Glade · peeled ribbon', m=>{
    const sap = paint('veneer',0xf9d495)
    m.patch(sap,4,42,(u,v)=>{
      const r = .0086-.002*v, angle = 3.5*PI*v
      return [r*cos(angle),.013*u+.0048*v,r*sin(angle)+.033*v,1,u*.012,v*.08]
    })
  })
  const chips = Array.from({length:9},()=>{
    const piece = chip.clone()
    d.s.live.add(piece)
    return piece
  })
  const active = (p: number) => p>=c.recall && p<c.returnTo
  d.block(p=>{
    if (!active(p)) return
    const drink = peak(p,c.recall,c.drink,c.knife)
    const measure = ease(p,c.drink,c.knife)
    const at = outside(t,.76,.29)
    a.place(at.x,at.z,turn(.32,half,measure))
    a.pose('drink',drink,.54)
    a.mood.bend = .11*measure
    a.mood.nod = -.37*drink
    a.mood.grief = a.mood.tears = 0
    a.mood.smile = .38*measure
    a.watch(outside(t,.401,.51,1.04),measure)
  })
  d.contact(p=>{
    const sip = peak(p,c.recall,c.drink,c.knife)
    drink.visible = active(p) && p<c.knife
    drink.getObjectByName('cork')!.visible = false
    blade.visible = active(p) && p>=c.knife
    if (drink.visible) {
      const mouth = a.local(-.18,1.29,.29).lerp(a.at('lips',0,0,.012),sip)
      placeFlat(drink,mouth,a.yaw,-2.21*sip,'mouth')
      a.hand('right', drink.position)
    }
    const shave = ramp(p,c.nick,c.returnTo)
    if (blade.visible) {
      const tip = outside(t,.38,.54,1.14-.33*shave)
      const across = vec(.163,.184-.125*shave,.135).normalize().multiplyScalar(.29)
      a.hand('right',tip.clone().sub(across))
      blade.position.copy(a.grip('right'))
      blade.quaternion.setFromUnitVectors(vec(0,1,0),tip.sub(blade.position).normalize())
    }
    chips.forEach((piece,i)=>{
      const f = clamp((shave-i*.051)*1.83)
      piece.visible = active(p) && f>0
      piece.position.copy(outside(t,.38+.1*f,.54-.19*f,Math.max(.013,1.14-.016*i-.88*f*f-.24*f)))
      piece.rotation.set(4*f,.43*i,3.54*f)
    })
  })
  d.after(p=>{ if (active(p)) d.s.exposure *= 1.18 })
}

// The children enter in a single file. Clear the fire at the rear and
// leave the little aisle at x=.12 until the last child is over the sill.
const seats: Record<Child, [number,number,number]> = {
  curly:[-.64,-.438,.1], nibs:[.66,-.436,-.07], john:[0,-.443,0],
  twin2:[-.84,.127,-.33], michael:[-.204,.016,.15], tootles:[.6,.018,.14],
  twin1:[-.926,.671,.37], slightly:[.744,.676,-.22], wendy:[.063,.608,.11],
}

function passengers(d: Direction, h: ReturnType<typeof cottage>, c: Cues, tall: Performer, smee: Performer) {
  const length = 1.475
  const passengers = children.map((id,i)=>{
    const [x,z,yaw] = shore[id]
    const a = d.actor(travelling[id],x,z,yaw)
    const tie = cord(d.s.live,`Hemp · ${id}`,.011,length)
    const start = mix(c.load-.014,c.raise-.035,i/8)
    const knot = model('Glade · two short tags', m=>{
      const flax = paint('batiste',0xc79c68)
      for (const k of [-1,1]) {
        m.tube(flax,[[0,.01,0],[k*.022,-.015,.013],[k*.03,.012,.022],[0,.007,.03],
          [-k*.037,-.048,.024]],.011,12,29,false,.032)
      }
    })
    tie.root.add(knot)
    function place(p: number) {
      const [u,v,facing] = seats[id]
      const tryRoll = i===7 ? peak(p,c.roll-.053,c.roll,c.mud) : 0
      const before = ease(p,start-.047,start)
      const through = ramp(p,start,start+.033)
      const take = Math.min(1,through*1.68)
      const rest = ease(through,.44,1)
      const waist = vec(x,.31,z)
      waist.x -= .153*tryRoll
      waist.lerp(vec(.119,.31,1.985),before)
      waist.y += .31*ease(before,.71,1)*(1-rest)+.383*4*through*(1-through)
      waist.z = mix(waist.z,.336,take)
      waist.lerp(point(h.root,u,.31,v),rest)
      const yawTo = turn(yaw,0,before)
      const roll = .41*tryRoll-.33*sin(2*PI*before)+.355*sin(PI*through)
      return { waist, roll:roll+h.root.rotation.z*rest, pitch:h.root.rotation.x*rest,
        yaw:turn(yawTo,h.root.rotation.y+facing,rest) }
    }
    return { a, id, i, tie, knot, place, start }
  })
  const boy = passengers[7].a
  const pressing = (p: number)=>peak(p,c.parcel,c.draw,c.fail)+peak(p,c.haul,c.swell,c.guess)
  d.block(p=>{
    for (const { a,id,i,place } of passengers) {
      if (a===boy && p>=c.recall && p<c.returnTo) continue
      const {waist,roll,yaw,pitch} = place(p)
      aboutWaist(a,waist,yaw,roll,pitch)
      a.pose('sit')
      const wince = id==='slightly' ? peak(p,c.snap-.011,c.snap,c.shame)+peak(p,c.shame-.01,c.shame,c.stay) : 0
      a.mood.nod = .32*peak(p,c.bundle,c.cut,c.nine)+.36*wince
      a.mood.bend = .49 + (a===boy ? .18*pressing(p) : .024*cos(i))
      a.mood.grief = a===boy ? .31+.68*ease(p,c.guess,c.pale) : .58+i*.028
      a.mood.lean = .038*sin(i*.89)
      a.mood.lids = wince
      a.mood.tears = (id==='michael' ? .96 : .31)*ease(p,c.raise,c.sink)
      if (a!==boy) a.watch(p<c.open ? boy : passengers[8].a,.54)
    }
  })
  d.contact(p=>{
    for (const { a,id,i,place,tie,knot,start } of passengers) {
      const flash = a===boy && p>=c.recall && p<c.returnTo
      tie.root.visible = !flash
      if (flash) continue
      const state = place(p)
      settle(a,state.waist)
      const tense = id==='slightly' ? pressing(p) : 0
      fold(a,.8+.2*ease(p,c.bundle,c.cut))
      const wrap = id==='slightly' ? ease(p,c.tryIt,c.parcel) : ease(p,c.cut+i*.002,c.nine+.012+i*.002)
      const radius = id==='slightly' ? .279-.019*tense : .223
      const angle = length/radius
      const laid = vec(1.21+i*.033,.025,2.5)
      const recoil = id==='slightly' ? peak(p,c.shame-.01,c.shame,c.stay) : 0
      tie.shape((t,out)=>{
        const phi = PI + angle*(t-.5)
        const old = vec(laid.x,laid.y,laid.z+length*t)
        out.set(radius*sin(phi),.066+.019*sin(PI*t)+.11*recoil*t**6,radius*cos(phi)+.069)
        out.applyQuaternion(a.pivot.quaternion).add(state.waist).lerp(old,1-wrap)
        out.y += .31*sin(PI*wrap)
      })
      knot.visible = wrap>.99 && a!==boy
      knot.position.set(0,.072,radius+.071).applyQuaternion(a.pivot.quaternion).add(state.waist)
      knot.quaternion.copy(a.pivot.quaternion)
      if (id==='slightly') {
        const grip = hold(p,c.tryIt,c.parcel,c.swell,c.guess)
        tall.hand('left',point(tie.b),grip,.76)
        tall.hand('right',point(tie.a),grip,.76)
      }
      // A brief shared catch between the kneeling men at the threshold.
      const both = hold(p,start-.004,start-.001,start+.001,start+.004)
      if (both) {
        smee.hand('left',a.at('chest',-.15,-.047,0),both,.36)
        tall.hand('right',a.at('chest',.15,-.047,0),both,.36)
      }
    }
  })
  return boy
}

function parade(d: Direction, c: Cues, h: ReturnType<typeof cottage>, road: (p:number)=>number,
  hook: Performer, tall: Performer, smee: Performer, boy: Performer) {
  const starkey = d.actor('starkey',1.24,2.4)
  const crew = [smee,tall,starkey,d.actor('noodler',-2.62,2.15),d.actor('cookson',4.12,1),
    d.actor('sailor',-4.1,.52),d.actor('sailor2',-2.72,-.47),d.actor('sailor',3.32,5.8),d.actor('sailor2',.32,5.92)]
  const knife = prop(d.s,'dagger')
  knife.name = 'Parcel knife'
  const tink = d.actor('tink',1.39,1.33)
  d.block((p,time)=>{
    const open = ease(p,c.order,c.load)
    const kneel = hold(p,c.open+.013,c.open+.032,c.raise,c.shoulder)
    const angry = peak(p,c.snap-.011,c.snap,c.shame)+peak(p,c.shame-.01,c.shame,c.stay)
    tall.route(p,[4,1.03,3.055,PI],[c.cut,1.03,3.055,PI],[c.nine,1.252,3.055,PI],[c.tryIt,1.061,3.19,half],
      [c.guess,1.061,3.19,half],[c.tree,.96,2.77,.97],[c.order,.93,2.77,.97],
      [c.open+.029,.657,1.976,-half])
    tall.pose('kneel',Math.max(hold(p,4,4.024,c.guess,c.tree),kneel))
    tall.mood.bend = .65*hold(p,4,c.bundle,c.swell,c.pale)+.28*kneel+.36*hold(p,c.bundle,c.cut,c.nine,c.tryIt)
    tall.mood.damp = .64*ease(p,c.fail,c.haul)
    tall.mood.brow = -.64*peak(p,c.fail,c.shame,c.stay)
    smee.route(p,[4,-1.02,2.94,1.58],[c.mud,-1.02,2.94,PI],
      [c.open,.21,1.655,PI],[c.open+.013,.106,1.219,PI],
      [c.open+.02,-.088,1.48,PI],[c.open+.032,-.432,1.942,half])
    smee.pose('kneel',kneel)
    smee.mood.bend = .21*kneel+.44*hold(p,c.order,c.open,c.open+.013,c.open+.028)
    starkey.place(1.714+.11*angry,2.637+.097*angry,turn(.27,-.42,ease(p,c.shame,c.stay)))
    starkey.pose('brace',angry)
    starkey.mood.brow = -.56*angry
    hook.route(p,[4,.674,3.67,1.99],[c.snap,.67,3.86,1.91],[c.shame,.49,2.68,1.56],
      [c.stay,.867,2.743,1.56],[c.smile,.867,2.743,1.56],[c.guess,.7,3.94,1.74],
      [c.pale,.73,4.55,1.26],[c.sign,.73,4.55,1.26],[c.alone,.16,4.52,-1.78],
      [c.order,.15,4.52,PI],[c.load,2.38,4.96,1.66],[c.song,2.73,4.84,-1.57])
    hook.mood.smile = .67*hold(p,c.stay,c.smile,c.open,c.march)
    hook.mood.flush = .85*ease(p,c.sink,c.smoke)
    hook.mood.tilt = -.177*peak(p,c.swell,c.guess,c.tree)
    hook.watch(p<c.guess ? boy : p<c.sign ? vec(5.45,1.38,5.4) : h.vent)
    boy.watch(p<c.pale ? hook : p<c.fear ? vec(5.45,1.32,5.4) : vec(0,.99,-5.95),p<c.recall ? .9 : .2)
    for (const [i,a] of crew.entries()) {
      const move = ramp(p,c.raise+i*.004,c.march+i*.004)
      const roadX = 16*road(p)
      const z = (i%2 ? -1 : 1)*(1.26+.119*cos(i))
      const x = 2.62+Math.floor(i/2)*.882
      if (move>0) {
        // The men behind the house take the north side. The two loaders
        // go round the front jambs, clear of both ends of the lifted floor.
        const side = i===5 || i===6 ? -1 : 1
        const edge = side*(2.04+.235*(i%3))
        const pass = 3.982+.267*(i%4)
        const cross = ease(move,.19,.68), file = ease(move,.73,1)
        const across = Math.abs(pass-a.x)*cross
        const walk = mix(a.x,pass,cross)
        const wide = mix(a.z,edge,ease(move,0,.22))
        a.place(mix(walk,x,file)-roadX,mix(wide,z,ease(move,.676,.919)),
          turn(turn(a.yaw,half,cross),-half,ease(move,.62,.88)))
        a.stride(roadX+across+2.46*move,Math.max(sin(PI*move),ease(p,c.march,c.march+.015)))
      }
      a.mood.jaw = ease(p,c.song,c.march)*(.25+.21*sin(time*4+i*.36))
      a.watch(p<c.smile ? boy : p<c.order ? hook : h.vent,.62)
    }
    tink.place(1.39-15.88*road(p),1.42+.83*open,-half,1.61+sin(time*3.7)*.05-.91*road(p))
    tink.fly(.72)
    tink.watch(boy)
    tink.mood.glow = .16
  })
  d.contact(p=>{
    knife.visible = p<c.tryIt
    if (knife.visible) {
      const cut = ease(p,c.cut,c.nine)
      const lift = 1-hold(p,c.bundle,c.cut,c.nine,c.tryIt)
      const tip = vec(1.21+.265*cut,.03+.38*lift,2.51)
      tall.hand('right',tip.clone().add(vec(-.021,.275,.09)))
      holdAt(knife,tall,'right')
      knife.quaternion.setFromUnitVectors(vec(0,1,0),tip.sub(knife.position).normalize())
    }
    const stop = hold(p,c.shame,c.stay,c.smile,c.haul)
    hook.hand('left',starkey.at('armR',-.07,0,.012),stop,.41)
    if (p>c.sign) {
      const command = hold(p,c.sign,c.alone-.086,c.alone,c.roll)
      hook.hand('left',hook.local(.23,1.68,.32),command,.88,.03)
      hook.hand('right',hook.local(-.28,1.34,.49),peak(p,c.mud,c.order,c.load))
    }
    smee.hand('right',point(h.outerLatch),hold(p,c.order,c.open,c.open+.01,c.open+.017),.62)
  })
}

export function secret(d: Direction, wood: Wood) {
  const c = score(d)
  const h = cottage(d.s)
  drum(d)
  for (const id of boys) bundle(d,wood,id)
  const hook = d.actor('hook',.67,3.67)
  const tall = d.actor('giant',.85,3.16)
  const smee = d.actor('smee',-1.02,2.94)
  const road = carry(d,h,c)
  const boy = passengers(d,h,c,tall,smee)
  parade(d,c,h,road,hook,tall,smee,boy)
  memory(d,wood,boy,c)
  const first = mark(d,'Slightly’s secret')
  const next = mark(d,'The little house',true)
  d.after(p=>{
    first(boy.at('head',0,.31,0))
    next(p<c.shoulder ? point(h.threshold,0,1.48,0) : point(h.vent,0,.36,0))
  })
  d.s.view(-.14,6.17,1.81,3.17,.786)
}
