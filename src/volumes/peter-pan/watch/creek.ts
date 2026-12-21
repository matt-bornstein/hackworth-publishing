import { ease, hold, mix, peak, point, turn, vec, type Direction, type Performer } from '../direction'
import { game } from './cards'
import { east, glance, muster, pi, west, type Hand, type Watch } from './company'
import type { machine } from './machine'

const { sin, cos }=Math
type Machine = ReturnType<typeof machine>

/** Four different reflexes: one rolls away before the hook gets there;
 * another waits until it has passed his face. None of them wakes up. */
function carriers(d:Direction,{hook,crew}:Watch) {
  const teynte=d.actor('teynte',.67,-2.09)
  const sleepers=[
    [crew.bill,-1,-2.17,1.32,.012],
    [teynte,1,-2.06,1.07,.047],
    [crew.cecco,-1,.046,1.57,.138],
    [crew.mullins,1,.127,1.27,.172],
  ] as const
  const pass=d.at(3,'rolled'), dance=d.at(29,'dance')
  d.block((p,t)=>{
    for(const [i,[man,sign,z,sweep,lag]] of sleepers.entries()) {
      const shift=pass+lag
      const duck=hold(p,shift-.105,shift+.022,shift+.104,shift+.161)
      const after=ease(p,shift,shift+.137)
      const wake=ease(p,29.04+.037*i,29.174+.044*i)
      const x=sign*(.59+.465*duck+.19*after)
      if(p<29.32) {
        man.place(x,z,0,.231*(1-wake)+.034*duck,(1-wake)*pi/2)
        man.pivot.rotateY(-sign*(sweep*duck+.23*after)*(1-wake))
      } else if (man===teynte) {
        man.route(p,[29.32,x,z,0],[dance,.96,-1.69,.94],[29.83,.53,-1.97,-1.26],
          [30,-.97,-2.46,west],[30.52,-3.82,-2.87,pi],[31.36,-3.82,-6.87,pi],[32.54,-3.82,-7.21,0])
      } else {
        const last=muster[man.who as Hand]
        const kick=hold(p,29.36,dance,29.68,29.891)
        const whirl=mix(.81,-.77,sign*.5+.5)
        if (man===crew.cecco) {
          man.route(p,[29.32,x,z,0],[dance,-.88,.86,1.2],[29.894,.09,1.72,1.9],
            [30.34,.64,2.87,.39],[31,2.07,3.56,east],[32.87,...last,[3.8,.31]])
        } else if (man===crew.bill) {
          man.route(p,[29.32,x,z,0],[dance,-.43,-1,whirl],[29.963,.072,-.44,east],
            [30.45,1.95,-.072,1.3],[31.56,...last,[4.18,-.1]])
        } else {
          man.route(p,[29.32,x,z,0],[dance,1.05,.39,whirl],[29.84,1.44,-.18,2.58],
            [30.22,1.74,-1.32,pi],[31.45,...last,[2.34,-.61]])
        }
        man.pose('dance',kick)
        man.mood.smile+=.49*kick
        man.mood.lean=.16*kick*sin(t*2.7+i)
        man.mood.brow+=.41*peak(p,29.75,29.92,30.38)
      }
      man.pose('crouch',peak(wake,.06,.71,1))
      man.mood.lids=1-wake
      man.rest(1-wake)
      man.mood.tilt=(1-wake)*sign*(.108+.24*duck)
      man.watch(hook,ease(p,29.74,29.97))
      if (man===teynte) man.pose('dance',hold(p,29.36,dance,29.68,29.891))
    }
  })
  d.contact(p=>{
    for(const [i,[man,sign]] of sleepers.entries()) {
      const nap=1-ease(p,29.04+.037*i,29.174+.044*i)
      if(!nap) continue
      // Bent arm for a pillow. The other one draws in under the chin.
      const tuck=ease(p,pass-.073,pass+.081)
      const hand=sign===1?'left':'right'
      man.hand(hand,man.local(sign*.108,1.362,.155),nap,.28)
      man.hand(hand==='right'?'left':'right',man.local(-sign*.28,.924+.333*tuck,.135),nap,.47)
    }
  })
  return teynte
}

/** Free hand shepherds the folded edge, not the needle. Finish with the
 * handle at twelve o'clock so that the unattended machine matches XV. */
