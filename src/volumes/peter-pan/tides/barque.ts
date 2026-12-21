import { batch, group, turned, type XYZ } from '../../../world/workshop'
import { type Direction, type Performer, vec, point, ease, peak, hold, mix, turn } from '../direction'
import { animal } from '../fauna'
import { seaLevel } from '../lagoon'
import { stock } from '../materials'
import { castaway, inHat, onWing, tarpaulin } from './islet'
import { type Lagoon, afloat, ahead, atan2, east, west, PI, sin, cos, tau, focus } from './navigation'
import { rush } from './rush'
import { overshirt } from './shirt'
import { followHull, marker } from './stave'

/** A later generation copies the silhouette, not the waterproofing.
 * The two fledglings can actually walk right round the new flat brim. */
function descendants(d: Direction, shape: number, firstSteps: number) {
  const home = group(d.s.live), rushes = stock('timber',0xe4b061,.26,.58)
  home.name = 'Next spring · the broad brim'
  turned(home,stock('moss',0xe3bc87,.18,.73),[
    [.002,-.084],[.13,-.072],[.152,-.021],[.162,.077],[.271,.074],
    [.285,.085],[.276,.094],[.136,.099],[.12,.034],[.002,.033],
  ],0,0,0,64)
  for (let i=0; i<21; i++) {
    const rim = i>7, r = rim ? .145+.011*(i-8) : .141+.003*i
    const h = rim ? .099 : -.048+i*.018
    rush(home,rushes,.0059,Array.from({length:68},(_,j): XYZ => {
      const a = tau*j/64 + i*.38, radius = r+.0024*sin(14*a+i)
      return [radius*sin(a),h+.0028*sin(10*a+i*5),radius*cos(a)]
    }),.24)
  }
  batch(home)
  const young = [animal(d.s,'never'),animal(d.s,'never')]
  d.block((p,t) => {
    const show = ease(p,shape-.063,shape)
    home.visible = show>0
    afloat(home,8.65+.24*show,seaLevel(d.v,p)-.31*(1-show),1.23,.1*sin(t),t)
    young.forEach((child,i) => {
      const walk = ease(p,firstSteps-.012*i,24)
      const angle = i*PI + 2.18*walk
      child.root.visible = home.visible
      child.root.position.copy(point(home,.211*sin(angle),.104,.211*cos(angle)))
      child.root.rotation.y = angle+east
      child.root.scale.setScalar(.263-.022*i)
      child.sample({ phase:t+i, stride:walk*3.7, walk:sin(PI*walk), crouch:1-walk, wings:.34*walk,
        bite:.83*peak(walk,.23,.43,.67) })
    })
  })
  return home
}

function shoreLeave(starkey: Performer, p: number, entry: number, stop: number, hat: number, regret: number) {
  starkey.visible = p>entry
  starkey.route(p,[entry,14.8,-.5,west],[stop,11.85,.38,west],[hat,11.5,.6,west])
  starkey.mood.grief = .22+.45*ease(p,stop,hat)
  starkey.mood.brow = -.47*ease(p,stop,hat)
  starkey.mood.lean = -.116*peak(p,stop,hat,regret)
  starkey.mood.shake = .21*sin(4*PI*ease(p,hat,regret))
}

