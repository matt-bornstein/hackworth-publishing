import { button, cuffs, piping, pocket } from '../fitting/seams'
import { bob, brilliantine, brushBack, crop } from './barber'
import { brass, finishFace, jet, moustache, pearl, silver } from './details'
import { bracelets, frock, rosette, strand } from './frocks'
import { build, study, walk } from './sitting'
import { chalk, check, jacket, linen, navy, patent, tan, watch, watchChain, white } from './tailoring'

// 2303, 2311. Keep the tipped cap supplied by the motorcycle builder.
walk('patrol','The motorcycle patrolman','guest',
  study([9,-7,-6,-5,2],[4,5,-2,9,7,-5],[3,3,1.38,-3,5,-2],[18,5,2,3,-1],[9,-7,2,3,-3],[0xdb9875,0x786339,32]),
  [.032,1.261,.151,.024,.718],brushBack([0x76512d,0xbd925f],[41,48,43,94,109],5,16,.44,3),
  build([[197,157,146],[175,171,139],[204,196,142],[208,148,119]],[82,71,66,73,49],[48,63,57,96]),
  jacket('Astoria · patrol blues','police',[navy,navy,linen,jet],{clasp:silver,welt:0x657491,boot:0x302828},
    s=>button(s.metal,s.body,.612,.779,silver,18,11)))

// 2326 sees two very different kinds of formal dress in rapid succession.
// The driver caps and cloches in this cortege are the fittings in traffic.ts.
walk('limousine','The limousine chauffeur','nick',
  study([-7,-6,11,7,-2],[5,1,5,9,-4,-4],[-3,-3,1.22,3,-2,-1],[-6,-8,4,-3,3],[19,1,-1,-1,2],[0xe3b392,0x546775,37]),
  [-.023,1.002,.119,.01,.693],brilliantine([0x60432c,0x887048],[37,48,39,91,109],-12,5,3,16),
  build([[172,137,117],[149,141,115],[188,158,119],[203,128,104]],[78,65,55,59,46],[65,69,61,86]),
  jacket('Limousine · tailored navy livery','livery',[navy,0x23273b,linen,jet],
    {clasp:brass,lapel:.671,stripe:0x546078}),f=>finishFace(f,{hand:'gloves'}))
walk('evening','A young man in evening dress','gatsby',
  study([6,3,-1,-2,3],[4,5,2,-4,8,4],[-1,2,2.23,7,-2,5],[11,-3,1,1,0],[19,16,4,2,-1],[0x8b5033,0x54341b,27]),
  [-.043,1.147,.117,.159,.712],crop([0x151317,0x453327],[44,51,43,89,108],6,3.72,.84,2),
  build([[178,143,129],[149,127,112],[193,169,118],[211,142,116]],[79,65,58,59,47],[77,71,67,91]),
  jacket('Bridge · wine evening coat','dinner',[0x50333d,0x37212b,white,jet],
    {facing:jet,split:.29,lapel:1.19,clasp:pearl,shoe:{upper:patent}},s=>watch(s,true,silver)))
walk('city-man','A gentleman from the city','guest',
  study([-4,12,8,3,-1],[7,6,-2,4,-4,-2],[2,1,-1.43,-2,4,2],[14,4,-2,-3,1],[14,9,3,2,2],[0x643827,0x412619,32]),
  [-.018,.987,.134,.043,.696],brilliantine([0x1b1616,0x493431],[43,51,46,104,114],16,8,5,13,0,1.42),
  build([[185,166,118],[172,158,112],[199,191,144],[205,132,113]],[78,65,54,66,49],[71,71,65,93]),
  jacket('Bridge · tobacco pinstripes','reefer',[0x695042,0x544233,linen,0x337166],
    {dye:chalk(0x695042,0xb39b82,14),width:.13,clasp:brass,length:133},s=>watchChain(s)),
  f=>moustache(f,0x271b16,0x4e3325,2))
