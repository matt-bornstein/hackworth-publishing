import { ease, hold, mix, peak, ramp, turn, vec, type Performer } from '../direction'
import type { Mark } from '../performer'
import { loose } from './cloak'
import { bow, east, eyes, fingers, hidden, rush, sheathe, west, type Boy, type Deck, type Hand } from './company'
import { skirmish } from './fencing'
import type { Rack } from './rack'
import { closeRing } from './ring'
import { overboard, wash } from './wash'

const {sin,PI}=Math

function score({d}: Deck) {
  d.cue(68,'The weight of the iron arm has pulled Hook down on one side.')
  const cleave=d.word(68,'Cleave him','Indicate the boy with the point of the hook. No one moves.')
  const doubt=d.word(68,'without conviction','The back of the hand comes to rest against his belt.')
  const down=d.word(69,'Down, boys','Peter sweeps the upper air with his empty hand. Eight pairs of feet stir.')
  const charge=d.word(69,'at them','Draw the little sword upwards from the left hip. The first twin banks.')
  const launch=d.word(69,'voice rang','Drop out from both quarters, over the wheel and the waist.')
  const first=d.word(69,'another moment','Peter closes on Mullins. The boy leads with his point, the man with his guard.')
  const clash=d.word(69,'clash of arms','Four initial crossings at four heights; the two on the beam give ground.')
  const echo=d.word(69,'resounding','John takes over from Nibs. A return stroke catches Curly as he drops.')
  const ship=d.word(69,'the ship','Michael lands behind the second twin. Cut off the road back to the wheel.')
  const together=d.word(69,'together','The pirates try to make a line. Smee spoils it by moving the wrong way.')
  const won=d.word(69,'would have won','The tallest man bears down on a single boy. His partner arrives from above.')
  const onset=d.word(69,'onset','Mullins turns away under Peter’s point. The captain tries to call him back.')
  const nerves=d.word(69,'unstrung','Two cutlasses almost cross on the same side. Both owners dodge.')
  const run=d.word(69,'ran hither','Split them across the ship, two to the port walk, three towards the plank.')
  const wild=d.word(69,'striking wildly','A blind backhand, two quick answers and a riposte down the line of the gun.')
  const lone=d.word(69,'last survivor','Each hears the others behind him but does not turn to look.')
  const weight=d.word(69,'Man to man','The children are driven backwards under the weight of a high bind.')
  const stronger=d.word(69,'stronger','Tootles leaves the deck to get his shoulder level with the taller man’s.')
  const defence=d.word(69,'defensive','Slide out of the bind. The little points hunt for a place past the guards.')
  const pairs=d.word(69,'in pairs','Exchange partners. John covers Nibs and Curly takes over from Tootles.')
  const quarry=d.word(69,'quarry','Smee gives up trying to hold his ground; two make for the starboard cap.')
  const sea=d.word(69,'leapt into the sea','Two splashes off starboard. The spectacles come to the surface again.')
  const hide=d.word(69,'hid in dark recesses','Noodler slips behind the wheel and Cookson under its forward rim.')
  const find=d.word(69,'Slightly','Down from the cabin roof all this while unarmed, Slightly goes looking for them.')
  const seek=d.word(69,'ran about','He runs across the shadows with his thumb on the screen.')
  const lamp=d.word(69,'lantern','Open the shield towards Noodler’s eyes. His free arm goes up too late.')
  const flash=d.word(69,'flashed','Turn the cage on its pins to catch Cookson beside the helm.')
  const blind=d.word(69,'half blinded','They stumble back into the open with the light still in their pupils.')
  const fall=d.word(69,'fell','John disarms Noodler. His knees fold in the dark beside the wheel.')
  const prey=d.word(69,'easy prey','Michael steps into Cookson’s path on the plank he will later show Wendy.')
  const steel=d.word(69,'swords','Pull the little blade away. The second twin covers Michael’s retreat.')
  const hush=d.word(69,'little sound','One last pair on each side of the ship. The lantern turns to starboard.')
  const clang=d.word(69,'clang of weapons','Nibs beats a cutlass down at the port rail. The reply comes across the waist.')
  const cry=d.word(69,'screech','The last man on the afterdeck goes down. The other takes a running jump.')
  const splash=d.word(69,'splash','Water over the rail to port. Only one fight remains outside the circle.')
  const count=d.word(69,'counting','Slightly closes the shutter half way to see past his own flame.')
  const numbers=['five','six','seven','eight','nine','ten','eleven'].map((word,i)=>
    d.word(69,i===0?'five':`—${word}`,[
      'Take up the count left hanging at the door.',
      'Another wrist flick towards the port side.',
      'Look along the fallen steel.',
      'Swing the lamp past the standing captain.',
      'The chin follows the eyes to starboard.',
      'Check the water under the plank.',
      'Round on the last man at bay.',
    ][i]))
  const alone=d.word(70,'all were gone','Lose sight of the remaining struggle between Peter and Mullins.')
  const circle=d.word(70,'surrounded','Six swords and a dagger, with one small space between John and Curly.')
  const charm=d.word(70,'charmed','The first attempt closes on the empty side of Hook’s coat.')
  const guard=d.word(70,'at bay','Lift the long hilt clear of the little ones. Beat two points away in passing.')
  const fire=d.word(70,'circle of fire','Rapier meets three short blades in the light. His body follows the guard.')
  const dogs=d.word(70,'his dogs','The three attacked boys separate. Michael tries to steal inside his reach.')
  const match=d.word(70,'a match','Hook shows him the iron and turns the long blade to the other side.')
  const again=d.word(70,'Again and again','John tries the captain’s other flank as the boys gather.')
  const close=d.word(70,'closed','Another rush: low points under the first stroke, two high on the return.')
  const clear=d.word(70,'hewed','One sweeping parry in four distinct beats cuts them off.')
  const lift=d.word(70,'lifted','The youngest has slipped through. Take the cloth high between his shoulders.')
  const iron=d.word(70,'his hook','Straighten through both knees. The little shoes come right off the boards.')
  const buckler=d.word(70,'buckler','Show the boys what would take the blow. The nearest sword stops short.')
  const another=d.word(70,'another','A last quick beat at the starboard rail, still outside the ring.')
  const hit=d.word(70,'passed his sword','Peter takes Mullins on the seam of the jacket and withdraws immediately.')
  const mullins=d.word(70,'Mullins','While the pirate goes down, the boy takes off from a single toe.')
  const spring=d.word(70,'sprang','Pass between John and Curly in the air. Land facing the captain, guard up.')
  return {cleave,doubt,down,charge,launch,first,clash,echo,ship,together,won,onset,nerves,run,wild,lone,
    weight,stronger,defence,pairs,quarry,sea,hide,find,seek,lamp,flash,blind,fall,prey,steel,hush,clang,cry,
    splash,count,numbers,alone,circle,charm,guard,fire,dogs,match,again,close,clear,lift,iron,buckler,another,
    hit,mullins,spring}
}
export type Score = ReturnType<typeof score>

