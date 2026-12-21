import { SkinnedMesh, Vector3 } from 'three'
import { ease, hold, peak, turn, vec, type Direction, type Performer } from '../direction'
import { withdraw } from './articles'
import { barrel, boys, east, glance, hands, muster, row, west, type Boys, type Hand, type Mark, type Watch } from './company'

const {sin}=Math
export const called = {
  ...row,johnIsland:[2.971,-.1],michaelIsland:[2.837,-.905],curly:[2.305,-1.523],
} as const
export const warders: Record<Hand,Mark> = {
  ...muster, sailor:[1.057,2.097], sailor2:[1.074,.874], noodler:[2.39,-.18],
  cookson:[2.247,-.807], mullins:[2.12,-2.124],
}

/** Find the underside of the closed fingers, not the centre of the
 * invisible grip ball. The high-detail stream can arrive mid-stroke. */
function fist(john:Performer) {
  const skin=john.part('Face') as SkinnedMesh
  const {position,skinIndex}=skin.geometry.attributes
  const bones=skin.skeleton.bones.map(b=>/^f[1-5][1-3]R$/.test(b.name))
  john.pivot.updateMatrixWorld(true)
  const v=new Vector3()
  let under=Infinity
  for(let i=0;i<position.count;i++) if (bones[skinIndex.getX(i)]) {
    skin.getVertexPosition(i,v).applyMatrix4(skin.matrixWorld)
    under=Math.min(under,v.y)
  }
  return under
}