walk('smart','A fashionably dressed passenger','lady',
  study([5,7,-4,4,3],[-2,6,4,-8,1,6],[3,-2,1.78,3,2,5],[-3,6,2,3,-1],[15,28,3,1,1],[0x9d6649,0x522b15,26]),
  [-.057,1.042,.088,.084,.686],bob([0x191219,0x4f2f28],-14,7,76,-7,4.23,'blunt'),
  build([[178,158,119],[143,138,101],[174,161,117],[177,111,107]],[69,54,46,51,36],[36,49,52,74]),
  frock('Bridge · claret silk and pale gold','opera',[0x9b3855,0xc7a561,0x632d40],
    [364,229,166,17,7],{skin:0x986044,shine:.58,detail:s=>{strand(s,.371,pearl);bracelets(s,[brass],2,1)}}),
  f=>finishFace(f,{lipstick:.763}))

walk('hearse','The hearse driver','henry',
  study([4,4,9,5,2],[3,2,-4,9,4,7],[-2,-3,.74,-4,-2,2],[13,-3,-2,-4,2],[-9,-4,1,-2,2],[0xcb876b,0x72502c,53]),
  [-.008,.793,.13,-.053,.698],brilliantine([0x523a32,0xb29881],[29,36,25,93,108],9,4,-1,11,.49),
  build([[188,164,146],[192,199,143],[204,178,151],[191,135,119]],[77,71,64,66,51],[68,74,67,91]),
  jacket('Funeral train · black frock','livery',[0x2f2b31,jet,white,jet],{double:false,clasp:jet,length:173}))
walk('funeral-first','The first funeral chauffeur','guest',
  study([5,-5,8,1,-1],[-2,4,5,3,7,8],[2,2,-1.55,1,3,1],[13,7,-4,5,1],[11,16,3,-2,-1],[0xad673e,0x51271a,37]),
  [.011,.913,.117,-.021,.691],crop([0x221913,0x584028],[44,54,47,98,112],4,3.76,-.91,2),
  build([[192,167,136],[184,197,127],[211,184,147],[215,161,119]],[82,69,61,63,47],[74,69,64,94]),
  jacket('First mourning car · black braid','livery',[0x2f2b31,jet,linen,jet],{length:147,clasp:jet,welt:0x504545}))
walk('funeral-second','The second funeral chauffeur','george',
  study([-6,9,1,-4,3],[2,1,5,6,-5,5],[1,-3,-1.71,-2,4,1],[4,8,-4,2,-2],[16,-7,2,-1,1],[0xe1b490,0x48778b,34]),
  [.017,.968,.124,-.046,.681],brushBack([0x8a6238,0xb89257],[37,49,34,99,117],4.5,-8,.18,1),
  build([[158,127,109],[133,114,96],[159,135,119],[181,116,99]],[68,56,51,54,39],[68,63,59,77]),
  jacket('Second mourning car · dark melton','livery',[0x2f2b31,jet,white,jet],{length:143,clasp:jet,lapel:.978}))
walk('cortege','The driver of the last carriage','nick',
  study([4,-6,3,4,-2],[6,-1,-5,4,-3,6],[1,2,-1.83,5,3,2],[-6,3,2,4,1],[-9,7,3,-3,2],[0xc68a5e,0x695838,31]),
  [-.009,1.001,.132,-.004,.694],brilliantine([0x491e17,0x995333],[42,49,36,96,109],9,5,-2,9),
  build([[183,157,132],[168,161,119],[187,172,139],[196,138,121]],[79,69,61,67,49],[69,71,63,93]),
  jacket('Last carriage · sober black','livery',[0x38373a,jet,linen,jet],{length:111,clasp:silver,double:false}))
