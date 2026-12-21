import type { Group } from 'three'
import type { Stage } from '../../world/stage'
import type { Beat, Visit } from './story'
import { arms } from './curios/arms'
import { balance } from './curios/balance'
import { draught } from './curios/draught'
import { echo } from './curios/echo'
import { handshake } from './curios/handshake'
import { lock } from './curios/lock'
import { midnight } from './curios/midnight'
import { sign } from './curios/sign'
import { stairs } from './curios/stairs'

type Movement = [title:string, joke:string, seconds:number, build:(root:Group)=>(angle:number)=>void]
const cabinet = {
  vow: ['A Light Remark', 'One featherweight insult outweighs a thousand injuries. On the family scales, at least.', 5.4, balance],
  carnival: ['Excessive Warmth', 'The key that ends the handshake was lost three carnivals ago.', 1.7, handshake],
  descent: ['Standing Orders', 'Not a servant stirred. Their shoes went to the ball without them.', 7.2, stairs],
  nitre: ['A Mere Nothing', 'The bottle has caught the cough. Five fits of three, and hardly a draught left.', 10, draught],
  arms: ['The Rebuttal', 'The foot claims impunity. The serpent raises two points.', 4.6, arms],
  sign: ['Proper Credentials', 'Ask him for the secret of the lodge and he’ll tell you what holds the bricks together.', 6.4, sign],
  trap: ['A Polite Refusal', 'Only the key accepts the invitation to go back.', 9.2, lock],
  wall: ['An Ambitious Echo', 'One tap on the seventh course earns two in reply.', 4.8, echo],
  midnight: ['A Silent Movement', 'After one little chime, the maker guarantees fifty years of silence.', 11, midnight],
} satisfies Record<Beat,Movement>

export function curio(s:Stage,root:Group,v:Visit):{title:string,joke:string} {
  const [title,joke,period,build]=cabinet[v.beat]
  root.name=title
  root.scale.setScalar(.001)
  const perform=build(root)
  perform(0)
  s.ticks.push(seconds=>perform(2*Math.PI*((seconds%period)/period)))
  return {title,joke}
}
