import { Quaternion } from 'three'
import { brass, bronze, paint, tone } from '../../furniture/finishes'
import { front, model, signs } from '../../furniture/workshop'
import { path, type Duet } from './direction'
import type { Pair, Torch } from './light'
import { masonry, type MasonryState } from './masonry'
import { ease, hold, mix, peak, ramp } from './phrasing'
import { point, vec } from './players'

const { sin, PI } = Math

// These brackets are empty on arrival. They leave both hands available
// for the chain and make the return of the two lights a physical action.
export const sockets = [vec(.724,.982,.158),vec(1.067,.982,.158)] as const
export const seatedBrand = vec(0,1,.133)

export function dock(torch: Torch, slot: number, strength=.28) {
  torch.set(sockets[slot],seatedBrand,strength)
}

function brackets(r:Duet) {
  const iron = paint('metal',0x6b5341), steel = tone(iron,1.67)
  for(const anchor of sockets) {
    const socket = model('Iron rest · right pier',m=>{
      m.block(iron,[0,-.084,-.141],[.072,.376,.034],.007,.011)
      for(const k of signs) {
        m.at([0,-.083+k*.151,-.114],front,()=>{
          m.disc(bronze,[0,0,0],.018,.019,17)
          m.disc(steel,[0,.011,0],.011,.007,6)
          m.hoop(brass,[0,.01,0],.013,.0013,20)
        })
        const y = -.083+k*.108, z=.133*y
        m.rod(iron,[0,y,-.131],[0,y,z-.031],.014,.008,13)
        m.at([0,y,z],[.132,0,0],()=>{
          m.turn(iron,[0,0,0],[[-.012,.026],[-.015,.034],[-.011,.039],[.011,.039],
            [.014,.036],[.012,.026],[-.012,.026]],41,1,false)
          m.hoop(steel,[0,.009,0],.039,.0017,40,6)
          if(k<0)m.disc(iron,[0,-.018,0],.033,.006,32)
        })
        m.tube(iron,[[0,y,-.044],[0,y-.012,-.081],[0,y-.059,-.124]],.005,9,15)
      }
    })
    socket.position.copy(anchor)
    r.s.fixed.add(socket)
  }
}

export type Mechanism = ReturnType<typeof masonry>

export function chamber(r:Duet) {
  brackets(r)
  return masonry(r.s)
}

// The waist band sits just above the hips; it moves with the breathing
// torso, not with a fixed point in space. The clock below is also used
// on the two later entrances so all the hardware stays in continuity.
export function prisoner(r:Duet, p:number, rattle=0): MasonryState {
  return {
    p, waist:r.f.at('hips',0,.059,.001),
    enclosure:.127*ease(p,71.427,71.681)+.873*ease(p,71.72,71.828),
    lock:ease(p,71.826,71.861), key:ease(p,71.919,71.957), rattle,
    uncover:0, tiers:0, slide:0, plaster:0, rampart:0, years:0,
  }
}

/** The feeble exploration of the recess, then a change in possession:
 * first both torches, next one loose ring of the chain and at last the key. */
