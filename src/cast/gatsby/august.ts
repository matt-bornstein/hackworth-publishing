import { bell, blend, fade } from '../fitting/pattern'
import { button, cuffs, pocket } from '../fitting/seams'
import { bob, brilliantine, brushBack, crop } from './barber'
import { brass, finishFace, jet, millinery, moustache, pearl, silver } from './details'
import { frock, rosette } from './frocks'
import { build, sit, study, walk } from './sitting'
import { chalk, check, jacket, linen, navy, patent, tan, watch, watchChain, white } from './tailoring'

// 3930–49. Wet patches above the belt, and a working uniform with the
// original conductor's cap and ticket fixed by throughCars.ts.
walk('shirtwaist','The woman in a shirtwaist','myrtle',
  study([6,3,2,-3,2],[7,6,-5,7,2,6],[1,-2,-1.72,2,4,-3],[14,-2,4,-2,2],[-6,-5,2,-2,1],[0xe4ad95,0x637779,40]),
  [.077,.802,.108,-.117,.709],bob([0x523429,0xaf7657],-11,9,73,7,4.612,'roll'),
  build([[196,172,139],[168,155,124],[182,185,116],[191,131,108]],[74,65,57,61,39],[39,55,56,73]),
  frock('Long Island · damp white shirtwaist','blouse',[0xaa8069,0xd6c3ac,0x704c3b],[273,247,178,12,8],
    {blouse:white,waist:.239,dye:(a,t)=>t<.24?0xaa8069:
      blend(white,0xb9a38b,bell(t,.631,.176)*Math.sin(a)**4+.26*bell(t,.942,.068)),
    detail:s=>rosette(s,.787,.694,linen,brass,.186)}), f=>finishFace(f,{rouge:.558,eyes:.294}))
walk('conductor','The Long Island conductor','guest',
  study([7,-7,15,-5,3],[6,-2,3,7,-2,5],[3,3,1.34,-2,-3,4],[17,-5,2,-1,0],[21,3,1,2,-3],[0xc48969,0x6a4d33,46]),
  [.036,1.226,.127,.155,.694],brilliantine([0x65412b,0xcd962d],[31,45,28,106,109],-8,5,3,13,.21),
  build([[194,148,132],[179,196,154],[205,172,145],[216,148,129]],[81,68,64,67,49],[69,67,71,94]),
  jacket('LIRR · the brass-bound blues','livery',[navy,0x384357,white,navy],{double:false,clasp:brass,lapel:1.16},
    s=>{button(s.metal,s.body,.671,.671,brass,15,10);watchChain(s)}),
  f=>{finishFace(f,{rouge:.416});moustache(f,0x5c3e2e,0x97795f,-2)})
walk('ale','A footman with the cold ale','george',
  study([4,2,-3,5,-2],[-3,-1,-3,7,3,-5],[1,2,2.33,7,3,-1],[14,-3,2,1,1],[12,11,3,1,-1],[0x946245,0x4e2b1c,22]),
  [-.032,1.108,.119,.049,.678],crop([0x20161a,0x473335],[51,55,47,91,109],5,2.87,.98,2),
  build([[169,143,115],[145,129,109],[182,141,136],[193,128,105]],[72,58,55,57,41],[67,66,64,83]),
  jacket('Cold ale · corded chestnut','livery',[0x453534,0x393139,linen,jet],{length:131,clasp:pearl,lapel:.731}))
walk('buchanan-maid',['Housemaid','A parlour maid'],'daisy',
  study([7,9,11,-4,5],[4,-1,3,8,6,4],[-1,2,-1.41,-2,3,2],[12,2,-2,4,1],[14,-7,1,3,1],[0xdaab7c,0x5a7846,27]),
  [.044,1.008,.093,.046,.676],bob([0x402325,0x8c5347],4,5,74,5,3.4,'roll'),
  build([[178,148,116],[136,119,103],[167,141,112],[171,123,96]],[64,53,49,51,33],[36,49,53,69]),
  frock('Buchanan pantry · grey and starch','apron',[0x565d6a,0xd4c8b1,white],[264,251,167,11,8],{boot:0x4c372e}))

