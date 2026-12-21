import { bell, blend, fade } from '../fitting/pattern'
import { band, cuffs, piping } from '../fitting/seams'
import { bob, brilliantine, brushBack, crop, tendril } from './barber'
import { brass, finishFace, jet, mascara, millinery, moustache, pearl, silver } from './details'
import { bracelets, frock, rosette, strand, tier } from './frocks'
import { build, study, walk } from './sitting'
import { chalk, jacket, linen, navy, patent, tan, watch, white } from './tailoring'

walk('porter','The hall porter','guest',
  study([4,8,4,-3,3],[-2,3,-4,6,5,2],[-2,1,1.4,-2,4,-2],[-6,1,3,4,1],[9,-9,1,3,1],[0xc3916d,0x727449,46]),
  [-.009,.871,.131,.05,.704],brilliantine([0x504338,0xb49475],[31,44,34,104,119],-9,7,-4,14,.326),
  build([[188,173,146],[183,184,131],[191,185,147],[199,148,113]],[81,74,67,66,47],[71,64,66,93]),
  jacket('Hall porter · charcoal livery','livery',[0x353a46,navy,linen,jet],{length:134,clasp:brass}),
  f=>millinery(f,'peaked',navy,jet))
walk('grocer',['The grocer’s man','A man from the garage'],'nick',
  study([5,3,9,-4,3],[-1,4,-3,-5,5,7],[2,1,-1.32,3,-3,2],[13,4,-1,3,-2],[14,12,3,-1,3],[0xbb845f,0x6f452a,20]),
  [.046,1.158,.123,.073,.688],crop([0x422621,0x8b4e31],[46,54,51,99,112],11,1.974,-.41,5),
  build([[168,129,116],[141,124,113],[179,157,136],[193,139,124]],[73,64,56,59,42],[71,65,62,86]),
  jacket('Grocery delivery · mended khaki drill','work',[0x765844,0x4b493c,0x957451,linen],
    {rumple:1.31,length:97,shoe:{last:'desert',mud:.481}}))
walk('casement','A maid at the upper windows','lady',
  study([-5,5,-4,1,4],[4,6,5,-2,-3,7],[1,-2,2.11,4,2,1],[-3,7,-1,4,3],[8,21,3,2,-2],[0x925b3e,0x582920,29]),
  [.033,1.16,.091,.028,.686],bob([0x221416,0x5b4135],8,7,91,6,3.46,'roll'),
  build([[176,129,113],[147,119,95],[164,151,119],[177,116,96]],[69,52,48,52,36],[36,51,55,71]),
  frock('Upper casements · blue apron dress','apron',[navy,0xc6baab,linen],[229,246,167,16,6],{boot:0x392518}))
walk('footman',['A footman','The footman'],'george',
  study([6,12,13,5,4],[4,2,-2,4,3,9],[-3,-2,-1.6,4,2,-3],[7,-3,3,-1,1],[-9,-3,1,1,-2],[0x85523d,0x643619,26]),
  [-.029,.987,.132,.006,.679],crop([0x271c1b,0x554235],[48,56,49,93,106],5.1,3.74,-1.21,2),
  build([[168,138,121],[146,128,117],[182,167,126],[198,144,129]],[72,64,54,55,45],[69,65,67,88]),
  jacket('The mansion · cream day livery','livery',[linen,0x46483f,white,jet],
    {clasp:silver,lapel:.748,length:106,welt:0x723f2f}))

// 3408–44. A newspaperwoman of the previous generation. Pinned hair,
// huge brushed sleeve heads and a walking skirt reaching the instep.
walk('ella','Ella Kaye','myrtle',
  study([-4,6,4,5,2],[5,6,4,8,2,6],[2,2,2.18,4,-2,5],[9,7,-4,4,2],[13,4,2,1,-2],[0xd99f78,0x4b7b69,44]),
  [-.047,.897,.104,.073,.711],bob([0x391617,0x96452f],1,14,79,3,7.473,'roll',.1),
  build([[195,161,149],[132,118,92],[188,198,139],[187,133,106]],[92,78,49,53,38],[36,51,55,78]),
  frock('Tuolomee · wine wool and bronze braid','suit',[0x783844,0xc39462,0x562330],
    [136,324,218,19,12],{blouse:linen,waist:.268,boot:0x473021,detail:s=>{
      strand(s,.29,brass,3.57)
      rosette(s,-.745,.689,0xb05847,brass,.33)
    }}),f=>{finishFace(f,{lipstick:.73});millinery(f,'felt',0x743a42,0x55202e)})

