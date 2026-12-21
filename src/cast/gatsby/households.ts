import { band, button, buttons, piping, pocket } from '../fitting/seams'
import { bob, brilliantine, brushBack, crop } from './barber'
import { brass, finishFace, jet, millinery, moustache, pearl, silver } from './details'
import { frock, rosette } from './frocks'
import { build, sit, study, walk } from './sitting'
import { check, jacket, linen, navy, tan, watchChain, white } from './tailoring'

// 65–161. A solicitous young man in a college sweater, the prospective
// housemate who never arrives and the much newer resident, all distinct.
walk('confidant', 'A college confidant', 'nick',
  study([-4,4,7,-2,6], [2,7,5,-1,-3,5], [3,-2,1.6,6,3,4], [7,2,3,-1,2], [17,-9,-2,-2,2], [0xcf9473,0x4b3d29,20]),
  [.061,1.167,.097,.076,.676], crop([0x43241c,0x884428], [47,54,42,104,117], 13, 1.88, .84, 9),
  build([[167,126,128],[139,121,108],[177,141,135],[201,142,107]], [68,57,53,49,42],[74,71,61,84]),
  jacket('New Haven · letter sweater', 'vest', [navy,0x92856e,linen,0x67494d], { sleeve:navy, split:.536 }, s => {
    for (const { at } of s.arms) band(s.coat, at, .316, .37, linen, 5, 31)
  }))

walk('washington', 'Nick’s colleague', 'george',
  study([7,1,-3,3,2], [-3,2,-4,7,3,-4], [-2,3,-1.3,2,-2,1], [-7,4,-1,4,-2], [6,3,1,4,-3], [0xd39c76,0x536974,24]),
  [-.02,1.071,.126,.148,.694], brilliantine([0x966435,0xefbc7c], [43,49,45,91,112], 18, 6, 6, 17),
  build([[187,149,132],[165,163,129],[193,168,141],[209,137,114]], [78,63,56,57,43],[76,73,69,93]),
  jacket('Transfer to Washington · windowpane', 'sack', [0x6b544a,0x6b544a,linen,0x3d444b],
    { dye:check(0x5f463a,0x8c7262,0xae9986,10), width:.175, length:107 }))

walk('newcomer', 'The stranger', 'guest',
  study([2,12,5,-4,-1], [-5,2,5,-6,3,8], [1,-1,.7,-3,5,2], [-13,7,-5,7,1], [-12,5,2,-3,1], [0xdca786,0x72653c,42]),
  [.038,.861,.119,-.017,.681], brushBack([0x372522,0x84684e], [28,44,33,104,123], 7, 14, 1, 6, .3),
  build([[175,143,124],[168,177,118],[183,165,143],[192,127,120]], [76,61,57,61,44],[71,69,66,87]),
  jacket('Village directions · tobacco summer twill', 'sport', [0x906943,0x675548,linen,0x47634c],
    { lapel:.81, clasp:0x402b20, shoe:{upper:tan} }), f => millinery(f,'straw',0xdcb778,navy))

// Heavy tread at 2899; same woman in Nick's garden and his pantry.
const housekeeper = sit('finn', 'Nick’s Finnish housekeeper', {
  donor:'myrtle', study:study([3,8,4,3,-2],[4,5,-4,9,5,3],[2,-1,-1.1,-5,2,-3],
    [16,-4,4,-3,-1],[-9,-9,2,-3,1],[0xd9a182,0x657a8c,53]),
  motion:[.048,.942,.118,.003,.694], hair:bob([0x826045,0xe9d6b4], 3, 6, 68, 3, 2.4, 'roll', .59),
  build:build([[198,156,142],[169,173,104],[185,183,133],[196,128,119]],[72,66,57,53,39],[42,56,56,77]),
})
export const Finn = {
  out: housekeeper('garden', frock('Cottage path · mauve day dress', 'house', [0x817988,0x463d51,0xd1c1ae],
    [232,271,181,13,7], { boot:0x47342e, waist:.247 })),
  in: housekeeper('pantry', frock('Tea tray · pine dress, clean bib', 'apron', [0x576459,0xc3cabd,0xf1ebda],
    [252,262,174,17,8], { boot:0x453029 })),
}

