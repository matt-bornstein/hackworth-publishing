import { band, cuffs, pocket } from '../fitting/seams'
import { bob, brilliantine, brushBack, crop } from './barber'
import { brass, finishFace, jet, millinery, moustache, pearl, silver } from './details'
import { bracelets, frock, rosette, strand } from './frocks'
import { build, study, walk } from './sitting'
import { chalk, check, jacket, linen, navy, patent, watch, watchChain, white } from './tailoring'

// The party begins with the work of making it (1329–49).
walk('citrus','The juice attendant','george',
  study([4,-4,2,-3,4],[3,6,-4,4,-4,1],[-1,1,1.67,6,2,-1],[11,-2,3,-2,1],[21,1,3,2,-2],[0xb47a53,0x61381d,22]),
  [.05,1.066,.125,.079,.686],crop([0x332319,0x705248],[47,53,43,93,109],6,2.27,.92,3),
  build([[167,128,118],[151,134,107],[173,144,121],[194,132,114]],[77,59,53,64,42],[72,69,62,86]),
  jacket('Citrus press · ivory sleeve bands','shirt',[0xece1cc,0x594f47,linen,navy],{clasp:pearl},s=>{
    for(const {at} of s.arms) band(s.coat,at,.431,.49,0xa17c49,5,32)
  }))
walk('caterer','A caterer','wolfshiem',
  study([6,4,-4,2,-1],[7,-1,-5,12,6,3],[-3,1,-1.56,-3,5,1],[23,6,1,2,-3],[16,-8,2,-1,3],[0xd59266,0x567276,47]),
  [.057,.87,.149,.091,.706],brilliantine([0x3b2118,0x876759],[29,45,33,112,118],14,5,-6,17,.17),
  build([[205,172,131],[195,217,133],[214,197,169],[206,152,113]],[82,77,61,66,48],[79,73,71,102]),
  jacket('Garden catering · pine vest','vest',[0x2c352e,0x38362c,linen,0x397160],{bow:true,clasp:brass,split:.574}),
  f=>moustache(f,0x402f29,0x695c4e,-6))
walk('tray','A waiter','guest',
  study([-5,6,4,-3,-2],[-1,5,4,-3,-4,5],[3,-1,.51,3,3,4],[-4,6,-1,4,1],[-6,11,2,2,1],[0x7f4a38,0x4a241a,29]),
  [-.023,1.028,.112,.076,.682],crop([0x21161a,0x46302b],[53,56,48,92,107],5,3.91,-.37,2),
  build([[165,129,116],[148,137,111],[188,164,139],[199,143,122]],[71,60,54,61,42],[73,66,64,91]),
  jacket('Cocktail circuit · white short coat','dinner',[white,jet,white,jet],{lapel:.696,clasp:jet,length:47,split:.436}))

// The three introductions at 1450, left in the stage's original order.
// The first is the one who backs up the spy story at 1497–99.
walk('mumble-east','Mr. Mumble','nick',
  study([-4,12,3,2,-2],[-5,6,3,-6,5,-3],[3,2,2.11,5,4,-1],[-11,6,-4,2,-1],[13,2,1,3,1],[0xe0b689,0x827846,31]),
  [.022,1.108,.117,.207,.683],brilliantine([0x65442c,0xb8925d],[43,51,44,91,112],13,9,11,17),
  build([[169,142,119],[148,119,103],[188,153,124],[186,127,107]],[68,61,56,53,46],[72,64,63,83]),
  jacket('Mumble · aubergine tails','tails',[0x292536,0x302538,white,0x534054],{clasp:silver,lapel:.887}))
walk('mumble-south','Mr. Mumble','wolfshiem',
  study([1,-6,9,5,3],[4,2,-4,9,7,6],[-1,-3,-.97,-4,-3,4],[21,-2,2,-2,3],[18,13,3,2,-3],[0xc28a6e,0x683717,45]),
  [-.027,.871,.144,.166,.701],brushBack([0x423533,0x7e7461],[33,39,31,107,118],7,17,.8,4,.27),
  build([[192,166,147],[191,197,139],[204,178,151],[211,148,114]],[84,73,67,71,49],[77,71,73,96]),
  jacket('Mumble · sand coloured waistcoat','vest',[0x716764,0x423e37,linen,0x753534],
    {clasp:brass,dye:check(0x716764,0x685943,0x574d47,9)},s=>watchChain(s)),f=>moustache(f,0x463636,0x948579,4))