walk('mourner','A mourner','myrtle',
  study([-2,7,4,-3,1],[3,6,3,6,5,2],[3,1,-2.06,5,4,1],[13,4,-6,-2,1],[-6,-13,2,-3,-2],[0xd4a47d,0x674630,44]),
  [.05,.794,.103,-.12,.699],bob([0x382c28,0x7f604c],-2,6,81,2,1.829,'roll',.22),
  build([[193,151,126],[169,165,118],[177,171,127],[187,120,113]],[68,59,55,52,38],[39,53,57,74]),
  frock('Mourning faille · garnet edge','church',[0x47383d,0x713b45,jet],[224,258,163,12,7],
    {detail:s=>rosette(s,.713,.681,jet,0x6b3945)}))
walk('friend','A friend of the family','guest',
  study([-2,11,6,2,4],[-2,2,3,-4,8,2],[3,-3,-2.06,-2,5,-3],[-11,9,-6,5,-2],[-7,-17,1,-2,2],[0xc38c64,0x4c3c28,42]),
  [.036,.893,.116,-.083,.688],brushBack([0x30231d,0x73513c],[36,49,41,106,117],7,19,.947,4,.13),
  build([[176,136,116],[153,134,124],[175,158,149],[191,121,117]],[69,63,55,54,45],[69,66,62,85]),
  jacket('The family friend · slate serge','sack',[0x3b4340,jet,white,jet],{width:.124,length:139,lapel:1.039}))

// 2369, 2384–2401, 2531: a waiter in the cellar, and a quite separate
// tablemate recalled by Wolfshiem.
walk('head-waiter','The head waiter','guest',
  study([4,2,5,5,-2],[7,3,-6,4,-3,5],[-3,-2,1.46,3,1,4],[13,5,2,2,-3],[-3,-6,2,1,3],[0xc28261,0x56401d,40]),
  [.009,1.161,.139,.106,.701],brilliantine([0x382521,0x91695a],[34,49,36,109,114],19,7,8,14,.2),
  build([[193,157,141],[172,186,142],[197,181,133],[206,156,124]],[81,67,59,68,49],[69,68,61,93]),
  jacket('Forty-second Street · cream service coat','dinner',[0xf0dfc1,0x322b2a,white,jet],
    {clasp:jet,split:.406,lapel:.866},s=>cuffs(s,linen,0xd8be83,.062)),f=>moustache(f,0x40302a,0x715046,3))
walk('rosy','Rosy Rosenthal','wolfshiem',
  study([6,5,2,6,2],[4,5,-5,12,4,7],[2,3,-1.37,5,-2,4],[21,5,-2,1,3],[21,-13,3,1,2],[0xd08e6d,0x533722,42]),
  [.047,1.082,.153,.147,.734],brilliantine([0x301a19,0x674136],[33,43,36,104,117],-16,9,-8,19,.315),
  build([[204,176,155],[219,254,174],[211,197,136],[209,147,127]],[83,71,63,69,49],[73,78,71,104]),
  jacket('Old Metropole · claret waistcoat','vest',[0x653c42,0x372e30,linen,0x602124],
    {dye:chalk(0x653c42,0xba7756,12),bow:true,clasp:brass},s=>watchChain(s)),f=>finishFace(f,{rouge:.499}))
walk('tea-steward','The tea steward','nick',
  study([3,6,7,-2,2],[-1,3,4,7,7,3],[2,-3,1.92,-3,-2,3],[-7,3,4,-3,1],[16,-14,-2,1,-2],[0xdbb493,0x6e7834,39]),
  [-.011,.963,.125,.038,.687],brilliantine([0x684831,0x987256],[34,49,41,98,111],-17,6,5,14,.16),
  build([[182,159,135],[161,148,116],[188,164,127],[202,131,114]],[77,68,56,59,45],[73,69,67,88]),
  jacket('Palm Court · sage service vest','vest',[0x577463,navy,white,jet],{clasp:brass,bow:true}))