// 498–525, 3957–66. A silver polisher's nose, with a warm spot across
// the tip. Keep the Buchanan telephone on its existing right-hand fit.
export const buchananButler = walk('silverman', 'The Buchanan butler', 'henry',
  study([3,3,13,-4,4],[-4,-1,4,-7,-3,10],[-1,-3,-2.2,-3,3,-2],[17,10,-5,4,2],[11,-14,-1,-2,2],[0xd3a185,0x675b3e,58]),
  [.019,.925,.115,.018,.677], brilliantine([0x5b5455,0xbaa89e],[31,39,29,91,108],14,4,-3,13,.46),
  build([[169,134,110],[149,122,127],[174,158,122],[186,132,121]],[67,61,53,57,45],[71,67,62,81]),
  jacket('East Egg · fine black cutaway', 'tails', [0x2b2a32,0x39343a,white,jet],
    { lapel:.769, clasp:silver, split:.341, facing:0x1b1927, shoe:{upper:jet} }),
  f => finishFace(f, { nose:0xd15a51 }))

walk('nurse', 'The nurse', 'lady',
  study([-2,7,8,-2,1],[-3,1,2,4,1,7],[1,-2,-1.8,4,3,2],[5,4,-2,1,-1],[-4,8,3,3,1],[0x9f6747,0x522d19,33]),
  [-.016,.936,.093,.124,.69], bob([0x1c1415,0x654039],2,5,82,3,3.624,'roll'),
  build([[184,143,115],[149,127,97],[173,158,117],[181,103,101]],[68,56,47,51,37],[37,51,56,74]),
  frock('Nursery · freshly laundered white', 'apron', [0xfff9e8,0x97afb4,0xfffdfa],
    [217,265,166,14,8], { boot:0x775c41, detail:s => button(s.metal,s.body,.534,.679,silver,7,13) }))

// 1398, 2938 and 5742: three *different* chauffeurs, two different
// West Egg staffs. Only the gardener survives the change at 3897/5420.
export const ferdie = walk('ferdie', 'Ferdie', 'nick',
  study([-4,6,4,3,5],[4,-2,6,3,4,7],[2,-4,-1.35,1,2,-1],[-5,7,-2,5,2],[4,11,-1,2,-2],[0xcb955f,0x69522e,39]),
  [.008,1.033,.126,.034,.683], brushBack([0x2b201b,0x725337],[41,48,39,93,107],4,11,.27,2),
  build([[178,144,117],[150,139,104],[191,172,122],[201,132,103]],[76,65,57,59,45],[65,71,61,85]),
  jacket('Ferdie · maroon roadster livery', 'livery', [0x573741,0x513138,white,0x332329],
    { clasp:brass, length:151, welt:0xd1ac71, shoe:{last:'chelsea'} }),
  f => millinery(f,'peaked',0x56353c,0x352e32))

export const blueDriver = walk('robin', 'Gatsby’s chauffeur', 'guest',
  study([4,5,-3,1,2],[6,3,2,7,-5,-4],[3,-1,2.3,5,-1,4],[11,-6,3,-4,0],[15,17,3,3,1],[0xa56443,0x533328,26]),
  [-.023,1.062,.113,.092,.698], crop([0x191411,0x5c4031],[51,56,50,91,105],4.7,2.9,-.7,2),
  build([[169,139,114],[144,129,107],[182,166,137],[192,129,104]],[72,59,54,56,44],[64,62,61,83]),
  jacket('Invitation · robin’s-egg blue livery', 'livery', [0x76b8cd,0x6eb4c6,white,0x25455c],
    { welt:0x274961, clasp:silver, length:137, stripe:navy }),
  f => millinery(f,'peaked',0x76b8cd,navy))

export const butler = walk('majordomo', 'Gatsby’s butler', 'george',
  study([2,-4,3,5,-2],[6,-3,2,-2,6,6],[2,2,-.92,-2,-3,4],[-9,6,-4,4,1],[-13,-9,-2,2,-3],[0xdcad8a,0x676759,46]),
  [-.037,1.037,.122,.016,.686], brilliantine([0x382e2b,0x9b8771],[36,49,41,98,106],-11,5,3,22,.33),
  build([[181,158,118],[169,149,108],[194,177,144],[205,141,114]],[77,67,61,64,48],[76,77,69,92]),
  jacket('Calling Chicago · tails and a stiff bow', 'tails', [0x222832,0x2f2f35,white,linen],
    { clasp:pearl, split:.27, lapel:.883 }))

