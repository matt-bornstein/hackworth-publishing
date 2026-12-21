import { brass } from '../../../furniture/finishes'
import { signs } from '../../../furniture/workshop'
import { ease, hold, mix, peak, point, turn, vec, type Direction, type Performer } from '../direction'
import { carve, hemp, joint } from '../ship/yard'
import { boys, east, forefinger, glance, hands, pi, west, type Boy, type Boys, type Hand, type Mark, type Ship, type Watch } from './company'
import { line } from './line'
import { called, warders } from './refusal'

export const centre:Mark=[-.417,-1.289], opposite:Mark=[1.453,-.86]
export const family:Record<Boy,Mark>={
  tootles:[-.675,-.532], slightly:[-1.234,-1.078], twin1:[-1.067,-1.794], nibs:[-.038,-.381],
  johnIsland:[.368,-.863], michaelIsland:[.294,-1.551], curly:[.623,-2.107], twin2:[-.31,-2.16],
}
export const onlookers:Record<Hand,Mark>={
  smee:[1.416,-2.777], bill:[4.614,2.053], cecco:[4.342,3.416], mullins:[2.769,-2.134],
  noodler:[2.436,-.312], cookson:[2.39,-1.282], starkey:[4.352,.98],
  giant:[2.153,-3.691], sailor:[-.91,1.75], sailor2:[-1.881,.531],
}

/** A hand becket working on the actual shoe on each side of the plank.
 * The men get the strain on the hemp before the board starts to run. */
function becket(d:Direction,set:Ship,man:Performer,k:number,grasp:number,start:number,stop:number) {
  const loop=joint(d.s,k<0?'Jukes · becket':'Cecco · becket',0,0,0)
  const rope=signs.map(()=>line(d.s.live,'Gangway · becket',hemp,.009,.121))
  carve(loop,'Hemp grip and thimbles',m=>{
    m.rod(hemp,[-.071,0,0],[.071,0,0],.012,.012,15)
    for(const sign of signs) m.at([.059*sign,0,0],[0,0,pi/2],()=>m.disc(brass,[0,0,0],.014,.009))
  })
  d.contact(p=>{
    const lift=hold(p,grasp-.075,start,stop,stop+.124)
    const come=hold(p,grasp-.155,grasp-.033,stop+.123,stop+.167)
    const base=point(set.board,.128,-.046,.316*k)
    const dx=k<0 ? -.076 : -.234
    const y=k<0?.376:.339
    const aim=base.clone().add(vec(mix(-.176,dx,lift),mix(-.079,y,lift),k*(.066+.084*lift)))
    const side=k<0?'left':'right'
    const hand=man.hand(side,aim,come,.986,.92,vec(0,-1,0))
    loop.position.copy(aim).lerp(hand,come)
    for(const [i,run] of rope.entries()) {
      run(base.clone().add(vec(.061*signs[i],0,0)),point(loop,.065*signs[i]))
    }
    const guide=point(set.board,.157,.033,k*.278)
    man.hand(k<0?'right':'left',guide,hold(p,grasp,start,stop,stop+.097),.21,.17,vec(0,-1,0))
  })
}

/** Each child sees Hook make the wrong object of his offer: the empty
 * plank. Wendy sees a completely different offence. */