/** The rush is staggered by where each boy is hiding. A flyer levels
 * his body before his feet take weight. Mark every quarry individually;
 * it should be possible to follow *one* pursuit right round the deck. */
function sorties(c: Deck, rack: Rack, q: Score) {
  const {d,child,men,peter}=c
  const {down,charge,launch,first,clash,echo,ship,together,won,onset,nerves,run,wild,lone,weight,stronger,
    defence,pairs,quarry,sea,hide,find,seek,lamp,flash,blind,fall,prey,steel,hush,clang,splash,count,numbers}=q
  const drop=(k:Boy, when:number, via:Mark, ...marks:Mark[])=>{
    const [x,z,y]=hidden[k]
    const landing=marks[0][0]
    return (p:number)=>{
      const a=child[k]
      a.route(p,[68,x,z,[0,-2.9],y+.077,.52,-.13*Math.sign(x)],
        [when,x,z,[0,-2.9],y+.077,.52,-.13*Math.sign(x)],via,...marks)
      a.fly(1-ease(p,via[0],landing),.34+.47*peak(p,when,via[0],landing))
      a.mood.wind=.74*hold(p,when,via[0],landing,landing+.008)
    }
  }
  const john=drop('johnIsland',charge,[first,-2.76,2.78,-2.88,1.06,1.07,.35],
    [clash,-2.21,1.31,bow],[echo,-2.33,1.19,bow],[ship,-1.73,1.47,-2.63],
    [together,-1.19,1.84,-2.31],[onset,-1.43,.64,-1.81],[run,-2.16,.22,west],
    [wild,-2.69,.52,west],[weight,-2.98,1.54,west],[defence,-3.69,.83,west],
    [pairs,-3.98,1.58,-.43],[sea,-4.31,2.81,.1],[hide,-4.61,4.26,.26],
    [find,-4.33,5.48,.66],[lamp,-4.65,6.46,east],[fall,-4.33,6.38,east],
    [steel,-4.52,5.83,2.64],[clang,-4.62,5.17,-2.52],[splash,-3.38,5.17,west],
    [count,-2.67,3.92,2.1,1.65,.77],[70,1.34,-1.48,[-.84,-.04]])
  const nibs=drop('nibs',down,[launch,-3.66,1.95,2.23,1.13,1.05,.29],
    [clash,-3.5,.37,east],[ship,-3.11,.04,east],[won,-2.96,.65,east],
    [nerves,-2.86,1.42,2.03],[wild,-3.13,1.62,-2.68],[lone,-3.58,.77,-2.64],
    [stronger,-4.21,.55,-.63],[pairs,-4.67,1.63,.43],[quarry,-4.57,2.82,.05],
    [hide,-5.02,4.52,.28],[lamp,-4.31,5.59,1.1],[fall,-3.95,5.1,2.69],
    [prey,-3.2,4.62,west],[hush,-3.87,4.33,west],[clang,-4.03,4.43,west],
    [splash,-4.53,4.63,west],[count,-2.46,1.84,bow,1.42,.97],[70,-1.64,-1.38,[0,0]])
  const curly=drop('curly',launch,[first,4.37,2.91,-2.49,1.77,1.33,.28],
    [clash,3.28,2.2,bow],[ship,3.68,1.67,-2.08],[won,3.04,2.12,west],
    [onset,2.09,2.06,2.91],[wild,3.45,1.74,east],[lone,3.35,2.63,east],
    [stronger,3.82,3.15,.86],[defence,4.15,3.57,.76],[pairs,3.82,4.32,east],
    [sea,4.77,4.51,east],[find,4.18,3.93,west],[flash,3.38,2.95,west],
    [blind,2.81,2.74,west,1.92,.84,.24],
    [prey,2.23,2.13,.73],[clang,3.12,3.09,.35],[splash,3.69,3.1,-1.01],
    [count,3.14,2.61,-1.18],[70,1.44,1.44,[-.84,-.04]])
  const tootles=drop('tootles',down,[launch,2.78,3.13,2.97,1.69,1.04,-.36],
    [clash,2.14,1.48,1.99],[echo,2.08,1.29,1.94],[together,1.54,.35,east],
    [won,1.98,1.63,2.83],[run,2.27,1.18,east],[wild,2.78,.56,east],
    [weight,3.71,.74,east],[stronger,3.91,.84,east,.47,.2],
    [defence,3.69,1.12,east],[pairs,4.15,1.28,east],[quarry,4.68,1.16,east],
    [sea,4.54,1.18,east],[find,2.38,.87,west],[lamp,.91,1.47,west],
    [blind,.24,3.87,-.54],[prey,-1.79,2.19,-.59],[steel,-2.16,3.41,-.54],[hush,-2.64,4.43,west],
    [clang,-3.39,4.21,west],[splash,-3.28,4.09,2.56],[count,-1.22,2.19,2.3,1.24,.33],
    [70,-1.76,1.16,[-.84,-.04]])
  const firstTwin=drop('twin1',charge,[launch,2.16,-4.33,.06,1.51,.81,.16],
    [clash,2.84,-3.38,-.32],[echo,2.72,-3.36,-.27],[ship,2.93,-3.01,.14],
    [together,2.51,-1.53,.27,2.08,.97,.22],[won,1.61,-.29,-.23],[nerves,.51,1.1,east],
    [wild,1.17,1.65,2.38],[lone,2.38,.54,.54],[weight,2.17,1.04,.16],
    [defence,1.57,1.8,east],[sea,1.71,1.86,bow],[find,1.53,2.3,east],
    [flash,1.45,2.59,east],[steel,2.61,3.49,east],[clang,2.14,4.11,east],
    [splash,2.35,3.62,bow],[count,.44,.22,bow,1.83,.91],[70,-.09,-1.78,[-.84,-.04]])
  const secondTwin=drop('twin2',down,[first,-1.22,3.24,2.44,1.34,1.19,-.25],
    [clash,.27,2.23,bow],[echo,.37,2.19,bow],[together,-.19,2.12,bow],
    [onset,-.32,2.58,-2.47],[run,-.39,1.78,west],[wild,-.84,2.47,2.98],
    [lone,-1.06,2.66,2.09,1.96,.83,-.19],[weight,-1.23,2.39,-1.04],
    [defence,-1.09,2.87,-.82],[pairs,-1.81,3.59,-.42],[hide,-1.28,4.16,-.39],
    [find,-1.29,3.72,-.89],[flash,-1.71,3.96,.75],[blind,.38,2.53,bow],
    [prey,.46,1.14,west],[steel,.01,1.72,west],[clang,.42,2.8,-.02],
    [splash,.17,3.43,-2.95],[70,.26,1.83,[-.84,-.04]])
  const michael=drop('michaelIsland',launch,[first,-.36,3.96,2.43,1.91,.89,-.19],
    [echo,1.18,1.85,-2.48],[together,.8,1.99,bow],[won,.74,1.78,-1.28],
    [nerves,.02,2.41,west],[wild,.17,2.16,west],[weight,-.18,2.83,-1.24],
    [pairs,-.67,3.52,-1.14],[hide,-1.02,3.16,-.48],[flash,-.62,2.09,-.08],
    [blind,-.52,1.52,bow],[prey,-.512,1.28,bow],[steel,-.39,1.46,-1.77],
    [clang,-.68,1.98,1.83],[splash,-.09,1.36,1.58],[70,.76,.83,[-.84,-.04]])
  const slightly=drop('slightly',launch,[echo,.51,4.17,2.71,1.42,.42,-.36],
    [together,1.63,3.49,2.32],[nerves,.38,3.58,-2.51],[lone,2.47,3.68,east],
    [defence,3.78,2.4,east],[sea,3.04,2.19,east],[hide,.66,3.41,west],
    [find,-.79,4.6,-.24],[seek,-1.42,6.21,west],[lamp,-2.1,6.6,west],
    [flash,-.87,5.93,bow],[blind,-.84,3.65,bow],[prey,-1.56,2.63,2.86],
    [hush,1.04,3.49,1.22],[clang,2.25,3.24,1.17],[splash,2.78,2.49,west],
    [count,2.47,1.42,west],[numbers[6],2.9,1.36,[-.84,-.04]])
  d.block((p,t)=>{
    if (p>=70) return
    for (const route of [john,nibs,curly,tootles,firstTwin,secondTwin,michael,slightly]) route(p)
    if (p>weight) child.tootles.fly(peak(p,weight,stronger,defence)+peak(p,splash,count,70))
    if (p>flash) child.curly.fly(peak(p,flash,blind,prey),.47)
    if (p>ship) child.twin1.fly(peak(p,ship,together,won),.72)
    if (p>wild) child.twin2.fly(peak(p,wild,lone,weight),.43)
    for (const a of [child.johnIsland,child.nibs,child.twin1]) {
      if (p>=splash) a.fly(hold(p,splash,count,count,70),.64)
    }
    const {mullins,giant,cookson,smee,noodler,sailor,sailor2}=men
    eyes(d,child.johnIsland,t,peter,[charge,noodler],[fall,sailor2],[splash,c.hook])
    eyes(d,child.nibs,t,peter,[down,noodler],[lamp,sailor2],[splash,c.hook])
    eyes(d,child.tootles,t,peter,[charge,sailor],[together,smee],[sea,sailor2],[splash,c.hook])
    eyes(d,child.curly,t,peter,[charge,sailor],[won,giant],[run,sailor],[sea,giant],[splash,c.hook])
    eyes(d,child.twin1,t,peter,[down,mullins],[ship,giant],[splash,c.hook])
    eyes(d,child.twin2,t,peter,[charge,cookson],[steel,child.michaelIsland],[splash,c.hook])
    eyes(d,child.michaelIsland,t,peter,[charge,child.twin2],[echo,cookson],[steel,c.hook])
    eyes(d,child.slightly,t,peter,[echo,smee],[sea,noodler],[lamp,cookson],[prey,giant],
      [splash,vec(-5.85,-.19,4.32)],[count,c.hook],[numbers[0],noodler],[numbers[1],vec(-5.1,.77,4.3)],
      [numbers[2],cookson],[numbers[3],c.hook],[numbers[4],giant],[numbers[5],vec(5.3,.39,2.77)],
      [numbers[6],c.hook])
    child.michaelIsland.pose('brace',.59*peak(p,blind,prey,steel))
    child.michaelIsland.mood.brow=-.57*peak(p,blind,prey,steel)
    child.michaelIsland.mood.jaw=.37*peak(p,prey,steel,hush)
    child.twin1.pose('crouch',.68*peak(p,onset,nerves,run))
    child.nibs.pose('brace',.49*peak(p,wild,weight,stronger))
    child.tootles.mood.lean=-.29*peak(p,weight,stronger,defence)
    child.curly.mood.tilt=.11*peak(p,pairs,sea,find)
    child.slightly.mood.bend=.12*hold(p,hide,seek,blind,prey)
    const tally=numbers.reduce((y,at,i)=>y+(i%2?-.11:.16)*peak(t,d.phase(at)-.11,d.phase(at),d.phase(at)+.13),0)
    child.slightly.mood.nod=tally
  })
  d.contact((p,t)=>{
    const a=child.slightly
    const left=hold(t,d.phase(lamp)-.41,d.phase(lamp),d.phase(lamp)+.28,d.phase(lamp)+.53)
    const middle=hold(p,seek,flash,blind,prey)*(1-left)
    const right=hold(p,steel,hush,clang,splash)
    const light=Math.max(left,middle,right)
    const lift=hold(p,find,seek,blind,prey)+right
    const sweep=.11*sin(3.61*t)*hold(p,hide,seek,clang,splash)
    const handle=a.hand('right',a.local(-.259,1.12+.62*lift,.336+.117*lift),1,.94)
    a.hand('left',handle.clone().add(vec(.05,-.237,.02)),.94*lift,.41,.043)
    const countOn=hold(p,count,numbers[0],numbers[6],70)
    if (countOn) {
      const i=Math.max(0,numbers.findLastIndex(at=>p>=at))
      const up=peak(t,d.phase(numbers[i])-.16,d.phase(numbers[i]),d.phase(numbers[i])+.16)
      a.hand('left',a.local(.151,1.22+.097*up,.373),countOn,.93,.18)
      fingers(a,'L',i%5||5,countOn*up)
    }
    const face=men.noodler.at('eyeL').lerp(men.cookson.at('eyeL'),ease(t,d.phase(lamp)+.29,d.phase(flash)-.24))
      .lerp(men.giant.at('eyeL'),d.u(p,prey,steel))
    const beam=light+(1-light)*ease(p,count,numbers[6])
    rack.light(t,handle,a.yaw,sweep+.06*sin(2*t),beam,light ? face : a.local(0,.73,1.9))
  })
}

