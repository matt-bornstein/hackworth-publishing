import { Box3, Vector3, type Group } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, rosewood, satinwood, silver, walnut } from '../../furniture/finishes'
import { front, pi, radial, sequence, signs, tau, type Workshop } from '../../furniture/workshop'
import { garland, leaf, rosette, screw } from '../../furniture/ornament'
import { group } from '../../world/workshop'
import { cameos } from './cameos'
import { bird } from './land'
import { animal, clam, crab, eye, ray, reefFish, spiral } from './life'
import { camera } from './pieces'
import { shell } from './ships'
import { antler, bloom, outcrop } from './terrain'
import { helmet } from './wardrobe'
import { barrel, book, coil, copper, form, gauge, green, ink, iron, oak, pane, ring, rope, sextant, stud, trunk, wheel, zero } from './yard'

const {sin,cos}=Math
export const ruby=paint('lacquer',0xb52532), gold=paint('lacquer',0xffbb39)
export const pool=paint('lacquer',0x48bec5), cream=paint('lacquer',0xffeed4)
const lilac=paint('lacquer',0x93529b)
const model=(name:string,draw:(m:Workshop)=>void)=>()=>form('Pocket '+name,draw)

function ship(m:Workshop,sail:boolean) {
  shell(m,1,.284,.343,7,sail?green:ink)
  for(const k of signs) {
    const x=.365*k
    m.block(cream,[x,.071,0],[.491,.151,.397],.017)
    for (let j=0;j<4;j++)for(const q of signs) m.block(ink,[x+.11*j-.161,.084,q*.199],[.073,.08,.026])
    if(sail) {
      m.rod(walnut,[x,.137,0],[x,.967,0],.022,.011)
      for (let i=0;i<3;i++) {
        const y=.87-i*.23,w=.319+.103*i
        m.rod(walnut,[x-w*.57,y,0],[x+w*.57,y,0],.012)
        for(const b of [false,true]) m.patch(i===1?ivory:cream,11,7,(u,v)=>
          [x+(u-.5)*w,y-.195+.195*v,.094*sin(v*pi)+.021*sin(u*pi),.81+.16*v],false,b)
        m.rod(rope,[x,.967,0],[x+k*.55,.036,.066],.006)
      }
    } else {
      m.turn(ruby,[x,.15,0],[[0,.097],[.023,.092],[.37,.083],[.401,.092]],24)
      m.disc(ink,[x,.528,0],.094,.049)
      m.hoop(gilt,[x,.499,0],.092,.011)
      for(let j=0;j<3;j++)m.bead(cream,[x-.146*j,.701+.084*j,0],.082+.012*j,16,8)
    }
    for(let j=0;j<8;j++) stud(m,gilt,[j*.17-.586,-.111,.247*k],.027)
  }
}

function pot(m:Workshop, jug:boolean) {
  m.turn(cream,zero,[[0,.221],[.021,.23],[.172,.317],[.273,.318],[.363,.273],
    [.472,.212],[.477,.201],[.428,.191],[.321,.205],[.082,.121]],36)
  ring(m,brass,[.307,.285,0],.145,.026)
  for(const h of [.012,.079,.481])m.hoop(gilt,[0,h,0],h<.47?.239:.212,.009)
  if(jug){
    m.tube(silver,[[-.206,.171,0],[-.36,.22,0],[-.431,.443,0],[-.554,.486,0]],[.096,.066,.049,.036],11,18)
    m.turn(silver,[0,.479,0],[[0,.217],[.043,.169],[.066,.014],[.129,.052],[.17,.016]])
  } else m.disc(rosewood,[0,.439,0],.201,.013,31)
  for(const k of signs) m.at([0,.233,.322*k],[0,k>0?0:pi,0],()=>rosette(m,zero,.096,ruby))
}

