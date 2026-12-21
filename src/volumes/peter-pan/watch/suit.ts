import { ease, hold, peak, point, vec, type Direction } from '../direction'
import { joint } from '../ship/yard'
import { imitation, tailoring } from './alterations'
import { grating } from './captain'
import { boys, east, glance, pi, west, type Ship } from './company'
import type { machine } from './machine'
import { leadLine, reckoning, roundRobin } from './navigation'
import { boSun, deckhands, stations } from './slops'

const {sin}=Math

export function suit(d:Direction,set:Ship,drive:ReturnType<typeof machine>) {
  grating(d)
  const peter=d.actor('peter',2.459,4.948,0)
  const wendy=d.actor('wendyIsland',-3.438,2.778,0,'sit',.112)
  const lads=deckhands(d)
  const {johnIsland:john,nibs,slightly,tootles}=lads
  const end=boSun(d,tootles)
  const guide=joint(d.s,'The new captain’s watch',0,0,0)
  d.s.view(3.726,3.561,2.206,5.056,1.043)
  d.guide(peter)
  d.guide(guide,'Captain and crew',true)

  d.cue(3,'The captain has come down from his grating. He considers the sloping chart from its southern edge.')
  const check=d.word(3,'consulting','Close the right hand on the divider head; the left smooths the map.')
  const chart=d.word(3,'chart','Bring the two pins on to the red line. Walk them towards the group of islands.')
  const weather=d.word(3,'weather','A short glance above the bulwark. The instrument stays on the paper.')
  const azores=d.word(3,'Azores','The eastern toe stops among the islands.')
  const date=d.word(3,'21st of June','Count, nod, lay the dividers back on the chart.')
  const fly=d.word(3,'fly','The little spring of a boy who expects to finish the journey in the air.')
  const discussion=d.cue(4,'Nibs and John in the waist, with a round robin between them.')
  const honest=d.word(4,'honest ship','John looks to the chart. He fancies himself a real second mate.')
  const pirate=d.word(4,'a pirate','Nibs inclines towards the gun. The paper hovers.')
  const dogs=d.word(4,'dogs','Peter turns his head. The two mates nearly drop the petition.')
  const round=d.word(4,'round robin','No signatures. Fold it back under Nibs’s arm.')
  const obey=d.word(4,'Instant obedience','No one wants to be the last to turn when the captain calls.')
  const order=d.word(4,'Slightly','A sudden finger at the side; the boy has a lump of lead but no idea what to do.')
  const dozen=d.word(4,'dozen','A dozen smart taps of the rope on the rail, well clear of Slightly.')
  const perplexed=d.word(4,'perplexed','One eyebrow up, the other down. Cast the lead over the cap.')
  const sound=d.word(4,'soundings','Pay out the marked line until the lead itself is under water.')
  const report=d.word(4,'general feeling','Heave in. The mates, huddled again, look from Peter to Wendy.')
  const suspect=d.word(4,'suspicions','A private smile for Wendy. She is quite busy at the old machine.')
  const ready=d.word(4,'new suit','A strip of the captain’s damask takes the place of the sailcloth.')
  const will=d.word(4,'against her will','Her head moves in a tiny refusal, but her hands finish the work.')
  const make=d.word(4,'making','Release the handle; the other hand takes up the shears.')
  const wicked=d.word(4,'wickedest','Close both blades at the braid.')
  const fold=d.word(4,'garments','A last offcut falls away from the folded sleeve.')
  const secret=d.word(4,'whispered','The tale passes from one sailor to another as the captain goes aft.')
  const night=d.word(4,'first night','The sunlight goes off the water and a taper comes up beside the chair.')
  const wear=d.word(4,'wore this suit','Inside the cabin the cut-down clothes are his. Keep the same body under them.')
  const sit=d.word(4,'sat long','Settle into the old chair and take up the empty forked holder.')
  const stem=d.word(4,'cigar-holder','Let the stem rest between his lips. Free the hand.')
  const fist=d.word(4,'clenched','Raise one tight fist above the arm of the chair.')
  const except=d.word(4,'forefinger','The forefinger alone comes up straight.')
  const bent=d.word(4,'bent','Curl just the last two joints.')
  const final=d.word(4,'like a hook','A boy and the shadow of a man. Hold the living imitation.')

  d.block((p,t)=>{
    set.wheel(pi/8+.061*sin(t*1.86))
    peter.route(p,[3,2.459,4.948,0],[chart,2.466,4.986,0],[weather,2.314,4.976,0],
      [azores,2.109,4.993,0],[date,2.109,4.993,0],
      [fly,1.704,4.691,west,.147],[discussion,1.437,4.21,west,.014],
      [honest,.861,3.681,west],[dogs,.376,3.242,west],[round,.763,2.664,east],
      [order,1.936,2.043,east],[sound,2.251,1.41,east],
      [report,1.978,1.424,west],[suspect,-1.355,2.739,-.916],
      [ready,-2.709,3.81,west],[will,-2.814,3.961,[-3.438,2.779]],
      [make,-1.68,4.23,1.263],[wicked,-.608,5.342,.524],
      [fold,.166,6.957,0],[secret,.182,8.415,0],[night,-.734,11.413,-.838],
      [wear,-2.382,12.311,pi],[sit,-2.4,12.85,pi,.121],[5,-2.4,12.85,pi,.121])
    const measured=hold(p,3,check,date,fly)
    const reckoning=peak(p,chart,azores,date)
    const flyUp=peak(p,date,fly,discussion)
    const boss=hold(p,pirate,dogs,round,obey)
    peter.fly(flyUp,.17)
    peter.mood.wind=.45*sin(1.441*t)
    peter.mood.bend=.327*measured+.238*reckoning+.16*boss
    peter.mood.brow=-.152*measured-.68*boss+.159*peak(p,report,suspect,ready)
    peter.mood.nod=.128*peak(p,azores,date,fly)+.126*peak(p,round,obey,order)
    peter.mood.tilt=.136*peak(p,check,weather,azores)
    peter.mood.smile=.062+.217*flyUp+.316*peak(p,report,suspect,will)
    peter.mood.jaw=.193*peak(p,round,order,sound)
    peter.watch(vec(2.047,.931,5.509),measured)
    peter.watch(vec(5.43,2.61,.015),peak(p,chart,weather,azores))
    peter.watch(nibs,hold(p,fly,honest,dogs,round))
    peter.watch(slightly,hold(p,dogs,round,sound,report))
    peter.watch(wendy,hold(p,sound,report,will,make))
    const answering=hold(p,honest,pirate,dogs,round)
    const alarm=peak(p,pirate,dogs,round)
    const surprise=peak(p,dozen,perplexed,sound)
    nibs.route(p,[3,...stations.nibs,east],[weather,-1.877,4.094,1.837],
      [discussion,-1.503,2.657,east],[dogs,-1.503,2.657,east],
      [obey,-1.347,2.094,1.432],[ready,-.965,.932,west],[secret,-1.38,1.721,[.43,.6]])
    john.route(p,[3,...stations.johnIsland,[2.367,4.987]],[discussion,-.923,2.651,west],
      [dogs,-.923,2.651,west],[obey,-.447,1.923,east],[ready,-.319,1.197,west],
      [secret,-.698,1.82,west])
    tootles.route(p,[3,...stations.tootles,east],[discussion,.72,2.104,1.179],
      [round,4.653,1.613,east],[order,5.077,1.771,east],[report,5.077,1.771,east],
      [suspect,3.166,1.197,west],[will,1.273,.914,west],[secret,.131,1.386,west])
    slightly.route(p,[3,...stations.slightly,east],[discussion,-.663,.764,east],
      [pirate,2.043,.461,1.187],[round,5.014,.818,east],[order,5.216,.86,east],
      [report+.084,5.216,.86,east],[will,2.475,.919,west],[secret,1.126,.637,west])
    for(const [i,name] of (['curly','twin1','twin2','michaelIsland'] as const).entries()) {
      const boy=lads[name]
      boy.route(p,[3,...stations[name],.391],[discussion,-1.621+.711*i,.316-.137*i,[.632,2.027]],
        [obey,-1.953+.764*i,-.338-.172*i,east],[will,-1.936+.658*i,.235,west],
        [secret,-2.077+.752*i,.762,[.1,3.144]])
    }
    for(const [i,name] of boys.entries()) {
      const boy=lads[name]
      const panic=peak(p,dogs,obey,dozen)
      const gossip=peak(p,fold+.002*i,secret+.002*i,night+.005*i)
      boy.mood.brow=.478*alarm+.329*panic
      boy.mood.lean=.078*sin(t*1.9+.477*i)
      boy.mood.bend=.171*panic+.248*gossip
      boy.mood.tilt=(i%2 ? .122 : -.122)*gossip
      boy.mood.jaw=.089*alarm+.068*gossip
      boy.mood.smile=.132*answering-.17*alarm
      boy.watch(peter,(1-answering)*(1-gossip))
      boy.watch(name==='nibs'?john:nibs,answering+gossip)
    }
    slightly.mood.tilt+=.184*surprise
    slightly.mood.brow+=.512*surprise
    slightly.mood.grief=.32*surprise
    slightly.mood.bend+=.33*peak(p,sound,report,report+.1)
    glance(slightly,tootles,vec(5.93,-1.54,.914),ease(p,perplexed,sound))
    tootles.mood.brow-=.56*peak(p,order,dozen,sound)
    tootles.mood.bend+=.263*hold(p,order,dozen,sound,report)
  })
  d.contact(p=>{
    peter.hand('right',peter.local(-.309,1.306,.46),hold(p,dogs,round,dozen,report),.921,.08)
    peter.hand('left',peter.local(.236,1.189,.327),peak(p,report,suspect,ready),.153)
    lads.twin2.hand('left',lads.twin2.at('lips',.092,.012,.048),peak(p,fold,secret,night),.281)
  })
  reckoning(d,peter,check,chart,azores,date,fly)
  roundRobin(d,nibs,john,pirate,dogs,round,obey)
  leadLine(d,slightly,tootles,end,order,dozen,perplexed,sound,report)
  tailoring(d,wendy,drive,suspect,ready,will,make,fold,secret)
  imitation(d,set,peter,secret,night,wear,sit,stem,fist,except,bent,final)
  d.after(p=>{
    const actor=p<dogs?nibs:p<report?slightly:p<make?wendy:peter
    guide.position.copy(point(actor.part('head'),0,.216,0))
  })
}
