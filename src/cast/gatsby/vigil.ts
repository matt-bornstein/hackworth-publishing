import { band, button } from '../fitting/seams'
import { bob, brilliantine, brushBack, crop } from './barber'
import { brass, jet, millinery, pearl, silver } from './details'
import { frock, rosette } from './frocks'
import { build, study, walk } from './sitting'
import { chalk, check, jacket, linen, navy, patent, tan, white } from './tailoring'

// 5256: the officers who accompany Gatsby on the first call. Their
// service caps remain the ones already on the Fay porch marks.
walk('porch-officer', 'An officer on the Fay porch', 'tom',
  study([-6,11,-5,4,-3],[2,6,4,-4,8,5],[2,1,-1.39,4,3,-1],[-11,8,-4,5,2],[9,2,1,-2,-1],[0xd5a274,0x5c775e,29]),
  [-.039,1.047,.156,.056,.718], brilliantine([0x674425,0xc28d4d],[42,54,39,94,106],-14,4,7,13),
  build([[184,143,124],[157,137,119],[206,178,155],[223,147,132]],[83,71,61,62,47],[48,61,57,93]),
  jacket('Camp Taylor · the tall caller', 'army', [0x776b43,0x857649,linen,tan],
    { boot:0x6b452c, clasp:brass, length:129, welt:0x514329 }))
walk('leave', 'A young officer on leave', 'gatsby',
  study([-5,7,12,-6,5],[6,-3,4,8,-3,7],[-2,-1,2.13,4,2,3],[15,-6,4,-4,-2],[13,8,3,2,2],[0xbb835a,0x6e422e,24]),
  [-.026,1.167,.14,.168,.701], crop([0x412714,0x886637],[47,56,51,88,109],6,1.71,.93,3),
  build([[174,138,127],[149,138,106],[176,163,137],[211,127,114]],[74,63,54,61,41],[46,61,58,89]),
  jacket('Day pass · olive tunic', 'army', [0x6d6748,0x675f44,linen,tan],
    { boot:0x512f1c, clasp:brass, length:92, welt:0x3d4231 }))
walk('settee', 'A guest on the wicker settee', 'daisy',
  study([6,-4,-8,-5,3],[4,3,-2,5,-3,4],[-1,-2,2.03,4,-2,4],[12,6,-1,3,1],[17,6,2,3,-2],[0xd19370,0x763825,23]),
  [-.006,1.213,.077,.193,.684], bob([0x753719,0xce7a39],7,11,89,-5,5.19,'roll'),
  build([[166,143,109],[131,124,88],[179,169,116],[165,108,103]],[69,51,44,51,36],[39,51,53,66]),
  frock('Fay porch · tea rose and crochet', 'tea', [0xa1675a,0xb28462,0xe2c2a9],[205,273,181,17,9],
    { waist:.286, boot:0x633e2d, detail:s=>rosette(s,.761,.676,linen,brass) }))

// 5342–61: a clean young civilian cuts in as the letters become less
// certain. Silver dress studs pick out his front against the dark silk.
walk('partner', 'A young dancing partner', 'guest',
  study([8,11,12,4,-2],[3,1,5,-6,6,-3],[2,1,1.49,5,3,4],[-12,-6,3,-3,0],[14,9,3,2,1],[0xe4b995,0x637c92,23]),
  [-.032,1.138,.118,.212,.683], brilliantine([0x5a2a21,0x9f5742],[51,54,46,94,115],18,9,11,14),
  build([[174,142,116],[141,116,103],[176,146,116],[202,136,107]],[71,61,57,54,41],[76,67,63,85]),
  jacket('Louisville courtship · silk and silver', 'tails', [0x222637,jet,white,white],
    { facing:jet, clasp:silver, length:45, split:.29, shoe:{ upper:patent } },
    s=>button(s.metal,s.body,.582,.749,pearl,6,12)))

walk('flushing', 'A motorist helping Catherine', 'nick',
  study([-6,8,13,6,1],[7,-2,-3,9,4,-5],[1,-3,.74,-3,1,-2],[9,-8,4,-2,-1],[-8,7,-1,-3,2],[0xb57d57,0x53361e,41]),
  [.039,.873,.143,-.037,.701], brushBack([0x342921,0x9f8168],[34,41,27,98,114],6,-12,.47,3,.37),
  build([[197,163,141],[185,201,151],[206,188,151],[201,136,128]],[84,72,63,66,49],[69,71,67,93]),
  jacket('To Flushing · loose pinstripe', 'sack', [0x4a5149,0x514737,linen,0x6b2e29],
    { dye:chalk(0x4a5149,0xb48962,16,.26), length:132, lapel:1.12, shoe:{ upper:tan, mud:.437 } }),
  f=>millinery(f,'felt',0x6d553c,0x4f3423), .27)

