import { fade } from '../fitting/pattern'
import { band, cuffs, piping } from '../fitting/seams'
import { bob, brilliantine, brushBack, crop } from './barber'
import { brass, finishFace, millinery, moustache, pearl, silver } from './details'
import { bracelets, frock, rosette, strand } from './frocks'
import { build, sit, study, walk } from './sitting'
import { chalk, jacket, linen, navy, patent, ribbon, tan, watch, watchChain, white } from './tailoring'

// 2059–2135. Only the names represented on the lawn are bodies. The rest
// of the timetable stays exactly what Nick says it is: a written list.
export const roses = sit('roses','A guest',{
  donor:'lady',study:study([5,1,-1,3,-3],[4,1,-1,-4,6,4],[-2,3,1.1,6,3,1],
    [16,-3,3,-2,1],[12,8,4,3,-3],[0xaa6c45,0x482a19,25]),
  motion:[-.016,1.149,.088,.187,.68],hair:bob([0x24181a,0x854939],8,7,92,-11,4.6),
  build:build([[174,151,122],[147,128,94],[179,154,108],[173,103,101]],[69,54,44,53,34],[36,49,49,67]),
})('rose',frock('The last drop · pink petal silk','tea',[0xd79295,0x8f4945,0xf2c5bc],[341,237,161,15,8],
  {shine:.438,detail:s=>rosette(s,.68,.729,0xf0a687,brass)}))
walk('hostess','A woman from East Egg','daisy',
  study([-2,7,8,-4,2],[3,6,3,4,-2,7],[2,-2,-1.26,-1,3,3],[-6,8,-2,2,-1],[4,19,2,-1,2],[0xdeab84,0x554d37,31]),
  [-.034,.998,.076,.092,.669],bob([0x734426,0xe1aa73],18,10,81,4,4.54,'roll'),
  build([[171,139,112],[133,113,94],[155,149,107],[169,104,93]],[59,49,41,49,35],[34,47,48,67]),
  frock('East Egg · terracotta and shell','walking',[0xbb634d,0xeaac7e,0xae463b],
    [301,246,158,16,9],{blouse:0xd27e67,detail:s=>bracelets(s,[brass,pearl],3,1)}))

walk('civet','Doctor Civet','george',
  study([6,11,12,-5,4],[-3,6,3,4,-6,8],[2,-2,-1.72,-2,2,-1],[12,6,-5,4,1],[-7,-5,2,-3,-2],[0xdb9e7e,0x61766c,48]),
  [.022,.871,.137,.028,.692],brilliantine([0x634034,0xc7a494],[28,43,34,103,118],-14,5,-3,18,.42),
  build([[187,157,126],[169,158,132],[186,181,152],[209,133,132]],[78,64,57,59,47],[71,67,69,93]),
  jacket('Dr Civet · tropical worsted','lounge',[0xc6c0ad,0xaaa591,white,0x853331],
    {width:.127,length:123,lapel:.931,clasp:0x57482c},s=>watch(s,false,silver)),f=>moustache(f,0x57392c,0xa78a73,-4))
walk('buck','A Blackbuck','guest',
  study([-6,5,7,-3,1],[-3,5,5,-4,8,10],[1,-2,1.37,-3,-4,4],[-13,8,6,5,-2],[-11,-2,1,-4,1],[0xdca678,0x4e713d,39]),
  [-.064,.897,.128,-.086,.698],brilliantine([0x27191f,0x634541],[36,41,28,94,111],18,6,9,22,.11),
  build([[171,136,122],[151,132,119],[186,168,134],[196,131,116]],[78,63,57,61,43],[73,64,67,85]),
  jacket('Blackbuck · charcoal stripe','reefer',[0x3c3c46,0x3c3c46,linen,0x96443b],
    {dye:chalk(0x3c3c46,0x827271,12),lapel:1.086,split:.481}))
walk('mrs-buck','Mrs. Blackbuck','jordan',
  study([3,-2,7,4,-2],[6,-3,4,7,4,6],[-2,1,2.21,1,-3,3],[6,4,6,3,2],[-6,-9,1,-1,2],[0xe4ad8c,0x493424,34]),
  [-.056,.821,.081,-.073,.684],bob([0x392022,0x764646],-9,14,87,7,6.33,'roll'),
  build([[183,151,118],[143,131,113],[173,174,121],[177,117,99]],[66,57,49,54,39],[38,51,53,72]),
  frock('Blackbuck · raspberry taffeta','tunic',[0x984c69,0xd4a88a,0x873552],[284,233,155,11,7],
    {detail:s=>strand(s,.357,pearl)}))
walk('beaver','Edgar Beaver','nick',
  study([4,8,1,1,-1],[2,4,-5,7,7,-2],[3,-2,-1.22,6,3,4],[14,-3,4,1,-2],[17,6,3,2,2],[0xd5a381,0x61768a,39]),
  [.016,1.107,.117,.12,.687],brushBack([0xdcd9cf,0xfffdf2],[39,54,43,103,116],13,8,1.16,7,.25),
  build([[184,143,125],[166,168,132],[184,169,119],[197,133,99]],[75,66,55,61,44],[74,71,65,93]),
  jacket('Beaver · glacier blue','sport',[0x778992,linen,white,0x414251],{clasp:silver,lapel:.82,shoe:{last:'deck',upper:white}}))

