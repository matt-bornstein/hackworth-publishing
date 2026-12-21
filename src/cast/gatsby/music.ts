import { blend, fade, Piece } from '../fitting/pattern'
import { button, buttons, cuffs, inset, piping } from '../fitting/seams'
import type { Suit } from '../fitting/wardrobe'
import { bob, brilliantine, brushBack, crop } from './barber'
import { brass, finishFace, jet, mascara, moustache, pearl, silver } from './details'
import { bracelets, frock, rosette, strand, tier } from './frocks'
import { build, sit, study, walk } from './sitting'
import { jacket, linen, navy, patent, white } from './tailoring'

// 1358–81; 1591; 1707–20. Keep the drummer's sticks and the rolled
// cornet on the existing hand sockets, with cuffs clear of both grips.
walk('pianist','The orchestra','guest',
  study([-6,6,-3,5,-1],[3,7,-3,-2,5,-4],[3,-3,1.6,-2,1,2],[7,6,1,2,-2],[17,6,3,2,2],[0xa1684c,0x65361c,32]),
  [.057,1.097,.116,.081,.689],crop([0x171218,0x62453a],[48,53,44,93,111],7,3.61,.271,2),
  build([[169,134,123],[152,138,106],[184,173,118],[197,136,101]],[73,65,59,61,43],[73,67,69,91]),
  jacket('Band piano · silk facings','dinner',[0x26202f,0x352735,white,0x774d50],
    {facing:0x443446,lapel:.879,split:.369}), undefined,.143)
walk('harp','The harpist','lady',
  study([6,-2,7,-1,4],[-1,2,4,7,2,3],[3,-1,-2.1,2,3,2],[-9,-3,2,3,-2],[7,-8,3,2,1],[0xc68b61,0x62451e,31]),
  [.013,.948,.086,.051,.674],bob([0x211b19,0x66483c],-7,11,86,5,3.58,'roll'),
  build([[171,133,111],[139,129,96],[162,146,116],[182,116,91]],[59,54,44,49,37],[35,51,54,67]),
  frock('Harp · plum georgette','chemise',[0x725479,0xceac79,0x4a3853],
    [265,262,168,13,7],{skin:0xbf835a,shine:.43,detail:s=>strand(s,.273,brass,3.28)}))
walk('drums','The drummer','nick',
  study([8,-9,-7,6,5],[5,6,-7,11,5,-5],[-2,3,-1.5,7,3,-1],[19,-5,4,-2,0],[11,17,2,4,-2],[0x9b6247,0x4e2d17,22]),
  [-.021,1.307,.138,.284,.707],crop([0x201718,0x714738],[49,47,51,94,111],9,2.43,-.761,4),
  build([[177,142,139],[151,143,117],[195,168,123],[211,146,114]],[79,71,56,65,41],[71,68,67,94]),
  jacket('Traps · ivory dance coat','dinner',[white,jet,linen,jet],
    {length:56,facing:0xe1cbb8,lapel:1.076,clasp:jet}))
walk('cornet','The cornet soloist','george',
  study([2,11,6,-3,1],[-5,-1,2,7,7,6],[2,-2,1.3,-3,-2,-1],[17,8,-5,3,-3],[21,6,1,-2,1],[0xc48b59,0x6e7846,33]),
  [.026,1.106,.114,.034,.681],brilliantine([0x433229,0x927254],[36,51,35,106,121],16,9,5,18),
  build([[171,139,114],[161,131,107],[187,186,148],[209,132,114]],[73,66,55,57,43],[68,73,62,84]),
  jacket('Cornet · linen and wine','dinner',[linen,0x342a36,white,0x783832],
    {length:71,facing:linen,lapel:.903,clasp:brass,split:.223}))