// The white-plum tree (3622, 3703). The bright collar is made of separate
// overlapping petals; her director's tie and cuffs are nearly black.
walk('orchid','The star','lady',
  study([6,3,-5,5,-3],[7,7,5,-8,4,3],[3,1,2.29,7,3,5],[-9,-3,4,1,0],[14,24,3,-1,1],[0xe2bb9b,0x5d4247,28]),
  [-.067,.843,.082,.092,.686],bob([0x201522,0x4b3947],8,8,71,-5,1.43,'blunt'),
  build([[172,147,119],[121,113,91],[156,161,113],[167,103,87]],[59,52,41,44,33],[34,47,51,68]),
  frock('Under the plum · orchid petals','opera',[0xefdbc5,0xb07791,0xebcec6],[186,296,177,16,11],
    {shine:.671,skin:0xe2bb9b,detail:s=>{
      for(let j=-6;j<=6;j++) {
        const a=.233*j
        s.coat.patch(7,8,(u,t)=>{
          const petal=Math.sin(Math.PI*t),b=a+(u-.5)*(.064+.389*petal)
          return [s.body(b,.734+.24*t-.087*Math.cos(a),9+21*petal+4*Math.sin(Math.PI*u)),
            blend(0xb16b91,0xf7ecd6,.21+.71*t)]
        })
      }
      strand(s,.424,pearl)
      tier(s,s.hem+.136,.234,0xeac6bf,0xf4dec3,14,.063)
    }}),f=>{mascara(f);finishFace(f,{lipstick:.946,rouge:.476})})
walk('director','The motion-picture director','gatsby',
  study([4,4,-4,-1,2],[-3,4,5,7,4,8],[-1,-3,-1.85,-3,2,3],[-9,9,-3,4,-3],[11,1,1,2,-1],[0xc78b62,0x4f6942,37]),
  [.011,.862,.114,.136,.706],brilliantine([0x241d18,0x4d4233],[33,51,31,104,113],19,6,11,14,.14),
  build([[181,143,119],[154,137,108],[181,158,134],[197,136,114]],[75,68,55,61,43],[73,71,64,91]),
  jacket('The director · midnight satin','dinner',[navy,navy,white,jet],
    {facing:jet,lapel:.811,clasp:jet,length:121,shoe:{upper:patent}},s=>watch(s,true,silver)),
  f=>moustache(f,0x36241f,0x624538,2))
export const producer = walk('producer','A theatre manager','wolfshiem',
  study([7,-7,-6,5,4],[6,4,-1,3,6,-4],[1,2,-1.64,3,2,-3],[19,6,-3,4,1],[8,6,1,2,1],[0xcf9169,0x473630,45]),
  [.063,1.113,.132,.163,.689],brushBack([0x613e2d,0x9b734e],[32,46,29,102,117],7,19,.69,4,.29),
  build([[181,161,127],[182,174,151],[189,169,143],[197,132,118]],[81,67,63,64,47],[69,63,61,87]),
  jacket('Small producer · dark chalk stripes','reefer',[navy,0x363040,white,0x82283c],
    {dye:chalk(navy,0x6d687e,16,.39),lapel:1.117,width:.178}),f=>finishFace(f,{nose:0x53457c}))

