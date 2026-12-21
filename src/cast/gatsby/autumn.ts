import { button } from '../fitting/seams'
import { bob, brilliantine, brushBack, crop } from './barber'
import { brass, finishFace, jet, millinery, moustache, silver } from './details'
import { frock, rosette } from './frocks'
import { build, study, walk } from './sitting'
import { chalk, check, fur, jacket, linen, navy, patent, tan, watch, white } from './tailoring'

walk('telephone','A telephone operator','lady',
  study([-5,6,3,4,2],[4,-1,6,-2,5,5],[2,-1,2.36,6,-1,4],[-4,7,-2,4,1],[17,11,2,-3,-1],[0xd89669,0x67381a,24]),
  [.023,1.207,.094,-.036,.682],bob([0x36201a,0x82593a],-12,6,73,6,3.91,'shingle'),
  build([[166,134,116],[137,128,94],[161,157,116],[184,109,101]],[63,54,46,54,37],[34,51,48,71]),
  frock('Central · double-stitched green serge','blouse',[0x547066,0x684838,0x382515],
    [327,231,166,15,6],{blouse:0xa7aea1}))
walk('quotes','The quotation clerk','nick',
  study([-6,4,8,3,-2],[-4,2,2,-5,8,-3],[1,-2,-1.17,-4,3,1],[-11,6,2,5,-1],[6,-7,1,-1,2],[0xdda983,0x617d4f,36]),
  [.048,.921,.111,.064,.678],brilliantine([0x533829,0xbf8252],[37,45,41,99,113],8,5,3,16),
  build([[172,137,122],[162,171,113],[177,168,131],[192,141,111]],[71,61,54,59,43],[74,67,61,83]),
  jacket('Market ticker · ink-blue waistcoat','vest',[0x3d4442,0x484238,white,0x516149],
    {dye:chalk(0x3d4442,0x968571,19,.19),split:.547,clasp:brass}))

// 5766–5857. A quite different pair of photographers from McKee;
// one of them later comes into the drawing room.
walk('flash','A photographer','nick',
  study([7,-1,5,1,-3],[6,4,-3,5,-5,-1],[2,-2,1.37,6,-2,4],[14,-5,4,-3,1],[7,-2,1,2,3],[0xbd8461,0x614922,27]),
  [.037,1.186,.119,.141,.681],brushBack([0x543728,0xa87e46],[41,54,46,95,109],6,12,.73,3),
  build([[182,147,113],[166,151,109],[182,166,127],[201,139,109]],[74,66,58,61,43],[73,68,67,88]),
  jacket('News flash · mahogany sport coat','sport',[0x623431,0x534136,0xd8cbaf,0x59313a],
    {rumple:1.09,length:109,shoe:{upper:tan,mud:.53}},s=>button(s.metal,s.body,.621,.717,brass,9,11)),
  f=>millinery(f,'felt',0x795b43,0x4a2725))
walk('lens','A photographer','guest',
  study([-7,-6,-8,-6,4],[-2,4,6,6,4,8],[-2,3,-1.16,1,2,-3],[-3,8,-4,6,-1],[14,-11,-1,1,-3],[0xd4946c,0x537994,37]),
  [.066,1.052,.134,.017,.704],brilliantine([0x30211f,0x754e36],[37,48,33,103,115],16,8,4,13),
  build([[163,129,112],[148,111,102],[171,155,147],[192,118,126]],[73,61,55,63,43],[72,67,64,83]),
  jacket('Second camera · wet twill','duster',[0x554636,0x3d3327,linen,0x582e25],
    {wet:true,length:523,clasp:0x382a25,shoe:{mud:.719}}),undefined,.39)
walk('gate','The policeman','guest',
  study([-4,5,1,-2,3],[7,6,3,7,6,4],[-3,2,1.76,-4,1,3],[17,5,-2,3,-3],[8,-6,2,-3,1],[0xc89573,0x6b733d,34]),
  [.027,1.113,.161,-.116,.71],crop([0x493020,0x916349],[39,48,37,94,111],5,2.18,.67,2),
  build([[188,159,142],[172,162,132],[211,188,147],[218,149,132]],[84,71,64,68,51],[53,63,57,94]),
  jacket('The rope at the gate · patrol serge','police',[0x1d2d46,navy,linen,jet],
    {clasp:silver,welt:0x585973,wet:true,boot:jet},s=>button(s.metal,s.body,.656,.781,silver,16,9)),
  f=>millinery(f,'peaked',navy,jet))