walk('leader','The orchestra leader','tom',
  study([1,6,4,-4,5],[7,4,-3,9,7,2],[2,1,1.52,4,5,4],[11,-3,3,-1,1],[24,7,3,4,-3],[0xca8461,0x725538,42]),
  [-.047,1.15,.147,.292,.719],brushBack([0x2e2021,0x936349],[35,49,41,103,116],11,26,.53,3,.2),
  build([[199,169,143],[189,194,139],[213,197,151],[216,147,125]],[81,76,68,69,49],[82,76,68,101]),
  jacket('Tostoff · navy tails','tails',[navy,navy,white,linen],
    {facing:jet,lapel:1.24,split:.271,clasp:pearl},s=>button(s.metal,s.body,.492,.699,brass,7,17)),
  f=>moustache(f,0x35241e,0x80553b,1))
walk('tenor','A tenor','wolfshiem',
  study([6,3,8,5,2],[6,7,-4,8,-5,-1],[1,2,-2.1,-2,3,2],[13,6,-2,4,3],[14,28,4,2,2],[0xda9873,0x5d4027,39]),
  [-.036,.866,.154,.137,.731],crop([0x231918,0x6c5147],[33,42,29,108,123],11,-2.68,1.27,7),
  build([[209,183,146],[216,226,144],[222,209,153],[203,143,126]],[87,75,68,71,49],[78,81,79,106]),
  jacket('Tenor · cream pique and red studs','tails',[white,jet,linen,0x631e2a],
    {facing:0xe7ceb3,lapel:1.14,split:.32,clasp:0x7c2434}))
walk('contralto','The vocalist','myrtle',
  study([-3,9,3,-4,1],[5,6,3,-6,6,8],[2,2,1.36,6,-2,4],[5,6,-2,4,2],[17,21,1,2,-1],[0x9b5941,0x4b2e1e,30]),
  [-.051,.898,.114,.167,.697],bob([0x20131a,0x533227],-11,9,81,8,5.234),
  build([[195,158,129],[161,142,117],[186,176,128],[182,123,101]],[72,57,48,53,41],[39,56,58,74]),
  frock('Contralto · ruby fringe','opera',[0xa74645,0xd5aa6f,0x692432],
    [286,264,168,17,9],{skin:0x965437,shine:.467, detail:s=>{tier(s,-.64,.341,0xa74645,brass,18);strand(s,.38,brass)}}),
  f=>finishFace(f,{lipstick:.79}))
walk('soprano','The singer','jordan',
  study([-5,13,3,-2,4],[-2,7,6,-6,7,8],[3,1,-1.61,7,4,1],[-4,3,-1,5,2],[13,14,2,-4,1],[0xedb795,0x76908a,23]),
  [.029,1.168,.082,-.089,.697],bob([0x803013,0xe7742c],-19,16,94,9,7.47),
  build([[172,133,124],[129,117,97],[168,144,118],[173,114,109]],[63,51,46,49,34],[37,51,53,69]),
  frock('Tearful soprano · golden tissue','tiered',[0xeaa83f,0xfcdfac,0xca7f42],
    [367,261,171,12,9],{skin:0xe4a989,shine:.576,detail:s=>{strand(s,.327,jet);bracelets(s,[jet,brass],3,-1)}}),
  f=>{mascara(f);finishFace(f,{rouge:.516,lipstick:.81})})

walk('opal','The opal dancer','jordan',
  study([4,-6,-3,4,1],[7,5,-3,5,3,-4],[-2,1,2.27,7,-3,5],[13,-5,5,-4,0],[18,16,2,4,3],[0xe8b689,0x39798b,22]),
  [-.029,1.315,.085,.273,.692],bob([0x3a1b14,0x905637],4,7,78,7,5.127,'shingle'),
  build([[153,132,115],[127,122,99],[157,137,113],[181,111,95]],[62,51,44,45,32],[36,49,49,66]),
  frock('Frisco steps · opal sequins','chemise',[0xd6e6ce,0x9ac5c0,0xa3bccc],
    [416,229,139,18,7],{shine:.681,skin:0xe4ae81,
      dye:(a,h)=>blend(0xb7e1d5,0xf9e5d6,.5+.5*Math.cos(13*a+32*h)),detail:s=>{
        for(let row=0;row<3;row++)for(let i=-7;i<=7;i++){
          const a=i*.17
          button(s.coat,s.body,a,.5-.107*row-.176*Math.cos(a*2.3),i%2?pearl:0x89d7d8,5.86,6)
        }
        strand(s,.209,pearl)
      }}))