export const edgar = walk('edgar', ['The new butler', 'The butler with Wolfshiem’s letter'], 'george',
  study([4,-7,6,-3,4],[7,5,-4,10,2,-6],[-3,-4,2.11,-7,-4,3],[21,-3,5,-5,3],[19,-21,-1,-3,-2],[0xc18a64,0x4d3824,43]),
  [.074,.89,.152,-.104,.708], brushBack([0x262124,0x66584d],[37,41,33,108,115],6,-7,.9,4,.218),
  build([[198,173,134],[192,211,162],[211,196,139],[217,156,129]],[83,78,64,69,51],[78,79,73,101]),
  jacket('Hotel man · hurried black lounge coat', 'sack', [0x302f34,0x312e32,0xe4d4bd,0x51393c],
    { bow:true, length:128, lapel:1.113, rumple:1.25 }), undefined, .437)

export const protege = walk('protege', 'The chauffeur', 'nick',
  study([5,-3,7,-4,2],[7,4,1,8,2,-2],[-3,-3,1.63,-3,-2,2],[18,-3,2,-3,2],[11,1,-1,-3,2],[0xc68c6a,0x684631,30]),
  [.034,1.011,.134,-.04,.687], crop([0x292021,0x6d4d3b],[47,51,44,99,107],5,1.94,.573,3),
  build([[190,164,136],[163,148,118],[202,184,144],[213,152,119]],[81,68,59,62,49],[72,76,68,95]),
  jacket('New chauffeur · pool blue and steel', 'livery', [0x354153,0x464753,linen,0x464046],
    { clasp:silver, lapel:.832, double:false, length:123 }),
  f => millinery(f,'peaked',0x384050,jet), .234)

const groundsman = sit('gardener', 'The gardener', {
  donor:'henry', study:study([-3,1,5,-4,6],[5,7,4,3,6,-2],[1,-3,-2.09,1,4,2],
    [17,-3,4,-1,2],[11,-3,2,-1,3],[0xb77d53,0x544931,55]),
  hair:crop([0x704834,0xd6ba95],[25,41,30,96,117],5,1.71,-1,3,.39), motion:[.073,.869,.132,.043,.69],
  build:build([[182,154,135],[163,163,127],[194,186,129],[201,151,129]],[81,71,66,66,46],[66,64,66,91]),
  finish:f => moustache(f,0x825945,0xc39a6f,-2),
})
export const Gardener = {
  mow: groundsman('mower', jacket('Wet lawn · oiled raincoat', 'duster', [0x937a4e,0x554839,linen,0x564435],
    { length:428, wet:true, double:true, clasp:0x614834, boot:0x5b3c28, shoe:{mud:.73} })),
  work: groundsman('garden', jacket('Last gardener · faded drill and weed-stained boots', 'work',
    [0x6c6543,0x484535,0x867555,navy], { length:71, rumple:1.45, shoe:{last:'desert',mud:.81} },
    s => pocket(s,.658,.686,.533,.205,0x6c6543,0x544934,0x554721))),
  rain: groundsman('funeral', jacket('Station wagon · old green coat', 'sack', [0x4b4f44,0x484535,linen,jet],
    { wet:true, length:123, shoe:{mud:.71} })),
}

walk('newsman', ['The reporter','The press'], 'guest',
  study([3,6,8,-5,1],[-3,6,5,-3,6,5],[2,2,1.66,4,5,-1],[-8,-2,4,3,1],[11,-7,1,2,2],[0xcf9c78,0x608894,24]),
  [.055,1.211,.102,.11,.68], brilliantine([0x6e301e,0xc87745],[51,53,47,107,119],18,11,15,9,0,2.4),
  build([[169,134,117],[147,122,97],[178,149,129],[187,124,106]],[67,58,54,54,44],[66,68,63,81]),
  jacket('Off duty · newspaper checked jacket', 'sport', [0x6b5447,0x5a493e,linen,0x93432e],
    { dye:check(0x6b5447,0x826552,0x46332b,9), length:116 }), f => millinery(f,'felt',0x755845,0x3d2e29))

walk('minister', ['The minister from Flushing','The minister'], 'henry',
  study([-6,12,7,6,-2],[-4,4,7,-7,7,11],[3,-2,-1.7,3,4,-2],[-7,8,-6,3,-2],[-7,1,1,-3,-2],[0xe2b295,0x4f716e,61]),
  [.046,.753,.117,.009,.686], brilliantine([0x776f6b,0xe3dfd6],[28,37,24,103,110],-9,4,3,18,.72),
  build([[169,143,122],[151,152,121],[179,162,128],[186,134,115]],[78,66,63,61,47],[71,64,62,84]),
  jacket('Flushing · black preaching coat and white stock', 'soutane', [0x202029,jet,white,jet],
    { length:348, clasp:jet, facing:0x38363a }, s => watchChain(s,silver)))