walk('detective','A detective','george',
  study([-6,3,-2,-3,6],[6,7,7,3,8,9],[2,-4,-.76,-4,-3,2],[13,8,-4,2,-3],[-9,-16,1,-4,-1],[0xc18c6b,0x4a5240,46]),
  [.063,.946,.133,-.044,.684],brilliantine([0x52382c,0xb47e57],[33,43,26,103,115],13,5,2,11,.217),
  build([[174,149,115],[163,145,125],[182,169,132],[204,137,119]],[75,66,59,64,46],[66,62,65,89]),
  jacket('Possible detective · khaki raincoat','duster',[0x63564c,0x4c4843,white,jet],
    {length:376,wet:true,double:true,shoe:{mud:.44}},s=>watch(s,false)),
  f=>millinery(f,'felt',0x765f45,0x3f362c),.236)
walk('cable','A reporter with a cable form','guest',
  study([4,1,5,3,-4],[-3,6,4,-6,-2,4],[3,2,2.11,7,1,-3],[8,-5,6,-3,1],[13,2,2,3,1],[0xc8926c,0x533828,25]),
  [.03,1.233,.109,.131,.676],brilliantine([0x5b3722,0xb27b47],[49,51,45,97,115],17,11,8,16,0,1.67),
  build([[163,134,121],[147,134,109],[182,151,132],[191,142,106]],[69,63,57,55,42],[67,63,62,82]),
  jacket('Cable desk · striped wool','sack',[0x725e49,0x644e43,linen,0x542e1f],
    {dye:chalk(0x725e49,0xab8a62,19,.27),width:.131,length:101}))
walk('official','An official','wolfshiem',
  study([-6,10,-5,-5,-2],[4,2,-3,7,4,-4],[-2,-2,1.13,-2,-3,2],[23,-4,2,-2,1],[14,-8,3,-3,2],[0xe0a97d,0x477184,48]),
  [.026,.821,.14,-.038,.702],brushBack([0x573928,0xb79e7c],[32,39,28,102,113],6,19,.61,2,.46),
  build([[192,171,134],[189,198,147],[203,191,136],[204,136,116]],[78,69,64,63,47],[73,75,67,93]),
  jacket('Official business · dark blue','sack',[0x393f4c,0x343645,white,0x472432],{lapel:.924,length:117}),
  f=>moustache(f,0x5f4234,0xa88e75,2))
walk('correspondent','A newspaper correspondent','jordan',
  study([3,-3,6,5,2],[5,1,3,-4,5,1],[-2,3,-1.49,6,3,1],[-9,-5,4,-2,1],[14,7,2,-2,-3],[0xdaab8e,0x597770,26]),
  [-.027,1.113,.093,.044,.682],bob([0x6d391c,0xc97e40],12,6,78,-7,3.12,'blunt'),
  build([[162,132,119],[131,119,101],[162,151,124],[171,108,98]],[64,51,42,47,35],[33,48,49,69]),
  frock('Press pass · blue-grey gabardine','suit',[0x657372,0xb2a692,0x475250],[311,223,154,9,7],
    {blouse:linen,detail:s=>button(s.metal,s.body,.593,.689,silver,12,9)}))

// 6236. The wool and fur break the pronounced summer outlines. The
// Chicago and Union Station builders supply their individual hats.
walk('school','A Chicago school friend','daisy',
  study([4,6,4,3,-2],[-1,-3,-3,4,1,-4],[2,-2,1.87,3,4,-2],[7,-6,4,-3,-1],[-4,11,3,3,2],[0xefbd9c,0x79552f,19]),
  [.014,1.196,.087,.213,.705],bob([0x6e4327,0xa8714f],11,6,87,-6,3.4,'roll'),
  build([[197,161,142],[173,159,131],[193,174,127],[194,139,122]],[82,69,56,64,46],[44,56,57,71]),
  frock('Chicago · winter green with mink','winter',[0x4b6355,0x966347,0x364639],[216,275,178,13,8],
    {blouse:linen,boot:0x482b22,fur:0x67442e}),f=>finishFace(f,{hand:'gloves',rouge:.579}))
walk('student','A student home from college','nick',
  study([7,9,14,5,5],[7,4,-5,4,4,-5],[1,2,1.9,4,3,-2],[7,8,-2,4,1],[13,19,3,3,1],[0xde9e75,0x667848,20]),
  [-.037,1.182,.119,.271,.704],crop([0x754424,0xe2ac5e],[47,57,44,99,121],12,2.35,.73,9),
  build([[169,144,115],[144,129,108],[175,149,126],[198,137,112]],[74,61,54,61,44],[69,68,64,85]),
  jacket('Home from college · nut-brown ulster','ulster',[0x805e44,0x51352a,linen,0x74292a],
    {length:388,lapel:.937,clasp:0x482e1f,shoe:{last:'desert',mud:.241}},
    s=>fur(s,0x5e4436,.674)),f=>finishFace(f,{hand:'gloves',rouge:.413}))