const canary = 0xf7cf43, yellow = 0xffde72
// Their matching *yellow* dresses matter. The blue replacement mentioned
// at 1475 is at the dressmaker's. A removable stage ruff for the brief
// comic turn sits on the same costume and skeleton (1591).
function turn(s: Suit) {
  const ruff = new Piece()
  for(let i=0;i<2;i++) ruff.patch(72,8,(u,t)=>{
    const a=u*Math.PI*2, scallop=Math.cos(18*a)
    return [s.body(a,.802+.065*i+.074*t+.019*scallop,
      8+(1-t)*(18+7*scallop)+8*i), fade(white,.89+.103*scallop)]
  })
  inset(ruff,s.body,linen,[[-.621,.59],[-.674,.867]],[[.621,.59],[.674,.867]],9,14,11)
  s.f.stitch('Music hall ruff',ruff)
}
const lucille = sit('lucille','Lucille',{
  donor:'daisy',study:study([-4,6,4,-1,2],[6,5,-3,-4,4,2],[-2,1,1.47,4,3,4],
    [15,-6,5,-2,2],[16,11,2,3,2],[0xe0a57c,0x467362,22]),
  motion:[-.032,1.184,.086,.21,.671],hair:bob([0x5b3d29,0xdaa15e],17,8,71,-11,4.927,'blunt'),
  build:build([[158,134,112],[126,116,95],[154,134,101],[168,113,88]],[61,49,46,44,33],[37,48,51,69]),
})
const partner = sit('twin','Lucille’s companion',{
  donor:'lady',study:study([4,-2,6,3,-1],[5,3,2,-6,-2,-2],[2,3,.49,8,2,4],
    [9,-1,4,2,-2],[18,3,1,4,-2],[0xd89b7a,0x4d3828,23]),
  motion:[-.013,1.263,.079,.198,.684],hair:bob([0x9f6731,0xffe18f],-14,9,84,7,2.4,'blunt'),
  build:build([[173,144,112],[136,125,89],[165,154,106],[174,108,96]],[65,52,43,51,35],[36,46,52,72]),
})
function yellowFrock(left:boolean, show:boolean) {
  return frock('The stage twins · matching canary frocks','tunic',[canary,0xd88d2b,yellow],
    [404,227,149,15,7],{skin:left?0xe0a57c:0xd89b7a,waist:.041,shine:.366,detail:s=>{
      rosette(s,left?-.68:.68,.149,yellow,brass)
      for(const h of [.059,.092])piping(s,linen,s.hem+h)
      if(show)turn(s)
    }})
}
export const Twins = {
  lucille:lucille('yellow',yellowFrock(true,false)),
  companion:partner('yellow',yellowFrock(false,false)),
  first:lucille('turn',yellowFrock(true,true)),
  second:partner('turn',yellowFrock(false,true)),
}

walk('laugh','The laughing guest','daisy',
  study([3,6,1,5,3],[7,6,-6,8,4,-6],[2,2,1.54,6,4,2],[13,-6,4,-3,0],[22,16,3,4,-3],[0xd99979,0x66753e,24]),
  [.036,1.218,.091,.352,.684],bob([0x492319,0x915438],-7,14,89,11,7.14),
  build([[184,145,116],[157,144,108],[166,169,111],[166,107,89]],[66,54,52,55,38],[39,51,56,72]),
  frock('Champagne giggles · apricot satin','tea',[0xce7851,0x786145,0xe49c7a],[338,263,179,16,9],
    {detail:s=>{cuffs(s,0xe5b28d,brass);buttons(s,-.412,.27,.71,6,pearl,5)}}))