walk('clerk','The Plaza clerk','guest',
  study([-7,-7,12,-6,2],[-3,3,4,-6,8,7],[3,2,-2.13,5,5,3],[-4,7,-3,5,-3],[-9,8,2,-3,1],[0xcb9f78,0x4f6135,29]),
  [.027,1.243,.109,-.014,.672],brilliantine([0x50311e,0x936d4b],[44,48,43,96,109],21,7,7,16),
  build([[173,143,111],[149,122,109],[183,163,122],[192,132,103]],[68,61,52,59,44],[67,70,61,82]),
  jacket('Plaza booking desk · morning coat','tails',[0x403745,0x534e52,white,0x4d2641],
    {lapel:.887,clasp:jet,leg:chalk(0x534e52,0xaa9e89,9)},s=>button(s.metal,s.body,.637,.693,brass,11,8)))
walk('ice','The waiter with ice and mint','george',
  study([1,6,-4,-2,-1],[6,3,3,4,5,5],[-1,2,1.14,3,-1,4],[13,3,-3,3,1],[11,21,4,1,-2],[0x7d4834,0x572e1d,34]),
  [-.016,.94,.116,.036,.681],crop([0x161316,0x553831],[39,46,34,93,111],6.1,3.72,-.71,2),
  build([[181,156,118],[162,146,111],[186,177,144],[204,138,121]],[75,69,56,65,46],[69,63,64,89]),
  jacket('The ice tray · ivory uniform','dinner',[0xe9e1cb,0x342f32,white,jet],
    {double:true,lapel:.774,split:.434,clasp:jet,length:53},s=>cuffs(s,white,0xba9c6a)))
walk('ice-cream','The tea-room cashier','nick',
  study([-2,-6,4,-3,1],[6,3,1,-4,4,-5],[-3,2,-1.74,4,1,1],[16,4,2,-1,1],[-2,2,1,1,-3],[0xe7ad83,0x647859,29]),
  [.036,1.072,.114,.076,.689],brilliantine([0x884e27,0xcf9152],[41,52,36,104,119],15,9,5,19),
  build([[172,141,132],[153,143,118],[173,169,141],[185,126,113]],[74,62,54,55,43],[65,69,64,81]),
  jacket('Tearoom · linen and spice','shirt',[linen,0x534233,white,0x84613b],{clasp:brass,length:42}))

// 4871–5039. The driver running back from his own car, the second
// eyewitness, the man who only saw its colour, and the driver behind Tom
// give different evidence. Never reuse one man to fill these marks.
walk('returning','The returning motorist','nick',
  study([6,12,-6,5,-1],[-2,5,4,7,2,-5],[1,-2,2.16,1,-1,2],[9,7,-3,4,0],[19,-3,4,2,-1],[0xd49e7d,0x675944,35]),
  [.053,1.168,.125,-.079,.702],brilliantine([0x4e3023,0x88654b],[41,51,46,92,108],-16,6,2,12),
  build([[192,147,114],[163,159,116],[198,186,133],[201,138,114]],[82,66,61,56,46],[74,69,65,94]),
  jacket('The other car · tan herringbone','sport',[0x6c5850,0x514739,linen,0x70442d],
    {dye:check(0x6c5850,0x736752,0x5a4538,13),length:128,shoe:{mud:.33}}))
walk('other-witness','The other witness','guest',
  study([-7,1,14,6,2],[2,6,4,-5,4,8],[2,-3,-1.69,1,3,-2],[3,-7,4,-2,1],[3,6,1,-2,-3],[0xbd8651,0x51403a,29]),
  [-.019,1.157,.114,-.06,.694],crop([0x4e2d1d,0x94542d],[46,56,43,93,111],11,1.839,.913,4),
  build([[171,133,121],[151,139,113],[196,157,123],[194,139,118]],[76,61,53,55,44],[73,67,64,83]),
  jacket('Beside the road · blue slub serge','sack',[navy,navy,linen,0x514835],
    {rumple:1.32,length:106,width:.107,shoe:{mud:.425}}),undefined,.32)
