import { band, button, inset, pocket } from '../fitting/seams'
import { bob, brilliantine, brushBack, crop } from './barber'
import { brass, dust, finishFace, jet, millinery, moustache, pearl, silver } from './details'
import { frock, rosette, strand } from './frocks'
import { build, study, walk } from './sitting'
import { chalk, check, jacket, linen, navy, tan, watchChain, white } from './tailoring'
import { flyAsh } from './wilsons'

// 782–887. The workman's cap and the pitch-black ash skip belong to
// journeys/coal. Only soften the surfaces exposed to the drifting ash.
walk('skip', ['A worker at the ash skip', 'Two workmen'], 'tom',
  study([5,-6,-1,4,2],[4,3,-2,9,5,2],[1,-2,1.48,-2,3,4],[17,-4,5,-2,2],[2,1,2,-2,-1],[0x936043,0x493421,42]),
  [.081,.921,.161,-.039,.733], crop([0x24201d,0x72665e],[39,49,41,101,107],4,1.52,-1.1,3),
  build([[191,168,143],[185,183,137],[223,192,157],[218,148,127]],[86,76,71,69,48],[66,67,69,99]),
  jacket('Ash skip · coal chalk on twill', 'work', [0x86817f,0x514e4b,0xc2b9a7,jet],
    { dye:flyAsh(0x605951,.93,'top'), sleeve:flyAsh(0x544d41,.88,'arm'), leg:flyAsh(0x554e49,.9,'leg'),
      shoe:{last:'desert',mud:.91} }), dust,.64)
walk('ashman', ['A man grey with fly ash', 'Two workmen'], 'george',
  study([-5,3,4,-3,4],[5,6,6,-2,6,4],[-2,-4,-1.7,-3,-1,3],[-4,6,-1,4,-3],[-5,-17,-2,1,-3],[0xc49070,0x607365,53]),
  [.109,.798,.109,-.068,.692], brushBack([0x543e2f,0x9f8879],[19,35,24,104,116],4,-23,1.1,4,.42),
  build([[168,124,112],[147,136,120],[179,147,138],[177,116,124]],[75,58,51,57,45],[69,63,61,83]),
  jacket('Cinders · pale ash on work coat', 'work', [0x77716c,0x4f514e,0xb9ad9a,jet],
    { dye:flyAsh(0x4a463e,.966,'top'),sleeve:flyAsh(0x5c5647,.89,'arm'),leg:flyAsh(0x4d4b45,.913,'leg'),
      shoe:{last:'buskin',mud:.796},rumple:1.56 }), f=>{dust(f);finishFace(f,{eyes:.323})},.844)
walk('sorter', 'A cinder sorter', 'nick',
  study([8,-8,11,-5,6],[6,-2,1,-3,-5,5],[3,1,1.82,-1,-3,1],[7,-6,2,2,2],[17,11,3,1,2],[0x8e5944,0x483321,27]),
  [.059,1.012,.136,.031,.686], crop([0x211e22,0x53483b],[47,51,52,91,114],5,3.24,1.42,3),
  build([[179,143,129],[160,132,106],[189,171,148],[206,149,132]],[78,67,59,63,43],[71,72,64,93]),
  jacket('Sorting belt · ash on duck', 'shirt', [0x544d45,0x4e5045,0x78665c,jet],
    { dye:flyAsh(0x423c31,.89,'top'),leg:flyAsh(0x36312e,.89,'leg'),shoe:{last:'desert',mud:.8} }),dust,.26)
walk('rail-child', 'The child by the railway', 'george',
  study([-2,6,2,4,4],[-4,2,3,-6,-1,-2],[2,-1,.91,4,3,1],[-8,-3,5,-2,1],[-11,6,2,-2,-1],[0xbf9879,0x563e23,9]),
  [.046,1.206,.083,.096,.662], crop([0x412e21,0x867358],[46,55,48,93,114],9,2.26,-.79,8),
  build([[155,116,99],[132,99,94],[149,126,96],[171,117,92]],[59,48,43,46,33],[39,49,52,68]),
  jacket('Fourth of July · grey patched shorts', 'shirt', [0x706e69,0x473f36,0x8c8271,0xbdb1a3],
    { length:51,dye:flyAsh(0x746e68,.679,'top'),leg:(_,h)=>h<.44?0x877d72:0x514942,
      shoe:{last:'deck',size:.854,mud:.812} },s=>{
      for (const {at} of s.legs) band(s.trousers,at,.404,.477,0x514942,4,32)
      inset(s.trousers,s.legs[0].at,0x756555,[[-.268,.47],[-.332,.536]],[[.484,.45],[.424,.548]],4)
    }), dust,0,true)

