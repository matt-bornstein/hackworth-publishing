import { ease, hold, peak, vec, type Direction } from '../direction'
import { spectacles } from './cards'
import { barrel, east, glance, pi, west, type Watch } from './company'

const { sin, cos } = Math

/** It is his hand, beating on the cask, that provides the schoolroom
 * knock. The left fingers keep giving him the answer he doesn't want. */
export function form(d:Direction,{hook,crew}:Watch) {
  d.s.view(2.03,4.316,.86,1.94,1.405)
  d.guide(hook)
  d.guide(hook,'The schoolroom tap',true,1.67)
  d.cue(4,'Out between the sleeping men, turning one palm up to weigh his victory.')
  const triumph=d.word(4,'triumph','Look for Peter. The hand comes up empty.')
  const below=d.word(4,'in the brig','Heel towards the hold. No answering face.')
  const board=d.word(4,'walk the plank','Measure the distance from hatch to plank with a slow turn.')
  const boast=d.word(4,'winds of his success','The chest starts to rise, as if to strut.')
  const shamed=d.cue(5,'Instead, the lift runs down through the knees and out of his boots.')
  const dejected=d.word(5,'profoundly dejected','His head comes to a stop well after the heels.')
  const night=d.cue(6,'One involuntary glance back at the watch.')
  const alone=d.word(6,'terribly alone','Clear of the last shoulder, draw both arms in.')
  const dogs=d.word(6,'his dogs','A look to starboard, then down his nose at the men on the rail.')
  d.cue(7,'A change of carriage; what would happen if his name were heard?')
  const school=d.word(7,'public school','Smooth the edge of the waistcoat, as though back under inspection.')
  const coat=d.word(7,'same dress','Pick an imaginary fault from the sleeve with the tips of the left fingers.')
  const slouch=d.word(7,'distinguished slouch','Heel first, the shoulders follow reluctantly; one boot turns out.')
  const code=d.word(7,'passion for good form','The left shoulder comes square to the cask.')
  const oath=d.cue(8,'One small, very certain nod. The fingers make a fist.')
  const stir=d.cue(9,'A creak. Fingers on the barrel, listening sideways to the dark.')
  const knock=d.word(9,'tap-tap-tap','Three sharp raps. Look up as if a second hand had struck them.')
  const question=d.word(9,'Have you','Avoid the answering look that no one is giving him.')
  const fame=d.cue(10,'A sweep up from the cask, a catch at a glittering bauble, bring it to the chest.')
  const mine=d.word(10,'mine','Feel its weight. He has to open his hand again.')
  const reply=d.cue(11,'The question bends him back over the barrel.')
  const echo=d.word(11,'tap-tap','Two clipped echoes under the same knuckles.')
  const only=d.cue(12,'Count two large reputations, one on either arm.')
  const flint=d.word(12,'Flint','The claw vouches for the second name.')
  const house=d.cue(13,'What house? As if the question had held him up by the collar.')
  const thought=d.cue(14,'Turn from the cask; the argument pursues him.')
  const bad=d.word(14,'bad form','The fingers come apart one at a time.')
  const inside=d.cue(15,'His free hand grips the doublet above the heart.')
  const claw=d.word(15,'claw within','Fold towards his own hand; stare at the other one.')
  const trickle=d.word(15,'perspiration','A first glint at the temple. The eyes screw up.')
  const mark=d.word(15,'streaked','Dark stripes bleed down the two lapels.')
  const sleeve=d.word(15,'sleeve','Swipe across the left cheek, squinting against the cuff.')
  const again=d.word(15,'damming','Again in the other direction. Another bead starts at the temple.')
  d.cue(16,'Both shoulders let go. The captain is quite still, but the trickle continues.')

  const rap=(p:number)=>{
    const t=d.phase(p)
    const fall=(u:number)=>peak(t,u-.138,u,u+.133)
    const at=d.phase(knock), response=d.phase(echo)
    return fall(at)+fall(at+.25)+fall(at+.52)+fall(response)+fall(response+.274)
  }
  const reach=(p:number)=>hold(p,stir,knock-.04,question,fame+.11)+hold(p,reply,echo-.11,echo+.17,only)
  d.block((p,t)=>{
    hook.route(p,[4,0,2.219,.531],[triumph,.97,2.612,.877],[below,1.229,2.811,-2.38],
      [board,1.714,2.838,1.54],[boast,2.32,2.214,2.74],[shamed,2.603,1.476,pi],
      [dejected,2.474,.819,-2.72],[night,2.474,.819,2.57],
      [alone,2.582,-1.36,2.58],[dogs,3.374,-2.09,1.24],
      [7,4.655,-1.173,.69],[school,4.759,.302,.078],
      [coat,4.107,1.38,-1.13],[slouch,2.718,1.228,-2.189],
      [code,3.513,.577,pi],[oath,3.57,.493,pi],[stir,3.671,.404,pi],
      [flint,3.671,.404,pi],[house,3.606,.562,-2.19],
      [thought,3.03,.823,-1.05],[bad,2.483,1.15,-1.22],
      [inside,2,1.286,west],[claw,1.886,1.224,-1.717],
      [mark,1.744,1.167,-1.915],[16.95,1.608,1.213,-1.182])
    const success=peak(p,board,boast,5.217), pomp=hold(p,school,coat,slouch,code)
    const hammered=reach(p), pain=hold(p,bad,claw,15.93,17)
    const sting=peak(p,trickle,sleeve,again)+.61*peak(p,again-.025,again+.023,16)
    const stand=hold(p,fame,mine,10.77,reply+.15)
    hook.pose('brace',.52*hammered)
    hook.mood.bend=.084+.09*peak(p,shamed,dejected,night)+.147*peak(p,coat,slouch,code)
      +.41*hammered+.066*rap(p)+.32*pain-.139*stand
    hook.mood.lean=.057*pomp-.084*peak(p,mine,reply,echo)+.082*pain*sin(1.7*t)
    hook.mood.tilt=.11*peak(p,night,dogs,school)-.14*peak(p,stir,knock,question)+.165*sting
    hook.mood.nod=.122*peak(p,shamed,dejected,alone)-.054*pomp+.193*peak(p,7.99,8.138,8.39)
      +.064*rap(p)-.178*peak(p,house,13.55,thought)+.109*sting
    hook.mood.jaw=.14*peak(p,knock,question,fame)
    hook.mood.brow=.11*success+.48*peak(p,stir,question,fame)-.376*peak(p,only,flint,house)
      +.52*peak(p,house,13.6,14.1)-.38*pain
    hook.mood.smile=-.067+.123*success+.054*pomp+.174*stand
    hook.mood.grief=.421*hold(p,boast,dejected,dogs,school)+.161*hammered+.62*pain+.57*ease(p,15.88,16.96)
    hook.mood.flush=.08+stand*.37+.28*peak(p,inside,claw,mark)
    hook.mood.lids=.08+.277*peak(p,shamed,dejected,night)+.563*sting
    hook.mood.pupil=2.76+.48*pain-.43*peak(p,only,flint,house)
    const plank=hold(p,below,board,boast,shamed)
    hook.watch(vec(-3.82,-.61,-4),peak(p,triumph,below,board))
    hook.watch(vec(4.82,.14,2.7),plank)
    hook.watch(crew.starkey,peak(p,alone,dogs,7.143))
    hook.watch(hook.local(-.265,1.147,.197),pomp)
    hook.watch(barrel,hammered)
    hook.watch(vec(3.7,2.411,-4),stand)
    hook.watch(hook.local(-.34,1.012,.37),peak(p,inside,claw,trickle))
  })
  d.contact(p=>{
    const palms=peak(p,4,triumph,below)
    hook.hand('left',hook.local(.262,1.187,.46),palms,.037,-.093,vec(0,1,0))
    const neat=peak(p,7.146,school,7.52), pluck=peak(p,7.51,coat,slouch)
    hook.hand('left',hook.local(.07,1.32-.14*neat,.201),neat,.21,.025)
    hook.hand('left',hook.at('elbowR',.051,.014,.04),pluck,.46,.139)
    hook.hand('left',hook.local(.261,1.224,.281),peak(p,code,oath,stir),1.16)
    const tap=rap(p)
    hook.hand('left',vec(3.51,.949-.097*tap,.081),reach(p),.958,.833,vec(0,-1,0))
    const grip=hold(p,fame,mine,10.772,reply+.041)
    hook.hand('left',hook.local(.269-.232*grip,1.382+.196*peak(p,fame,10.31,mine),.469-.227*grip),
      hold(p,fame-.069,10.286,mine,reply+.058),.098+.892*grip)
    hook.hand('left',hook.local(.334,1.388,.353),peak(p,only,12.26,flint),.86,.048)
    hook.hand('right',hook.local(-.341,1.371,.359),peak(p,12.343,flint,house+.17))
    const heart=hold(p,bad,inside,claw,mark)
    hook.hand('left',hook.at('chest',-.071,.008,.155),heart,1.04-.82*ease(p,claw,mark))
    hook.hand('right',hook.local(-.313,.954,.347),peak(p,14.6,claw,16.813))
  })
}