function hem(d:Direction, smee:Performer, drive:Machine, hook:Performer) {
  const stop=d.phase(d.at(28,'cut flower'))
  const fear=d.at(20,'feared him')
  d.block((p,t)=>{
    const time=Math.min(0,t-stop)
    const pace=time*ease(-time,0,.48)
    drive.sew(1.97*pace+.068*sin(2.1*pace)+.13*sin(.64*pace))
    const up=ease(p,28.94,29.14)
    smee.route(p,[28.94,-3.4,2.72,0],[29.056,-3.37,2.43,east],
      [29.277,-2.87,2.23,[hook.x,hook.z]],[29.555,-2.6,3.37,.36],
      [30,-1.78,3.25,[hook.x,hook.z]],[32.85,...muster.smee,[4.18,-.1]])
    smee.pose('sit',1-up)
    smee.mood.bend=.157*(1-up)
    smee.mood.tilt=-.074+.066*peak(p,19.7,20.49,fear)
    smee.mood.smile=.084+.157*hold(p,2.33,2.83,20.3,21)+.218*peak(p,20.6,fear,21.48)
    smee.mood.brow=.54*peak(p,28.91,29.17,29.45)
    smee.pose('dance',.65*hold(p,29.351,29.498,29.645,29.877))
    glance(smee,drive.guide,hook,ease(p,28.8,29.04))
  })
  d.contact(p=>{
    const attending=1-ease(p,28.815,29.041)
    smee.hand('right',point(drive.grip),attending,1.08,1.04,vec(0,-1,0),vec(0,-.17,1))
    smee.hand('left',point(drive.guide),attending,.075,.019,vec(-.05,-1,.08),vec(0,-.116,1))
  })
}

function rail(d:Direction,{crew,hook}:Watch) {
  const look=d.at(2,'strong men'), turnAway=d.at(2,'turn hastily'), air=d.at(3,'miasma')
  const ports = [['giant',-1,1.02],['sailor',-1,1.88],['starkey',1,.9],['sailor2',1,1.71]] as const
  d.block((p,t)=>{
    for(const [i,[name,k,z]] of ports.entries()) {
      const man=crew[name]
      const lag=.011*i
      const disgust=hold(p,look-.129,look-.006+lag,turnAway+lag,turnAway+.03+lag)
      const breath=peak(p,air-.07,air+lag,air+.146)
      const release=ease(p,29.053+lag,29.32+lag)
      const cap=vec(5.62*k,1.02,z)
      if (p<29.32+lag) {
        const yaw=k*east
        man.place(5.236*k,z,turn(turn(yaw,-yaw-.28*k,disgust),-yaw,release))
      } else {
        const [x1,z1]=muster[name]
        const pivot=29.32+lag
        const toward= k===1 ? -1.3 : 1.17
        const dash = hold(p,pivot,29.472+lag,29.621+lag,29.944)
        const stopX = name==='starkey' ? 4.94 : k<0 ? -2.76 : 2.84
        man.route(p,[pivot,5.236*k,z,-k*east],[29.524+lag,4.39*k,z-.41*k,toward],
          [29.767+lag,4.097*k,z+.41*k,-toward],[30,stopX,z,-k*east],
          [31.65+lag,x1,z1,[4.18,-.1]])
        man.pose('dance',dash)
        man.mood.smile+=dash*.47
        man.mood.tilt=dash*.21*sin(t*3.42+i)
        man.mood.jaw=.38*peak(p,29.62,29.74,29.921)
      }
      man.mood.bend=(.274+.206*breath)*(1-disgust)*(1-release)
      man.mood.lean=.08*breath+.17*disgust
      man.mood.lids=peak(p,turnAway+lag,turnAway+lag+.012,turnAway+lag+.045)
      man.mood.grief=.48*disgust
      man.watch(cap,1-Math.max(disgust,release))
      man.watch(crew.smee,disgust)
      man.watch(hook,release)
    }
  })
  d.contact(p=>{
    for (const [i,[name,k,z]] of ports.entries()) {
      const lag=.011*i
      const away=hold(p,look-.152,look-.09+lag,turnAway+lag+.024,turnAway+.054+lag)
      const rest=(1-away)*(1-ease(p,29.03+lag,29.22+lag))
      crew[name].hand('left',vec(k*5.585,1.052,z-.21*k),rest,.23,.14,vec(0,-1,0))
      crew[name].hand('right',vec(k*5.585,1.052,z+.245*k),rest,.22,.09,vec(0,-1,0))
    }
  })
}