export function refusal(d:Direction,{crew,hook}:Watch,lads:Boys,wendy:Performer) {
  const {johnIsland:john,michaelIsland:michael,curly,twin1}=lads
  d.s.view(2.318,3.571,3.36,-.054,1.187)
  d.follow(hook,john)
  d.cue(39,'Cut the first twin off halfway through Nibs’s name.')
  const stow=d.word(39,'Stow','The left hand sweeps the air clean of excuses.')
  const drag=d.word(39,'dragged back','Two warders draw the three spokesmen back by their sleeves.')
  const choose=d.word(39,'You, boy','An abruptly smaller voice. Turn one palm up under John’s nose.')
  const pluck=d.word(39,'pluck','John takes the first step out before he quite means to.')
  const prep=d.cue(40,'He adds up an imaginary column in the air and forgets to carry the one.')
  const maths=d.word(40,'maths. prep.','The forefinger loses its place entirely.')
  const pick=d.word(40,'picking him out','Both hands come up: me? The chain checks them.')
  const offer=d.cue(41,'John sidles nearer the cask, trying the name out on his tongue.')
  const jack=d.word(41,'Red-handed Jack','Turn one hand over in the lantern light to test the colour.')
  const agree=d.cue(42,'A gentlemanly bow from Hook, but the iron remains on view.')
  const join=d.word(42,'join','Extend the living hand. He almost has the boy.')
  const brother=d.cue(43,'Turn to Michael. The iron and the proffered hand have lost John’s attention.')
  const demand=d.cue(44,'The smaller brother comes out of the line to bargain on equal terms.')
  const joe=d.cue(45,'Try the humorous little fellow for size; Hook traces a great beard under his own chin.')
  const awe=d.cue(46,'Michael raises the heel of his hand to his still perfectly smooth chin.')
  const decide=d.word(46,'John wanted him','The brothers simultaneously push the choice back at one another.')
  const king=d.cue(47,'John squares his feet to the cask and puts a condition on the bargain.')
  const teeth=d.cue(48,'All the invitation goes out of Hook’s voice and out of his smile.')
  const swear=d.word(48,'swear','One raised hand demands an oath.')
  const down=d.word(48,'Down with the King','A slow negative shake. Both children draw their hands away.')
  d.cue(49,'John looks at the boards underfoot, weighing the cost of his answer.')
  const shine=d.word(49,'shone out','He lifts his eyes; the chain comes taut in front of him.')
  const no=d.cue(50,'Hand up, then a stroke to the near edge of the barrel.')
  const bang=d.word(50,'banging','Right knuckles meet the coopered head. A jump of the shoulders opposite.')
  const answer=d.cue(51,'Michael advances a palm, without waiting to hear what the captain thinks.')
  const curlyAt=d.cue(52,'Curly darts half out of line. The crew start at the thin high voice.')
  const cry=d.word(52,'Britannia','The last of the three guards closes. Hook bears down on the cask.')
  const hit=d.phase(bang)

  d.block((p,t)=>{
    withdraw(lads,p,drag-.09,choose)
    const rebuke=hold(p,39,stow+.053,drag,choose)
    const bargain=hold(p,drag,choose,king,teeth)
    const beard=peak(p,demand,joe+.49,awe)
    const anger=ease(p,king,teeth)
    const recoil=peak(t,hit,hit+.187,hit+.731)
    hook.place(4.18,-.1,turn(west,-1.926,hold(p,brother,demand,awe,decide)))
    hook.mood.bend=.18*rebuke+.164*bargain+.213*peak(p,jack,agree,join)
      +.175*anger-.284*recoil
    hook.mood.smile=.33*bargain+.122*beard-.22*anger
    hook.mood.tilt=.119*beard-.117*peak(p,drag,pluck,offer)+.089*peak(p,answer,curlyAt,53)
    hook.mood.brow=-.74*rebuke+.244*bargain-.63*anger+.89*recoil
    hook.mood.lids=.073+.183*bargain+.31*hold(p,swear,down,shine,no)
    hook.mood.flush=.093+.65*rebuke+.43*anger+.421*ease(p,bang,answer)
    hook.mood.pupil=2.94-.383*anger-.44*recoil
    hook.mood.nod=.13*peak(p,jack,agree,join)-.112*recoil
    hook.mood.shake=.054*Math.sin(t*9.38)*peak(p,swear,down,49.37)
    hook.watch(twin1,1-ease(p,drag,choose))
    const small=hold(p,brother,demand,awe,king)+peak(p,answer-.17,answer+.38,curlyAt)
    hook.watch(michael,small)
    hook.watch(curly,ease(p,answer+.59,curlyAt))
    hook.watch(john,ease(p,drag,choose)*(1-small)*(1-ease(p,answer+.59,curlyAt)))
    john.route(p,[39,...row.johnIsland,east],[pluck,...row.johnIsland,east],
      [prep,2.071,-.27,east],[maths,2.317,-.191,east],[pick,2.4,-.182,east],
      [jack,2.804,-.154,east],[join,2.839,-.152,east],
      [brother,2.83,-.081,3.364],[awe,2.805,-.141,3.007],[decide,2.818,-.186,2.822],
      [king,...called.johnIsland,east])
    michael.route(p,[join,...row.michaelIsland,east],[brother,1.858,-.904,1.154],
      [demand,2.156,-.919,1.141],[joe,...called.michaelIsland,1.052],
      [awe,...called.michaelIsland,.164],[decide,...called.michaelIsland,.178],
      [king,...called.michaelIsland,1.031])
    curly.route(p,[answer,...row.curly,east],[curlyAt,2.025,-1.511,1.032],[cry,...called.curly,1.038])
    const arithmetic=hold(p,prep,maths-.068,maths,pick)
    const blush=peak(p,offer,jack,agree)
    const pitch=hold(p,brother,demand,decide,king)
    const resolve=hold(p,down,shine,answer,curlyAt)
    const blow=peak(t,hit-.256,hit,hit+.49)
    john.mood.bend=.125*arithmetic+.089*blush+.271*blow
    john.mood.tilt=-.147*peak(p,maths,pick,offer)+.121*pitch
    john.mood.grief=.31*(1-ease(p,choose,pick))+.48*peak(p,swear,down,shine)
    john.mood.brow=.46*peak(p,maths,pick,jack)+.135*pitch-.443*resolve
    john.mood.smile=.13*blush+.232*peak(p,agree,join,demand)-.086*resolve
    john.mood.nod=.13*blush+.278*peak(p,down,49.134,shine)-.097*resolve
    john.mood.flush=.51*blush+.69*blow
    const low=peak(p,down,49.134,shine)
    john.watch(michael,pitch)
    john.watch(barrel,low+arithmetic)
    john.watch(hook,1-Math.max(pitch,low,arithmetic))
    michael.mood.smile=.347*peak(p,joe,awe,king)
    michael.mood.brow=.48*peak(p,demand,joe,decide)-.31*ease(p,no,answer)
    michael.mood.jaw=.278*peak(p,joe,awe,decide)
    michael.mood.nod=-.211*peak(p,joe,awe,decide)+.147*peak(p,answer,answer+.42,curlyAt)
    michael.mood.grief=.28*peak(p,teeth,down,shine)
    const counsel=hold(p,join,brother,brother+.649,demand)+hold(p,joe,awe,decide,king)+peak(p,no,bang,answer)
    glance(michael,hook,john,counsel)
    curly.mood.bend=.113*ease(p,answer,cry)
    curly.mood.nod=-.116*peak(p,answer,cry,53)
    curly.mood.flush=.43*ease(p,answer,cry)
    glance(curly,john,hook,ease(p,bang,curlyAt))
    for (const [i,name] of boys.entries()) {
      const boy=lads[name]
      if(boy===john||boy===michael||boy===curly) continue
      const silence=peak(p,stow,drag+.039,choose+.19)
      boy.mood.bend+=.187*silence
      boy.mood.lids=.78*silence
      boy.mood.grief=.19+.36*silence
      boy.mood.brow=.328*recoil+.22*peak(p,joe,awe,decide)
      boy.mood.tilt=.08*sin(i*2.23)*pitch
      boy.mood.nod=-.1*peak(p,answer,curlyAt,53)
      boy.watch(hook,1-ease(p,drag,pluck))
      boy.watch(john,ease(p,drag,pluck)*(1-small))
      boy.watch(michael,small)
    }
    for(const [i,name] of hands.entries()) {
      const man=crew[name]
      const close=ease(p,answer-.423+i*.012,cry+.213)
      if(name==='sailor'||name==='sailor2') {
        const first=name==='sailor'
        man.route(p,[39,...muster[name],east],[drag-.064,first?1.68:1.739,first?2.235:.669,east],
          [choose,...warders[name],east])
      } else if(name==='noodler'||name==='cookson'||name==='mullins') {
        const mid:Mark=name==='noodler'?[1.52,-.354]:name==='cookson'?[1.46,-.849]:[2.682,-2.126]
        man.route(p,[king,...muster[name],east],[shine,...mid,east],[52.916,...warders[name],name==='mullins'?.294:east])
      }
      man.mood.bend=.126*close
      man.mood.lean=.104*sin(i)*recoil
      man.mood.smile=.206*bargain-.142*close
      man.mood.brow=-.447*close
      man.watch(michael,small)
      man.watch(john,(1-small)*(1-close))
      man.watch(curly,close)
    }
    wendy.watch(vec(-3.82,.54,-3.52))
    wendy.mood.brow=.454*recoil
  })
  d.contact((p,t)=>{
    const pull=hold(p,drag-.119,drag-.064,drag+.061,choose)
    crew.sailor.hand('right',lads.tootles.at('armL',.041,0,0),pull,.89)
    crew.sailor2.hand('left',lads.twin1.at('armL',.01,0,-.031),pull,.87)
    crew.sailor2.hand('right',lads.slightly.at('elbowR'),pull,.86)
    hook.hand('left',hook.local(.44-.72*ease(p,stow,drag),1.264,.425),hold(p,39,stow+.048,drag,choose),.126)
    hook.hand('left',hook.local(.09,1.162,.537),hold(p,drag,choose,pluck,prep),.87,.028)
    hook.hand('left',hook.local(.114,1.044,.512),peak(p,agree,join,brother),.29,.21,vec(0,1,0))
    const beard=hold(p,demand+.56,joe,joe+.82,awe)
    hook.hand('left',hook.at('lips',.076,-.036-.198*ease(p,joe,awe),.067),beard,.36)
    hook.hand('left',hook.local(.137,1.59,.401),hold(p,teeth,swear,down,49.09),.14,.059)
    const count=hold(p,prep,maths-.18,maths,pick)
    john.hand('right',john.local(-.136+.099*sin(5*t),1.246-.29*ease(p,prep,maths),.342),count,.98,.046)
    const red=peak(p,offer,jack,agree)
    john.hand('right',john.local(-.203,1.241,.36),red,.116,.014,vec(0,1,0))
    const fascinate=hold(p,joe,awe,46.31,decide)
    michael.hand('left',michael.at('lips',.018,-.04,.049),fascinate,.32)
    const out=peak(p,awe,decide,king)
    john.hand('left',john.local(.162,1.062,.437),out,.136)
    michael.hand('right',michael.local(-.197,1.127,.42),out,.13)
    michael.hand('right',michael.local(-.146,1.369,.326),peak(p,bang,answer,curlyAt),.12)
    curly.hand('right',curly.local(-.21,1.468,.382),peak(p,answer+.56,cry+.197,53.2),1)
    // The stroke lands on “banging”, not on the beginning of the line.
    const weight=hold(p,shine,no+.094,50.786,answer+.047)
    if(weight>0) {
      const flight=hold(t,hit-1.736,hit-.291,hit-.218,hit)
      const rebound=.066*peak(t,hit,hit+.104,hit+.279)
      const hand=vec(3.344-.186*flight,.854+.26*flight+rebound,-.041)
      const solve=()=>john.hand('right',hand,weight,1.23,1.16,vec(0,-.77,.63))
      solve()
      if(weight===1 && flight<.38) {
        for(let i=0;i<2;i++) {
          hand.y+=.821+.26*flight+rebound-fist(john)
          solve()
        }
      }
    }
  })
}