export function sail(d: Direction, set: Lagoon) {
  const see = d.cue(d.start,'The mother sees her eggs bobbing in a new hull; the boy holds his breath.')
  const praise = d.word(22,'screamed her admiration','Head back, wings wide; a high descending call.')
  const crow = d.word(22,'crowed','Peter must answer it; thumbs hook under the arms.')
  const aboard = d.word(22,'got into','Step over the plaited gunwale; it rolls under the first foot.')
  const balance = d.word(22,'nest','Settle his other foot; catch the old stave before the current takes him.')
  const pull = d.word(22,'reared','Pull the point out of its cleft. Swing the butt over the rim.')
  const mast = d.word(22,'as a mast','Set it upright in the thickest part of the weave.')
  const knot = d.word(22,'hung up','Open the split at the front of his green overshirt.')
  const sail = d.word(22,'sail','Catch the gold-edged neck in the top turn of twine; the wind fills it.')
  const descend = d.word(22,'fluttered down','Back water with the primaries and find the brim.')
  const sit = d.word(22,'sat snugly','Fold both wings only when both feet are on the little vessel.')
  const drift = d.word(22,'drifted','The tarpaulin slips west, the wickerwork east.')
  const wind = d.word(22,'borne off','Squat low to counter the heel of the barque.')
  const cheer = d.word(22,'both cheering','Exchange calls and wave until the sound is lost.')
  const land = d.cue(23,'The first scrape of sand under the bow. Take in the improvised sail.')
  const beach = d.word(23,'beached','One foot on the beach, steady the empty vessel by its rim.')
  const find = d.word(23,'easily find','Leave it beside an upright marker, turning for one last look.')
  const abandon = d.word(23,'abandoned','No return; the old vessel slips off the shelf unattended.')
  const pieces = d.word(23,'went to pieces','The first of the six bindings gives; others follow.')
  const come = d.word(23,'often Starkey','Long afterwards, the owner comes looking for his property.')
  const stop = d.word(23,'shore of the lagoon','He stops above the wash line.')
  const bitter = d.word(23,'bitter feelings','His hand reaches up to an empty head.')
  const hatWord = d.word(23,'his hat','Look from the bill to the familiar tarred brim.')
  const last = d.word(23,'see her again','She does not acknowledge him.')
  const shape = d.word(23,'that shape','The next generation copies the deep crown in rushes.')
  const steps = d.word(23,'youngsters','Two young birds step out for their first turn around the brim.')
  const { peter,bird,root,eggs,hat,pole,footprint,bundles } = castaway(d)
  const starkey = d.actor('starkeyBare',11.85,.38,west)
  const young = descendants(d,shape,steps)
  const billow = (p: number) => hold(p,knot,sail,land,beach)
  overshirt(d,peter,{ pole,lift:billow })
  for (const [i,egg] of eggs.entries()) {
    hat.add(egg)
    egg.position.copy(inHat(i))
    egg.rotation.x = PI
  }
  const wake = set.wake(), wash = set.wake(), step = set.splash()
  d.s.view(2.53,6.22,1.56,0,.81)
  d.block((p,t) => {
    const water = seaLevel(d.v,p), eastward = d.u(p,drift,land+.04)
    const aboardNow = ease(p,aboard-.014,balance)
    const steady = ease(p,pull,mast)
    const bow = peak(p,aboard,balance,pull+.009)
    const tack = hold(p,drift,wind,cheer,land+.04)
    const out = ease(p,land+.031,beach+.03), retreat = ease(p,abandon,pieces+.04)
    const heel = .107*bow+.093*tack
    const x = .846+9.42*eastward+.18*out-2.73*retreat
    const z = .08-.29*aboardNow+.73*eastward+.38*sin(PI*eastward)-.67*retreat
    afloat(root,x,water-.017*aboardNow*(1-out)+.078*out*(1-retreat),z,west,t,.36+.64*tack)
    root.rotation.z += heel
    root.rotation.x += .26*out*(1-retreat)
    for (const [i,bundle] of bundles.entries()) {
      const scatter = ease(p,pieces-.004*i,pieces+.075+.021*i)
      const angle = (i+.5)*PI/3
      bundle.position.set(scatter*(.57+.128*i)*sin(angle),-.11*scatter,.87*scatter*cos(angle))
      bundle.rotation.set(.21*scatter*sin(3*t+i),.87*scatter*(i-2),-.39*scatter*cos(2*t+i))
    }
    wake(x,z,east,.94*tack,1.62)
    step(.58,-.18,(t-d.phase(aboard))/.873,.38)

    // Rig motion precedes the passenger, including on a direct entrance
    // under sail. The marker is planted anew on the sloping beach.
    const socket = point(root,.12,.042,-.15)
    const dismast = ease(p,beach,find)
    pole.position.set(...marker).lerp(socket,steady)
    pole.position.y += .149*sin(PI*steady)
    pole.position.z -= .105*sin(PI*steady)
    pole.position.lerp(vec(10.96,set.ground(10.96,.16),.16),dismast)
    pole.rotation.set(root.rotation.x*steady*(1-dismast),0,
      (.17*sin(PI*steady)+root.rotation.z*steady)*(1-dismast),'YXZ')
    followHull(footprint,pole,.045,.045)

    const down = ease(p,descend,sit)
    const westward = ease(p,drift,cheer)
    const later = ease(p,find,stop)
    const hx = mix(.19-1.28*ease(p,see,descend)-1.87*westward,9.99+.27*sin(t*.5),later)
    const hz = -.29+1.04*ease(p,see,descend)+.35*westward-.19*later
    tarpaulin(hat,d,p,t,hx,hz)
    wash(hx,hz,west,.68*sin(PI*westward),.63)
    const aim = onWing(t)
    aim.x -= 1.97*ease(p,praise,descend)
    bird.root.position.copy(aim).lerp(point(hat,0,.012,0),down)
    const home = bird.root.position
    const admire = peak(p,see,praise,crow)
    bird.root.rotation.set(.08*down*cos(t),atan2(x-home.x,z-home.z)+.15*sin(t),.05*sin(3*t),'YXZ')
    bird.sample({ phase:t, wings:1-ease(p,sit,sit+.05), crouch:down,
      pitch:.24*(1-down)-.48*admire+.4*peak(p,hatWord,last,shape), bite:admire+peak(p,wind,cheer,land),
      turn:.62*peak(p,bitter,last,steps) })

    const deck = point(root,0,.052,.122)
    const disembark = vec(10.97,set.ground(10.97,.63),.63)
    const feet = vec(.427,0,.006).lerp(deck,aboardNow).lerp(disembark,out)
    const turnAboard = ease(p,praise,aboard)
    const face = turn(turn(3.51,-2.71,turnAboard),1.21,steady)
    const away = ease(p,find,abandon)
    peter.place(feet.x,feet.z,turn(face,west,out),feet.y+.118*(sin(PI*aboardNow)+sin(PI*out)),
      root.rotation.x*aboardNow*(1-out),heel*(1-out))
    if (p>=find) peter.route(p,[find,10.97,.63,west],[find+.045,11.12,.64,2.1],[abandon,14.76,1.03,east])
    peter.visible = away<1
    peter.pose('crouch',1-ease(p,see,praise)+.39*tack+.66*peak(p,land,beach+.026,find))
    peter.pose('brace',.64*bow)
    peter.mood.smile = .76*hold(p,see,praise,beach,find)
    peter.mood.jaw = peak(p,praise,crow,aboard)+.64*peak(p,wind,cheer,land)
    peter.mood.nod = -.46*peak(p,praise,crow,aboard)
    peter.mood.bend = .18*bow+.39*hold(p,aboard,balance,pull,mast)+.31*peak(p,land,beach+.026,find)
    peter.mood.lean = -heel
    peter.mood.wind = .83*tack
    peter.mood.damp = 1-.41*away
    const watch = hold(p,aboard-.041,balance,sail,descend)
    peter.watch(bird.root,1-watch)
    peter.watch(point(pole,0,.91,0),watch)
    shoreLeave(starkey,p,come,stop,hatWord,last)
    starkey.watch(bird.root)
  })
  d.contact(p => {
    const board = ease(p,aboard-.014,balance)
    const cock = hold(p,praise,crow,crow+.018,aboard)
    peter.hand('right',peter.at('chest',-.16,.098,.053),cock,.71)
    peter.hand('left',peter.at('chest',.16,.098,.053),cock,.71)
    for (const [i,k] of ['R','L'].entries()) {
      const tuck = sin(PI*ease(board,.31*i,.68+.32*i))
      peter.part(`thigh${k}`).rotateX(-.89*tuck)
      peter.part(`calf${k}`).rotateX(1.24*tuck)
    }
    // Grip high to free the iron shoe. Run the hand down the shaft
    // as the butt comes level with the gunwale.
    const grasp = mix(.947,.724,ease(p,pull,mast))
    peter.hand('right',point(pole,0,grasp,0),hold(p,aboard,balance,land,beach),.81)
    const take = billow(p)
    const collar = peter.at('neck',-.022,-.074,.15)
    const high = collar.lerp(point(pole,.013,1.034,.05),take)
    high.y += .165*sin(PI*take)
    peter.hand('left',high,hold(p,mast,knot,sail,descend)+hold(p,cheer,land,beach,find),.69)
    const sweep = sin(5*PI*ease(p,wind,cheer))
    peter.hand('left',ahead(peter,.23+.12*sweep,.134,peter.y+1.143),hold(p,drift,wind,cheer,land),.1)
    peter.hand('right',point(root,0,.17,-.428),peak(p,land,beach+.026,find),.53)
    peter.hand('left',point(pole,0,.51,0),peak(p,beach,beach+.03,find),.78)
    starkey.hand('right',starkey.at('head',-.062,.127,.054),hold(p,stop,bitter,hatWord,last),.2)
  })
  d.guide(peter)
  focus(d,'The new nest',true,p => p < find ? peter.at('head') :
    p < shape ? point(bird.root,0,.38,0) : point(young,0,.32,0))
}