/** Four different ways out: surrender to the river, swim, hide, stand.
 * Those who fall on the boards are left in the recesses, out of the
 * clear ring. Keep the waist plank Michael remembers at 100. */
function rout(c: Deck, q: Score) {
  const {d,men,child,peter}=c
  const {down,charge,first,clash,echo,ship,together,won,onset,nerves,run,wild,lone,weight,stronger,
    defence,pairs,quarry,sea,hide,find,lamp,flash,blind,fall,prey,steel,hush,clang,cry,splash}=q
  const {sailor,sailor2,smee,giant,cookson,noodler}=men
  const swims=wash(d.s,'The bo’sun · a swimmer',7.08,1.17)
  const firstWake=wash(d.s,'The starboard leap',7.14,4.32)
  const lastWake=wash(d.s,'The port leap',-7.14,4.43)
  function descend(a: Performer, z:number, side:number, t:number, hit:number, swimmer=false) {
    const dt=t-hit
    if (dt< -1.68) return
    if (dt< -1.032) {
      const u=ramp(dt,-1.68,-1.032)
      a.place(mix(side*5.02,side*5.65,u),z,side*east,1.02*u+.26*sin(PI*u))
      a.pose('jump',sin(PI*u),.88*u)
    } else overboard(a,dt,side*(swimmer?7.08:7.14),z,side*5.65,swimmer)
  }
  const start=(k:Hand):Mark=>[down,...rush[k],[0,-3.08]]
  d.block((p,t)=>{
    smee.route(p,start('smee'),[first,2.09,-1.34,-.27],[echo,2.44,-.82,-.31],
      [together,2.74,.37,west],[won,3.45,.93,west],[run,3.94,1.14,-1.7],
      [wild,4.05,.68,west],[lone,4.78,.73,west],[weight,4.96,.97,west],
      [defence,4.82,1.17,-1.28],[pairs,5.15,1.21,west],[quarry,5.02,1.17,east])
    sailor.route(p,start('sailor'),[first,2.72,.23,.41],[clash,3.14,.96,.09],
      [together,3.21,1.37,-.03],[won,3.99,1.74,west],[onset,3.74,2.06,west],
      [run,4.08,2.2,west],[wild,4.69,1.79,west],[lone,4.4,2.72,west],
      [stronger,4.43,4.06,-2.44],[defence,4.89,4.13,-2.24],[pairs,4.96,4.29,west],
      [quarry,5.02,4.32,east])
    sailor2.route(p,start('sailor2'),[first,-2.12,-.98,1.16],[ship,-1.67,-.13,-.51],
      [together,-2.59,-.32,-1.07],[nerves,-3.78,-.27,1.59],[wild,-4.15,-.23,east],
      [weight,-4.63,-.09,1.43],[pairs,-4.84,.57,.67],[hide,-5.05,2.36,1.69],
      [lamp,-4.86,3.68,1.26],[fall,-4.82,4.21,east],[hush,-5.11,4.39,east],
      [clang,-5.13,4.43,east],[cry,-5.02,4.43,west])
    const firstHit=d.phase(sea), lastHit=d.phase(splash)
    descend(smee,1.17,1,t,firstHit+.42,true)
    descend(sailor,4.32,1,t,firstHit)
    descend(sailor2,4.43,-1,t,lastHit)
    swims(t-firstHit-.42)
    firstWake(t-firstHit)
    lastWake(t-lastHit)
    eyes(d,smee,t,peter,[first,child.tootles],[pairs,vec(6.33,-1.2,1.17)])
    eyes(d,sailor,t,peter,[charge,child.curly],[won,child.tootles],[run,child.curly],[quarry,vec(6.43,-1.64,4.31)])
    eyes(d,sailor2,t,peter,[ship,child.johnIsland],[hide,child.nibs],[cry,vec(-6,.12,4.43)])
    giant.route(p,start('giant'),[echo,1.06,-.84,.13],[together,1.26,.76,1.87],[won,1.73,.91,2.79],
      [nerves,1.86,.64,-.8],[wild,2.21,.86,-.78],[lone,2.47,1.73,2.82],
      [defence,2.73,1.86,west],[sea,2.33,1.72,.13],[find,2.72,2.48,west],
      [flash,2.78,2.77,west],[prey,3.32,3.09,-2.31],[steel,3.82,3.44,west],
      [clang,3.36,4.17,west],[cry,3.49,4.26,west])
    cookson.route(p,start('cookson'),[first,-.51,.16,.41],[clash,.33,1.03,.04],
      [together,.14,1.02,.19],[won,-.52,1.59,east],[nerves,-1.06,1.19,east],
      [wild,-.79,1.61,.37],[weight,-1.4,2.96,east],[defence,-1.62,3.24,east],
      [pairs,-1.88,4.41,2.92],[hide,-2.31,4.74,east],[find,-1.88,4.91,east],
      [flash,-1.37,4.78,.36],[blind,-1.18,2.5,bow],[fall,-1.05,1.37,2.62],
      [prey,-.512,.692,.03],[steel,-2.13,.35,east],[hush,-3.45,-.24,east])
    noodler.route(p,start('noodler'),[first,-1.93,-.14,-.52],[clash,-2.31,.12,-.11],
      [echo,-2.39,.12,.03],[ship,-2.19,.26,west],[won,-2.21,.66,west],
      [onset,-2.65,.44,east],[wild,-3.9,.57,east],[weight,-4.33,1.42,east],
      [defence,-4.79,.96,east],[pairs,-4.85,2.19,bow],[quarry,-4.41,3.23,bow],
      [hide,-3.52,6.58,-2.61],[lamp,-3.36,6.52,east],[fall,-3.2,6.36,east])
    const fear=peak(p,nerves,wild,lone)
    giant.mood.twist=.41*fear
    giant.mood.brow=-.58*peak(p,ship,won,run)
    giant.pose('brace',.62*peak(p,ship,won,run))
    eyes(d,giant,t,peter,[together,child.twin1],[nerves,smee],[wild,child.twin1],[prey,child.curly])
    eyes(d,noodler,t,peter,[clash,child.johnIsland],[weight,child.nibs],[hide,child.slightly])
    eyes(d,cookson,t,peter,[clash,child.twin2],[won,child.michaelIsland],[hide,child.slightly],[fall,child.michaelIsland])
    for (const [a,light,stumble] of [[noodler,lamp,fall],[cookson,flash,prey],[giant,hush,cry]] as const) {
      const hit=hold(t,d.phase(light)-.08,d.phase(light)+.15,d.phase(stumble),d.phase(stumble)+.27)
      a.mood.pupil=3.32-1.71*hit
      a.mood.lids=.93*hit
      a.mood.grief=.65*hit
      a.mood.bend+=.22*peak(p,quarry,hide,find)-.13*hit
      a.mood.shake=.31*hit*sin(7*t)
      a.pose('crouch',.51*hold(p,quarry,hide,find,lamp))
    }
    for (const [a,at] of [[noodler,fall],[cookson,hush],[giant,cry]] as const) {
      const flat=ease(t,d.phase(at),d.phase(at)+.923)
      a.pivot.position.y=.172*flat
      a.pivot.rotation.x=-east*flat
      a.pivot.rotation.z=.19*flat
      a.mood.lids=Math.max(flat,a.mood.lids)
      a.rest(flat)
    }
  })
  d.contact(p=>{
    for (const [a,light,end] of [[noodler,lamp,fall],[cookson,flash,prey],[giant,hush,cry]] as const) {
      a.hand('left',a.at('eyeL',.041,.028,.097),hold(p,light-.003,light+.004,end,end+.006),.19)
    }
  })
}