function gamblers(d:Direction,{crew,hook}:Watch) {
  const {cookson,noodler}=crew
  const throwAt=d.at(3,'dice'), trumps=d.at(3,'cards')
  game(d,[cookson,noodler])
  d.block(p=>{
    for (const [i,man] of [cookson,noodler].entries()) {
      const leave=29.14+i*.026
      const up=ease(p,leave,leave+.164)
      const aim=vec(3.8,.82,-5.7)
      const goodHand=hold(p,trumps+i*.01,trumps+.12,3.84,4.24)
      const result=peak(p,trumps,trumps+.087,trumps+.205)
      const stop=man===cookson?muster.cookson:muster.noodler
      const z=i?-6.47:-4.93
      man.route(p,[leave,3.8,z,i?0:pi],[leave+.164,3.24,z,west],
        [29.556,2.72,-4.81-.79*i,.61],[29.842,2.051,-4.11-.69*i,-.65],
        [30.32,1.01,-3.88-.66*i,west],[30.852,-1.215,-3.113,0],[31.623,-.94,-1.93+.59*i,east],
        [32.72,...stop,[2.6,-.12]])
      man.pose('sit',1-up)
      man.mood.bend=(1-up)*(.34+.22*peak(p,throwAt-.09,i?trumps:throwAt,throwAt+.143))
      man.mood.smile+= (i?.37:-.21)*goodHand
      man.mood.brow=(i?-.34:.62)*result
      man.pose('dance',hold(p,29.36,29.52,29.726,29.968))
      man.watch(aim,(1-goodHand)*(1-up))
      man.watch(i?cookson:noodler,goodHand)
      man.watch(hook,up)
    }
  })
}

export function beforeMuster(d:Direction, company:Watch, drive:Machine) {
  hem(d,company.crew.smee,drive,company.hook)
  const hand=carriers(d,company)
  rail(d,company)
  gamblers(d,company)
  return hand
}

export function creek(d:Direction,{hook,crew}:Watch,drive:Machine) {
  d.s.view(-1.16,4.42,-3.12,2.56,1.034)
  d.guide(crew.smee)
  d.guide(drive.guide,'The sailmaker’s hem',true,.084)
  d.cue(1,'Green to starboard. The watch look out, Hook comes round under the quarter light.')
  const low=d.word(1,'low in the water','The captain sounds the waterline with his eyes. Only a few elbows on the rail.')
  const eye=d.word(1,'watchful eye','He leaves the glitter on the cap for the company on his deck.')
  d.cue(2,'The land lies silent across the creek; one man is intent on his piece of sailcloth.')
  const hum=d.word(2,'whir','Boxwood crank in the right hand; on the far side of the presser foot a red hem grows.')
  const mortal=d.word(2,'pathetically unaware','An almost-smile in the iron captain; the bo’sun keeps the edge straight.')
  d.word(2,'turn hastily','One by one the men turn away and renew their grip on the rail.')
  const wet=d.word(2,'fount','A remembered summer: sudden water in the eyes; blink it away before Smee looks up.')
  const still=d.word(2,'unconscious','Hook retires, almost ashamed. Smee does not look up.')
  d.cue(3,'Four against the rail, breathing in. A pair of gamesters on opposite breakers.')
  d.word(3,'dice','Cookson opens his fist over the cask; bone pips settle on the head boards.')
  d.word(3,'cards','Noodler slides a five over the pool; Cookson looks up.')
  const feet=d.word(3,'exhausted four','The four carriers have dropped in two ranks, heads aft, arms for pillows.')
  const roll=d.word(3,'rolled','Without ever opening their eyes, first two shoulders go over and then two more.')
  const clear=d.word(3,'mechanically','The claw swings through the very space they have just left.')
  d.block((p,t)=>{
    hook.route(p,[1,4.56,1.72,[5.5,5]],[low,4.93,.34,east],[eye,2.19,.24,west],
      [2,.21,-.66,-.38],[hum,-.33,.392,-.95],[mortal,-1.725,2.14,west],
      [wet,-2.18,2.04,[-3.4,2.72]],[still,-1.87,1.905,-2.22],
      [3,-1.913,.656,pi],[3.169,-2,-2.178,2.81],[3.346,0,-2.735,0],
      [feet,0,-2.63,0],[roll,0,-1.17,0],[clear,0,1.086,0],[3.999,0,2.219,.531])
    const hear=hold(p,hum-.08,hum,mortal,still)
    const tear=peak(p,mortal,wet,still+.049)
    hook.watch(vec(5.76,.1,1.6),hold(p,1,low,low+.086,eye))
    hook.watch(crew.smee,hear)
    hook.watch(vec(0,.27,.77),hold(p,3.23,feet,clear,4))
    hook.mood.smile+=.193*hear
    hook.mood.tears=.92*tear
    hook.mood.grief=.41*tear
    hook.mood.lids=.82*peak(p,wet,wet+.015,still)
    hook.mood.bend=.128*peak(p,1,low,eye)+.117*ease(p,feet,roll)
    hook.mood.lean=.037*sin(t*1.74)*ease(p,3.4,roll)
  })
  d.contact(p=>{
    const sweep=hold(p,feet,roll-.047,clear,4)
    hook.hand('right',hook.local(-.415,.659,.185+.117*cos((p-roll)*27)),sweep,.48)
    hook.hand('left',hook.at('eyeL',.02,.032,.042),peak(p,wet,wet+.032,still+.017),.44,.125)
  })
}