function paper(m:Workshop, message:boolean) {
  m.block(cream,zero,[.71,.482,.057],.026)
  if(message) {
    for(const k of signs)m.rod(bronze,[k*.346,.214,.03],[0,-.08,.031],.009)
    stud(m,ruby,[0,-.057,.046],.079)
    rosette(m,[0,-.051,.068],.048,gilt)
    for(const j of signs) m.block(ink,[.236*j,.156,-.032],[.116,.071,.004])
  } else {
    m.block(ink,[0,.157,.031],[.587,.076,.007])
    for(let i=-3;i<=3;i++)m.block(cream,[.066*i,.159,.037],[.036,.037,.004])
    for(let j=-1;j<=1;j++)for(let i=0;i<10;i++)
      m.block(ink,[.205*j,.081-i*.029,.032],[.136+.031*cos(i*47),.01,.006])
  }
}

function globe(m:Workshop,earth:boolean) {
  const p=earth?pool:nacre
  m.bead(p,zero,.231,49,27)
  if(earth) {
    radial(8,a=>m.at(zero,[0,a,0],()=>ring(m,gilt,zero,.231,.002)))
    for(let j=-3;j<=3;j++)m.hoop(gilt,[0,j*.055,0],Math.sqrt(.231**2-(j*.055)**2),.003)
    for(let j=0;j<6;j++)m.at(zero,[.071*j,j*1.04,.35],()=>{
      for(let i=0;i<12;i++)m.at(zero,[(i-6)*.071,.138*sin(i*.58),0],()=>
        m.bead(green,[0,0,.217],[.043+.02*sin(i),.039,.019],11,6))
    })
    ring(m,brass,zero,.266,.014)
    m.rod(brass,[0,-.283,0],[0,.283,0],.012)
  } else {
    for(const k of signs)m.bead(ivory,[.113*k,.112,.164],[.026,.026,.021],14,7)
  }
}
const nacre=paint('lacquer',0xffebb8)

