import { band, button, cuffs } from '../fitting/seams'
import { Cut } from '../fitting/cut'
import { bob, brilliantine, brushBack, crop } from './barber'
import { bead, brass, finishFace, jet, moustache, pearl, silver } from './details'
import { bracelets, frock, strand, tier } from './frocks'
import { build, study, walk } from './sitting'
import { chalk, check, jacket, linen, patent, tan, watchChain, white } from './tailoring'

// 5766, 5929: the same two small faces come back to the steps. A third
// and fourth child study is needed here, not the boys who saw Wilson.
walk('gate-cap', 'Boys at the gate', 'george',
  study([-6,3,12,-5,2],[5,6,-2,6,-3,2],[-1,2,-1.24,7,4,-2],[14,-4,2,-3,-1],[11,6,2,-1,1],[0xdaac85,0x686736,10]),
  [.042,1.27,.089,.044,.663], brushBack([0x956131,0xeab568],[48,52,49,91,117],12,16,1.83,9),
  build([[154,118,104],[129,111,93],[158,132,116],[181,108,97]],[64,54,47,49,36],[33,48,54,65]),
  jacket('At the gate · flannel school vest', 'vest', [0x635149,0x4f453e,linen,0x873f32],
    { length:21, split:.59, knickerbockers:true, leg:(_,t)=>t<.338?0x866d4e:0x4f453e,
      shoe:{last:'deck',upper:tan,size:.842,mud:.419} }),undefined,0,true)
walk('gate-check', 'Boys at the gate', 'nick',
  study([6,-6,-6,4,-2],[4,-2,-4,3,7,-6],[2,-1,1.97,3,-2,3],[7,4,1,2,3],[8,12,2,1,3],[0xae714a,0x4f2c1b,12]),
  [.007,1.19,.094,.01,.671], crop([0x1e1614,0x46302b],[48,54,51,88,111],8,3.12,1.1,5),
  build([[171,137,113],[143,114,103],[168,157,119],[181,125,112]],[67,59,48,51,38],[39,52,56,71]),
  jacket('Through the yard · brown and blue checks', 'shirt', [0x557782,0x5c4233,linen,0x645545],
    { dye:check(0x557782,0x95705e,0xd0b489,11), length:62, knickerbockers:true,
      leg:(_,t)=>t<.34?0x4b544b:0x5c4233, shoe:{last:'plimsoll',size:.88,mud:.57} },
    s=>{for(const {at} of s.legs)band(s.trousers,at,.317,.344,0x3b3126,3,32)}),undefined,0,true)

walk('coroner', 'The coroner', 'henry',
  study([8,9,11,-4,-1],[6,-1,-3,10,-4,8],[-2,-4,1.43,-6,-1,4],[11,6,-4,4,-3],[9,-16,-2,-4,1],[0xc9906d,0x486477,59]),
  [.043,.811,.134,-.088,.708], brilliantine([0x564944,0xc2b1a2],[21,36,27,98,111],12,4,-3,23,.68),
  build([[203,162,144],[194,207,147],[211,189,161],[204,143,129]],[83,72,67,63,51],[78,76,69,98]),
  jacket('Inquest · sombre worsted', 'sack', [0x393837,0x353635,white,jet],
    { length:149, width:.152, clasp:jet, lapel:1.057, leg:chalk(0x373137,0x656064) },
    s=>watchChain(s,silver)),f=>moustache(f,0x706359,0xa49484,-5))

// 5820–31, 5874–94. The information operator and Slagle are both heard
// over the wire. The connection is the action script's, not a second prop.
walk('information', 'The information operator', 'myrtle',
  study([-6,-5,11,-3,2],[6,4,3,-6,7,6],[3,2,1.96,4,-1,4],[11,6,-1,4,2],[-6,17,3,2,-1],[0xc18361,0x473720,31]),
  [.013,1.124,.101,.032,.693], bob([0x30231e,0x755039],11,10,79,-3,4.86,'roll'),
  build([[191,153,135],[152,137,117],[177,161,139],[193,117,101]],[66,56,48,53,38],[37,53,56,74]),
  frock('Information · aubergine skirt, pearl collar', 'blouse', [0x503d59,pearl,0x493136],
    [285,254,166,13,8],{blouse:0xd6bd9e,waist:.243,pleat:2.41,detail:s=>cuffs(s,linen,0x63434e,.073)}))
walk('slagle', 'Slagle', 'george',
  study([-7,-3,-7,5,2],[-3,5,7,-6,6,11],[2,-3,-1.64,-3,2,4],[-11,8,-6,5,2],[-9,-13,1,-2,3],[0xd3a574,0x6d6834,37]),
  [.087,1.307,.108,-.077,.673], brilliantine([0x38261f,0x896343],[28,46,36,99,111],-16,7,13,13,0,1.53),
  build([[166,138,116],[143,124,118],[178,147,129],[188,136,124]],[71,56,55,59,43],[68,63,61,79]),
  jacket('Chicago call · striped waistcoat and sleeve garters', 'vest', [0x523b36,0x453b37,linen,0x743537],
    { split:.522, dye:chalk(0x523b36,0xad8566,18,.432), rumple:1.239, clasp:brass },
    s=>{
      for (const {at} of s.arms) band(s.coat,at,.363,.414,0x794b31,5,32)
      button(s.metal,s.body,.016,.739,brass,4.56,21)
    }),undefined,.37)