export function plank(d:Direction,set:Ship,{hook,crew}:Watch,lads:Boys,wendy:Performer) {
  d.s.view(1.281,3.525,3.18,.787,1.05)
  d.guide(hook)
  d.guide(wendy,'Wendy Darling',true)
  d.cue(53,'Curly is still calling. The three warders are in motion together.')
  const hush=d.word(53,'buffeted','Show the sweep, a sleeve screening each face, then the flinch; no blow to a child.')
  const doom=d.word(53,'seals','The captain leans over the head of the cask and shouts the verdict.')
  const mother=d.word(53,'Bring up','Smee turns smartly for the companion steps.')
  const order=d.word(53,'Get the plank','Jukes and Cecco look at one another across a tongue of oak.')
  const look=d.cue(54,'Colour goes out of the three faces nearest the work.')
  const jukes=d.word(54,'Jukes','Jukes catches the forward becket and gets his shoulder under the strain.')
  const cecco=d.word(54,'Cecco','Cecco takes up the slack on the opposite shoe.')
  const start=d.word(54,'preparing','Both throw their weight to starboard. The tongue slides through the iron guides.')
  const stop=d.word(54,'plank','The inboard bolts come up at the bulwark. The strain goes off the two hands.')
  const brave=d.word(54,'brave','The boys try to square their shoulders in time.')
  const enter=d.word(54,'Wendy','A hood and a pair of eyes come up the last three treads.')
  d.cue(55,'Wendy looks through the crew as if they were not worth a glance.')
  const grime=d.word(55,'tidied','She looks from the long gun to a port with a film of grease on it.')
  const port=d.word(55,'grimy glass','The same finger that put those letters there comes up to the marks in the dirt.')
  const pig=d.word(55,'Dirty pig','A disdainful hook of the finger, following the loop of the g.')
  const writing=d.word(55,'several','The finger points out its other efforts opposite the great cabin.')
  const gather=d.word(55,'gathered round','The children close in a broken ring. Her expression softens at once.')
  const sugar=d.cue(56,'Hook has come round the barrel. A low bow and a sickly smile.')
  const threat=d.word(56,'walk the plank','Present the plank to her as though it were an invitation to dance.')
  const soil=d.cue(57,'Wendy’s gaze falls on the captain’s limp, discoloured linen.')
  const ruff=d.word(57,'ruff','The smile begins to come off. He follows her gaze down.')
  const hasty=d.word(57,'hasty gesture','His fingers fumble for the good edge of the collar.')
  const late=d.word(57,'too late','She has seen; he knows. The hand sneaks away.')
  const question=d.cue(58,'A level question, no flinching; now it is he who must look up.')
  const scorn=d.word(58,'contempt','Her chin comes out; the tall man sways on the balls of his feet.')
  const near=d.word(58,'nearly fainted','Knees bend involuntarily. He makes a poor recovery.')
  becket(d,set,crew.bill,-1,jukes,start,stop)
  becket(d,set,crew.cecco,1,cecco,start,stop)

  d.block((p,t)=>{
    const out=ease(p,start,stop)
    set.plank(out)
    const roar=peak(p,hush,doom,mother)
    const smooth=hold(p,gather,sugar,threat,ruff)
    const shame=peak(p,ruff,hasty,late)
    const sway=peak(p,scorn,near,59.043)
    hook.route(p,[53,4.18,-.1,west],[mother,4.164,-.129,west],[order,4.228,-.03,-.051],
      [stop,4.184,.491,-.093],[enter,3.838,.766,west],[55.16,2.377,.935,west],
      [55.445,1.266,.614,pi],[gather,...opposite,centre],[59,...opposite,centre])
    hook.mood.bend=.286*roar+.29*smooth+.246*shame-.16*sway
    hook.mood.lean=.24*sway
    hook.mood.smile=-.311*roar+.663*smooth-.279*shame
    hook.mood.brow=-.68*roar+.481*shame+.65*sway
    hook.mood.lids=.28*smooth+.36*shame+.779*sway
    hook.mood.nod=.063*roar+.218*peak(p,ruff,hasty,late)-.176*sway
    hook.mood.flush=.97*hold(p,53,hush,doom,order)+.599*shame-.63*sway
    hook.pose('brace',.72*sway)
    hook.watch(lads.johnIsland,1-ease(p,doom,mother))
    hook.watch(crew.smee,peak(p,doom,mother,order))
    hook.watch(set.board,hold(p,mother,order,stop,enter))
    hook.watch(wendy,ease(p,stop,enter)*(1-shame))
    hook.watch(hook.local(0,1.285,.22),shame)
    // First back up the hold. At the lip Smee gives way, then stands off
    // while she goes to the same grubby light we saw from the other side.
    crew.smee.route(p,[53,...warders.smee,[3.1,-.12]],[mother-.104,...warders.smee,pi],
      [mother,-1.608,1.43,-2.542],[order,-2.012,-1.453,pi],[54.072,-2.148,-2.703,west],
      [54.272,-3.82,-2.918,pi],[start,-3.82,-4.47,pi],[stop,-3.82,-4.31,pi],
      [enter,-3.82,-2.635,east],[55,-2.493,-2.713,east],[55.269,-.867,-2.163,east],
      [port,1.209,-2.675,east],[gather,...onlookers.smee,centre])
    crew.smee.watch(wendy,ease(p,mother,order))
    wendy.route(p,[53,-3.82,-7.336,0],[54.08,-3.82,-6.962,0],
      [start,-3.82,-5.196,0],[stop,-3.82,-4.976,0],[enter,-3.82,-3.392,0],
      [55,-3.57,-2.78,east],[55.094,-2.082,-2.775,pi],[grime,-1.847,-6.323,pi],
      [port,-1.829,-8.19,pi],[pig,-1.839,-8.19,pi],[writing,-1.547,-6.118,.22],
      [gather,-.928,-2.885,.383],[55.983,...centre,east],[59,...centre,east])
    const disdain=hold(p,enter,55.123,writing,gather)
    wendy.mood.bend=.157*peak(p,start,stop,enter)+.051*peak(p,grime,port,writing)+.112*peak(p,gather,55.934,sugar+.138)
    wendy.mood.smile=-.114*disdain+.26*peak(p,writing,gather,sugar+.283)-.18*ease(p,soil,question)
    wendy.mood.brow=-.311*disdain-.527*ease(p,soil,question)
    wendy.mood.lids=.21*disdain+.22*ease(p,soil,question)
    wendy.mood.nod=-.124*disdain-.147*ease(p,question,scorn)
    wendy.mood.tilt=.109*peak(p,soil,ruff,hasty)
    wendy.watch(crew.smee,1-ease(p,stop,enter))
    wendy.watch(vec(-1.77,1.47,-8.5),disdain)
    wendy.watch(lads.michaelIsland,hold(p,writing,gather,55.949,sugar+.131))
    const linen=hold(p,threat,soil,hasty,question)
    wendy.watch(hook,(1-linen)*ease(p,gather,sugar))
    wendy.watch(hook.local(0,1.318,.134),linen)

    for(const [i,who] of hands.entries()) {
      if(who==='smee') continue
      const man=crew[who], first=warders[who], last=onlookers[who]
      if(who==='bill'||who==='cecco') {
        const k=who==='bill'?-1:1, grab=k<0?jukes:cecco
        const bend=hold(p,order,grab-.031,stop+.089,stop+.222)
        const place=hold(p,order,grab-.051,stop+.123,brave+.091)
        const foot=2.85+2.12*out-(k<0?.109:.422)
        const x=mix(mix(first[0],last[0],out),foot,place)
        const z=mix(mix(first[1],last[1],out),2.7+k*.607,place)
        man.place(x,z,turn(k<0?.31:2.507,west, ease(p,stop,enter)))
        man.pose('crouch',bend)
        man.mood.bend=.752*bend
        man.mood.lean=.122*k*bend*Math.sin(out*2*pi)
        man.mood.brow=-.62*bend
        man.mood.flush=.37*peak(p,start,stop,brave)
        man.watch(set.board,bend)
        man.watch(wendy,1-bend)
      } else {
        man.route(p,[53,...first,[2.843,-.691]],[doom,...first,[4.14,-.11]],
          [55.398,...last,centre])
        man.mood.bend=.18*peak(p,53,hush,doom)
        man.mood.smile=.089*peak(p,doom,mother,order)+.19*peak(p,ruff,hasty,scorn)
        man.mood.brow=-.56*peak(p,53,hush,doom)
        man.mood.tilt=.092*Math.sin(i*2.31)*peak(p,enter,port,gather)
        glance(man,hook,wendy,ease(p,stop,enter))
      }
    }
    for (const [i,name] of boys.entries()) {
      const boy=lads[name], [x,z]=called[name]
      const lag=.012*i
      const turnTo=ease(p,stop+lag,enter+lag)
      const crowd=ease(p,writing-.14+lag,gather+.096+lag)
      const [b,c]=family[name]
      const atX=mix(x,b,crowd), atZ=mix(z,c,crowd)
      const lookAt=Math.atan2(wendy.x-atX,wendy.z-atZ)
      boy.place(atX,atZ,turn(mix(east,.676,ease(p,doom,jukes)),lookAt,turnTo))
      boy.stride(crowd*Math.hypot(b-x,c-z),Math.sin(crowd*pi))
      const fear=hold(p,look+lag,jukes+lag,stop,brave)
      const shrink=(i>=4&&i<=6)?peak(p,53,hush+.038,doom):0
      boy.pose('brace',.37*shrink)
      boy.mood.lids=.918*shrink
      boy.mood.bend=-.156*shrink+.116*fear
      boy.mood.brow=.35*fear+.23*shrink
      boy.mood.grief=.241+.433*fear+.211*shrink
      boy.mood.flush=-.78*fear
      boy.mood.nod=-.06*turnTo+.034*fear*Math.sin(t*17+i)
      boy.watch(hook,1-ease(p,hush,order))
      boy.watch(set.board,ease(p,hush,order)*(1-turnTo))
      boy.watch(wendy,turnTo)
    }
  })
  d.contact(p=>{
    for(const [i,who] of (['noodler','cookson','mullins'] as const).entries()) {
      const child=[lads.johnIsland,lads.michaelIsland,lads.curly][i]
      const t=peak(p,53,hush+.026*i,doom)
      crew[who].hand('left',child.at('lips',.056,.016,.17),t,.096)
    }
    const lift=hold(p,start,stop,enter,55)
    crew.smee.hand('right',wendy.at('armL',.021,.041,0),lift,.642)
    const trace=hold(p,grime,port,pig+.018,writing)
    const a=ease(p,port,pig+.017)*2*pi
    forefinger(wendy,'right',vec(-1.722+.024*Math.sin(a),1.367+.023*Math.cos(a),-8.484),
      trace,vec(0,.156,-1),vec(-1,0,0))
    hook.hand('left',hook.local(.382,1.374,.382),hold(p,doom,mother,order,look),.798,.085)
    hook.hand('left',hook.local(.462,1.054,.248),peak(p,sugar,threat,soil),.145,.12,vec(0,1,0))
    const collar=hold(p,ruff,hasty,hasty+.056,late)
    hook.hand('left',hook.at('neck',.012,-.047,.144),collar,.37,.11)
    const touch=peak(p,gather,55.96,sugar+.243)
    wendy.hand('right',lads.michaelIsland.at('armL',.024,.059,.041),touch,.17)
  })
}