walk('mumble-west','Mr. Mumble','gatsby',
  study([6,2,3,1,-2],[5,2,3,-6,-2,3],[-2,2,1.47,2,-2,3],[-9,-4,4,-1,1],[7,-2,1,-3,-1],[0xbe8554,0x513721,26]),
  [.008,1.131,.121,.057,.706],crop([0x34201c,0x79492e],[48,57,47,101,123],12,2.76,-.87,11),
  build([[174,139,124],[145,137,111],[197,174,128],[217,131,114]],[79,66,56,63,45],[72,69,66,92]),
  jacket('Mumble · Prussian blue serge','dinner',[0x344757,navy,white,jet],{lapel:1.159,facing:navy,length:111}))

walk('undergraduate',['Jordan’s undergraduate escort','Jordan’s undergraduate'],'guest',
  study([-1,3,7,-3,5],[7,6,-2,6,4,-4],[3,1,1.17,5,-4,1],[13,3,2,1,1],[21,-5,1,3,3],[0xdaa676,0x596c8c,20]),
  [-.039,1.194,.118,.167,.694],brilliantine([0x86562b,0xe3aa57],[49,55,51,97,113],-16,12,17,5,0,1.4),
  build([[173,141,119],[145,121,101],[188,166,133],[202,139,112]],[74,59,54,55,43],[77,71,65,88]),
  jacket('Campus dinner · fawn coat','sack',[0x645748,0x50463f,linen,navy],{bow:true,clasp:brass,lapel:.746,length:75}))

// Three marriages (1513). First the "diamond" and her distracted husband
// in the hall (1775), then the two couples who leave after the music stops.
walk('husband-1',['East Egg couple 1 · husband','A husband from East Egg'],'gatsby',
  study([-6,7,9,-1,-2],[5,-2,6,4,2,2],[-2,-1,.39,-4,1,4],[6,9,-4,6,2],[14,-12,1,3,2],[0xd39b7a,0x46492e,35]),
  [-.027,.966,.126,.172,.711],brilliantine([0x402820,0x785640],[34,46,37,104,113],-14,7,8,18),
  build([[175,149,131],[161,142,108],[201,165,146],[207,143,117]],[76,66,59,64,46],[75,66,68,93]),
  jacket('East Egg I · plum dress coat','dinner',[0x37313c,jet,white,jet],{clasp:pearl,split:.286,lapel:.91}))
walk('wife-1',['East Egg couple 1 · wife','The indignant wife'],'daisy',
  study([-4,7,4,-3,2],[-2,4,7,-5,5,6],[3,2,2.06,2,-2,5],[-9,2,3,1,2],[-11,6,1,-3,1],[0xe7b391,0x5b8186,30]),
  [-.063,1.211,.088,-.063,.684],bob([0x523022,0x9a604e],19,10,78,8,4.37),
  build([[161,131,111],[126,101,88],[158,142,116],[165,107,97]],[61,54,42,48,34],[35,46,49,66]),
  frock('East Egg I · blue satin and diamond chips','opera',[0x83a5b0,0xe5dbcf,0x526e88],[341,214,147,13,8],
    {shine:.64,skin:0xe7b391,detail:s=>{strand(s,.286,0xf3f6ff);bracelets(s,[silver,pearl],2,-1)}}),
  f=>finishFace(f,{lipstick:.82}))
walk('husband-2',['East Egg couple 2 · husband','The first departing husband'],'guest',
  study([4,-3,2,4,1],[4,2,-3,7,-3,-2],[2,-1,-1.54,3,5,2],[6,1,4,-1,0],[11,3,1,-3,2],[0xdfac88,0x6b4d2a,40]),
  [.043,.813,.136,-.09,.703],brilliantine([0x825635,0xcda76a],[29,43,34,88,110],8,5,-6,11,.14),
  build([[184,146,137],[189,184,136],[197,177,143],[207,144,131]],[82,69,61,64,46],[71,74,67,98]),
  jacket('East Egg II · sober slate','reefer',[0x42434c,0x342f3b,white,0x793b34],{lapel:.948,length:106},s=>watch(s)))