export function trap(r:Duet, fire:Pair) {
  const {m,f,s} = r
  const iron = chamber(r)
  s.view(1.81,5.87,0,3.414,1.42)
  s.follow(r.v.line,'Fortunato',f.pivot,1.814)
  const mark = r.target('The granite recess',0,1.476,-.37)
  const into = r.cue(68,'Stop where the larger vault gives onto the small one.')
  const walls = r.word(68,'walls had been','Light the long right wall from below.')
  const paris = r.word(68,'Paris','Turn through the doorway; look back at the arch.')
  const three = r.word(68,'Three sides','Fortunato follows the courses of bone round the room.')
  const clear = r.word(68,'fourth side','Montresor turns him to the bare wall.')
  const mound = r.word(68,'mound','Circle the spilled remains, holding the lights low.')
  const glimpse = r.word(68,'interior recess','Measure the dark opening with the gaze.')
  const depth = r.word(68,'four feet','Fortunato tries to make out the rear.')
  const piers = r.word(68,'colossal supports','The master touches the right abutment.')
  const granite = r.word(68,'solid granite','Come to rest, leaving the way forward clear.')
  const probe = r.cue(69,'The guest leans forward into the gap.')
  const up = r.word(69,'uplifting','Lift the coal bed toward the lintel.')
  const blind = r.word(69,'termination','Peer under the cap, unable to see an end.')
  const proceed = r.cue(70,'Montresor offers to free him of the light.')
  const receive = r.word(70,'Amontillado','Take both shafts while Fortunato peers in.')
  const rival = r.word(70,'Luchesi','Dock the brands against the pier, within reach.')
  const fool = r.cue(71,'Fortunato cuts off the name, half turned.')
  const go = r.word(71,'stepped','He commits his weight to the first uncertain step.')
  const follow = r.word(71,'followed','The host follows immediately.')
  const end = r.word(71,'extremity','Strike the granite with both open hands.')
  const rock = r.word(71,'rock','The heels stop; turn back in bewilderment.')
  const still = r.word(71,'bewildered','Now stand upright, unable to go farther.')
  const grip = r.word(71,'fettered','Montresor bends beneath the guest’s arms.')
  const staples = r.word(71,'two iron staples','Find the two irons on opposite sides by touch.')
  const look = r.word(71,'horizontally','The left hand works down to the hanging bight.')
  const ring = r.word(71,'short chain','Hook a finger in the last ring.')
  const lock = r.word(71,'padlock','Find the open leg of the lock with the other hand.')
  const throwIt = r.word(71,'Throwing','Sweep the links out across the waist.')
  const cross = r.word(71,'waist','Pass the end to the waiting right hand.')
  const hook = r.word(71,'seconds','Thread the last ring.')
  const close = r.word(71,'secure','Drive the lock up onto the bow.')
  const shocked = r.word(71,'astounded','Fortunato’s jaw falls. He has not fought.')
  const draw = r.word(71,'Withdrawing','The key turns back and comes away.')
  const step = r.word(71,'stepped back','Straighten and withdraw to the mouth of the gap.')
  const hand = r.cue(72,'Demonstrate the movement of a hand across the stone.')
  const salt = r.word(72,'nitre','Fortunato passes his palm over the damp crystals.')
  const wet = r.word(72,'very damp','Feel the moisture on the heel of the hand.')
  const returnNow = r.word(72,'implore','Offer a way out, palms up, beyond his reach.')
  const wait = r.word(72,'No?','Wait for an answer.')
  const leave = r.word(72,'leave you','Montresor turns half away.')
  const courtesies = r.word(72,'attentions','One small, punctilious bow.')
  const cask = r.cue(73,'Fortunato pulls at his waist for the first time.')
  const yes = r.cue(74,'The host repeats the name and looks down at the mound.')
  const pocket = r.word(74,'Amontillado','His right hand reaches for the edge of the pile.')

  r.block((p,t)=>{
    m.route(p,[into,.53,3.211,-2.31],[walls,.671,2.728,2.597],
      [paris,.826,2.188,1.451],[three,.878,2.074,-1.416],[clear,.51,1.855,-2.267],
      [mound,.437,1.304,-1.631],[glimpse,.627,1.297,-2.704],
      [piers,.877,.638,-2.862],[granite,.766,.779,-1.877],
      [proceed,.742,.78,-1.511],[receive,.586,.837,-1.93],[rival,.826,.607,PI],
      [fool,.719,.763,-2.044],[follow,.407,.814,-2.722],[end,.046,.202,-PI],
      [still,-.04,-.265,-2.918],[grip,-.047,-.382,-2.959],
      [look,-.057,-.421,-2.877],[ring,-.065,-.435,-3.061],
      [cross,.048,-.402,3.04],[hook,.061,-.443,2.979],[draw,.056,-.416,2.931],
      [step,.043,-.303,2.949],[hand,-.13,.592,-2.921],[wet,-.167,.765,2.985],
      [returnNow,-.322,.884,2.816],[leave,-.445,1.136,2.84],
      [courtesies,-.464,.977,2.598],[yes,-.458,.862,2.764],[75,-.618,.754,-2.78])
    f.route(p,[into,-.54,3.771,2.152],[walls,-.531,3.551,1.426],
      [paris,-.389,3.131,.288],[three,-.49,3.085,-1.051],
      [clear,-.746,2.942,-2.522],[mound,-.517,2.081,-2.729],
      [glimpse,-.351,1.874,2.893],[depth,-.247,1.442,2.94],
      [granite,-.141,1.05,3.12],[up,-.097,.876,PI],[blind,-.039,.72,PI],
      [receive,-.047,.651,2.259],[fool,.012,.643,2.54],[go,0,.529,PI],
      [follow,-.065,-.02,PI],[end,.012,-.852,PI],[rock,.022,-.864,1.638],
      [still,0,-.855,0],[75,0,-.855,0])
    const shock = hold(p,rock,grip,salt,cask)
    const bend = hold(p,still,grip,draw,step)
    m.pose('crouch',.608*bend)
    m.mood.bend = .18*peak(p,clear,mound,glimpse)+.243*bend+.327*peak(p,leave,courtesies,cask)
    m.mood.lean = .112*peak(p,grip,ring,cross)-.083*peak(p,cross,close,draw)
    m.mood.tilt = .132*peak(p,returnNow,wait,leave)
    m.mood.brow = -.276*bend+.433*peak(p,wet,wait,leave)
    m.mood.nod = .231*bend+.227*peak(p,leave,courtesies,cask)
    m.mood.smile = .153*peak(p,proceed,rival,follow)+.301*peak(p,salt,wait,cask)
    m.mood.sweat = .256+.282*bend
    f.mood.nod = -.202*peak(p,into,three,clear)+.246*peak(p,clear,mound,depth)
      +.082*peak(p,up,blind,proceed)+.113*peak(p,grip,throwIt,draw)
    f.mood.bend = .189*peak(p,probe,blind,proceed)+.103*peak(p,go,end,rock)+.073*peak(p,wait,cask,yes)
    f.mood.shock = shock
    f.mood.brow = -.166*peak(p,probe,blind,proceed)+.685*shock+.516*peak(p,wait,cask,yes)
    f.mood.smile *= 1-ease(p,go,end)
    f.mood.jaw = .363*shock+.134*peak(p,close,shocked,step)
    f.mood.pallor = .286*ease(p,rock,draw)
    f.mood.lids *= 1-shock
    f.mood.tilt = -.177*peak(p,probe,blind,proceed)
    f.mood.swing += -.572*peak(p,go,end,still)+.339*peak(p,throwIt,cross,hook)
    f.mood.tears = .65
    f.mood.shake = .053*sin(t*4.5)*peak(p,hook,shocked,step)
    f.watch(into,clear,path(p,[into,vec(0,1.9,0)],[walls,vec(3.1,2.76,3)],
      [paris,vec(.34,2.43,6)],[three,vec(-3,2.54,2.6)]))
    m.watch(into,clear,vec(2.9,2.317,1.386))
    for (const a of [m,f]) a.watch(clear,glimpse,vec(-1.32,.626,.89))
    f.watch(glimpse,receive,vec(0,1.512,-1.2))
    m.watch(glimpse,probe,vec(.521,1.46,0))
    f.watch(go,still,vec(.071,1.174,-1.219))
    m.watch(still,step,path(p,[still,vec(0,.92,-.86)],[staples,vec(-.32,1,-1.1)],
      [ring,vec(-.32,.72,-1.03)],[lock,vec(.304,.912,-1.047)]))
    f.watch(still,step,vec(0,.962,-.618))
    f.watch(hand,returnNow,vec(.455,1.345,-.611))
    m.watch(yes,Infinity,vec(-1.18,.523,.697))
  })
  r.contact((p,t)=>{
    const state = prisoner(r,p,.142*sin(t*19)*peak(p,cask,73.39,yes))
    iron.sample(state)
    if (p<proceed) {
      const raise = .866*peak(p,probe,up,proceed)
      fire.m.hold(m,t,.324,.627*peak(p,into,walls,three)-.861*peak(p,clear,mound,glimpse))
      fire.f.hold(f,t,.237,raise-.63*peak(p,clear,mound,glimpse),'right')
      m.hand('right',vec(.982,1.311,.066),peak(p,depth,piers,granite),.137,.09)
    } else if (p<fool) {
      const yieldIt = ease(p,proceed,receive), rest = ease(p,receive,rival)
      const pass = vec(.333,1.306,.564)
      const a=fire.m.carriage(m,t), b=fire.f.carriage(f,t,0,'right')
      const open = ease(p,rival,fool)
      const hand = f.hand('right',b.grip.lerp(pass,yieldIt),1-rest,.97,.82)
      const other = m.hand('right',pass.add(vec(0,-.082,0)).lerp(sockets[1],rest),yieldIt*(1-open))
      const held = m.hand('left',a.grip.lerp(sockets[0],rest),1-open,.97,.82)
      fire.m.set(held.lerp(sockets[0],rest),a.axis.lerp(seatedBrand,rest),mix(.324,.319,rest),a.wind*(1-rest))
      other.y += .082*(1-rest)
      const grip = hand.lerp(other,ease(p,receive-.012,receive)).lerp(sockets[1],rest)
      fire.f.set(grip,b.axis.lerp(seatedBrand,yieldIt),mix(.237,.249,yieldIt),b.wind*(1-yieldIt))
    } else {
      dock(fire.m,0,.319)
      dock(fire.f,1,.249)
    }
    const check = hold(p,follow,end,end+.034,rock)
    f.hand('left',vec(-.166,1.332,-1.176),check,.135,.021)
    f.hand('right',vec(.194,1.438,-1.177),check,.17,.028)
    const across = ease(p,throwIt,cross)
    m.hand('left',iron.link,hold(p,look,ring,throwIt,71.786),.89)
    m.hand('right',iron.link.clone().lerp(point(iron.key),ease(p,hook,close)),
      hold(p,throwIt,cross,step,hand),.831,.54)
    m.hand('left',vec(.012,.988,-.621),across*hold(p,cross,hook,shocked,draw),.47)
    f.hand('left',vec(.391,mix(1.478,1.149,ease(p,hand,wet)),-.658),
      hold(p,hand,salt,wet,returnNow),.143,.044,vec(1,0,0))
    m.hand('right',m.local(-.303,1.386,.366),peak(p,hand,salt,wet),.29)
    m.hand('left',m.local(.35,1.196,.347),peak(p,wet,returnNow,leave),.138,.113,vec(0,1,0))
    f.hand('right',f.local(-.127,.975,.202),hold(p,wait,cask,73.636,yes),.948)
    m.hand('right',vec(-1.073,.734,.601),peak(p,yes,pocket,75),.44)
    const chained = p>=71.426 && p<step
    if(chained) mark.position.copy(iron.link).add(vec(0,.26,0))
    else mark.position.set(0,1.502,-.575)
    s.directions[1].label = chained ? 'The iron chain' : 'The granite recess'
  })
}