// 922. A spare, elderly seller, severe crown and fine mottled moustache.
// The basket and the brown, white-footed puppy are moving stage props.
walk('dog-man', 'The dog seller', 'henry',
  study([-7,12,-6,-4,7],[-3,6,8,-6,9,11],[-2,-3,-1.32,-5,3,5],[4,10,-6,4,-3],[-12,-21,-1,-1,2],[0xcca37e,0x7b8178,74]),
  [.094,.776,.114,.024,.676], brilliantine([0x858078,0xf0e9d6],[17,28,22,91,110],8,2.4,-6,19,.83),
  build([[173,137,126],[168,155,137],[167,153,146],[181,115,127]],[72,59,52,62,42],[63,68,61,78]),
  jacket('Airedales · worn grey tweed', 'sack', [0x766e61,0x574d46,0xd3bda6,0x68483a],
    { dye:check(0x696461,0x817970,0x534a41,15),length:137,rumple:1.55,shoe:{upper:0x4e392a,mud:.69} }),
  f=>{ millinery(f,'felt',0x73665a,0x3b322f); moustache(f,0x857b6e,0xd6cab3,-2) })
walk('magazines', 'The magazine vendor', 'wolfshiem',
  study([3,4,9,1,-4],[4,-2,4,6,4,7],[-1,3,-1.6,3,1,-1],[7,1,3,2,-3],[19,6,1,1,2],[0xbd8258,0x4e3829,47]),
  [.044,1.183,.126,.068,.701], brilliantine([0x281e1a,0x815e51],[29,46,33,96,118],-17,6,5,16,.24),
  build([[193,161,142],[183,174,137],[197,191,148],[207,134,128]],[83,69,63,67,46],[68,67,72,95]),
  jacket('Newsstand · warm leather vest', 'vest', [0x765544,0x5c4a33,0xecd2a2,0x614033],
    { split:.57,clasp:brass,length:57 }, s=>pocket(s,-.765,.557,.476,.197,0x805134,0x6c442a)),undefined,.459)
walk('violet-taxi', 'Myrtle’s taxi driver', 'guest',
  study([2,6,-3,6,2],[7,3,-5,4,-2,3],[-2,2,1.89,-1,-3,2],[9,-1,3,3,-4],[9,-5,2,-2,-2],[0xaf7758,0x765339,41]),
  [.049,1.036,.131,.002,.704], brushBack([0x423122,0x7d694b],[39,49,42,96,104],5,6,.75,3,.19),
  build([[184,154,143],[186,188,139],[193,178,144],[203,142,121]],[82,68,65,59,49],[72,64,66,96]),
  jacket('Lavender taxi · indigo and pewter', 'livery', [navy,0x3b4048,linen,0x47373a],
    { double:false,clasp:silver,lapel:.756,length:98 }),undefined,.298)
walk('lift', 'The elevator boy', 'george',
  study([2,8,4,2,4],[6,2,-3,-4,3,-6],[1,2,2.2,8,4,2],[12,-4,4,-3,1],[8,16,2,-2,1],[0x965a39,0x4f3021,18]),
  [-.021,1.192,.101,-.012,.67], crop([0x1b1714,0x463026],[50,51,51,90,106],4.67,3.77,1.6,1.1),
  build([[163,129,121],[144,127,113],[167,144,111],[179,128,104]],[69,59,51,55,42],[64,67,58,84]),
  jacket('The landing · corded burgundy page uniform', 'bellhop', [0x743740,0x552735,linen,jet],
    { facing:0x572933,welt:brass,clasp:brass,double:true,stripe:0xc19652,length:71 }))
walk('janitor', 'The janitor', 'tom',
  study([-3,4,1,-4,-2],[6,7,3,2,4,6],[2,-3,.6,-2,2,1],[12,7,-4,3,-3],[11,-4,-2,1,-2],[0xca9067,0x553830,52]),
  [.081,.858,.155,-.003,.733], brushBack([0x634932,0xaf9d88],[31,36,24,94,115],6,-12,.55,4,.374),
  build([[207,156,144],[199,211,146],[210,188,154],[219,143,137]],[83,76,67,72,47],[74,69,68,102]),
  jacket('158th Street · brown canvas work shirt', 'work', [0x665948,0x5b4b3a,0xac987b,jet],
    { length:76,rumple:1.45,shoe:{last:'desert',mud:.34} }, s=>pocket(s,.591,.687,.59,.179,0x715b46,0x584435,brass)),
  f=>moustache(f,0x6c5037,0xa39583,-5),.32)