walk('endive','Clarence Endive','guest',
  study([6,2,8,-1,4],[7,6,1,12,3,-3],[-2,2,-1.33,1,-4,1],[16,-2,4,-4,3],[12,-11,-1,-3,1],[0xe0a17b,0x577d92,32]),
  [.038,1.211,.157,-.069,.712],brilliantine([0x7e4d2c,0xe3a054],[45,54,49,96,107],-17,10,9,7),
  build([[183,157,122],[169,169,129],[212,193,148],[215,147,125]],[81,72,62,65,46],[39,54,63,93]),
  jacket('Endive · white knickerbockers','sport',[0xcfc6b7,white,linen,0x595448],
    {knickerbockers:true,leg:(a,h)=>h<.338?fade(0x414942,.93+.127*Math.cos(19*a)):white,
      shoe:{last:'plimsoll',upper:0xe3be85}},s=>{
        for(const {at} of s.legs)band(s.trousers,at,.318,.358,white,5,32)
      }))
walk('etty','Etty','nick',
  study([-2,-4,4,6,-3],[6,1,5,8,7,6],[2,2,2.06,-6,1,-2],[21,5,-2,4,4],[4,-13,1,-4,3],[0xb0714f,0x423527,35]),
  [.079,1.147,.154,-.074,.699],crop([0x302320,0x835743],[43,48,36,111,123],13,1.88,1.31,11),
  build([[183,146,113],[152,132,111],[197,177,144],[218,152,131]],[87,72,66,69,47],[68,67,68,91]),
  jacket('Etty · rough open collar','work',[0x685543,0x3f382e,0xb09774,0x45342a],
    {rumple:1.773,shoe:{last:'desert',mud:.65}}),undefined,.731)
walk('snell','Ripley Snell','tom',
  study([-3,4,5,-6,3],[4,6,-3,9,-2,3],[-1,2,-1.2,5,2,4],[16,5,-1,3,-2],[17,11,3,-2,-1],[0xd38e6d,0x5c914d,38]),
  [.063,.828,.147,.066,.719],brushBack([0x322128,0x805041],[38,46,34,109,121],12,16,1.86,8),
  build([[203,173,146],[198,207,142],[218,189,168],[223,146,123]],[87,78,63,68,48],[79,75,68,104]),
  jacket('Snell · wrinkled smoke-grey linen','lounge',[0x655965,0x564e58,white,0x713e49],
    {lapel:1.071,width:.193,rumple:1.553}),f=>finishFace(f,{rouge:.763,eyes:.31}))
walk('swett','Mrs. Ulysses Swett','myrtle',
  study([7,1,-4,5,2],[4,2,-2,3,-3,-4],[3,-2,.66,4,-1,3],[-9,6,-3,2,-1],[-4,2,1,4,1],[0xedc3a0,0x504426,39]),
  [-.01,1.184,.103,.141,.692],bob([0x684937,0xa9764f],-10,8,82,7,5.17,'roll'),
  build([[199,166,131],[160,147,118],[172,171,114],[184,129,116]],[68,57,53,56,42],[41,59,57,73]),
  frock('Mrs Swett · coral motoring wrap','cloche',[0xd88577,0xf2c79a,0xaf6644],[285,249,162,12,6],
    {blouse:linen,boot:0x512c27}),f=>millinery(f,'felt',0x9b624f,0x6b3433))
walk('ferret','James B. Ferret','wolfshiem',
  study([-6,8,9,-4,2],[-3,6,7,-4,8,7],[3,1,2.04,-5,-3,5],[-13,8,-1,6,2],[12,-9,-1,1,-3],[0xc2855f,0x503525,45]),
  [.058,1.108,.111,.091,.686],brilliantine([0x3b231c,0x917463],[34,41,26,93,111],11,5,7,8,.184),
  build([[175,139,124],[160,152,125],[183,159,142],[182,126,114]],[71,57,54,56,42],[66,64,59,86]),
  jacket('The card table · corded vest','vest',[0x625148,0x413b37,linen,0x426758],
    {dye:chalk(0x625148,0xa18059,16),split:.617,clasp:brass},s=>watchChain(s)))

// The same impression at a distance (2118), four different women close
// up. Keep the names uncertain; Nick himself can't sort them out.
walk('benny','Benny McClenahan','guest',
  study([6,-4,1,-4,2],[7,5,-4,7,5,7],[3,-2,1.67,2,2,3],[19,2,-1,-3,1],[22,14,2,4,-3],[0xc78660,0x4c3931,33]),
  [-.033,1.154,.146,.31,.699],brilliantine([0x271b19,0x5f4437],[44,53,41,104,117],-17,9,7,21),
  build([[190,168,136],[174,174,126],[204,192,147],[217,141,112]],[83,71,59,64,48],[74,77,69,95]),
  jacket('McClenahan · navy blazer','sport',[navy,linen,white,0x773428],{lapel:1.17,clasp:brass,shoe:{upper:tan}},
    s=>ribbon(s,.531,.707,0x713024,brass)))