function lastMan(c: Deck,q: Score) {
  const {d,men:{mullins:a},peter:b,wendy,hook,knife}=c
  const {cleave,down,charge,first,clash,echo,ship,together,won,onset,nerves,run,wild,lone,
    weight,defence,pairs,sea,hide,find,flash,prey,hush,clang,splash,count,circle,charm,fire,match,close,clear,
    iron,buckler,another,hit,mullins,spring}=q
  const dropped=loose(d.s)
  dropped.fling(vec(0,0,0),2)
  d.block((p,t)=>{
    a.route(p,[68,...rush.mullins,[0,-3.08]],[down,...rush.mullins,[0,-3.08]],
      [first,2.02,-2.15,-1.9],[clash,2.56,-2.17,west],[echo,2.64,-2.25,bow],
      [ship,2.74,-1.89,west],[together,2.11,-1.12,west],[won,2.57,-1.43,west],
      [onset,3.16,-1.68,west],[run,4.19,-1.49,west],[wild,4.61,-1.62,west],
      [lone,4.87,-2.3,-1.23],[defence,4.58,-2.14,west],[sea,4.49,-1.18,west],
      [find,4.44,-2.54,-1.23],[flash,3.44,-2.05,-1.43],[prey,2.73,-1.56,east],
      [clang,3.17,-1.03,west],[splash,4.41,-1.29,west],[count,5.16,-1.33,west],
      [circle,4.72,-1.14,west],[fire,4.41,-1.68,west],[match,4.88,-.14,2.92],
      [close,4.67,.94,-2.65],[clear,4.54,.23,bow],[iron,4.81,-1.44,-1.83],
      [buckler,4.07,-2.21,-1.04],[another,4.08,-2.11,west],[hit,4.13,-2.14,west],
      [mullins,4.13,-2.14,.04])
    const finish=ease(t,d.phase(hit)+.21,d.phase(mullins))
    a.pivot.position.y=.173*finish
    a.pivot.rotation.x=-east*finish
    a.rest(finish)
    a.watch(b,1-finish)
    a.mood.lids=finish
    a.mood.grief=.32*peak(p,down,charge,clash)+.62*peak(p,another,hit,mullins)
    a.mood.jaw=.48*peak(p,another,hit,mullins)
    const soar=peak(p,mullins,spring,71)
    b.route(p,[68,0,-3.08,0],[charge,0,-3.08,.24],[first,.8,-2.36,east,.38],
      [clash,1.33,-2.17,east,.31],[echo,1.22,-1.87,east],[ship,1.48,-1.78,east],
      [together,.94,-1.08,east],[won,1.32,-1.53,east],[onset,2.04,-1.74,east,.24],
      [nerves,2.36,-1.33,east],[wild,3.36,-1.61,east],[lone,3.59,-1.81,1.92],
      [weight,3.95,-1.63,2.52,.47],[defence,3.41,-2.15,east],[pairs,3.53,-1.72,.99],
      [hide,3.27,-1.51,east],[find,3.29,-2.21,east],[flash,3.01,-2.87,.51],
      [prey,3.84,-1.77,-1.34,.57],[hush,2.71,-.87,west,1.87,1.04],
      [clang,2.03,-1.01,east],[splash,3.36,-1.38,east],
      [count,3.93,-1.3,east],[charm,3.57,-1.61,east],[fire,3.21,-1.67,east,.22],
      [match,4.61,-1.32,.13],[close,4.33,-.26,.39],[clear,4.37,-.98,.33],
      [iron,3.68,-2.12,1.17],[buckler,3.03,-1.72,2.02],
      [another,2.85,-2.12,east],[hit,3.129,-2.17,east,.19],[mullins,3.11,-1.91,-.71],
      [spring,2.67,-1.53,-.83,1.43,.76,-.18],[71,1.12,-.04,west])
    const flight=hold(p,charge,first,clash,echo)+peak(p,won,onset,nerves)+peak(p,lone,weight,defence)
      +hold(p,flash,prey,hush,clang)+peak(p,charm,fire,match)+peak(p,another,hit,mullins)+soar
    b.fly(flight,.37)
    b.mood.wind=.89*flight
    b.mood.brow=-.41*peak(p,cleave,down,clash)-.56*peak(p,another,hit,mullins)
    b.mood.smile=.63*(1-d.u(p,down,clash))+.19*peak(p,ship,together,onset)
    b.pose('brace',.39*d.u(p,spring,71))
    b.mood.bend=.17*peak(p,another,hit,mullins)
    eyes(d,b,t,hook,[down,c.child.nibs],[charge,a],[buckler,c.child.michaelIsland],[another,a],[mullins,hook])
    wendy.place(1.72,-3.55,turn(west,-.19,d.u(p,mullins,71)))
    wendy.mood.tears=.53+.34*hold(p,clear,iron,hit,71)
    wendy.mood.grief=.48*peak(p,clear,buckler,spring)
    wendy.mood.brow=.41*peak(p,another,hit,71)
    wendy.watch(b)
  })
  d.contact(p=>{
    sheathe(knife,b)
    b.hand('left',b.local(.57,1.61,.16),peak(p,cleave,down,first),.17,.08)
    wendy.hand('right',wendy.at('chest',.04,.11,.176),hold(p,iron,buckler,hit,71),.19)
  })
}

export function battle(c: Deck,rack: Rack) {
  c.d.s.view(2.56,1.28,.34,-2.52,1.22)
  c.d.follow(c.peter,c.hook)
  const q=score(c)
  sorties(c,rack,q)
  rout(c,q)
  lastMan(c,q)
  closeRing(c,q)
  skirmish(c,rack,q)
}