// 6268. This is Nick's dream, not a literal funeral. Silver and zircon
// ride the hand and wrists even when the arm falls over the side.
walk('stretcher', 'Woman on the stretcher', 'jordan',
  study([6,-6,13,3,-2],[3,6,-2,4,6,-5],[1,-1,2.03,5,4,1],[7,-6,4,-3,0],[11,7,3,-2,-1],[0xe2b69d,0x597282,30]),
  [.056,.697,.084,-.038,.713], bob([0x251721,0x754638],16,13,93,-13,6.13,'wave'),
  build([[177,149,123],[136,121,108],[167,158,117],[189,113,98]],[68,55,47,49,36],[36,49,54,68]),
  frock('West Egg dream · white silk and cold stones', 'tiered', [0xfffcf5,0xd3dce4,white],
    [208,271,154,17,10],{ shine:.591, waist:.036, detail:s=>{
      strand(s,.334,pearl,4.3)
      // The right bracelet dangles from the hand in the score.
      bracelets(s,[silver,0xd7edf8],3,1)
      tier(s,-.48,.361,white,0xb8c8d6,11)
    } }), f=>{
      finishFace(f,{eyes:.418,lipstick:.41})
      const gems=new Cut()
      for (const k of ['L','R']) {
        const joint='f41'+k, point=f.p[joint].clone().lerp(f.p['f42'+k],.42)
        const outward=f.p[joint].clone().sub(f.p['hand'+k]).cross(f.p['f21'+k].clone().sub(f.p['f51'+k]))
          .normalize().multiplyScalar(k==='L'?-.012:.012)
        bead(gems,silver,joint,point,.012,.012,.012,6)
        bead(gems,0xd4edff,joint,point.add(outward),.008,.008,.008,5)
      }
      f.stitch('Stretcher · cold jewels',gems,{metalness:.76,roughness:.12,clearcoat:.67})
    })
walk('bearer-one', 'Four pallbearers', 'tom',
  study([7,8,-6,-4,5],[3,-4,3,12,5,7],[3,1,1.47,-3,-2,3],[11,6,-3,5,2],[11,-9,-2,-4,1],[0xcc8a5d,0x6b5232,45]),
  [.057,.743,.151,-.114,.729],brushBack([0x372924,0x756258],[31,42,28,108,116],6,12,.61,4,.42),
  build([[197,164,131],[187,178,137],[217,191,158],[234,162,139]],[84,76,67,69,52],[77,76,73,103]),
  jacket('West Egg I · broad black revers', 'tails', [jet,0x252229,white,white],
    {split:.301,lapel:1.18,length:101,shoe:{upper:patent}}))
walk('bearer-two', 'Four pallbearers', 'henry',
  study([7,-6,-5,5,1],[6,4,-3,-4,8,-3],[-2,-3,-1.3,5,3,1],[17,-4,4,-1,-2],[-7,11,1,-2,1],[0xe1ac8a,0x657747,52]),
  [.089,.778,.129,-.094,.69],brilliantine([0x756053,0xd7c8bc],[24,38,33,96,111],11,6,4,14,.49),
  build([[184,147,124],[166,164,138],[193,182,147],[189,127,119]],[77,65,57,63,45],[68,67,61,87]),
  jacket('West Egg II · ivory bow', 'dinner', [0x232029,jet,linen,white],
    {lapel:.734,length:122,clasp:pearl,facing:jet,shoe:{upper:patent}}))
walk('bearer-three', 'Four pallbearers', 'gatsby',
  study([8,11,-7,-5,4],[-2,5,-4,6,-3,9],[1,3,-1.74,3,-1,2],[18,-6,4,-2,2],[16,8,3,-3,2],[0x875134,0x4d281b,34]),
  [.029,.807,.134,-.117,.71],crop([0x1d1918,0x594335],[41,49,46,94,106],7,-3.71,.22,3),
  build([[177,139,121],[151,125,114],[199,171,133],[206,135,125]],[75,62,54,61,44],[74,66,65,87]),
  jacket('West Egg III · satin stripe', 'tails', [0x242327,jet,white,jet],
    {lapel:.897,length:86,stripe:0x4a444d,clasp:silver,shoe:{upper:patent}}))
walk('bearer-four', 'Four pallbearers', 'wolfshiem',
  study([4,10,-7,5,-3],[-4,1,6,8,-2,7],[2,1,1.36,-3,-2,3],[-9,8,-4,5,-1],[6,-7,1,-3,-2],[0xbd8365,0x4b3422,38]),
  [.046,.791,.138,-.123,.699],brilliantine([0x4b3029,0x966449],[38,48,29,104,113],-18,7,6,16),
  build([[187,153,127],[184,177,132],[178,163,122],[193,134,112]],[77,68,56,61,45],[74,65,67,91]),
  jacket('West Egg IV · midnight dinner coat', 'dinner', [0x212132,jet,white,jet],
    {lapel:.973,length:81,split:.253,double:true,shoe:{upper:patent}}))