walk('passenger-side','His passenger','jordan',
  study([3,4,7,2,4],[-2,5,-4,-5,4,-4],[1,-2,-1.17,4,2,4],[12,4,-3,2,1],[-6,-9,3,-1,2],[0xe9b590,0x66794d,29]),
  [.025,1.103,.089,-.036,.681],bob([0x52302a,0xa9603e],13,7,82,-9,3.57),
  build([[179,149,131],[148,128,104],[172,166,106],[181,113,109]],[67,54,47,53,33],[37,51,49,71]),
  frock('The second car · red cotton','blouse',[0x73463f,0xb48768,0x613329],
    [293,241,156,11,6],{blouse:0xb97e6d}))
walk('notebook','The policeman with a notebook','tom',
  study([8,-8,12,-6,6],[7,2,-2,12,8,6],[-2,-2,1.36,-5,-4,1],[23,7,-3,1,-2],[18,-13,1,-3,-2],[0xcf8f64,0x4e674a,42]),
  [.061,1.207,.161,-.117,.728],brushBack([0x38251d,0x83635b],[37,44,39,105,112],4,-8,.63,2,.147),
  build([[206,182,154],[184,179,136],[222,211,151],[236,156,137]],[86,74,67,71,49],[53,63,61,101]),
  jacket('Notebook · damp patrol tunic','police',[navy,navy,linen,jet],
    {dye:(a,h)=>fade(navy,1-.336*bell(h,.702,.13)*Math.sin(a)**4),boot:0x29221b,clasp:silver,rumple:1.26},
    s=>button(s.metal,s.body,.601,.781,silver,17,9)),
  f=>{moustache(f,0x47312a,0x7e5746,-3);finishFace(f,{rouge:.49})})
export const witness=sit('yellow-car','A witness',{
  donor:'guest',study:study([1,6,3,5,1],[4,7,3,2,5,7],[3,1,-1.84,3,4,2],
    [12,3,2,-1,0],[16,12,3,-3,1],[0xc08762,0x573222,32]),
  motion:[-.023,1.058,.121,-.068,.699],hair:crop([0x211716,0x594136],[43,53,47,97,111],6,3.81,-.61,2),
  build:build([[175,147,128],[149,133,111],[196,167,119],[206,139,109]],[75,64,57,63,46],[74,69,67,89]),
})('evidence',jacket('Yellow car witness · cream pinstripe','lounge',[0xd7c5a7,0xb9ac9a,white,0x6b2646],
  {dye:chalk(0xd7c5a7,0x75665e,18,.479),lapel:.931,length:114,shoe:{upper:patent}},s=>watch(s,true,brass)))
walk('doctor','The doctor','george',
  study([7,4,6,-2,3],[6,3,2,7,-3,7],[2,1,1.17,-4,2,1],[14,5,-5,4,-3],[6,-14,1,-3,2],[0xbf855b,0x795e3f,51]),
  [.049,1.12,.135,-.111,.694],brilliantine([0x675648,0xb79e83],[34,42,29,101,109],-14,7,3,17,.39),
  build([[181,158,133],[169,172,129],[189,179,147],[204,141,111]],[81,72,61,66,49],[71,66,65,92]),
  jacket('Doctor in a hurry · travelling wool','reefer',[0x453c37,0x393535,white,0x573332],
    {length:146,rumple:1.143,lapel:1.16,shoe:{mud:.61}},s=>watch(s,false)),
  f=>millinery(f,'felt',0x4f4035,jet))
walk('grieving','A grieving neighbour','lady',
  study([3,5,8,-4,2],[5,3,-4,6,-1,6],[-2,-2,-.83,4,5,-2],[16,2,-3,4,3],[11,19,3,-3,2],[0x915536,0x4d321e,43]),
  [.07,.82,.092,-.106,.697],bob([0x2e1c1a,0x7b5750],-6,9,81,3,3.61,'roll',.217),
  build([[188,161,127],[157,144,131],[187,183,112],[183,128,102]],[75,61,56,54,39],[36,54,57,73]),
  frock('Neighbour · muted wine cotton','house',[0x603d3f,0x937054,0x38292a],[227,254,159,15,7]))