walk('wife-2',['East Egg couple 2 · wife','The first departing wife'],'myrtle',
  study([5,-4,2,1,2],[7,6,-3,8,7,-2],[-2,2,1.68,5,-2,2],[12,-4,4,-2,1],[17,11,3,2,-1],[0xdfae89,0x515748,34]),
  [.013,1.157,.101,.118,.696],bob([0x461e18,0x9a5031],7,14,81,4,6.371,'roll'),
  build([[191,153,137],[149,132,111],[182,183,119],[183,119,93]],[69,64,49,56,38],[37,52,56,74]),
  frock('East Egg II · green with copper ruffles','tiered',[0x448774,0xc59674,0x934533],[321,257,184,16,11],
    {shine:.497,detail:s=>rosette(s,.711,.656,0xdea673,pearl)}))
walk('husband-3',['East Egg couple 3 · husband','The second departing husband'],'tom',
  study([2,5,-3,-4,-1],[4,-1,6,3,6,9],[2,-2,.32,-4,-1,-2],[-7,6,-4,4,-2],[9,-13,-1,1,-2],[0xd1986d,0x5d798d,43]),
  [.023,.94,.153,.027,.727],brushBack([0x394047,0x937d65],[31,41,29,98,114],5,14,.74,3,.393),
  build([[188,156,132],[161,142,127],[203,179,142],[220,145,136]],[82,69,61,62,47],[75,73,68,97]),
  jacket('East Egg III · tall tails','tails',[0x242134,0x393641,linen,white],{lapel:1.019,split:.341,clasp:silver}))
walk('wife-3',['East Egg couple 3 · wife','The second departing wife'],'jordan',
  study([3,11,5,-3,-2],[-2,2,3,-7,4,5],[1,-2,-1.36,6,4,2],[-6,-4,3,-2,0],[6,9,3,1,-3],[0xd9a97b,0x567648,28]),
  [-.019,1.211,.081,.159,.681],bob([0x805335,0xeeaa64],-23,8,93,-14,3.76,'blunt'),
  build([[168,137,126],[142,123,105],[175,152,122],[182,124,95]],[63,54,45,48,36],[35,48,49,69]),
  frock('East Egg III · watered orchid silk','chemise',[0x996a8e,0x5a3753,0x764669],[371,226,146,13,6],
    {skin:0xd9a97b,detail:s=>bracelets(s,[pearl,brass],3,1)}))

walk('valediction','A guest taking leave','george',
  study([3,9,2,-6,1],[6,-2,2,-4,3,1],[-2,3,-2,5,2,1],[4,4,-1,5,-2],[13,-5,1,3,1],[0xcc936f,0x735237,31]),
  [.026,.933,.118,.219,.69],brilliantine([0x472718,0x885038],[38,52,43,100,114],13,8,1,26),
  build([[172,147,124],[155,143,116],[185,156,143],[192,129,119]],[74,59,57,55,44],[76,67,65,92]),
  jacket('Last handshake · soft herringbone','sack',[0x3a4349,0x353a40,white,0x6c3335],{dye:chalk(0x3a4349,0x84786c,19),length:115}))
walk('ditcher','The driver','george',
  study([-4,11,-5,3,5],[-5,5,6,-8,-7,9],[3,1,-2.21,1,5,-2],[-11,8,-5,3,1],[-7,1,2,-3,-1],[0xefcdb8,0x7b8586,28]),
  [.084,.742,.106,.054,.674],brushBack([0x674932,0xb68058],[43,51,41,97,113],13,-26,2.4,13),
  build([[164,126,108],[135,119,91],[165,147,119],[174,115,96]],[68,54,48,49,44],[74,66,62,82]),
  jacket('Out of the ditch · askew tie and large patent pumps','dinner',[0x3f3841,0x382f39,linen,jet],
    {rumple:1.78,lapel:.724,shoe:{last:'oxford',upper:patent,size:1.134,mud:.361}},s=>cuffs(s,linen,jet,.075)),
  f=>finishFace(f,{eyes:.36}))

// Each curious driver leans over the very same wheel at 1847–1934.
walk('flint','A curious chauffeur','nick',
  study([-4,-3,4,1,5],[6,4,1,8,-5,-3],[2,2,.9,3,-2,1],[11,3,1,3,0],[16,-3,2,2,-1],[0xcb815b,0x67351d,32]),
  [.008,.981,.115,.095,.683],crop([0x281b17,0x714d3a],[49,54,44,92,114],5,2.71,.491,2),
  build([[173,146,129],[158,136,119],[186,165,133],[203,134,101]],[74,63,55,62,41],[66,71,62,84]),
  jacket('First chauffeur · steel buttons','livery',[0x354762,navy,linen,jet],{welt:navy,clasp:silver,length:134}),
  f=>millinery(f,'peaked',0x354762,jet))