walk('passenger', 'A departing passenger', 'nick',
  study([7,3,1,2,-1],[4,2,1,-5,-2,-4],[-2,-1,-.8,4,-3,1],[6,-5,4,-2,1],[-5,7,2,1,3],[0xd9a682,0x546138,29]),
  [.031,1.112,.11,.013,.692], brilliantine([0x6e4028,0x92623a],[44,54,48,97,117],-14,7,13,18),
  build([[176,141,133],[152,126,126],[187,164,118],[197,126,103]],[77,65,56,61,43],[74,67,67,82]),
  jacket('Station · russet travelling suit', 'reefer', [0x805c43,0x5e4d46,linen,0x764034],
    { width:.142,length:139,clasp:0xc8a679 }),f=>millinery(f,'felt',0x6a5245,jet))

// 1952–2042. A family resemblance at Accounting; no suggestion that the
// colleague sent away to Washington is the suspicious brother.
walk('accounting', 'The girl from Accounting', 'daisy',
  study([5,-7,11,-4,1],[4,-3,-3,-1,-2,6],[3,2,-1.77,6,4,3],[8,-5,4,-1,-1],[13,6,2,3,1],[0xe3b191,0x69816f,24]),
  [-.032,1.091,.088,.162,.673], bob([0x6d311a,0xb65f42],15,9,87,-7,3.94,'blunt'),
  build([[176,139,118],[143,129,101],[165,151,111],[179,117,94]],[62,52,45,54,37],[34,48,51,69]),
  frock('Jersey City · milk coffee and cream', 'blouse', [0x927267,0x8d604a,0x67352a],
    [283,227,152,11,6], { blouse:linen,waist:.182,pleat:1.5 }))
walk('brother', 'Her brother', 'nick',
  study([5,5,4,3,2],[5,-3,-2,7,4,2],[3,2,-1.55,-1,-3,3],[9,-4,3,-2,-1],[14,-6,-1,-3,1],[0xd69f7e,0x608572,27]),
  [.028,1.04,.142,-.117,.693], brilliantine([0x692d1d,0xac5b32],[43,53,41,99,113],16,7,6,5),
  build([[185,143,124],[160,151,123],[205,184,143],[214,137,116]],[79,67,57,64,47],[71,67,66,97]),
  jacket('Protective brother · striped slate suit', 'reefer', [0x424749,0x474851,white,0x71352e],
    { dye:chalk(0x424749,0x96909a,14),lapel:.799,clasp:jet }))
walk('bonds', 'A young bond salesman', 'guest',
  study([-7,13,14,-7,-2],[-4,3,6,-6,4,11],[-2,-2,2.13,3,-1,1],[8,9,-5,6,-1],[-3,-6,1,1,1],[0xd4a57d,0x77503d,25]),
  [-.01,1.16,.115,.143,.681], brilliantine([0x54301e,0xa17a5a],[43,55,44,98,119],-23,12,17,20),
  build([[174,139,117],[149,128,97],[181,148,111],[188,122,107]],[72,61,56,58,43],[77,66,67,84]),
  jacket('Probity · steel blue lounge suit', 'lounge', [0x595c75,0x4b485f,white,0x5d4d3e], { length:92,lapel:.787,width:.138 }))
walk('alumnus', 'An old Yale man', 'wolfshiem',
  study([6,7,7,-3,4],[4,2,-6,9,7,-3],[-1,-2,1.4,-7,3,-2],[18,8,-4,6,3],[18,-8,3,-4,3],[0xc88972,0x46685d,64]),
  [.067,.786,.148,.113,.724], brushBack([0x807573,0xe5d6cd],[23,34,26,112,119],4,24,1,5,.67),
  build([[202,173,127],[207,226,139],[212,202,151],[207,138,113]],[87,73,66,65,52],[77,72,73,106]),
  jacket('Yale Club · cordovan waistcoat', 'vest', [0x4b3f3b,0x372e30,linen,0x303759],
    { bow:true,clasp:brass,split:.623 }, s=>watchChain(s)),f=>moustache(f,0x786754,0xbeafa6,-3))
walk('classmate', 'A classmate', 'gatsby',
  study([3,1,-3,6,3],[4,-4,2,-1,-4,3],[3,3,-1.31,5,-3,4],[9,-4,6,-3,-2],[22,11,1,3,-1],[0xe4a477,0x477a90,30]),
  [-.025,1.093,.124,.289,.702], brilliantine([0x594129,0xbf9a54],[38,43,34,93,107],13,5,5,13),
  build([[182,154,137],[153,140,121],[187,171,129],[191,136,109]],[72,61,54,57,43],[77,65,67,92]),
  jacket('Yale Club · blue blazer', 'sport', [0x293c57,linen,white,0x455475], { clasp:brass,length:122 }))