walk('tea-harp','The Palm Court harpist','daisy',
  study([5,-3,3,-2,-1],[6,2,-2,-5,4,7],[2,2,.73,6,2,4],[12,4,-3,4,-1],[11,6,4,2,2],[0xe5b088,0x8c743d,32]),
  [.027,1.032,.084,.073,.675],bob([0x45332b,0x8b6044],7,13,84,9,4.34,'roll'),
  build([[169,133,124],[137,117,113],[161,139,97],[169,99,91]],[66,54,45,47,33],[35,49,52,71]),
  frock('Palm Court · bronze silk','tea',[0xbd7b62,0xd39e64,0x834b37],[237,252,169,13,6],
    {shine:.5,detail:s=>strand(s,.239,brass)}))

walk('victoria','The Victoria driver','george',
  study([6,6,3,4,-3],[6,2,-2,8,-3,5],[-2,-2,-1.67,4,1,-3],[14,-5,2,-3,1],[12,-3,1,-1,2],[0xbd805d,0x775729,51]),
  [.058,.827,.135,.013,.698],brilliantine([0x4c3d35,0x998c7d],[34,43,37,101,111],-13,4,2,14,.42),
  build([[181,151,137],[177,178,135],[193,171,126],[201,147,122]],[81,69,62,68,49],[53,62,59,84]),
  jacket('Victoria · carriage coat','livery',[0x303439,0x484944,linen,jet],
    {length:151,boot:0x432b1d,welt:0x5a544d,clasp:brass}),f=>finishFace(f,{hand:'gloves'}))
walk('grass','A child on the grass','nick',
  study([3,5,5,4,3],[5,1,-3,5,-2,1],[-2,2,-1.47,3,4,2],[7,-3,2,-3,1],[11,8,2,2,2],[0xd49067,0x724523,10]),
  [.003,1.241,.087,.227,.661],brushBack([0x73441e,0xbc8558],[49,56,51,89,114],11,7,1.7,8),
  build([[157,124,107],[134,106,97],[155,127,109],[166,114,104]],[61,54,45,49,36],[36,47,54,66]),
  jacket('Central Park · checked short trousers','shirt',[linen,0x674833,white,navy],
    {knickerbockers:true,leg:(_,h)=>h<.368?0xb99762:0x674833,dye:check(0xf5dfb6,0xcab985,0xb68841,9),
      shoe:{last:'deck',size:.82}}),undefined,0,true)
walk('lawn','A second child on the grass','daisy',
  study([-3,4,-1,-2,3],[5,2,-4,-5,1,-3],[2,1,1.73,5,-2,2],[4,-2,4,1,0],[-4,12,3,2,1],[0xf0bd99,0x4e8669,11]),
  [-.031,1.302,.074,.257,.663],bob([0x674a2b,0xc68653],12,11,89,6,4.79),
  build([[158,119,102],[137,107,93],[151,118,105],[163,107,84]],[61,52,44,49,34],[33,43,47,61]),
  frock('Central Park · middy dress','middy',[white,white,navy],[418,241,149,16,9],
    {silk:linen,sole:{last:'deck',size:.812},detail:s=>piping(s,navy,s.hem+.126,5)}),undefined,0,true)

walk('truck','The impatient truck driver','tom',
  study([-5,6,4,-6,4],[4,3,6,-5,9,7],[-1,2,-2.27,1,-2,2],[-3,6,-6,4,3],[9,1,-2,-1,3],[0xab7558,0x643e28,41]),
  [.066,1.172,.162,-.114,.737],brushBack([0x29231b,0x6c503e],[38,46,39,97,117],4.1,-11,.93,4),
  build([[194,171,146],[176,163,142],[211,192,137],[225,157,132]],[82,71,66,61,51],[74,71,69,97]),
  jacket('Express wagon · brown canvas','work',[0x6f5339,0x584639,0xb7a17e,jet],
    {length:91,shoe:{last:'desert',upper:tan}},s=>pocket(s,-.738,.676,.523,.193,0x745d43,0x52432c)),undefined,.493)