walk('chorus-gold','A chorus girl in gold','lady',
  study([-4,3,6,-2,1],[-2,6,4,-4,2,11],[-2,-2,1.21,6,-2,2],[-7,1,4,3,-2],[13,11,2,-1,1],[0x915438,0x6a411f,23]),
  [-.013,1.214,.084,.176,.679],bob([0x241718,0x5a3437],18,7,91,7,3.83,'blunt'),
  build([[166,131,115],[128,117,91],[162,147,101],[172,111,94]],[61,52,47,46,36],[37,49,51,68]),
  frock('Chorus · gold leaf','opera',[0xdea745,0x8b5b32,0xb17634],[411,221,137,16,8],
    {skin:0x915438,shine:.51,detail:s=>strand(s,.441,pearl,3.44)}))
walk('chorus-rose','Another chorus girl','jordan',
  study([-6,11,-5,6,2],[4,2,-3,4,5,-6],[3,3,-1.67,4,3,-2],[3,6,-3,5,1],[17,19,4,3,2],[0xeac1a1,0x7b9184,22]),
  [-.029,1.128,.091,.225,.683],bob([0x8b5529,0xe7bc75],-8,9,84,-4,6.11),
  build([[173,142,117],[144,131,116],[174,167,119],[177,116,105]],[66,53,45,49,34],[38,51,54,73]),
  frock('Chorus · pink scallops','tiered',[0xdfa389,0xe1b48f,0xb27062],[383,253,147,12,9],
    {skin:0xeac1a1,shine:.379,detail:s=>bracelets(s,[brass,jet],3,1)}))
walk('actress','The young actress','lady',
  study([1,8,6,-3,2],[4,5,3,2,5,2],[3,2,1.16,6,4,3],[-6,1,4,-2,0],[11,23,4,3,-1],[0xd7946b,0x5b3629,22]),
  [-.024,1.073,.079,.227,.676],bob([0x342115,0xc48454],13,12,94,4,5.27),
  build([[162,128,105],[121,115,98],[157,145,116],[169,107,99]],[63,48,46,44,34],[34,49,52,68]),
  frock('An ingénue · apricot and ivory','chemise',[0xdcaa81,0xb47761,0xe7c4ad],[383,219,151,10,8],
    {skin:0xd7946b,detail:s=>strand(s,.294,pearl,5.17)}),f=>finishFace(f,{lipstick:.809}))

// The first couple on the canvas are isolated in the swoon. Their
// unlabelled stage pivots keep the original name.
export const escort = sit('dancer','A guest',{
  donor:'guest',study:study([6,3,9,1,-3],[3,-3,4,9,8,2],[1,-1,-1.47,-3,1,4],
    [-9,7,-4,5,2],[9,5,1,3,-1],[0xc9916b,0x656239,36]),
  motion:[-.031,1.039,.128,.222,.699],hair:brilliantine([0x473124,0x886948],[41,53,48,94,107],-18,5,10,14),
  build:build([[183,142,131],[169,154,122],[192,174,136],[211,152,120]],[75,66,56,56,46],[73,68,64,93]),
})('canvas',jacket('The catch · close silk tails','tails',[0x29242a,jet,white,jet],
  {split:.326,shoe:{upper:patent},clasp:silver,lapel:.762}))
export const swoon = sit('swoon','A guest',{
  donor:'jordan',study:study([3,3,-2,4,1],[-4,4,3,6,-2,7],[1,2,1.17,3,5,2],
    [5,1,1,4,-1],[7,9,3,4,2],[0xe5ab86,0x568185,21]),
  motion:[-.043,1.118,.077,.263,.676],hair:bob([0x4f3722,0xba7f52],-9,8,83,9,6.18),
  build:build([[169,141,112],[136,125,109],[156,147,106],[174,103,92]],[61,48,43,48,34],[37,49,54,67]),
})('canvas',frock('The dip · bronze chiffon','tiered',[0xdfb474,0xb18349,0xe7c393],
  [368,236,145,18,9],{skin:0xe5ab86,shine:.528}))