walk('post', 'The West Egg postman', 'wolfshiem',
  study([-3,3,5,-1,5],[6,6,4,5,3,2],[2,3,-1.6,3,-1,3],[11,7,-1,4,-3],[-6,-9,2,0,3],[0xd0966e,0x5d7747,48]),
  [.019,1.078,.141,.014,.693], brushBack([0x6e4f39,0xb89b82],[33,47,39,98,117],6,11,.4,3,.39),
  build([[194,159,131],[182,178,143],[194,174,152],[201,139,125]],[83,69,64,72,52],[67,69,67,92]),
  jacket('Postal service · the wet blue uniform', 'livery', [0x37465c,navy,linen,navy],
    { double:false, wet:true, clasp:brass, welt:0x8594aa, shoe:{mud:.64} }),
  f => millinery(f,'peaked',navy,0x424963))

walk('maid', ['A maid waiting for the cars','A housemaid'], 'lady',
  study([6,4,2,4,1],[6,4,3,-6,3,-2],[3,1,.6,8,3,-2],[-7,-4,4,1,0],[18,6,2,-2,-1],[0xc78b64,0x60381e,24]),
  [.037,.971,.091,-.033,.674], bob([0x35251f,0x865748],2,6,69,3,3.7,'roll'),
  build([[173,128,113],[141,124,103],[163,151,109],[165,96,89]],[65,55,47,48,35],[39,49,51,69]),
  frock('Household mourning · dark day dress', 'church', [0x414550,0xd8d2bf,0x302731],
    [249,251,159,15,6], { detail:s => buttons(s,-.219,.4,.716,4,jet,5) }))

walk('fay-maid', 'Mrs. Fay’s maid', 'jordan',
  study([-6,2,5,-4,2],[4,-3,-4,6,6,1],[-3,2,1.1,1,1,5],[9,7,-1,3,2],[-9,-3,1,1,-3],[0xe0b092,0x5c875e,38]),
  [.012,1.124,.089,.043,.686], bob([0x473531,0x915d40],8,7,78,1,2.78,'roll'),
  build([[179,149,129],[143,133,115],[173,158,109],[182,121,107]],[71,53,52,57,37],[41,51,57,71]),
  frock('Muhlbach · blue serge and apron', 'apron', [0x647982,0x386171,linen],
    [207,288,172,12,8], { boot:0x39271f }))

walk('chambermaid', 'A chambermaid', 'daisy',
  study([6,-2,6,5,3],[5,3,-2,4,1,-5],[1,-2,.83,6,1,1],[13,-5,4,-2,0],[9,9,3,2,2],[0xcc8d68,0x45281d,22]),
  [-.012,1.188,.081,.172,.684], bob([0x42211a,0xa36648],-12,9,73,-8,5.91,'roll'),
  build([[158,138,115],[134,126,99],[161,136,101],[168,102,90]],[60,52,47,46,35],[35,48,51,67]),
  frock('Santa Barbara Hotel · lavender uniform', 'apron', [0x64657b,0x99869b,0xefedde],
    [258,249,169,14,8], { boot:0x533632, detail:s => rosette(s,-.694,.669,0x8393ac,pearl,.147) }))

walk('mrs-fay', 'Mrs. Fay', 'myrtle',
  study([1,4,7,5,-1],[5,4,-1,1,4,3],[2,2,-1.1,3,4,1],[-7,1,3,1,-1],[7,14,3,-4,1],[0xe9b899,0x496b5d,48]),
  [-.052,.939,.097,-.017,.7], bob([0x372a29,0x94756b],1,11,88,-3,4.677,'roll',.361),
  build([[189,163,137],[149,134,111],[184,171,117],[174,119,109]],[69,58,57,64,41],[39,51,54,75]),
  frock('Louisville · embroidered taffeta', 'tea', [0x664b69,0xcbac8a,0x4c3b52],
    [176,295,192,17,9], { waist:.314, detail:s => { rosette(s,.856,.674,0xa46588,brass); piping(s,linen,s.hem+.071) } }))