// Patterns from the main sets are re-used at a different scale alongside
// enamel caricatures made specifically for the cabinet of clockwork.
const figures={
  ...cameos,
  whale:()=>animal('whale'), seal:()=>animal('seal'), walrus:()=>animal('morse'),
  dugong:()=>animal('dugong'), shark:()=>animal('shark'), otter:()=>animal('otter'),
  cachalot:()=>animal('cachalot'), fish:()=>reefFish('butterfly'), cod:()=>reefFish('cod'),
  ray:model('ray',ray), crab:model('crab',m=>crab(m,ruby)),
  bird:()=>bird(), plumes:()=>bird(false,true), penguin:()=>bird(true),
  shell:model('whorl',m=>spiral(m,zero,1)), left:model('left spiral',m=>spiral(m,zero,1,true)),
  oyster:model('oyster',m=>clam(m,zero,1,1.08)), pearl:model('pearl',m=>globe(m,false)),
  fan:model('fan',m=>antler(m,ruby,1,5)), kelp:()=>bloom('kelp',4), sponge:()=>bloom('sponge',2),
  ice:()=>outcrop('ice'),rock:()=>outcrop('basalt'),
  mask:model('helmet',helmet), case:model('trunk',m=>trunk(m)),
  cask:model('cask',barrel), rope:model('coil',m=>m.at(zero,front,()=>coil(m))),
  wheel:model('wheel',m=>wheel(m,.5)), organ:model('organ',m=>{
    m.block(rosewood,zero,[.941,.382,.359],.031)
    for(let i=-7;i<=7;i++) {
      const h=.156+.556*Math.abs(sin(i*.241))
      m.disc(i%2?gilt:silver,[i*.056,.161+h*.5,0],.026,h)
      m.block(cream,[i*.05,.076,.251],[.048,.052,.213],.005)
      if(i%3)m.block(ink,[i*.05+.02,.114,.203],[.017,.034,.117],.004)
    }
    garland(m,[0,-.104,.179],.731,brass)
  }),
  book:model('open book',m=>m.at(zero,[halfTurn,0,0],()=>book(m,rosewood,true))),
  volume:model('binding',m=>m.at(zero,[pi/2,0,0],()=>book(m,green))),
  mail:model('mail',m=>paper(m,true)), news:model('gazette',m=>paper(m,false)),
  world:model('world',m=>globe(m,true)),
  clipper:model('brig',m=>ship(m,true)), liner:model('liner',m=>ship(m,false)),
  boat:model('skiff',m=>{
    shell(m,1,.41,.368,7,copper,false)
    for(const k of signs) {
      m.block(walnut,[k*.32,-.046,0],[.152,.034,.74])
      m.rod(satinwood,[k*.53,.046,0],[-k*.639,.362,0],.026)
      m.block(satinwood,[-k*.63,.372,0],[.265,.1,.047],.021)
    }
  }),
  sub:model('Nautilus',m=>{
    m.bead(ink,zero,[.74,.195,.203],31,16)
    for(let i=-4;i<=4;i++) {
      stud(m,copper,[i*.124,0,.154],.047)
      stud(m,pool,[i*.124,0,.169],.035)
    }
    for(const k of signs) {
      m.turn(iron,[k*.31,.153,0],[[0,.092],[.137,.073],[.152,.012]])
      stud(m,gold,[k*.31,.232,.077],.046)
      m.at([k*.4,0,0],[0,0,pi/2],()=>m.hoop(gilt,zero,.168,.011))
    }
    m.rod(iron,[0,.164,0],[0,.329,0],.019)
    m.block(ebony,[.104,.306,0],[.22,.102,.018])
  }),
  time:model('watch',m=>gauge(m,zero,.32,2.603)), compass:model('compass',m=>gauge(m,zero,.29,-.966,1)),
  sextant:model('sextant',sextant),
  camera, cap:model('cap',m=>{
    m.turn(ink,zero,[[0,.237],[.043,.246],[.197,.289],[.252,.331],[.278,.301]],34,1.094)
    m.block(ebony,[0,.011,.221],[.417,.033,.291],.016,.143)
    m.hoop(gilt,[0,.162,0],.273,.011,33)
    rosette(m,[0,.188,.306],.067,gilt)
  }),
  boot:model('boot',m=>{
    m.block(iron,[.1,.032,0],[.622,.086,.286],.013,.081)
    m.turn(ink,zero,[[.046,.14],[.228,.107],[.477,.14],[.557,.166],[.585,.166]],24)
    m.bead(ink,[.193,.118,0],[.204,.104,.132],19,9)
    for(let j=0;j<5;j++) m.hoop(j>2?copper:brass,[0,.326+j*.061,0],.135+j*.009,.009)
  }),
  bell:model('bell',m=>{
    m.turn(gilt,zero,[[0,.321],[.031,.326],[.054,.277],[.153,.202],[.349,.192],[.456,.133],[.491,.061]],41)
    m.bead(bronze,zero,.073,18,9)
    ring(m,copper,[0,.563,0],.091,.021)
    m.hoop(copper,[0,.049,0],.298,.011)
  }),
  flag:model('black banner',m=>{
    m.rod(gilt,[-.371,0,0],[-.371,.811,0],.02)
    m.bead(gold,[-.371,.838,0],.049)
    m.block(ink,[0,.54,0],[.74,.45,.047],.014)
    for(const k of signs)m.rod(gilt,[.116*k,.383,.037],[.116*k,.692,.037],.022)
    m.rod(gilt,[-.116,.691,.037],[.116,.382,.037],.021)
  }),
  kettle:model('hot pot',m=>pot(m,true)), cup:model('coffee cup',m=>pot(m,false)),
  spoon:model('spoon',m=>{
    m.turn(silver,zero,[[-.386,.041],[-.334,.032],[-.286,.022],[.143,.017],[.172,.029]],21,.68)
    for(const side of signs)m.patch(silver,24,12,(u,v)=>{
      const a=u*tau,r=v*.112
      return [r*sin(a),.286+1.48*r*cos(a),.066*v*v+side*.008,1,u,v]
    },true,side<0)
    stud(m,gilt,[0,-.323,.022],.018)
  }),
  egg:model('egg',m=>{
    m.turn(nacre,zero,[[0,.032],[.019,.111],[.084,.174],[.191,.202],[.336,.159],[.412,.091],[.447,0]],38)
    radial(17,(a,i)=>m.bead(copper,[.19*cos(a),.193+.04*cos(i*7),.19*sin(a)],.017))
  }),
  comb:model('honeycomb',m=>{
    for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++) {
      const x=i*.121+j%2*.057,y=j*.102
      m.at([x,y,0],front,()=>{
        m.disc(i%2?gold:brass,zero,.069,.047,6)
        m.hoop(cream,[0,.026,0],.068,.007,6)
      })
    }
  }),
  door:model('cabin door',m=>{
    m.block(rosewood,zero,[.501,.873,.073],.018)
    m.block(ink,[0,0,.033],[.431,.786,.068],.011)
    stud(m,pool,[0,.176,.069],.138)
    ring(m,brass,[0,.176,.11],.136,.016)
    m.bead(gilt,[.146,-.074,.109],.038,15,8)
    for(const k of signs) m.block(gilt,[-.236,k*.281,.044],[.06,.091,.041],.009)
  }),
  scarf:model('handkerchief',m=>{
    for(const k of signs)m.patch(cream,22,19,(u,v)=>
      [.574*(u-.5),.42*(v-.5)+.07*sin(7*u),k*.006+.062*cos(12*u+3*v),.74+.21*sin(7*u),u,v],false,k<0)
    for(const v of [.044,.956]) m.tube(brass,sequence(29,i=>[.574*(i/28-.5),
      .42*(v-.5)+.07*sin(i/4),.01+.062*cos(12*i/28+3*v)]),.007,7)
  }),
  temple:model('temple',m=>{
    m.block(cream,zero,[.878,.067,.376],.008)
    for(const k of signs)m.at([.196*k,.519,0],[0,0,-.386*k],()=>m.block(ruby,zero,[.461,.056,.391],.011))
    for(let j=-2;j<=2;j++) {
      m.flutes(nacre,[.162*j,0,0],12,[[.031,.063,.003],[.102,.054,.009],[.377,.05,.008],[.431,.061,.002]])
      m.disc(gilt,[.162*j,.419,0],.072,.038)
    }
  }),
  chair:model('empty chair',m=>{
    m.block(walnut,zero,[.431,.036,.401],.014,.031)
    for(const k of signs) for(const j of signs) {
      m.turn(rosewood,[.176*k,0,.162*j],[[-.37,.036],[-.29,.024],[-.106,.023],[-.067,.037],[0,.03],[j<0?.47:.061,.026]])
      m.bead(gilt,[k*.176,j<0?.47:.061,j*.162],.034)
    }
    m.block(green,[0,.34,-.164],[.367,.147,.061],.023)
    garland(m,[0,.33,-.128],.244,gilt)
    m.bead(ruby,[0,.062,0],[.194,.068,.168],19,9)
  }),
  wind:model('pins of the wind',m=>{
    radial(8,a=>m.at(zero,[0,0,a],()=>{
      m.rod(iron,[0,.044,0],[0,.33,0],.018)
      m.bead(pool,[0,.341,0],[.094,.058,.091],19,9)
    }))
    stud(m,brass,zero,.097)
    rosette(m,[0,0,.033],.083)
  }),
  rule:model('folding rule',m=>{
    for(const k of signs)m.at([k*.123,0,0],[0,0,k*.396],()=>{
      m.block(satinwood,zero,[.107,.721,.057],.014)
      for(let i=-13;i<=13;i++)m.block(ink,[.027, .021*i,.032],[i%4?.026:.049,.006,.004])
    })
    stud(m,brass,[0,.315,.041],.051)
  }),
  oar:model('oar',m=>{
    m.rod(oak,[0,-.551,0],[0,.421,0],.022,.033,14)
    m.block(rosewood,[0,.319,0],[.156,.424,.063],.016,.058)
    for(const y of [.206,.264,.406])m.block(cream,[0,y,0],[.157,.029,.064])
    m.hoop(brass,[0,.062,0],.031,.008)
    m.disc(walnut,[0,-.503,0],.03,.118)
  }),
  scope:model('telescope',m=>{
    m.at(zero,[.061,0,-pi*.386],()=>{
      for(let j=0;j<5;j++){
        m.disc(j%2?green:bronze,[0,j*.153-.31,0],.06+.014*j,.16)
        m.hoop(gilt,[0,j*.153-.239,0],.061+.014*j,.009)
      }
      m.bead(pane,[0,.396,0],[.106,.033,.106],26,9)
    })
  }),
  pen:model('pen',m=>{
    m.rod(gilt,[0,0,0],[0,.864,0],.021,.006)
    for(const k of signs) for(let j=0;j<23;j++) m.rod(j%3?ivory:pool,[0,.176+j*.029,0],
      [k*.141*sin(j*pi/23),.303+j*.029,0],.016,.003)
  }),
  key:model('key',m=>{
    ring(m,gilt,[0,.212,0],.219,.043)
    m.rod(brass,[0,0,0],[0,-.718,0],.056)
    for(const y of [-.677,-.567])m.block(gilt,[.083,y,0],[.23,.072,.096],.016)
    for(const y of [-.09,-.161,-.193]) m.hoop(gilt,[0,y,0],.061,.013)
  }),
  ring:model('ring',m=>{
    ring(m,gilt,zero,.28,.051)
    m.bead(paint('prism',0x91e5eb),[0,.302,0],[.13,.11,.11],8,5)
    radial(19,a=>stud(m,ivory,[.273*sin(a),.273*cos(a),.046],.014))
  }),
  lens:model('magnifier',m=>{
    ring(m,brass,zero,.243,.03)
    m.bead(pane,zero,[.242,.246,.082],34,12)
    m.turn(rosewood,zero,[[-.757,.052],[-.724,.077],[-.391,.059],[-.338,.042],[-.234,.032]],23)
    for(const y of [-.683,-.601,-.353])m.hoop(gilt,[0,y,0],.066,.011)
  }),
  lamp:model('electric light',m=>{
    m.bead(gold,zero,[.265,.317,.262],30,18)
    m.turn(brass,zero,[[-.551,.054],[-.462,.143],[-.266,.139],[-.217,.175]],28)
    for(let j=0;j<4;j++)m.hoop(silver,[0,-.42+j*.053,0],.146,.014)
    radial(11,a=>m.rod(gilt,[.302*sin(a),.348*cos(a),0],[.396*sin(a),.433*cos(a),0],.013))
  }),
  lighthouse:model('lightship lantern',m=>{
    for(let i=0;i<7;i++) m.turn(i%2?cream:ruby,[0,.123*i,0],[[0,.227-.012*i],[.124,.215-.012*i]],23)
    m.turn(ink,zero,[[.874,.223],[.907,.226],[.946,.161],[1.131,.161],[1.141,.197],[1.28,.039]])
    stud(m,gold,[0,1.023,.15],.068)
  }),
  sun:model('sun disk',m=>{
    m.bead(gold,zero,.214,31,15)
    radial(14,a=>m.at(zero,[0,0,a],()=>m.rod(gilt,[0,.227,0],[0,.372,0],.039,.002)))
    for(const k of signs)eye(m,[.079*k,.03,.204],.03)
  }),
  moon:model('moon',m=>{
    m.tube(ivory,sequence(31,i=>[.261*sin(i*.15-3.82),.261*cos(i*.15-3.82),0]),[.002,.081,.124,.081,.002],18)
    eye(m,[-.237,.072,.086],.038)
  }),
  cloud:model('weather',m=>{
    for(let i=-2;i<=2;i++)m.bead(i%2?cream:pool,[i*.152,.096*cos(i*1.2),0],.142+.033*cos(i),19,11)
    for(let j=-2;j<=2;j++)m.bead(silver,[j*.132,-.267-.102*cos(4*j),0],[.029,.061,.029],13,6)
  }),
  volcano:model('volcano',m=>{
    m.flutes(iron,zero,17,[[0,.487,.041],[.136,.378,.03],[.498,.167,.017],[.546,.191,.017]],.12)
    m.disc(ruby,[0,.552,0],.16,.037)
    radial(9,a=>m.tube(a>pi?gold:ruby,[[0,.541,0],[.09*sin(a),.731,.09*cos(a)],
      [.19*sin(a),.79+.074*sin(3*a),.19*cos(a)]],[.043,.022,.009],7,11))
  }),
  coin:model('sovereign',m=>{
    stud(m,gilt,zero,.315,.039)
    ring(m,brass,[0,0,.036],.273,.017)
    rosette(m,[0,0,.043],.157)
    radial(28,a=>stud(m,bronze,[.224*cos(a),.224*sin(a),.046],.016))
  }),
  bottle:model('bottle',m=>{
    m.turn(green,zero,[[0,.131],[.027,.156],[.391,.156],[.486,.066],[.693,.062],[.716,.079],[.734,.077]],32)
    m.disc(oak,[0,.758,0],.054,.09)
    m.disc(ivory,[0,.233,0],.157,.164,31)
    rosette(m,[0,.233,.162],.061,ruby)
  }),
  heart:model('heart',m=>{
    const path=sequence<[number,number]>(51,i=>{
      const a=-i*tau/51
      return [.316*sin(a)**3,-.021*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))]
    })
    m.at(zero,front,()=>{
      m.mould(ruby,zero,[[-.076,path],[.076,path]])
      m.outline(gilt,[0,.076,0],path,.016,7)
    })
  }),
  squid:model('poulp',m=>{
    m.bead(lilac,[0,.16,0],[.226,.358,.218],29,13)
    for(const k of signs) eye(m,[k*.091,.093,.182],.094)
    radial(8,a=>m.at(zero,[0,a,0],()=>m.tube(lilac,[[0,0,0],[0,-.251,.134],[.039,-.282,.416],[0,-.162,.389]],
      [.062,.049,.038,.003],9,16)))
  }),
  bee:model('bee',m=>{
    m.bead(gold,zero,[.326,.193,.191],25,12)
    for(let i=-2;i<=2;i++)m.at([.09*i,0,0],[0,0,pi/2],()=>m.hoop(ink,zero,.186-.009*i*i,.021))
    for(const k of signs)m.bead(pane,[0,.222,k*.14],[.106,.191,.08],16,8)
    m.bead(ink,[.237,0,0],.151,21,10)
    eye(m,[.289,.021,.143],.064)
  }),
  loaf:model('loaf',m=>{
    m.bead(satinwood,zero,[.416,.197,.233],29,14)
    for(let i=-2;i<=2;i++)m.tube(cream,[[i*.134,.123,.139],[i*.131,.191,0],[i*.122,.123,-.139]],.019,7,13)
  }),
  gear:model('toothed wheel',m=>{
    ring(m,iron,zero,.27,.063)
    stud(m,copper,zero,.09)
    radial(16,(a,i)=>m.at(zero,[0,0,a],()=>{
      if(i%2)m.rod(brass,[0,.057,0],[0,.246,0],.024)
      m.block(gilt,[0,.326,0],[.061,.089,.091],.009)
    }))
  }),
  chest:model('treasure chest',m=>trunk(m,false,true)),
  lock:model('padlock',m=>{
    ring(m,silver,[0,.166,0],.203,.052)
    m.block(brass,zero,[.568,.364,.212],.036,.066)
    stud(m,ink,[0,.035,.112],.057)
    m.block(ink,[0,-.037,.119],[.056,.137,.023])
    for(const k of signs) for(const j of signs)m.at([k*.228,j*.132,.111],front,()=>screw(m,zero,.026))
  }),
  palm:model('island',m=>{
    m.bead(satinwood,zero,[.381,.092,.346],22,9)
    m.tube(walnut,[[0,0,0],[.131,.46,0],[.05,.821,0]],[.068,.033],12,14)
    radial(9,a=>m.at([.05,.822,0],[.986,a,0],()=>leaf(m,green,zero,.433,.084,.064)))
    for(const k of signs)m.bead(rosewood,[.05+k*.066,.731,.047],.077,16,9)
  }),
  star:model('starfish',m=>radial(5,a=>m.at(zero,[0,0,a],()=>{
    m.tube(gold,[[0,0,0],[0,.144,0],[0,.386,.029]],[.124,.076,.002],13,9)
    for(let j=0;j<6;j++)m.bead(ivory,[0,.116+.032*j,.084-.009*j],.011)
  }))),
}
const halfTurn=pi*.341
export type Toy=keyof typeof figures

/** Centre the joint on its own casting, not on the original model's
 * floor. A swept sphere bounds all orientations, including mid-turn. */
export function toy(parent:Group,name:Toy,x:number,y:number,z:number,r:number) {
  const joint=group(parent,x,y,z)
  const g=figures[name]()
  const box=new Box3().setFromObject(g,true)
  const scale=2*r/box.getSize(new Vector3()).length()
  g.position.copy(box.getCenter(new Vector3())).multiplyScalar(-scale)
  g.scale.setScalar(scale)
  joint.name=`Clockwork ${name}`
  joint.add(g)
  return joint
}
