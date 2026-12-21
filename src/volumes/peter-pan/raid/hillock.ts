import { paint } from '../../../furniture/finishes'
import { model, type P } from '../../../furniture/workshop'
import { ease, hold, mix, peak, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { rug } from './cord'
import { aboutWaist, cos, half, holdAt, mark, PI, sin } from './marks'

function twig(d: Direction, x: number, z: number, crack: number, atCamp=false) {
  const pieces = [-1,1].map(k=>{
    const wood = model(`Dry branch · ${k}`,m=>{
      const bark = paint('veneer',0x603625), core = paint('veneer',0xdfb57d)
      const point: P = [k*.27,.011,-.061]
      m.tube(bark,[[0,0,0],[k*.09,.005,.008],[k*.135,0,-.01],point],[.019,.017,.016,.008],15,22)
      m.tube(bark,[[k*.125,0,0],[k*.17,.023,.048],[k*.214,.014,.088]],[.007,.006,.0014],9,11)
      m.bead(core,[k*.001,0,0],[.005,.015,.016],15,8)
      for (let i=0;i<7;++i) {
        const h = .013*sin(i*2), w = .013*cos(i*2)
        m.rod(core,[k*.014,h,w],[-k*(.003+.011*sin(i)**2),h-.004,w],.003,.00084)
      }
    })
    wood.name = `${atCamp ? 'Camp' : 'Landing'} · dry branch ${k}`
    d.s.live.add(wood)
    return wood
  })
  d.block(p=>{
    const spring = peak(p,crack,crack+.005,crack+.014)
    const split = ease(p,crack,crack+.008)
    const height = d.s.heightAt(x,z)
    pieces.forEach((piece,i)=>{
      const k = 2*i-1
      piece.visible = atCamp ? p>=2 && p<3 : p>=3
      piece.position.set(x+k*.022*split,height+.018+.071*spring,z+.028*split)
      piece.rotation.set(0,(atCamp ? .09 : half)+k*.33*split,k*-.223*spring,'YXZ')
    })
  })
}

function call(a: Performer, weight: number) {
  a.hand('left',a.at('lips',.033,.016,.054),weight,.28,.12)
  a.hand('right',a.at('lips',-.031,.013,.039),weight,.32,.21)
}

// Isolated foreparts and heels point in opposite directions to the scouts.
// Only the places already examined have tracks; they stop at the bridge.
function tracks(d: Direction, from: number, until: number) {
  const foot = model('Hillock · backward heel',m=>{
    const earth = paint('satin',0x413320)
    m.bead(earth,[0,.001,-.081],[.041,.004,.057],17,8)
    m.bead(earth,[0,.001,.032],[.052,.005,.094],21,9)
    for (let i=-2;i<=2;i++) m.bead(earth,[i*.018,.001,.128-.002*i*i],[.009,.004,.014])
  })
  for (let i=0;i<19;i++) {
    const sole = foot.clone()
    const ahead = i/18, x = 5.94-6.15*ahead
    sole.position.set(x,.003,1.117-.56*ahead+.104*(i%2 ? 1 : -1))
    sole.rotation.y = half+.112*sin(i)
    d.s.live.add(sole)
    d.block(p=>{sole.visible = p>=mix(from,until,ahead)})
  }
}

export function hillock(d: Direction) {
  const begin = d.cue(1,'At the foot of the hill Hook has only to signal the turn towards the bridge.')
  const rule = d.word(1,'improperly','He studies the rise, still facing down the road.')
  const story = d.cue(2,'Set out the disposition everyone expects. Panther sights uphill through the grass.')
  const dawn = d.word(2,'before the dawn','One hand signals wait; the other measures how low the light is.')
  const wall = d.word(2,'made a rude stockade','A second picture opens on the ridge. A sentry peers across the enclosure.')
  const water = d.word(2,'stream runs','He checks the approach to the stream, head a little too high.')
  const shake = d.word(2,'clutching their revolvers','The shaking hands come together on the butt.')
  const crunch = d.word(2,'treading on twigs','Down on the brittle wood. The man starts at his own noise.')
  const sleepers = d.word(2,'old hands sleeping','The old sailor does not even take the crook of his arm from his eyes.')
  const snake = d.word(2,'scouts wriggle','Two scouts come forward on their bellies in different lanes.')
  const brush = d.word(2,'brushwood closes','Lay each bent stem back behind them. The one nearer the hill gives the call.')
  const cry = d.word(2,'call of the coyote','Cup the hands over the lips. The sentry turns the wrong way.')
  const reply = d.word(2,'answered','The answer, low and further down the slope.')
  const hours = d.word(2,'chill hours','The sentry rubs his sleeve, restless in the stretch of silence.')
  const old = d.word(2,'trained hand','The sleeper lifts one lid. Not yet time.')
  const awake = d.cue(3,'Take away that imaginary enclosure. Hook is still on the level ground.')
  const ignore = d.word(3,'disregarding','The left hand that might have given the signal drops to his side.')
  const night = d.cue(4,'Another account: the moment the scouts knew the landing had begun.')
  const listen = d.word(4,'alertness','Great Big Little Panther lowers an ear towards the road.')
  const branch = d.word(4,'dry stick','The toe of a seaman’s boot comes down on the branch and the ends spring apart.')
  const callOut = d.word(4,'coyote cries','Instant alarm, relayed from one side of the road to the other.')
  const trace = d.word(4,'Every foot','The island scouts backtrack to the landing.')
  const heels = d.word(4,'heels in front','Reveal the reversed prints, toes pointing back the way they came.')
  const bank = d.word(4,'one hillock','One crosses, the other sights up the length of the stream.')
  const choose = d.word(4,'no choice','A signal from the summit: this is the only such place.')
  const blankets = d.word(4,'folded their blankets','The watch assumes its positions beside the children’s path.')
  const squat = d.word(4,'squatted','Draw the thick cloth in against the cold. Nobody looks down the road.')
  const wait = d.word(4,'cold moment','One scout returns to the fork. No one is coming up the hill.')
  // Different headings on the two approaches; use the forward sole
  // of the fitted right boot, not the centre of the standing pivot.
  twig(d,-.898,-9.459,crunch,true)
  twig(d,1.023,.383,branch)
  tracks(d,trace,heels)
  const hook = d.actor('hook',-.672,.161,half)
  const pirate = d.actor('sailor',-2.13,.325,half)
  const pistol = prop(d.s,'pistol')
  const oldHand = d.actor('mullins',-3,.54)
  const panther = d.actor('panther',-1,.72)
  const scout = d.actor('scout',2,.83)
  const lily = d.actor('lily',3.74,1.57,-1.34)
  const sentinel = d.actor('sentinel',2.994,1.82,-2.12)
  const wraps = [rug(d.s.live,0x485360),rug(d.s.live,0x8b3d2b)]
  const first = mark(d,'The hill by the stream')
  const second = mark(d,'The island scouts',true)
  d.s.view(.65,4.86,-.436,.012,1.17)
  const hush = (p:number)=>peak(p,brush,cry,reply)+peak(p,branch,callOut,trace)
  const echo = (p:number)=>peak(p,cry,reply,hours)+peak(p,callOut,trace,heels)
  d.block((p,time)=>{
    const supposed = p>=wall && p<awake
    const onTheHill = p>=story && p<awake
    hook.visible = !onTheHill
    hook.route(p,[begin,-.672,.161,half],[rule,-.327,.098,2.29],[ignore,-.327,.098,2.29],
      [night,.113,.069,half],[branch,2.48,-.21,half],[trace,5.5,-.36,half],[heels,12.42,-.32,half])
    hook.visible &&= p<heels
    hook.watch(vec(.08,2.86,-10),1-ease(p,ignore,night))
    hook.mood.tilt = .12*peak(p,begin,rule,story)
    oldHand.visible = supposed || p<story || p>=awake && p<heels
    pirate.visible = oldHand.visible
    if (supposed) {
      pirate.route(p,[wall,.35,-10.57,0],[water,-.65,-9.83,0],[crunch,-.72,-9.57,0],
        [sleepers,-.58,-10.12,1.67],[cry,-.86,-10.21,-.92],[reply,-.85,-10.22,.93],[old,-.65,-10.15,0])
      pirate.pose('brace',peak(p,crunch,crunch+.017,sleepers))
      pirate.mood.jaw = .32*peak(p,crunch,crunch+.008,sleepers)
      pirate.mood.damp = .43*ease(p,hours,old)
      pirate.mood.brow = .63*peak(p,brush,cry,old)
      pirate.watch(vec(0,1,-.86))
      oldHand.place(1.144,-9.17,0,1.856,-half,.046)
      oldHand.rest()
      oldHand.mood.lids = 1-.46*peak(p,hours,old,awake)
    } else {
      pirate.route(p,[begin,-2.13,.325,half],[night,-2.13,.325,half],[listen,-.94,.195,half],
        [branch,.912,.205,half],[callOut,1.38,.174,half],[trace,3.68,-.076,half],[heels,11.75,-.098,half])
      oldHand.place(pirate.x-.89,pirate.z+.39,half)
      oldHand.stride(pirate.x+2.13,ease(p,night,listen))
      pirate.watch(hook)
      pirate.mood.shake = -.24*peak(p,branch,callOut,trace)
    }
    panther.visible = onTheHill || p>=night
    scout.visible = panther.visible
    if (onTheHill) {
      const prowl = ease(p,snake,brush)
      const lie = hold(p,sleepers,snake,brush,cry)
      for (const [i,a] of [panther,scout].entries()) {
        const side = i===0 ? 1 : -1, z = 1.21-1.9*prowl-.57*i
        aboutWaist(a,vec(side*(1.74-.74*prowl),mix(.66,.23,lie),z),PI-.26*side,lie*.09*sin(time*4),1.34*lie)
        a.pose('crouch',1-lie)
        a.rest(lie)
        a.watch(vec(0,2.76,-9.45))
      }
    } else {
      panther.route(p,[night,1.87,-1.34,-.58],[listen,1.6,-.766,-.81],
        [callOut,1.63,-.896,-.81],[heels,.39,-3.79,PI],[bank,.083,-5.66,PI],
        [choose,.137,-9.69,PI],[blankets,-.131,-8.9,0],[wait,.211,-3.06,0])
      scout.route(p,[night,5.23,1.097,-1.78],[trace,5.94,1.117,-half],
        [heels,-.21,.557,-half],[bank,-.42,-3.68,PI],[choose,-.42,-4.03,PI],
        [squat,-.94,-1.021,1.41],[wait,1.03,-.81,half])
      panther.pose('kneel',hold(p,night,listen,branch,callOut))
      panther.mood.bend = .79*peak(p,night,listen,callOut)
      panther.mood.tilt = .66*peak(p,night,listen,callOut)
      scout.mood.bend = .423*peak(p,trace,heels,bank)
      scout.watch(p<heels ? vec(.94,.095,.28) : panther)
    }
    panther.mood.jaw = .44*hush(p)
    panther.mood.round = .82*hush(p)
    scout.mood.jaw = .43*echo(p)
    scout.mood.round = .79*echo(p)
    for (const [i,a] of [lily,sentinel].entries()) {
      const u = ease(p,blankets-.031+.019*i,squat+.021*i)
      a.visible = p>=choose
      a.pose('crouch',u)
      a.watch(vec(0,2.65,-10))
      wraps[i].visible = a.visible && u>.017
      wraps[i].position.set(a.x,0,a.z)
      wraps[i].rotation.set(0,a.yaw,0)
      wraps[i].scale.set(1,u*1.3,1)
    }
    first(hook.visible ? vec(hook.x,2.08,hook.z) : supposed && p<snake ? vec(pirate.x,3.56,pirate.z) :
      vec(panther.x,1.24,panther.z))
    second(p<heels ? vec(scout.x,1.71,scout.z) : p<blankets ? vec(panther.x,panther.y+1.94,panther.z) :
      vec(lily.x,1.28,lily.z))
  })
  d.contact((p,time)=>{
    const panic = hold(p,water,shake,reply,old)
    pistol.visible = p>=wall && p<awake
    if (pistol.visible) {
      pirate.hand('right',pirate.local(-.081,1.14+.34*panic,.343+.038*sin(time*19)*panic),1)
      holdAt(pistol,pirate,'right',.48-.92*panic,.09*sin(time*18)*panic)
      pirate.hand('left',pointAtGrip(pirate),panic)
      oldHand.hand('right',oldHand.at('head',-.02,.041,.147),1,.084)
    }
    hook.hand('left',hook.local(.23,1.46,.48),hold(p,begin,rule,awake,ignore),.67,.09)
    panther.hand('left',panther.local(.45,1.38,.232),peak(p,story,dawn,wall),.18)
    panther.hand('left',panther.local(.48,1.46,.144),peak(p,bank,choose,blankets),.68,.13)
    call(panther,hush(p))
    call(scout,echo(p))
  })
}

function pointAtGrip(a: Performer) {
  return a.grip('right').add(vec(.043,-.019,.016))
}