walk('streetcar', 'A Louisville clerk', 'nick',
  study([8,11,-7,-6,1],[-4,2,6,-5,7,8],[-1,2,-1.7,4,1,2],[-8,7,-3,5,3],[-4,5,2,-2,-1],[0xcf946d,0x5a693e,29]),
  [.049,1.037,.106,.021,.681], brilliantine([0x643e2b,0xa87955],[39,53,44,96,113],9,6,3,18),
  build([[166,138,123],[164,149,122],[177,143,117],[192,137,121]],[74,61,56,58,42],[66,66,63,87]),
  jacket('The racing trolley · dark linen', 'sack', [navy,0x4f5355,linen,0x75402e],
    { width:.134, length:97, lapel:.86 }))
walk('day-coach', 'A Louisville traveller', 'lady',
  study([-6,8,13,-4,3],[3,-3,1,7,4,-3],[-2,1,1.14,7,3,-2],[16,5,-4,3,1],[11,19,3,2,1],[0x92583e,0x532919,32]),
  [.031,.954,.091,.096,.696], bob([0x271817,0x58362e],2,13,74,3,6.17,'roll'),
  build([[192,156,126],[147,143,104],[177,162,126],[193,117,111]],[74,56,51,53,38],[41,57,59,71]),
  frock('Day-coach · biscuit gabardine', 'walking', [0xaa8069,0xe3c492,0x674635],[223,253,162,13,8],
    { waist:.224, blouse:0xf8e9d7, boot:0x45302d }))

// 5699. The two roadside boys watched Wilson pass on foot. Their marks
// supply stature; the younger skulls, builds and clothes are fitted here.
walk('road-boy', 'Boys by the road', 'guest',
  study([7,-4,8,2,6],[6,5,-3,4,-1,-6],[2,2,-1.62,5,4,-1],[7,-3,6,-4,2],[14,12,3,3,-1],[0xc88860,0x513721,10]),
  [.024,1.213,.088,.163,.667], crop([0x432820,0x9d6944],[50,53,45,97,114],11,2.175,.92,8),
  build([[163,137,114],[147,133,96],[158,137,119],[177,113,99]],[63,54,49,56,39],[37,51,53,71]),
  jacket('Port Roosevelt · checked collar', 'shirt', [0x8f7257,0x4e3d2e,linen,navy],
    { dye:check(0x8f7257,0xc69259,0x714832,11), length:33, knickerbockers:true,
      leg:(_,h)=>h<.34?0x735a43:0x4e3d2e, shoe:{last:'deck',size:.847} },
    s=>{for(const {at} of s.legs)band(s.trousers,at,.319,.363,0x56432e,3,32)}), undefined,0,true)
walk('road-boy-2', 'Boys by the road', 'nick',
  study([-7,5,-5,-2,3],[-4,3,4,-6,6,7],[-2,1,2.1,3,1,4],[-9,5,-2,3,1],[-6,4,2,-1,2],[0xe3a877,0x527570,13]),
  [.051,1.063,.101,.047,.673], brilliantine([0x8f532e,0xe1b976],[43,55,48,91,113],-9,8,7,11,0,2.37),
  build([[164,128,101],[137,118,89],[167,141,97],[178,121,104]],[62,53,45,51,38],[39,52,55,68]),
  jacket('Gad’s Hill · school vest', 'vest', [navy,0x4a433f,linen,0x66362b],
    { clasp:brass, split:.631, knickerbockers:true, leg:(_,h)=>h<.34?0x847a5e:0x4a433f,
      shoe:{last:'plimsoll',upper:tan,size:.869} }), undefined,0,true)
walk('counter', 'A man at the restaurant door', 'wolfshiem',
  study([-5,-6,13,6,4],[4,7,-4,9,5,6],[2,2,-1.72,4,3,-2],[21,6,-5,4,-2],[13,11,2,2,2],[0xb97051,0x64472a,48]),
  [.074,.923,.151,.062,.734], brushBack([0x473328,0x816d56],[33,48,37,103,114],7,19,.71,5,.37),
  build([[195,168,142],[206,218,136],[191,182,157],[208,143,131]],[83,69,67,68,44],[73,74,69,98]),
  jacket('Sandwich counter · worn vest', 'vest', [0x726952,0x483728,0xe2c7aa,jet],
    { length:47, rumple:1.42 },s=>{for(const {at} of s.arms)band(s.coat,at,.396,.449,0x7c4a32,4,32)}),undefined,.361)
walk('passing', 'A motorist at the coffee counter', 'henry',
  study([-5,11,-7,-4,1],[6,1,3,4,-5,3],[-3,2,1.32,5,1,4],[16,-5,2,1,-3],[9,-8,3,-2,2],[0xcb855f,0x706353,56]),
  [.069,1.117,.116,.019,.689], brilliantine([0x635145,0xc1a991],[23,33,28,104,109],6,4,-7,16,.691),
  build([[177,143,121],[157,146,107],[171,151,148],[191,126,133]],[72,63,58,64,42],[67,66,61,83]),
  jacket('Passing car · russet duster', 'duster', [0x584d40,0x53473f,linen,0x67372b],
    { length:467, clasp:0x4f2e1b, rumple:1.39, shoe:{mud:.39} }),
  f=>millinery(f,'felt',0x584237,0x3f2c24))