export function envy(d:Direction,{hook,crew:{smee}}:Watch) {
  d.s.view(-4.511,4.109,-1.678,1.996,1.217)
  d.follow(hook,smee)
  d.cue(17,'Look over the side, listening for an oath that seems to have come aboard by itself.')
  const oath=d.word(17,'terrible oath','Recoil from the empty boarding ladder.')
  const speech=d.word(17,'dying speech','Test the first word with his lips, hand to breast.')
  const less=d.cue(18,'Give the speech to the vacant space where his enemy ought to be.')
  const name=d.word(18,'third person','His palm indicates a man standing just outside his own coat.')
  const love=d.cue(19,'A second hand would be useful here. The right iron opens on nothing.')
  const whir=d.cue(20,'The noise returns to his attention. He looks over the bo’sun’s shoulder.')
  const stare=d.word(20,'staring at Smee','Approach obliquely, as though the sewing called for inspection.')
  const hem=d.word(20,'hemming placidly','A private rehearsal of the words. The bo’sun inclines his head, in time with the seam.')
  const fear=d.cue(21,'His picture of the hold: Michael and Curly appear at the stool, quite unafraid.')
  const words=d.word(21,'horrid things','Curly affects a shrinking bow, then comes closer still.')
  const palm=d.word(21,'palm','Remember the mild open palm, not the menacing fist Smee imagines he has.')
  const cling=d.word(21,'clung','Instead of running away, Curly catches hold of the coat.')
  const tryOn=d.word(21,'tried on','Michael sets the enormous rims over his own nose.')
  const tell=d.cue(22,'Hold gone. Hook almost taps Smee on the shoulder with his living hand.')
  const brutal=d.word(22,'brutal','Stop; he could not be so brutal even to an enemy.')
  const hunt=d.word(22,'sleuth-hound','A slow investigation of the soles of Smee’s shoes, the seat and finally the face.')
  const answer=d.word(22,'terrible answer','He is staggered. Now inspect the right hand.')
  const best=d.cue(23,'An inclination of the head almost amounting to a bow.')
  const prove=d.cue(24,'He counts the terms of proof on his fingers.')
  const pop=d.word(24,'Pop','The schoolboy grimace changes to something else; plant the heels beside Smee.')
  const michael=d.actor('michaelIsland',-4.18,2.13,east)
  const curly=d.actor('curly',-3.62,1.85,0)
  const glasses=spectacles(smee,michael)
  d.block((p,t)=>{
    hook.route(p,[17,1.608,1.213,-1.182],[oath,1.831,.741,[5.65,-1.65]],
      [speech,1.237,.772,2],[less,.855,.781,1.796],[name,.119,1.258,.713],
      [love,-.154,1.472,.118],[whir,-.214,1.655,-.471],[stare,-1.565,2.103,-1.071],
      [hem,-2.015,2.298,-1.158],[fear,-2.184,2.192,-1.478],[tell,-2.541,2.638,west],
      [brutal,-2.613,2.645,west],[hunt,-2.406,1.965,-1.049],
      [answer,-2.838,2.041,-.691],[best,-2.568,2.168,-.923],
      [prove,-2.573,2.377,-1.047],[pop,-2.629,2.785,west])
    const unease=hold(p,17,oath,less,love)
    const lament=peak(p,less,love,whir+.337)
    const reason=peak(p,whir,hem,21.072)
    const surprise=peak(p,hunt,answer,best+.314)
    const measure=peak(p,tell,brutal,hunt)
    hook.mood.bend=.106+.142*lament+.232*measure+.318*peak(p,brutal,hunt,answer)
      -.19*surprise+.183*peak(p,best,23.398,prove)
    hook.mood.tilt=.114*unease+.121*reason-.142*surprise
    hook.mood.jaw=.043*unease+.086*reason*(.54+.46*sin(13*t))+.237*surprise
    hook.mood.brow=.381*lament+.45*surprise-.561*ease(p,prove,pop)
    hook.mood.lids=.178+.127*reason-.115*surprise+.35*peak(p,prove,24.341,pop)
    hook.mood.grief=.338+.512*lament-.29*ease(p,hem,tell)
    hook.mood.tears=.17+.439*lament
    hook.mood.flush=.062+.341*surprise+.531*ease(p,prove,pop)
    hook.mood.pupil=3.22-.87*ease(p,prove,pop)
    hook.watch(vec(5.98,1.315,-1.65),hold(p,17,oath,less,name))
    const memory=hold(p,fear,fear+.12,tryOn,22.08)
    const shoes=peak(p,brutal,hunt,answer)
    hook.watch(vec(-3.355,.073,3.065),shoes)
    hook.watch(smee,ease(p,love,stare)*(1-shoes)*(1-memory))
    hook.watch(michael,memory)
    michael.visible=curly.visible=p>=fear && p<22.067
    michael.route(p,[fear,-4.86,1.517,.49],[words,-4.361,2.066,.794],[cling,-3.982,2.327,1.009],
      [tryOn,-4.106,2.16,1.647],[22.067,-4.246,1.802,1.98])
    curly.route(p,[fear,-4.237,1.024,.748],[words,-3.711,1.836,.117],
      [palm,-3.778,1.728,.297],[cling,-3.497,2.263,.119],[22.067,-3.571,2.07,-.457])
    michael.watch(smee)
    michael.mood.smile=.24+.37*ease(p,palm,tryOn)
    michael.mood.brow=.419*peak(p,cling,tryOn,22)
    curly.pose('brace',peak(p,words,palm,cling))
    curly.mood.bend=.29*peak(p,palm,cling,22)
    curly.mood.smile=.43+.13*peak(p,cling,tryOn,22)
    glance(curly,smee,michael,ease(p,cling,tryOn))
  })
  d.contact(p=>{
    const loss=hold(p,speech,less,love,whir)
    hook.hand('left',hook.local(.066+.26*ease(p,less,name),1.346,.194+.184*ease(p,less,name)),loss,.132)
    hook.hand('right',hook.local(-.328,1.117,.384),peak(p,name,love,whir))
    const claw=peak(p,words,palm,cling)
    smee.hand('left',smee.local(.295,1.061,.248),claw,.017,.015,vec(0,0,1))
    const wanted=hold(p,21.86,tell+.053,brutal-.061,brutal)
    hook.hand('left',smee.at('armL',.148,.038,.05),wanted,.17,.019)
    hook.hand('left',hook.local(.15,1.34,.312),hold(p,best,prove,24.74,pop),
      .6+.33*cos(13*p),.13+.217*ease(p,prove,pop))
    const touch=hold(p,palm,cling,21.957,22.06)
    curly.hand('left',smee.at('waist',.103,.038,-.144),touch,.62)
    curly.hand('right',smee.at('waist',-.148,.079,-.132),touch,.64)
    glasses(hold(p,cling,tryOn,21.982,22.055))
  })
}