walk('flower','Benny’s companion 1','daisy',
  study([-6,-5,-4,3,3],[3,7,3,4,3,7],[-1,2,2.1,-1,-2,4],[7,-5,4,-3,2],[9,6,1,2,2],[0xe1ad8c,0x60818a,24]),
  [-.017,1.103,.091,.169,.673],bob([0x79593f,0xe9b978],-16,9,84,7,3.12,'blunt'),
  build([[166,129,108],[134,109,101],[161,151,107],[167,106,93]],[63,51,44,48,33],[34,47,51,69]),
  frock('Quartet · chamomile silk','chemise',[0xd4c5a5,brass,0xcaae89],[365,222,141,13,8],
    {skin:0xe1ad8c,detail:s=>rosette(s,.741,.12,linen,brass)}))
walk('month','Benny’s companion 2','lady',
  study([-3,8,3,4,2],[4,5,-2,-6,-3,2],[3,1,-1.44,8,3,2],[-9,6,-2,3,-2],[14,16,2,1,-3],[0xd59573,0x6f4224,21]),
  [-.026,1.157,.084,.214,.678],bob([0x9c5929,0xf6bf78],-12,8,79,-6,4.13,'blunt'),
  build([[174,137,117],[142,132,105],[173,153,122],[171,119,104]],[65,54,47,53,36],[36,51,53,71]),
  frock('Quartet · apricot silk','chemise',[0xe1bd95,brass,0xc59f74],[367,225,144,17,7],
    {skin:0xd59573,detail:s=>strand(s,.206,brass)}))
walk('capital','Benny’s companion 3','jordan',
  study([-4,1,4,-2,1],[6,-2,4,-3,7,6],[-2,3,2.3,-1,-3,3],[5,4,-3,1,0],[-6,4,2,3,1],[0xdb9f77,0x586e51,24]),
  [-.034,1.064,.079,.187,.684],bob([0x644827,0xc09951],-14,11,87,6,2.69,'blunt'),
  build([[168,127,111],[131,117,96],[154,141,113],[179,109,91]],[66,51,43,46,34],[37,48,54,67]),
  frock('Quartet · almond silk','chemise',[0xc8bb94,brass,0xae9368],[371,223,157,14,6],
    {skin:0xdb9f77,detail:s=>bracelets(s,[brass],2,-1)}))
walk('cousin','Benny’s companion 4','daisy',
  study([-3,4,8,5,3],[4,3,-5,6,-2,-3],[1,-1,-.91,8,2,2],[9,5,1,4,1],[12,7,3,4,-2],[0xecbea4,0x537c81,23]),
  [-.009,1.176,.089,.184,.668],bob([0xa17145,0xe1bb73],-11,9,77,-7,4.59,'blunt'),
  build([[188,149,131],[149,127,114],[171,174,123],[179,129,107]],[67,59,52,54,39],[36,52,54,72]),
  frock('Quartet · peach silk','chemise',[0xedcda6,brass,0xcfb18a],[362,226,155,16,7],
    {skin:0xecbea4,detail:s=>piping(s,brass,s.hem+.123,3)}))
walk('claudia','Miss Claudia Hip','lady',
  study([8,-5,-7,-5,-2],[6,-1,2,-5,4,3],[2,1,1.83,-2,2,5],[13,2,4,2,-2],[17,21,4,3,-1],[0xb77e55,0x724626,25]),
  [-.021,1.216,.094,.101,.688],bob([0x352221,0x81514b],19,13,94,-7,6.13),
  build([[183,139,129],[139,133,96],[172,157,107],[178,111,91]],[66,54,48,49,35],[37,48,51,71]),
  frock('Claudia · rose and lace','tiered',[0xbc787c,0xefdbbd,0xad5c6f],[357,262,168,18,8],
    {detail:s=>strand(s,.371,pearl)}))
walk('duke','Duke','gatsby',
  study([6,-6,8,4,2],[-3,4,6,9,7,7],[-2,1,1.26,-3,-2,3],[-3,9,-3,4,1],[7,2,2,-2,-1],[0xc28863,0x445845,31]),
  [-.057,.883,.126,.067,.712],brilliantine([0x241718,0x6f4632],[44,56,49,103,113],3,6,11,23),
  build([[182,154,117],[161,137,125],[194,179,157],[212,151,119]],[75,67,57,59,46],[72,69,68,88]),
  jacket('Duke · gold and blue','reefer',[navy,white,linen,0x7b3527],{lapel:1.123,clasp:brass,width:.177,shoe:{upper:patent}},
    s=>{watch(s);cuffs(s,linen,brass,.063)}),f=>moustache(f,0x342319,0x67442c,3))