// Wet darkening starts at the neckline (3691). Beads are fixed to the
// damp bodice, never left in space when Miss Baedeker pitches forward.
walk('baedeker','Miss Baedeker','daisy',
  study([-2,11,7,-2,4],[6,2,-2,7,5,-1],[-3,2,-1.78,1,4,2],[17,-5,4,-2,-2],[11,14,2,1,-3],[0xe2a07a,0x66928c,24]),
  [.059,.846,.093,-.056,.69],tendril(bob([0x744830,0xb1754a],14,6,94,-6,2.8),-1,true),
  build([[176,149,113],[142,121,106],[177,169,111],[168,127,92]],[65,53,44,52,37],[37,49,53,71]),
  frock('Miss Baedeker · wet coral silk','chemise',[0xc48873,0xe6aa85,0xb46358],[366,239,151,15,7],
    {skin:0xd69976,shine:.673,fold:1.37,
      dye:(a,h)=>fade(0xc48873,1-.481*bell(h,.939,.151+.077*Math.sin(11*a))-.23*bell(h,.617,.121)*Math.cos(3*a)**4),
      detail:s=>{strand(s,.356,0xc8936c);bracelets(s,[brass],2,1)}}),
  f=>finishFace(f,{rouge:.793,eyes:.363}))
walk('golf-club','The lady from the golf club','myrtle',
  study([7,4,7,6,2],[9,5,-8,13,-4,6],[1,-3,-1.133,-6,3,-2],[16,4,-4,2,3],[23,9,1,-4,3],[0xc9916e,0x6e6247,42]),
  [.081,.731,.147,.007,.746],bob([0x72492f,0xbe8a64],-9,13,84,6,6.349,'roll'),
  build([[225,191,154],[211,212,149],[219,221,162],[219,146,119]],[89,76,62,71,54],[46,63,66,81]),
  frock('The golf club · draped jade crepe','tea',[0x576c5f,0xc1ac85,0x42564e],[292,292,183,13,9],
    {detail:s=>{strand(s,.46,brass,5.39);rosette(s,.943,.671,0xb9b57e,brass)}}))
walk('friend-pool','A friend of Miss Baedeker','jordan',
  study([7,-3,4,1,-3],[2,-3,5,6,7,8],[-2,1,2.26,-3,-2,2],[6,7,-5,5,1],[-7,-2,2,-2,3],[0xd49f75,0x624737,27]),
  [-.028,1.214,.084,-.062,.686],bob([0x2c1315,0x853e33],11,13,84,11,5.44),
  build([[172,141,124],[137,133,114],[178,161,111],[182,118,94]],[63,52,46,48,32],[36,52,49,73]),
  frock('At the pool · wine and silver','opera',[0x814756,0xc6bfc4,0x68394d],[362,239,116,14,7],
    {skin:0xd49f75,shine:.49,detail:s=>bracelets(s,[silver,pearl],3,1)}))

// The swimming party come in chilled (3789): heavy towelling beach
// jackets worn closed, with dark bathing legs, webbing and canvas shoes.
walk('swimmer','A swimmer returning to the house','guest',
  study([2,-6,5,-2,6],[-1,3,2,8,5,4],[2,1,-1.66,6,3,1],[14,-3,2,3,1],[19,11,3,4,-2],[0xc07f4f,0x5e4925,25]),
  [.056,1.2,.134,.224,.698],brushBack([0x4e371b,0x8f642c],[41,51,43,103,114],6,-22,1.7,6),
  build([[184,145,126],[147,126,101],[201,178,141],[221,151,128]],[81,71,62,65,42],[41,54,56,87]),
  jacket('Swimmer · striped towelling','reefer',[navy,0x354354,linen,navy],
    {dye:chalk(navy,linen,9,.7),length:243,wet:true,shoe:{last:'deck',upper:tan}},
    s=>{band(s.coat,s.body,.14,.222,linen,8);cuffs(s,linen)}))
walk('swimming-companion','His swimming companion','lady',
  study([-3,8,-4,3,3],[-2,4,-2,7,3,2],[2,-2,-1.64,6,2,4],[8,4,-2,4,-1],[13,5,2,1,-3],[0x9a5b40,0x5a3525,24]),
  [.031,1.123,.106,.194,.694],bob([0x261816,0x57342d],15,6,74,4,4.34,'shingle'),
  build([[183,147,118],[142,137,107],[174,167,129],[187,114,108]],[73,59,46,56,34],[37,53,56,69]),
  frock('Bathing cloak · ivory terry','sailor',[white,0x2d5673,0xd0c8a8],[374,244,164,14,8],
    {silk:navy,sole:{last:'deck',upper:linen},detail:s=>piping(s,navy,s.hem+.151,4)}))