/** Thrust a brand flat through the last open joint. The hand changes
 * from gripping the leather to pushing the butt before the free fall. */
export function dropBrand(r:Duet, torch:Torch, p:number, t:number) {
  const { m } = r
  // Lift the ferrule through both iron rings first. Draw the whole shaft
  // clear of the pier before swinging the wick level with the opening.
  const lift = ease(p,88.59,88.71), approach = ease(p,88.71,89.045)
  const insert = ramp(p,89.045,89.154), fall = ramp(p,89.154,89.223)
  const slide = mix(.687,-.315,insert*insert)
  const target = sockets[1].clone().addScaledVector(seatedBrand,.274*lift)
    .lerp(vec(.196,1.991,slide),approach)
  // Swing the butt outside the raised elbow on the way up.
  const arc=sin(PI*approach)
  target.x += .27*arc
  target.z += .152*arc
  const axis=seatedBrand.clone().lerp(vec(0,0,-1),approach)
  axis.x = -.17*arc
  axis.normalize()

  // The last push is on the butt. Let the brand carry on under its own
  // momentum while the wrist comes back towards the shoulder, then down.
  // Blending directly into a resting pose swings both cuff and fingers
  // through the courses under the aperture.
  const slideHand = .121*(1-approach)-.197*ease(p,89.088,89.138)
  const grip = target.clone().addScaledVector(axis,slideHand)
  const retract = path(p,[89.132,vec(.196,1.991,.238)],[89.155,vec(.244,1.964,.436)],
    [89.18,vec(.321,1.714,.471)],[89.221,vec(.424,1.124,.403)],[89.253,vec(.386,.889,.571)])
  grip.lerp(retract,ease(p,89.127,89.132))
  m.hand('right',grip,hold(p,89.136,89.142,89.221,89.262),.149)
  // Approach the upright shaft between the open thumb and fingers.
  // Roll the grasp with the moving shaft until the fingertips release.
  const held = hold(p,88.246,88.457,89.142,89.169)
  if (held) {
    const up=vec(0,1,0), yaw=mix(2.734,-.28,ease(p,88.822,88.972))
    const entry=ramp(p,88.57,88.437), open=ramp(entry,0,.64)
    const gap=.012*ease(open,0,1)+.103*ease(entry,.31,1)
    grip.add(vec(-gap,0,-gap*.51).applyAxisAngle(up,yaw)
      .applyQuaternion(new Quaternion().setFromUnitVectors(up,axis)))
    m.grasp(grip,axis,held,1-.88*open-.88*ease(p,89.116,89.135),yaw)
  }
  const sink = Math.min(1,fall*fall*1.26)
  const bounce = peak(fall,.893,.935,1)
  if (fall>0) {
    target.x = .196+.102*ease(fall,0,.457)
    target.y = 1.991-1.953*sink+.04*bounce
    target.z = -.315-.076*fall
    axis.y = -.379*sin(PI*fall)
    axis.x = .127*fall
  }
  torch.set(target,axis,.24*(1-ease(p,89.231,89.433)),.332*sin(t*8)*fall)
}