walk('kneeling-motorist','A kneeling motorist','wolfshiem',
  study([-2,3,-4,3,1],[-1,4,6,7,3,-4],[3,-1,2.33,1,3,2],[-6,7,-4,3,1],[-9,3,2,-1,1],[0xd89c74,0x748155,39]),
  [.04,1.071,.133,-.034,.69],brilliantine([0x594036,0xa48169],[42,48,37,102,119],6,7,-6,8,.11,1.3),
  build([[184,151,129],[164,157,132],[196,188,155],[203,141,134]],[78,69,66,62,47],[68,66,67,89]),
  jacket('Roadside · granite serge','sport',[0x4b5258,0x483e3d,linen,jet],{shoe:{mud:.821},length:89}))
walk('behind','A driver speaking to the crowd','guest',
  study([7,4,-3,6,-2],[4,3,-2,8,6,2],[-2,3,1.44,3,-3,3],[17,6,-2,4,-3],[16,12,2,-2,1],[0xd7a37a,0x546449,34]),
  [.024,1.221,.147,-.031,.701],brilliantine([0x71412b,0xb07f58],[36,46,43,109,121],12,7,9,18),
  build([[191,168,141],[181,194,142],[204,176,133],[216,147,136]],[78,71,57,62,41],[69,72,69,96]),
  jacket('Following Tom · tan trousers and jacket','sack',[0x64574c,0x86694a,linen,0x732f29],
    {dye:check(0x685b4e,0x96764d,0x5c4335,11),shoe:{upper:tan}}))
walk('watcher','A man keeping vigil','nick',
  study([-6,-5,-7,-2,3],[6,3,-4,8,-5,2],[-1,-3,1.76,5,3,-2],[17,-4,2,-4,-3],[16,-13,-1,2,2],[0xcc8f63,0x4d4135,39]),
  [.059,.927,.129,-.02,.682],crop([0x342119,0x644937],[35,48,39,103,117],8,2.74,.51,4,.27),
  build([[179,163,146],[171,173,142],[182,176,139],[197,147,117]],[74,65,56,65,46],[74,72,69,96]),
  jacket('Night watcher · charcoal work shirt','work',[0x454341,0x403637,0x7a715d,jet],
    {length:97,rumple:1.52},s=>pocket(s,.711,.634,.526,.184,0x453937,0x574538)),undefined,.376)
walk('stranger','The last stranger','george',
  study([-7,-4,12,-6,6],[-3,3,5,-7,5,1],[2,-3,-1.53,1,4,-1],[-7,9,-5,5,-2],[-11,-4,1,-2,2],[0xb97a52,0x54422e,53]),
  [.093,.827,.11,-.048,.685],brushBack([0x574132,0xb99670],[28,41,31,99,112],4,-11,.47,1,.371),
  build([[172,132,113],[163,157,138],[174,156,139],[181,118,121]],[75,58,55,58,43],[65,64,59,81]),
  jacket('The wait for coffee · weathered coat','work',[0x635a53,0x534736,0xab8f62,jet],
    {rumple:1.377,length:143,shoe:{last:'desert',mud:.71}}),undefined,.612)
walk('village',['The village taxi driver','The waiting driver'],'guest',
  study([8,-8,-8,6,2],[-3,4,3,6,-3,7],[-1,2,-.63,-3,3,-2],[13,6,-4,3,1],[11,12,3,1,-2],[0xc88c66,0x774b29,43]),
  [.034,1.14,.127,.108,.697],brushBack([0x4c342e,0x897264],[31,46,36,91,109],4,16,.36,2,.297),
  build([[183,148,119],[174,171,121],[197,174,126],[198,144,124]],[79,68,59,63,47],[67,65,66,93]),
  jacket('West Egg taxi · dark driver’s jacket','livery',[0x313443,0x3f3d3d,linen,navy],
    {double:false,length:101,clasp:silver,welt:0x68676e}),f=>millinery(f,'peaked',0x363b43,jet))
