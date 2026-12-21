import { ease, hold, mix, peak, vec, type Direction } from '../direction'
import { ashore, captain, eyeLevel, iron } from './company'
import { east, mark, west, type Lagoon } from './waterline'

const { sin, cos, PI }=Math

export function codfish(d: Direction,set: Lagoon) {
  const {hook,smee,starkey,peter,wendy,lantern}=captain(d,set)
  d.s.view(.29,6.18,.27,.24,.85)
  d.guide(hook)
  const other=mark(d,'The spirit of the lagoon',true)
  d.cue(69,'Turn on the men before the smile left over from the oath has gone.')
  const sharp=d.word(69,'abruptly','Point to the severed line. Their eyes go to his face instead.')
  const joke=d.word(70,'playful humour','They exchange the cautious beginnings of a grin.')
  const pleased=d.word(71,'complacently','Smee is the first to finish the grin. Both hands well out of his pockets.')
  const go=d.word(71,'let her go','He opens the fingers. His face expects praise.')
  const echo=d.word(72,'Let her go','Hook catches back the words with his left hand.')
  const orders=d.word(73,'own orders','The hand that made the decision is now completely empty.')
  const falter=d.word(73,'faltered','Smee can no longer meet the eyes. Transfer the explanation to Starkey.')
  const explain=d.word(74,'over the water','Starkey traces the path the order took, right across the lagoon.')
  const brimstone=d.word(75,'Brimstone','Get inside their little circle in a stride.')
  const rage=d.word(75,'cozening','Show Smee precisely the distance between spectacles and iron.')
  const black=d.word(75,'black with rage','The red in his pupils becomes the brightest thing in his face.')
  const truth=d.word(75,'believed','Look at them in turn, no movement at all below the chin.')
  const start=d.word(75,'startled','The light in him goes out. The left thumb comes off Smee’s shoulder.')
  const lads=d.word(75,'Lads','The tone of voice that petulant children use to make up.')
  const deny=d.word(75,'gave no','Let the iron sag. He is trying not to shake.')
  const queer=d.word(76,'queer','Smee rubs the place the thumb has been.')
  const fret=d.word(76,'fidgeted','A heel worries the slate, fingers go to a brim, Hook shifts his collar.')
  const quiver=d.word(76,'quiver','Suppress the last visible shake but let it get into the throat.')
  const spirit=d.word(77,'Spirit','Speak to the whole circumference. The children dip both heads low.')
  const hear=d.word(77,'hear me','Listen back through the curve of the hook.')
  const quiet=d.word(78,'quiet','Wendy holds up one finger. Peter leans very earnestly towards it.')
  const disobey=d.word(78,'immediately','He ducks round the finger. Assume the voice and the shoulder of Hook.')
  const answer=d.word(79,'Odds','The quietest possible preparation, the loudest possible reply.')
  const returnCall=d.word(79,'hear you','Close the same iron circle with his own small fingers.')
  const blanch=d.word(80,'blanch','The captain alone holds his ground.')
  const cling=d.word(80,'clung','The two others grab each other by the upper arms. Neither will let go.')
  const challenge=d.word(81,'Who are you','Hook draws himself up, arm extended into empty water.')
  const name=d.word(82,'James Hook','One claimant lays a hand on his heart; the other checks that his is there.')
  const title=d.word(82,'Jolly Roger','Give a small formal bow on the name of the ship.')
  const firstNo=d.word(83,'are not','Reject the title with an open hand.')
  const secondNo=d.word(83,'are not','Repeat with the hand closed; a hitch in the voice.',2)
  const mimic=d.word(84,'Brimstone','Peter reproduces even the angle of the captain’s crooked arm.')
  const anchor=d.word(84,'cast anchor','Let the little hook drop straight beneath the surface.')
  const charm=d.word(85,'ingratiating','Call back the iron. Offer the other hand instead.')
  const bow=d.word(85,'humbly','Bend from the hips, too far for a captain.')
  const ask=d.word(85,'who am I','A touch at his own throat. Ask it quite seriously.')
  const fish=d.word(86,'codfish','Peter makes the least possible fish mouth.')
  const only=d.word(86,'only','One little fin waves above the water, and down it goes.')
  const blank=d.word(87,'blankly','Repeat the shape of that mouth. Still no reaction in the eyes.')
  const broken=d.word(87,'spirit broke','Only now: abandon the lifted head, then both shoulders.')
  const back=d.word(87,'draw back','The men let each other go in order to retreat farther.')
  const mutter=d.word(88,'captained','The two elbows turn in, two mouths moving in a conspiracy.')
  const shame=d.word(88,'lowering','Starkey brusquely smooths his cuffs. Smee looks at his shoes.')
  const dogs=d.word(89,'dogs','They smell his weakness; one sharp step for the pair of them.')
  const far=d.word(89,'scarcely','Hook does not see this. Follow his pale reflection on the iron.')
  const own=d.word(89,'his own','Cover the bright part with the thumb; the face disappears.')
  const slip=d.word(89,'ego slipping','Something is escaping between his fingers. Try to catch it without looking up.')
  const plea=d.word(89,'desert me','His lips come down to the empty hand. Beg it to stay.')
  const gone=d.word(89,'hoarsely','Close on air, the whisper intended for no one on the rock.')

  d.block((p,t)=>{
    const gag=hold(p,sharp,joke,go,echo), guilt=peak(p,echo,orders,falter)
    const disbelief=hold(p,brimstone,rage,black,truth)
    const jolt=peak(p,truth,start,deny)
    const tremor=hold(p,start,lads,fret,spirit)
    const call=hold(p,quiver,spirit,hear,quiet)
    const terror=hold(p,returnCall,cling,blank,back)
    const holdFast=hold(p,blanch,cling,broken,back)
    const testimony=peak(p,challenge,name,title)
    const denial=peak(p,title,firstNo,secondNo)+.83*peak(p,firstNo,secondNo,mimic)
    const court=hold(p,anchor,charm,bow,ask)
    const loss=ease(p,blank,broken)
    const plead=hold(p,own,slip,plea,gone)
    hook.route(p,[69,-.806,.184,west+.13],[sharp,-.941,.207,west+.44],
      [go,-.941,.207,west+.44],[echo,-.891,.338,-.73],[explain,-.81,.18,west-.57],
      [brimstone,-.73,.21,west+.64],[rage,-.864,.499,west+.22],
      [start,-.864,.499,west+.22],[deny,-.569,.23,west-.14],
      [fret,-.349,.37,west+.66],[quiver,-.305,.398,east-.39],
      [hear,.188,.417,east+.05],[blanch,.188,.417,east+.05],
      [challenge,.383,.424,east-.18],[secondNo,.447,.412,east+.088],
      [anchor,.268,.387,east-.077],[bow,.172,.476,east-.13],
      [broken,.172,.476,east-.13],[back,-.082,.492,west-.58],
      [mutter,-.082,.492,west-.58],[far,-.193,.39,west-.66],
      [own,-.311,.296,.33],[gone,-.408,.31,.41])
    smee.route(p,[69,-1.263,.726,-2.98],[joke,-1.235,.822,2.24],
      [pleased,-1.341,.841,2.28],[rage,-1.504,.689,1.91],[deny,-1.493,.752,east+.31],
      [queer,-1.361,.938,east+.26],[fret,-1.284,.833,east+.53],
      [blanch,-1.204,.908,east+.042],[cling,-1.357,.636,-PI+.04],
      [broken,-1.357,.636,-PI+.04],[back,-1.637,1.116,east+.18],
      [mutter,-1.635,.97,2.65],[shame,-1.622,1.032,2.24],[dogs,-1.29,.88,east+.279],
      [far,-1.34,.9,east+.05])
    starkey.route(p,[69,-1.69,-.124,.61],[joke,-1.591,-.23,.174],
      [falter,-1.591,-.23,east-.43],[explain,-1.484,-.353,east+.32],
      [black,-1.527,-.389,east-.3],[fret,-1.238,-.47,east-.52],
      [quiver,-1.294,-.319,east-.21],[blanch,-1.249,-.329,east+.061],
      [cling,-1.376,.028,.03],[broken,-1.376,.028,.03],
      [back,-1.876,-.318,east-.31],[mutter,-1.738,-.209,-.01],
      [shame,-1.738,-.209,.23],[dogs,-1.466,-.251,east-.2],[far,-1.66,-.26,east-.22])
    hook.mood.brow=-.94*disbelief+.42*jolt+.17*court-.54*denial+.61*loss
    hook.mood.flush=.99*disbelief+.29*denial+.1*loss
    hook.mood.smile=.061*gag-.21*disbelief+.22*court
    hook.mood.shake=tremor*.039*sin(26*t)+denial*.226*cos(7.58*t)
    hook.mood.twist=-.29*disbelief+.39*call-.23*testimony
    hook.mood.grief=.14*tremor+.27*peak(p,name,title,firstNo)+.86*loss
    hook.mood.pupil+=.29*jolt-.65*disbelief
    hook.mood.lids=.17*disbelief+.46*peak(p,only,blank,broken)+.73*peak(p,plea,gone,90)
    hook.mood.jaw=.17*guilt+.23*peak(p,hear,quiet,answer)+.28*peak(p,only,blank,broken)
    hook.mood.round=.45*peak(p,fish,blank,broken)
    hook.mood.nod=-.28*call-.11*denial+.31*loss+.14*plead
    hook.mood.bend=.25*disbelief-.14*jolt+.41*court+.26*loss+.14*plead
    hook.mood.lean+=.082*tremor*cos(8.9*t)+.08*peak(p,fish,only,blank)
    hook.watch(p<sharp ? vec(-1.86,0,-.2) : p<falter ? smee : p<brimstone ? starkey : p<truth ? smee
      : p<quiver ? starkey : p<broken ? peter : p<far ? smee : hook.local(.1,1.32,.27))

    smee.mood.smile=.51*gag+.28*peak(p,joke,pleased,go)
    smee.mood.jaw=.21*guilt+.42*terror
    smee.mood.grief=.57*disbelief+.72*terror
    smee.mood.brow=.58*jolt+.46*terror-.31*peak(p,mutter,shame,dogs)
    smee.mood.bend=-.31*disbelief+.164*terror+.19*peak(p,mutter,shame,dogs)
    smee.mood.lean+=.059*hold(p,queer,fret,quiver,spirit)*sin(6.1*t)
    smee.mood.tilt=.19*gag-.18*holdFast
    starkey.mood.brow=.41*peak(p,falter,explain,brimstone)+.76*holdFast
    starkey.mood.smile=.29*gag-.13*terror
    starkey.mood.lids=.27*disbelief+.38*holdFast
    starkey.mood.grief=.57*terror
    starkey.mood.bend=.16*holdFast+.13*peak(p,mutter,shame,dogs)
    starkey.mood.tilt=-.17*gag+.16*holdFast
    smee.watch(p<pleased||holdFast||p>=mutter && p<shame ? starkey:hook)
    starkey.watch(p<pleased||holdFast||p>=mutter && p<shame ? smee:hook)
    const poise=hold(p,quiet,disobey,only,blank)
    const listen=peak(p,spirit,hear,quiet)
    peter.pivot.position.y+=.076*poise-.13*listen+.117*peak(p,disobey,answer,returnCall)
    wendy.pivot.position.y-=.086*listen
    peter.pivot.rotation.y+=.91*peak(p,hear,quiet,disobey)
    peter.mood.bend+=.31*peak(p,name,title,firstNo)-.14*peak(p,secondNo,mimic,anchor)
    peter.mood.brow=-.61*poise
    peter.mood.smile=.33*peak(p,quiet,disobey,answer)+.49*peak(p,ask,fish,blank)
    peter.mood.round=.57*peak(p,ask,fish,only)
    peter.mood.tilt=-.29*peak(p,fish,only,blank)
    peter.mood.nod-=.26*poise
    wendy.mood.grief=.46*poise
    wendy.mood.brow=.56*peak(p,hear,quiet,answer)
    wendy.mood.shake=.18*sin(6*t)*peak(p,quiet,disobey,answer)
    peter.watch(p>=hear && p<disobey?wendy:hook)
    wendy.watch(peter)
  })
  d.contact((p,t)=>{
    ashore(d,lantern,t)
    const offer=hold(p,joke,pleased,go,echo)
    smee.hand('left',smee.local(.32,1.16,.41),offer,.12,.12,vec(0,1,0))
    smee.hand('right',smee.local(-.27,1.04,.438),offer,.14,.11,vec(0,1,0))
    starkey.hand('left',starkey.local(.19,1.57,.611),peak(p,falter,explain,brimstone),.67,.019)
    hook.hand('left',smee.at('armR'),hold(p,brimstone,rage,truth,start),.73)
    iron(hook,smee.at('eyeL',.02,0,.168),peak(p,brimstone,rage,truth),vec(0,1,0))
    smee.hand('left',smee.at('armR'),peak(p,deny,queer,fret),.31)
    starkey.hand('right',starkey.at('eyeR',-.076,.092,.105),peak(p,queer,fret,quiver),.37)
    const listen=peak(p,spirit,hear,quiet)
    iron(hook,hook.at('head',-.151,.037,.023),listen,vec(1,0,0))
    wendy.hand('right',peter.at('lips',0,.012,.141),peak(p,hear,quiet,disobey),.77,.01)
    peter.hand('right',peter.at('head',-.139,.042,.068),hold(p,disobey,answer,returnCall,blanch),.92,.27)
    const embrace=hold(p,blanch,cling,broken,back)
    // Reaching lifts the collar. Set the supporting arms before solving
    // their partners' shoulder contacts; take up the slack at full grip.
    if (embrace) for(let pass=0;pass<(embrace===1?2:1);pass++) {
      smee.hand('left',starkey.at('elbowR'),embrace,.86)
      starkey.hand('left',smee.at('elbowR'),embrace,.69)
      smee.hand('right',starkey.at('armL'),embrace,.72)
      starkey.hand('right',smee.at('armL'),embrace,.86)
    }
    hook.hand('left',hook.local(.21,1.51,.528),peak(p,cling,challenge,name),.24,.08)
    for(const a of [hook,peter]) a.hand('left',a.at('chest',0,.058,.173),peak(p,challenge,name,title),.08)
    const negative=peak(p,title,firstNo,secondNo)+peak(p,firstNo,secondNo,mimic)
    hook.hand('left',hook.local(.263,1.395,.447),negative,ease(p,firstNo,secondNo))
    peter.hand('right',peter.local(-.31,1.76-.61*ease(p,mimic,anchor),.231),
      hold(p,secondNo,mimic,anchor,charm),.96,.62)
    hook.hand('left',hook.local(.21,1.22,.41),peak(p,anchor,charm,bow),.09,.06,vec(0,1,0))
    hook.hand('left',hook.at('neck',.061,-.052,.099),peak(p,bow,ask,fish),.14)
    peter.hand('left',peter.local(.28,1.703,.28),peak(p,fish,only,blank),.08)
    starkey.hand('right',starkey.at('handL'),peak(p,mutter,shame,dogs),.34)
    const desperate=hold(p,dogs,far,own,slip)
    iron(hook,hook.local(-.086,1.392,.341),desperate,vec(1,0,0))
    hook.hand('left',hook.at('Hook point'),peak(p,far,own,slip),.42)
    const self=hold(p,own,slip,plea,90)
    const out=hook.local(.043,1.153,.476)
    const lips=hook.at('lips',.019,-.021,.086)
    hook.hand('left',out.lerp(lips,ease(p,slip,plea)),self,mix(.13,.97,ease(p,plea,gone)),.22,vec(0,1,0))
    other.copy(eyeLevel(peter)).lerp(eyeLevel(hook),ease(p,only,blank))
  })
}