walk('window', 'A lady window-shopping', 'lady',
  study([4,2,7,-2,-1],[5,2,-2,7,1,-3],[-2,2,1.64,4,1,1],[9,-6,4,-3,0],[9,11,3,2,-2],[0xb77959,0x643521,27]),
  [-.011,1.11,.091,.112,.678], bob([0x29171c,0x574037],14,6,81,9,3.65,'blunt'),
  build([[173,147,115],[132,116,103],[169,167,111],[177,112,96]],[63,51,44,46,35],[35,47,51,65]),
  frock('Window reflection · blue silk', 'cloche', [0x868ea6,0xb3ab94,0x574659],
    [339,238,156,15,6], { blouse:linen,detail:s=>rosette(s,-.65,.622,0xc7a792,silver) }))
walk('lonely', 'A bonds clerk outside the bookshop', 'nick',
  study([-7,11,-6,5,-3],[-5,3,-2,-8,8,6],[-2,-3,-1.4,-2,5,-2],[-8,-4,-2,1,-1],[11,-11,-2,-1,-2],[0xbc8961,0x634e42,22]),
  [.083,.861,.101,-.087,.682], brushBack([0x37312d,0x8f7756],[51,54,43,98,117],11,-16,1.34,6),
  build([[165,133,118],[141,121,112],[162,144,136],[182,119,112]],[69,59,56,54,43],[69,65,64,81]),
  jacket('Bookshop glass · thin grey wool', 'sack', [0x5b606a,0x5b606a,linen,0x513334],
    { length:123,width:.109,rumple:1.282 }),undefined,.221)
walk('cigarette', 'A passenger in evening dress', 'jordan',
  study([7,-1,3,-4,-2],[-2,-2,4,6,4,6],[-1,2,1.8,1,2,4],[3,-3,2,2,1],[7,12,2,1,3],[0xdb9c76,0x48322b,29]),
  [-.044,1.091,.091,.165,.685], bob([0x3a201b,0x9d5d41],-16,7,84,8,4.71,'wave'),
  build([[166,141,128],[147,121,107],[174,154,119],[178,111,104]],[66,56,47,46,33],[35,47,49,69]),
  frock('Theatre cab · plum beading', 'opera', [0x564764,0xe4b875,0x84637a],
    [346,235,160,19,7], { detail:s=>strand(s,.318,pearl) }))

walk('button', 'The road workman', 'tom',
  study([-2,6,7,2,3],[3,-4,1,-2,5,7],[1,2,1.4,-1,2,-3],[7,9,-2,4,4],[-4,7,-1,-3,-2],[0xb77549,0x6b572a,36]),
  [.045,.904,.157,-.033,.729], brushBack([0x482718,0x976854],[37,43,28,105,121],7,-14,1.2,6),
  build([[192,166,146],[178,163,135],[208,186,148],[228,139,134]],[85,77,66,64,48],[73,72,72,101]),
  jacket('Warwick · the loose button', 'work', [0x7e644f,0x58543f,0xb9a889,navy],
    { clasp:0xb18553, length:142,shoe:{last:'desert',mud:.719} },
    s=>button(s.coat,s.body,-1.286,.046,brass,11,9)),undefined,.37)
walk('roads', 'His fellow workman', 'guest',
  study([-6,-4,-7,6,4],[5,7,4,-3,1,-1],[2,-3,-1.73,3,4,1],[21,-3,3,1,-3],[16,1,1,-2,3],[0x895131,0x46291d,31]),
  [.057,.997,.123,.044,.696], crop([0x251914,0x654638],[47,54,43,98,111],6,2.39,1.4,4),
  build([[171,133,125],[163,151,127],[184,169,141],[198,122,118]],[74,61,59,65,47],[69,66,62,88]),
  jacket('Warwick · dusty blue shirt', 'shirt', [0x638288,0x5e5248,0x618083,navy],
    { rumple:1.35,shoe:{last:'desert',mud:.741} }),undefined,.593)
walk('caddy', 'The caddy', 'guest',
  study([-3,4,2,2,1],[3,-1,-4,3,2,-6],[3,2,-1.3,6,1,2],[-7,-4,2,-1,1],[9,-8,2,-1,1],[0xbf8562,0x536672,16]),
  [.023,1.167,.109,-.009,.665], crop([0x6c4528,0xb7874a],[48,54,51,88,107],8,-1.8,-.67,7),
  build([[163,124,106],[141,126,89],[168,131,103],[174,118,95]],[63,55,49,54,41],[61,68,59,84]),
  jacket('Links · the caddy’s numbered coat', 'vest', [0x364c34,0x86714f,linen,0x93764b],
    { clasp:brass, split:.51,shoe:{last:'plimsoll',upper:tan} }, s=>button(s.metal,s.body,.68,.652,brass,15)),
  f=>millinery(f,'peaked',0x7e6b4f,0x474c3b))
