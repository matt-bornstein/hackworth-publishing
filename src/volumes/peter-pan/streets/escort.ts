import { pi } from '../../../furniture/workshop'
import { ease, hold, mix, peak, point, ramp, turn, vec, type Direction } from '../direction'
import { animal } from '../fauna'
import { prop } from '../props'
import { crossing, pace } from './crossings'
import type { Square } from './dinner'
import { nurseBag, pram } from './pram'

const east = pi/2
const {sin} = Math

export function escort(d:Direction,set:Square) {
  const start = d.cue(12,'John is already jostling for second place. The youngest must catch up.')
  const squeak = d.word(12,'narrower squeak','Michael takes two steps for Wendy’s one. She looks back for him.')
  const kept = d.word(12,'both were kept','John makes room for his brother, then remembers his own precedence.')
  const row = d.word(12,'in a row','All three turn east in order of age. A fourth set of feet keeps station.')
  const school = d.word(12,'Kindergarten','Wendy points out the school name to Michael.')
  const nurseAt = d.word(12,'their nurse','The last figure in the procession looks both ways before the crossing.')
  const just = d.cue(13,'The tail in the middle of this very respectable party has a curl of pride.')
  const neighbours = d.word(13,'his neighbours','A neighbour stops to count the four pairs of feet, then counts again.')
  const poor = d.word(13,'they were poor','Mary tucks a coin away instead of paying a second nurse.')
  const dog = d.word(13,'Newfoundland dog','The children part around the great black shoulders. The cap comes into view.')
  const before = d.word(13,'had belonged','Back to the time before the cap, on the far side of the square.')
  const engaged = d.word(13,'engaged her','Mary and George walking abreast first notice the solitary dog.')
  const children = d.word(13,'children important','Leave the adults without a second glance and make for the pram.')
  const gardens = d.word(13,'Kensington Gardens','The minder stops with the carriage half out of the garden gate.')
  const peep = d.word(13,'peeping','Up on the hind paws to see over the cane work. The hood tips back.')
  const prams = d.word(13,'perambulators','Inspect the cot, turn to the minder and give a short critical bark.')
  const hate = d.word(13,'much hated','The woman pulls the hood down and tries to outwalk her.')
  const trail = d.word(13,'followed','Keep at the back wheel, well out of the sweep of her skirt.')
  const homes = d.word(13,'their homes','Stop level with the waiting mistress, deliberately facing her.')
  const complain = d.word(13,'complained','Two barks, one look at the pram, then a long one at its minder.')
  const mistress = d.word(13,'mistresses','A rebuke goes the other way. Mary has found the right nurse.')
  const nurse = d.word(13,'She proved','A new appointment. Under the portico at 14 the bath things are ready.')
  const thorough = d.word(13,'bath-time','One more rub for a freshly washed face. Michael squirms away.')
  const night = d.word(13,'the night','Head down on both paws, not quite asleep.')
  const cry = d.word(13,'slightest cry','A small intake of breath and both paws are under her at once.')
  const kennel = d.word(13,'her kennel','The vigil from the threshold; one eye still open.')
  const cough = d.word(13,'a cough','John coughs into his fist and is roundly ignored.')
  const remedy = d.word(13,'needs stocking','A second cough is different. Get the wool to Michael.')
  const throat = d.word(13,'your throat','Settle the two ends with her nose just below the chin.')
  const rhubarb = d.word(13,'rhubarb leaf','Offer the red stalk to the littlest patient.')
  const germs = d.word(13,'germs','Turn away from the horrified grown-ups with a sneeze.')
  const lesson = d.word(13,'lesson in propriety','Back on the pavement, this time to see just how the line is kept.')
  const sedate = d.word(13,'walking sedately','Hold a parallel course, measuring the smallest pace.')
  const behave = d.word(13,'well behaved','John edges out, eyes on the road instead of the children in front.')
  const butt = d.word(13,'butting them','Head round and down. Take him just below the elbow, shoulder first.')
  const line = d.word(13,'back into line','Give the schoolboy a short sideways shove and take station again.')
  const footer = d.word(13,'footer days','He examines the wool under his chin, still a little offended.')
  const sweater = d.word(13,'his sweater','Touch the wool, not the boy. Wendy gives back the umbrella.')
  const umbrella = d.word(13,'umbrella','Carry it by the crook, crosswise, tipped away from the children.')
  const rain = d.word(13,'case of rain','Check the clouds while all three go in through the school arch.')
  const stairs = d.word(13,'the basement','Half turn round the jamb, nails carefully down six treads.')
  const wait = d.word(13,'nurses wait','The women arrange themselves at either end of the forms.')
  const forms = d.word(13,'sat on forms','Two small adjustments to their skirts so there is still no room for Nana.')
  const floor = d.word(13,'lay on the floor','Rest the umbrella on the flags and sink beside it, ears still alert.')
  const snub = d.word(13,'ignore her','Pass a confidential remark across the empty air above her.')
  const contempt = d.word(13,'despised','Answer with a very audible breath and a turn of the head.')
  const visitors = d.word(13,'resented visits','A last memory of the visit of the ladies. Whirl round at the front door.')
  const friends = d.word(13,'Darling’s friends','Inspect all three. The wrong bib will not do.')
  const off = d.word(13,'whipped off','Catch the open ties; take away the loose pinafore in one pull.')
  const pinafore = d.word(13,'Michael’s pinafore','Leave it in the maid’s hands and flatten a crease under the blue trim.')
  const braid = d.word(13,'blue braiding','The little one stands as tall as he can. Go once down the next frock.')
  const smooth = d.word(13,'smoothed out Wendy','Wendy spreads her skirt for the stroke. John sees what is coming.')
  const dash = d.word(13,'a dash','He ducks but not fast enough; one last short charge.')
  const hair = d.word(13,'John’s hair','Leave the boy with the forelock going the proper way.')

  const {s} = d
  const nana = animal(s,'nana')
  const bonnet = nana.root.children.filter(o=>/^(Gathered cambric|Petersham ties)/.test(o.name))
  const wendy = d.actor('wendySchool',5.94,-5.335,east)
  const john = d.actor('johnSchool',5.077,-5.22,east)
  const michael = d.actor('michaelSchool',3.78,-5.47,east)
  const mary = d.actor('mary',-.12,-6.439), george = d.actor('george',.621,-6.439)
  const minder = d.actor('nurse',-10,6.997)
  const maid = d.actor('maid',14.63,-11.92)
  const mistressOfHouse = d.actor('lady',-14,5.832)
  const coin = prop(s,'coin'), umbrellaStick = prop(s,'umbrella')
  const carriage = pram(s)
  const {cloth,stocking,leaf,bib} = nurseBag(s)
  d.guide(wendy)
  d.guide(nana.root,'Nana',true,1.144)
  const nursery = crossing([-.31,-5.37],[.28,-6.18],[.37,-6.94],[.26,-7.49])
  const pramOut = crossing([-10,7.4],[-10,6.196],[-10.92,5.349],[-12.342,5.31],[-14.58,5.34])
  const toWait = crossing([11.998,-5.012],[14.696,-5.232],[15.869,-5.808],
    [16,-6.845],[16,-8.95],[15.96,-10.38],[15.84,-11.29])
  const nudge = (p:number) => hold(p,behave,butt,butt+.002,line)
  const lie = (p:number) => ease(p,forms,floor)
  const hey = (p:number) => peak(p,gardens,peep,prams)
  const toss = (p:number) => ease(p,off,pinafore)
  const shape = (p:number) => peak(p,braid,smooth,dash)
  const exchange = (p:number) => peak(p,footer,sweater,umbrella)
  const seek = (p:number) => pace(ramp(p,lesson,rain),.239,.16)
  const trip = (p:number) => .342*pace(ramp(p,engaged,gardens))+.658*pace(ramp(p,hate,homes))
  // The recollections are cuts in time, not a dog sprinting through the
  // wall of the school to reach a pram across the square.
  d.block((p,t)=>{
    const past = p>=before && p<nurse, duties=p>=nurse && p<lesson, later=p>=visitors
    const back = p>=umbrella && !later, ordered = p>=lesson && !later
    const everyone = [wendy,john,michael]
    const cart = pramOut(trip(p))
    const bend = hey(p)
    for (const piece of bonnet) piece.visible=!past
    carriage.root.visible=past
    carriage.place(cart.x,cart.z,cart.yaw,cart.distance,.38+.53*bend)
    const pushing = point(carriage.root,0,0,-1.293)
    if (past) {
      minder.place(pushing.x,pushing.z,cart.yaw)
      minder.stride(cart.distance,hold(p,engaged,children,gardens-.01,gardens)+peak(p,hate,trail,homes))
      minder.watch(nana.jaw)
      minder.mood.grief=.355*ease(p,prams,hate)
      minder.mood.twist=.56*peak(p,gardens,prams,hate)
      maid.visible=false
      mistressOfHouse.place(-15.724,5.719,1.945)
      mistressOfHouse.watch(p<complain?nana.jaw:minder.pivot)
      mistressOfHouse.pose('argue',peak(p,homes,mistress,nurse))
      mary.route(p,[before,-8,5.05,-1.56],[gardens,-9.225,4.946,-1.474],[homes,-11.923,5.073,-1.52])
      george.route(p,[before,-7.223,5.612,-1.55],[gardens,-8.604,5.635,-1.53],[homes,-11.123,5.67,-1.49])
      mary.mood.smile=.381*ease(p,gardens,prams)
      george.mood.brow=.39*peak(p,prams,hate,trail)
    } else if (later) {
      maid.place(-1.332,-5.332,pi)
      minder.visible=false
      mistressOfHouse.route(p,[visitors,3.477,-5.303,-east],[friends,2.106,-5.321,-2.237],
        [smooth,1.793,-5.534,-2.284])
      mistressOfHouse.watch(mary)
      mary.place(-.48,-7.18,.38)
      george.visible=false
      maid.watch(michael)
    } else {
      const seated = ease(p,wait,forms)
      minder.place(16.56,-11.884-.55*seated,turn(-.85,-.231,seated))
      maid.place(14.996,-11.884-.55*seated,turn(.864,.357,seated))
      for (const [i,woman] of [minder,maid].entries()) {
        woman.pose('sit',seated)
        woman.watch(i===0?maid:minder)
        woman.mood.tilt=(i?-.13:.116)*ease(p,floor,snub)
        woman.mood.brow=.28*peak(p,forms,snub,contempt)
        woman.mood.twist=(i?1:-1)*.31*peak(p,floor,snub,visitors)
      }
      minder.pose('sitTalk',peak(p,forms,snub,contempt))
      mistressOfHouse.visible=p<before
      mistressOfHouse.route(p,[start,10.24,-5.69,-east],[neighbours,8.79,-5.79,-2.249],[poor,8.345,-5.796,-2.211])
      mistressOfHouse.watch(nana.jaw)
      mistressOfHouse.mood.tilt=.184*peak(p,just,neighbours,poor)
      mary.visible=george.visible=p<lesson
      mary.place(-.38,-6.775,.344)
      george.place(.465,-7.288,.092)
    }
    mary.watch(nana.jaw); george.watch(nana.root)
    set.door14(1)
    coin.visible=p>=neighbours&&p<dog
    for (const a of everyone) a.visible=!past

    const file=seek(p), path=toWait(pace(ramp(p,rain,forms)))
    const nudgeAt=nudge(p), thrown=peak(p,butt,line,footer)
    const watch = peak(p,nurseAt,just,neighbours)
    const glide = pace(ramp(p,start,school))
    const bark = peak(p,prams,hate,trail)+peak(p,homes,complain,mistress)
    const atDoor = nursery(peak(p,thorough,night,cry))
    const jumpUp = hold(p,thorough,night,night+.014,cry)
    const check = ease(p,throat,rhubarb)
    const last = ease(p,visitors,friends)
    let x:number, z:number, yaw:number, distance=0, speed=0, pitch=0
    if (past) {
      const hunt = pace(ramp(p,before,gardens))
      const inspect = point(carriage.root,.751,0,.126)
      const follow = point(carriage.root,.68,0,-.581)
      const followAt = ease(p,prams,hate), report=ease(p,trail,complain)
      const position = vec(-5.43,0,5.16).lerp(inspect.lerp(follow,followAt),hunt)
        .lerp(vec(-15.157,0,4.845),report)
      x=position.x; z=position.z
      yaw=turn(turn(-east,cart.yaw-east,ease(p,children,gardens)),cart.yaw,followAt)
      yaw=turn(yaw,-.542,report)
      distance=4.08*hunt+cart.distance
      speed=hold(p,before,engaged,children,gardens)+hold(p,prams,hate,homes,complain)
      pitch=.179*bend-.22*bark
    } else if (duties) {
      const checkChild = ease(p,cry,kennel)
      const j=peak(p,kennel,cough,remedy)
      x=mix(atDoor.x,.057,checkChild)+.69*j
      z=mix(atDoor.z,-5.585,checkChild)
      yaw=turn(atDoor.yaw,.082,1-peak(p,thorough,night,cry))
      yaw=turn(yaw,.877,j)
      pitch=.187*peak(p,nurse,thorough,night)-.31*check
      speed=peak(p,thorough,night,cry)+.47*j
      distance=atDoor.distance+j
    } else if (later) {
      const toWendy = ease(p,pinafore,braid), toJohn = ease(p,smooth,hair)
      x = -.14-.516*last+.687*toWendy+.743*toJohn
      z = -5.058-.152*last+.173*toss(p)-.167*toJohn
      yaw = turn(-.361,-pi,last)+.39*peak(p,off,pinafore,braid)
      distance=.512*last+.687*toWendy+.743*toJohn
      speed=peak(p,visitors,friends,off)+peak(p,pinafore,braid,smooth)+peak(p,smooth,dash,hair)
      pitch=.17*peak(p,friends,off,pinafore)+.41*shape(p)-.475*toJohn
    } else if (p>=rain) {
      x=path.x; z=path.z
      yaw=turn(path.yaw,1.43,lie(p))
      speed=path.weight
      distance=path.distance
      pitch=.13*peak(p,rain,stairs,wait)
    } else {
      const j = ordered ? 1.157+10.215*file : 4.371+2.144*glide
      const sort=hold(p,behave,butt,line,footer)
      x=j-.254*(1-sort)+.296*exchange(p)+.88*ease(p,umbrella,rain)
      z=-4.708-.039*sin(t*.63)+.629*sort-.304*ease(p,footer,umbrella)
      yaw=turn(east,pi,sort)+.31*watch
      distance=ordered ? 10.215*file : 2.144*glide
      speed=ordered ? hold(p,lesson,sedate,umbrella,rain):hold(p,start,squeak,row,school)
      pitch=.242*sort-.217*peak(p,sweater,umbrella,rain)
    }
    nana.root.position.set(x,s.heightAt(x,z),z)
    nana.root.rotation.y=yaw
    nana.sample({phase:t,stride:distance/.74,walk:speed,pitch,
      rear:.338*bend+.194*ease(p,dash,hair),tail:.61*peak(p,engaged,children,peep)+.235*speed,
      bite:.55*bark+.124*hold(p,sweater,umbrella,forms,floor)+.23*peak(p,friends,off,pinafore),
      turn:-.43*peak(p,nurseAt,just,neighbours)+.36*peak(p,homes,complain,mistress)
        +.32*peak(p,forms,snub,contempt)-.59*peak(p,snub,contempt,visitors),
      shake:.68*peak(p,rhubarb,germs,lesson),sleep:jumpUp+.83*lie(p)*(1-ease(p,contempt,visitors)),
      crouch:hold(p,night,night+.013,night+.033,cry)+.91*hold(p,forms,floor,contempt,visitors)})

    everyone.forEach((a,i)=>{
      if (later) a.place(.035+.701*(i===0?0:i===1?1:-1),-5.963,0)
      else if (duties) {
        a.place([-.996,.935,.061][i],-4.78,[2.674,-2.594,pi][i])
      } else if (!past) {
        const stray = i===1?nudgeAt:0
        const offset=(1-i)*.899
        const advance = ordered ? 1.157+10.215*file : 5.077+2.144*glide
        if (p<umbrella) {
          const j = i===2 ? .45*(1-ease(p,squeak,kept)) : 0
          a.place(advance+offset-j,-5.568+stray*.683+.158*(1-ease(p,kept,row))*i,
            east+.081*stray-(i===0?1.354*exchange(p):0))
          a.stride((ordered?10.215*file:2.144*glide)-j,
            ordered?hold(p,lesson,sedate,sweater,umbrella):hold(p,start,squeak,row,school))
        } else {
          const x = 1.157+10.215*seek(umbrella)+offset
          a.route(p,[umbrella,x,-5.568,east],[rain,11.948+offset*.8,-5.829,pi],
            [stairs,12.034+offset*.51,-7.734-offset,pi],[wait,12.054+offset*.61,-10.728-offset,pi])
        }
      }
      a.watch(nana.jaw)
    })
    wendy.watch(michael,peak(p,start,squeak,kept))
    wendy.watch(vec(12,3,-7),peak(p,kept,school,nurseAt))
    wendy.pose('reach',.63*peak(p,row,school,nurseAt))
    michael.mood.brow=.45*peak(p,start,squeak,kept)
    michael.mood.jaw=.29*peak(p,night,cry,kennel)
    michael.mood.tilt=.14*peak(p,nurse,thorough,night)-.123*peak(p,remedy,throat,rhubarb)
    john.mood.bend=.143*peak(p,kennel,cough,remedy)+.094*thrown
    john.mood.brow=-.3*thrown
    john.pose('brace',.37*thrown)
    john.pose('crouch',.563*ease(p,smooth,hair))
    wendy.mood.smile=.329*shape(p)
    wendy.mood.bend=.183*exchange(p)
    wendy.pose('embrace',.34*shape(p))
    if (back) wendy.watch(vec(12,.932,-13),1)
  })
  d.contact(p=>{
    for (const k of [-1,1])
      minder.hand(k>0?'left':'right',point(carriage.root,k*.198,.948,-.954),carriage.root.visible?1:0)
    coin.position.copy(mary.hand('right',mary.local(-.169,.949+.241*peak(p,neighbours,poor,dog),.213),
      hold(p,just,neighbours,poor,dog)))
    const jaw=point(nana.jaw)
    cloth.visible = p>=nurse && p<cry
    cloth.position.copy(jaw)
    stocking.visible = p>=remedy && p<lesson
    stocking.position.copy(jaw).lerp(michael.at('neck'),ease(p,remedy,throat))
    stocking.rotation.y=michael.yaw
    leaf.visible = p>=throat && p<lesson
    leaf.position.copy(jaw)
    leaf.rotation.set(-.337,0,1.126)
    john.hand('left',john.at('lips',0,0,.038),peak(p,kennel,cough,remedy),.862)
    john.hand('right',john.at('neck',0,-.081,.119),peak(p,line,footer,sweater),.47)

    const grip = hold(p,lesson,sedate,sweater,umbrella)
    const offer = wendy.local(-.251,1.139,.108).lerp(jaw,ease(p,footer,sweater))
    const crook = wendy.hand('right',offer,grip)
    const floor = lie(p)
    umbrellaStick.visible = p>=lesson&&p<visitors
    umbrellaStick.position.copy(p<sweater?crook:jaw)
      .lerp(vec(16.01,-.85,-10.904),floor)
    umbrellaStick.rotation.set(.03,.187,pi-mix(.32,1.526,ease(p,footer,sweater)),'YXZ')
    bib.visible = p>=visitors
    const removed = ease(p,pinafore,braid)
    const catchAt = maid.hand('right',vec(-1.063,.718,-5.768),hold(p,off,pinafore,braid,hair))
    bib.position.copy(michael.at('neck',0,-.145,.166)).lerp(jaw,toss(p)).lerp(catchAt,removed)
    bib.rotation.set(.14*shape(p),.11*toss(p),-.52*toss(p))
  })
}