walk('sister','His sister','lady',
  study([6,6,12,6,2],[6,4,-3,-4,7,1],[2,2,1.6,2,3,2],[8,6,-2,4,1],[14,11,3,3,-1],[0xe3a882,0x706648,22]),
  [-.022,1.223,.103,.208,.703],bob([0x74452a,0xc9884b],8,6,81,-9,3.8,'roll'),
  build([[201,168,129],[172,161,116],[191,183,134],[203,132,101]],[85,69,57,61,49],[41,52,54,73]),
  frock('His sister · rose wool with dark fur','winter',[0xa07669,0x533629,0x865248],
    [192,281,188,11,8],{boot:0x4d3126,fur:0x452e27}),f=>finishFace(f,{hand:'gloves',rouge:.392}))
walk('postcards','A girl buying postcards','jordan',
  study([6,7,-2,4,2],[6,-2,-4,3,-3,-4],[3,2,-1.6,8,2,-2],[9,-3,4,-2,1],[14,11,2,2,2],[0xe4b692,0x6a8444,20]),
  [.024,1.081,.097,.203,.709],bob([0x341d1d,0x6f3f36],-13,12,97,8,4.34,'roll'),
  build([[187,151,131],[161,141,129],[186,163,117],[202,126,107]],[78,64,54,61,44],[39,53,55,69]),
  frock('Stationery stall · purple velvet','winter',[0x5e4567,0x80634e,0x53374e],
    [224,253,164,14,8],{boot:0x51352b,fur:0xb89879}),f=>finishFace(f,{hand:'gloves',rouge:.457}))
walk('waving','A hostess waving goodbye','myrtle',
  study([8,2,-6,-5,3],[4,6,-5,6,-4,7],[1,2,-1.66,5,3,1],[6,-3,4,-2,-3],[17,14,3,3,-1],[0xe4ac8e,0x6a8177,29]),
  [-.038,1.101,.104,.231,.714],bob([0x512d1d,0xc27852],5,14,86,-7,5.63,'roll'),
  build([[217,194,151],[186,186,146],[209,211,142],[206,127,116]],[87,73,63,69,52],[44,54,58,77]),
  frock('Chicago hostess · tawny pelisse','winter',[0xb68a6a,0x92714c,0x865942],
    [209,297,183,14,9],{boot:0x553931,fur:0xa87b50,detail:s=>rosette(s,.91,.416,0x665159,brass)}),
  f=>finishFace(f,{hand:'gloves',rouge:.514}))
walk('acquaintance','An old acquaintance','henry',
  study([-6,-3,10,4,4],[-2,5,3,9,6,4],[2,1,-1.4,-3,1,3],[8,-5,4,-2,1],[17,7,1,4,-2],[0xcf8c6e,0x416a5b,54]),
  [.042,.886,.132,.163,.708],brushBack([0x81654c,0xc6b599],[31,41,32,102,116],7,13,.49,4,.39),
  build([[188,157,136],[181,196,137],[205,186,152],[211,144,122]],[84,71,66,67,48],[69,71,71,94]),
  jacket('Chicago platform · brown herringbone','ulster',[0x695142,0x4a3a34,linen,jet],
    {length:351,dye:check(0x695142,0x614238,0x564432,16),shoe:{last:'chelsea',upper:tan}}),
  f=>{millinery(f,'felt',0x514136,jet);moustache(f,0x6e5445,0x998674,4)} )
walk('fare','A fare','guest',
  study([7,11,11,-6,1],[7,1,3,-3,2,6],[1,-1,2.3,3,3,-2],[16,7,-3,3,-3],[17,5,3,1,-2],[0x9b6541,0x503724,42]),
  [.029,.937,.119,.009,.699],crop([0x291b18,0x674c3d],[38,46,37,93,108],6,3.7,.42,3,.27),
  build([[184,143,119],[151,132,122],[182,168,124],[197,137,111]],[73,58,61,59,42],[66,62,64,88]),
  jacket('West Egg · late traveller','sack',[0x564751,0x483a3f,linen,navy],
    {length:147,shoe:{upper:patent}},s=>watch(s)),f=>millinery(f,'felt',0x513d36,jet))