walk('pewter','A curious chauffeur','guest',
  study([2,4,-3,-4,2],[-4,2,3,-7,4,6],[-2,-3,1.4,2,-1,3],[-6,6,-2,5,3],[-7,9,-1,-1,1],[0xe4b992,0x605d42,29]),
  [.033,1.083,.118,-.026,.686],brilliantine([0x956338,0xe5bf75],[39,44,41,96,108],16,5,-6,8),
  build([[177,147,121],[151,139,108],[179,161,118],[191,133,114]],[71,61,53,58,43],[71,68,61,89]),
  jacket('Second chauffeur · charcoal serge','livery',[0x343438,jet,linen,0x80544c],{double:false,lapel:.746,clasp:0x989aa1}),
  f=>millinery(f,'peaked',0x343438,jet))
walk('braid','A curious chauffeur','wolfshiem',
  study([4,6,6,-3,1],[4,7,-2,4,4,-4],[3,1,-1.72,5,2,1],[21,-3,3,-3,2],[16,11,2,-1,1],[0xb37551,0x4b2e21,38]),
  [.016,.978,.149,-.011,.694],crop([0x221d1d,0x695444],[38,46,39,96,116],4,3.16,1.2,2,.26),
  build([[194,163,131],[182,179,154],[193,186,127],[195,139,126]],[83,69,66,69,46],[69,67,66,93]),
  jacket('Third chauffeur · braided blue','livery',[0x466373,0x344659,white,navy],{welt:brass,stripe:brass,length:85}),
  f=>millinery(f,'peaked',0x466373,navy))
walk('willow','A curious chauffeur','george',
  study([-6,8,6,4,-2],[-3,5,4,4,-4,-5],[2,-2,-1.33,-3,3,-1],[7,9,-3,4,2],[-11,-8,1,-1,-2],[0xd69f79,0x557975,46]),
  [.064,.849,.111,.002,.674],brushBack([0x463325,0xb89f82],[23,34,31,104,113],5,14,.43,2,.53),
  build([[169,132,119],[163,167,117],[181,157,133],[191,129,109]],[75,61,53,58,41],[66,66,64,85]),
  jacket('Fourth chauffeur · aubergine twill','livery',[0x433f47,jet,linen,0x4d403f],{double:false,length:153,clasp:jet}),
  f=>millinery(f,'peaked',0x433f47,0x332e33))
walk('tobacco','A curious chauffeur','tom',
  study([6,-4,4,-1,5],[4,-2,1,4,5,6],[-2,3,.91,4,2,3],[9,6,-3,2,-1],[11,6,2,-4,3],[0xc98e6d,0x63703a,34]),
  [.044,1.066,.147,.036,.725],brilliantine([0x793521,0xbe6043],[38,48,34,101,109],-4,4,3,14),
  build([[196,169,132],[177,162,121],[209,196,136],[221,147,116]],[87,74,64,68,48],[72,76,68,97]),
  jacket('Fifth chauffeur · fawn drill','livery',[0x675041,0x574236,linen,jet],{length:109,lapel:1.11,welt:0xc7ae7c}),
  f=>millinery(f,'peaked',0x675041,0x3b2e23))
walk('kneeling','A curious chauffeur','guest',
  study([2,8,9,6,-1],[6,5,2,-3,8,2],[1,-2,2.14,4,-4,2],[12,-4,4,-2,3],[21,9,1,2,3],[0x925a40,0x472714,24]),
  [-.016,1.143,.121,.07,.69],crop([0x171317,0x584036],[46,54,48,97,112],5,-3.41,1.27,1),
  build([[183,133,119],[146,121,107],[191,181,152],[208,156,134]],[77,64,58,62,45],[64,68,61,83]),
  jacket('Sixth chauffeur · road dust','livery',[0x272f42,navy,white,0x3b4035],
    {length:79,rumple:1.16,shoe:{mud:.513}},s=>pocket(s,.839,.618,.447,.113,navy,navy,brass)),
  f=>millinery(f,'peaked',navy,jet))
