import { Euler, Group, Quaternion } from 'three'
import { ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { axis, PI, sin, wear } from './air'

// One object, two different holds. The front is a level welt, the back
// curls 9.91 mm down (see the actual Sunday block in props/millinery).
const front=vec(0,0,.142), rear=vec(0,-.00991,-.142)
export function topper(d:Direction) {
  const hat=prop(d.s,'topper')
  const welt=new Group()
  welt.name='Wendy’s hold · back welt'
  welt.position.copy(rear)
  hat.add(welt)
  return hat
}

// Invert the hat about the grip, not the other way round. A hanging
// crown keeps much of its own vertical even when the carrier rolls.
function bowl(t:number,swing:number) {
  return new Quaternion().setFromEuler(new Euler(
    PI+.068*sin(2.73*t)+.23*swing,PI*.5+.094*sin(1.9*t),.073*sin(2.1*t)+.19*swing,'YXZ'))
}

// Fold above the opening, then descend along its tilted axis. On the
// way out, wait to spread the wings until the tips clear the welt.
export const tucked=(aboard:number)=>ease(aboard,0,.39)

function seat(hat:Group,tink:Performer,aboard:number) {
  if (aboard<=0) return
  const fold=tucked(aboard)
  // Sit *in* the crown, not on an imaginary chair inside it. The
  // ordinary seated pose leaves both shoes 29 mm through the felt.
  // Fold the legs up, and bow forward to give the resting wings room.
  for (const k of ['L','R']) {
    tink.part('thigh'+k).rotateX(-1.16*fold)
    tink.part('calf'+k).rotateX(.84*fold)
  }
  tink.part('waist').rotateX(.43*fold)
  tink.part('chest').rotateX(.12*fold)
  const q=hat.quaternion.clone().multiply(new Quaternion().setFromAxisAngle(vec(1,0,0),PI))
  tink.pivot.quaternion.slerp(q,fold)
  const aim=point(hat,0,mix(-.116,.143,ease(aboard,.37,1)),-.019)
  tink.pivot.position.addScaledVector(aim.sub(tink.at('hips')),fold)
  for (const k of ['L','R']) {
    const left=k==='L'
    tink.hand(left ? 'left' : 'right',tink.at('calf'+k,left ? .031 : -.031,.019,.038),fold,.53)
  }
}

function wrist(wendy:Performer,rock:number) {
  return wendy.at('armR').add(axis(wendy,-.117,-.182+.08*rock,.202))
}

/** Wendy never lets go in IV, even when the pressure wave inverts her.
 * Resolve from her wrist first, then place the passenger in that frame. */
export function carry(hat:Group,t:number,wendy:Performer,tink:Performer,aboard:number,rock=0,slip=0) {
  hat.quaternion.copy(bowl(t,wendy.mood.swing+rock))
  hat.rotateX(-.86*slip)
  const grip=wendy.hand('right',wrist(wendy,rock),1,.76-.51*slip,.68-.5*slip,vec(0,-1,0))
  hat.position.copy(grip).sub(rear.clone().applyQuaternion(hat.quaternion))
  hat.visible=wendy.visible
  seat(hat,tink,aboard)
}

export function transfer(d:Direction,john:Performer,wendy:Performer,tink:Performer,
  idea:number,grab:number,agree:number,accept:number,hide:number,take:number) {
  const hat=topper(d)
  // The reported knock precedes the transfer in story time. At the
  // later spoken explanation John will rub the very knee it struck.
  const knock=d.phase(take)-.98
  d.contact((p,t)=>{
    wear(hat,john,t)
    if (p<=idea) return
    const lift=d.u(p,grab,agree)
    const invert=d.u(p,agree,accept)
    const bang=peak(t,knock-.53,knock,knock+.37)
    const together=hold(t,knock+.05,d.phase(take)-.2,d.phase(take)+.27,d.phase(take)+1.15)
    const j=hold(t,d.phase(idea),d.phase(grab),d.phase(take)+.27,d.phase(take)+.69)
    const w=ease(t,knock+.14,d.phase(take))
    const yieldHat=ease(t,d.phase(take),d.phase(take)+.24)
    const aboard=d.u(p,accept,hide)
    const q=bowl(t,john.mood.swing+bang*.22).slerp(bowl(t,wendy.mood.swing),yieldHat)
    const hand=point(hat,0,0,.142)
    const liftTo=john.at('armL').add(axis(john,.064,.288,.169))
    hand.lerp(liftTo,lift)
    hand.y+=.069*sin(lift*PI)
    // Turn a half revolution away from the nose, with the opening up.
    hat.rotateX(-.46*lift)
    hat.quaternion.slerp(q,invert)
    const collar=vec(0,1,0).applyQuaternion(hat.quaternion)
    const near=front.clone().applyQuaternion(hat.quaternion)
    const far=rear.clone().applyQuaternion(hat.quaternion)
    const one=john.at('armL'), other=wendy.at('armR')
    const centre=one.clone().add(axis(john,.202,-.139,.21))
    // Raise the knee on a single upstroke. Aim the *outside* of the
    // crown at the moving knee, accounting for the sway of the hat.
    john.part('thighL').rotateX(-.99*bang)
    john.part('calfL').rotateX(.73*bang)
    const knee=john.at('calfL').add(vec(.027,.043,.035))
    centre.lerp(knee.addScaledVector(collar,-.17),bang)
    centre.lerp(one.lerp(other,.5).add(vec(0,-.122,.194)),together)
    const left=john.hand('left',hand.lerp(centre.clone().add(near),invert),j,
      .72,.63,collar)
    const right=wendy.hand('right',wrist(wendy,0).lerp(centre.clone().add(far),together),
      w,.78,.69,vec(0,-1,0))
    if (p>=grab) hat.position.copy(left.sub(near)).lerp(right.sub(far),yieldHat)
    seat(hat,tink,aboard)
  })
}
