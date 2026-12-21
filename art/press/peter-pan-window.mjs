import {
  at, both, box, circle, clip, fade, gold, group, line, oval, path, random, repeat, star,
} from './woodcut.mjs'
import {
  acorn, blue, brass, bronze, cream, deep, f, foil, gilt, hatch, ink, jewel, leaf, light,
  mist, pair, teal, thimble, thread,
} from './peter-pan-engraving.mjs'
import { flight, milkyWay } from './peter-pan-flight.mjs'

// Start at the weathercock and work down through the louvres of the belfry.
function spire() {
  return line('M0 -242V0',ink,3)+circle(0,-226,4.6,gold,ink,1.5)+
    path('M-16 -236L0 -234L14 -237L8 -232L14 -229L0 -231L-16 -228Z',ink)+
    path('M0 -226L28 -94H-28Z',deep,ink,3)+path('M0 -224L11 -94H-8Z',ink)+
    hatch(14,[-4,-188,-2,-191,3,-190],[-22,-101,-13,-103,-7,-101],teal,1.3)+
    line('M0 -221L-28 -95M13 -109L8 -146',foil,1.35)+
    box(-24,-95,48,99,deep,ink,3)+
    pair(path('M-24 -137L-17 -92H-30Z',ink)+line('M-23 -127V-80',brass,1.3))+
    repeat(3,i=>at(i*14-14,-63,
      path('M-5 13V-10L0 -17L5 -10V13Z',brass,ink,2)+
      repeat(6,j=>line(`M-4 ${j*3.9-8}h8`,deep,1.85))))+
    line('M-31 -93H31M-27 -87H27M-28 -44H28M-26 -40H26',ink,4)+
    line('M-30 -95H23M-24 -46H10',cream,1.7)+
    line('M-19 -37V-1M-12 -37V-1M12 -37V-1M18 -37V-1',blue,2.6)
}

function dome() {
  const cupola=path('M-13 -111V-126L-9 -131Q-12 -141 0 -150Q12 -141 9 -131L13 -126V-111Z',deep)+
    line('M0 -166V-140M-6 -161H6M-15 -112H15M-12 -130H12',deep,2.6)+
    repeat(5,i=>box(i*4-9,-126,2,10,brass))
  return cupola+path('M-70 72V-54H-59Q-55 -98 0 -112Q55 -98 59 -54H70V72Z',blue,deep,2.4)+
    pair(hatch(8,[0,-111,0,-93,0,-52],[1,-111,56,-97,57,-52],deep,2.6))+
    line('M-53 -72Q-43 -96 -10 -107M-26 -64Q-26 -94 -7 -109',mist,1.55)+
    repeat(17,i=>box(i*8-66,-48,4,32,deep)+
      line(`M${i*8-67} -49v32`,teal,1.8)+
      (i%3?box(i*8-66,-37,2,13,brass):''))+
    repeat(8,i=>at(16*i-56,4,sash(i%3===0),.45))+
    line('M-69 -54H69M-71 -11H71M-64 -61H64',deep,4)+
    line('M-69 -57H51M-72 -13H12',mist,1.7)
}

function chimney() {
  return box(-14,-60,28,65,ink)+box(-12,-55,12,50,deep)+
    repeat(9,i=>line(`M-12 ${-50+5*i}h${i%3?11:19}`,blue,1.35))+
    repeat(3,i=>at(i*11-11,0,
      path('M-5 -60L-3.5 -78H3.5L5 -60Z',deep,ink,1.7)+
      line('M-4 -76H4M-5 -69H5',ink,3.5)+line('M-4 -78H2M-3 -75V-66',mist,1)))+
    box(-18,-64,36,8,ink)+line('M-18 -64H15M-14 -55V-33',brass,1.6)
}

function sash(lit) {
  return box(-12,-3,24,40,ink)+box(-8,0,16,32,lit?'url(#lamplight)':blue)+
    line('M0 0V32M-9 12H9M-9 22H9',deep,2)+
    line('M-12 34H11M-13 -5H12',teal,1.8)+line('M-10 -4H-4',cream,1.3)
}

function terrace(w,h,rng) {
  const slope=w*.19
  return at(w*(rng()>.5?.24:.75),9,chimney(),.6+rng()*.45)+
    path(`M0 0H${w}V230H0Z`,deep)+
    path(`M-7 ${h}L${slope} 0H${w-slope}L${w+8} ${h}Z`,blue,ink,3)+
    repeat(8,i=>{
      const y=h*(i+1)/8, x=slope-(slope+7)*y/h
      const count=Math.floor((w-x*2)/14)
      return line(`M${f(x)} ${f(y)}H${f(w-x)}`+
        repeat(count-1,j=>`M${f(x+9+(j+i%2*.5)*14)} ${f(y)}l2 ${f(-h/8)}`),ink,1.75)
    })+
    line(`M${f(slope)} 0H${f(w-slope)}L${w+7} ${h}M-3 ${h+3}H${w+3}`,mist,1.45)+
    box(-5,h+5,w+10,8,ink)+
    repeat(12,i=>box(i*w/12,h+7,w/24,8,blue))+
    repeat(2,i=>repeat(3,j=>
      at(w*(j+.5)/3,h+25+i*54,sash(rng()>.45),.87)))+
    at(w*.5,h*.49,path('M-19 -6L0 -22L19 -6V24H-19Z',deep,ink,3)+
      line('M-21 -6L0 -24L16 -9',foil,1.7)+at(0,-4,sash(rng()>.31),.72))
}

function gable() {
  return at(-63,-67,chimney(),1.36)+
    path('M-136 1L0 -112L126 -6V120H-136Z',ink)+
    path('M-96 0L0 -94L96 0V128H-96Z',deep)+
    repeat(13,i=>line(`M-96 ${i*9}H92`+
      repeat(9,j=>`M${j*21-94+i%2*10} ${i*9}v9`),blue,1.4))+
    pair(line('M0 -99L-106 0M0 -86L-96 5',teal,2.5)+
      line('M0 -110L-126 0',foil,1.8)+at(-37,8,sash(true),1.65))+
    circle(0,-30,23,ink,blue,2)+circle(0,-30,16,brass,ink,2)+
    line('M0 -47V-14M-17 -30H17M-13 -43L13 -17M-13 -17L13 -43',ink,3)
}

function smoke() {
  return fade(.53,hatch(13,[-1,-77,-38,-127,90,-81,95,-161],
    [14,-79,9,-117,117,-59,116,-134],mist,1.27))+
    line('M-10 -80C-44 -122 68 -118 72 -138C78 -169 18 -142 46 -129',teal,1.45)
}

// Slates, stacks and dormers get larger and darker in successive planes.
function london() {
  const rng=random(27)
  const distance=repeat(38,i=>{
    const y=f(923+68*rng())
    return at(154+19*i,y,box(0,0,25,170,teal)+box(5,-19,5,20,teal)+
      path(`M-2 1L11 ${i%7?-14:-48}L26 1Z`,teal)+line('M4 -18H11M-2 0H25',blue,1.3)+
      repeat(8,j=>box(3+j%3*6,7+10*Math.floor(j/3),2.8,5,rng()>.55?cream:blue)))
  })
  const roofs=[172,113,95,154,136,131]
  let x=101
  const near=roofs.map((w,i)=>{
    const house=at(x,[999,1041,1058,1086,1034,1011][i],terrace(w,53+i%3*12,rng))
    x+=w
    return house
  }).join('')
  return fade(.51,hatch(66,[115,883,505,933,881,876],[110,1063,540,1066,878,1048],mist,1.5))+
    distance+at(399,1007,spire(),.53)+at(785,978,spire(),.42)+
    repeat(26,i=>at(150+i*28,964+82*rng(),
      box(0,0,34,144,blue)+box(4,-18,9,22,blue)+
      path('M-1 1L17 -16L35 1Z',blue)+line('M0 0L17 -16L35 0M3 -18H13',deep,1.5)+
      repeat(9,j=>box(2+j%3*9,8+14*Math.floor(j/3),4,8,rng()>.51?brass:deep))))+
    at(534,1067,dome(),.97)+at(697,1060,spire(),1.09)+at(284,1021,spire(),.83)+near+
    at(351,1075,smoke(),1.12)+at(618,1215,smoke(),1.14)+
    at(185,1164,gable())+at(796,1158,group(gable(),'scale(-1 1)'))+
    at(619,1217,chimney(),1.14)
}

// The free stiles are nearest the observer. Make the rails converge to
// the hinge side, and carry the crescent catches on the *moving* leaves.
function casement() {
  const edge='M79 349L178 430V1219L79 1330Z'
  const pane='M96 389L164 443V1205L96 1283Z'
  const frame=path(edge,ink,gilt,6)+line('M86 365L171 434V1213L86 1311Z',brass,2)+
    path(pane,'url(#glass)',foil,2.4)
  const reflections=fade(.68,repeat(4,i=>at(102,543+i*191,
    path('M0 -17L56 -98V-66L0 7ZM0 35L56 -41V-35L0 44Z',teal)+
    hatch(6,[0,13,28,-27,56,-62],[0,28,28,-10,56,-48],mist,.95))))+
    line('M102 403V1269M158 449V1200',blue,3)+star(136,597,8,light)+star(147,1032,11,foil)
  const rails=repeat(3,i=>{
    const d=`M94 ${603+227*i}L166 ${634+190*i}`
    return line(d,ink,15)+line(d,gilt,6.5)+line(d,cream,1.4)
  })
  const latch=oval(88,812,14,43,bronze,ink,3)+oval(88,812,10,37,gilt)+
    circle(88,787,2.9,deep)+circle(88,836,2.9,deep)+circle(90,812,12,gold,ink,2)+
    thread('M90 812Q104 811 116 821Q120 826 117 858',9)+oval(117,859,6,10,gilt,ink,1.6)
  const hinges=repeat(3,i=>at(178,529+288*i,
    box(-4,-29,8,58,gilt,ink,1.8)+repeat(3,j=>box(-6,-25+j*22,12,5,gold,bronze,1))))
  const mullion=line('M132 419V1243',deep,7)+line('M132 419V1243',brass,2)+
    line('M134 420V1242',cream,1.25)
  return frame+reflections+mullion+rails+latch+hinges
}

function curtain() {
  const hem='M60 337Q173 330 273 380C153 387 176 626 85 714L58 709Z'
  const fold='M61 344C99 392 91 564 75 668Q105 527 98 433Q109 568 81 691C141 552 108 392 153 356Q115 436 113 632C143 502 140 368 239 374Z'
  const tassel=thread('M71 733Q142 723 130 762Q125 779 141 792',3)+
    at(140,784,circle(0,0,9,gold,ink,1.6)+
      path('M-6 8Q-15 29 -12 62L14 56Q10 21 6 8Z',gilt,ink,1.6)+
      hatch(7,[-5,13,-12,41,-11,61],[6,12,12,34,12,55],bronze,1.2)+
      line('M-7 9H7M-8 14H8',cream,2))
  const train=path('M58 725L80 716C50 959 94 1044 79 1256Q68 1184 58 1247Z',blue,brass,1.65)+
    path('M72 793Q60 986 75 1095Q55 1015 72 793Z',teal)
  const spray=fade(.85,repeat(6,i=>at(102+87/(i+1)-i*3,381+i*51,
    star(0,0,11,foil)+pair(circle(9,0,1.6,brass)),1-.08*i)))+
    `<g stroke-dasharray=".9 6">${line('M76 677C141 576 150 405 212 377',cream,1.9)}</g>`
  return train+path(hem,'url(#velvet)',ink,4)+path(fold,deep)+
    hatch(10,[95,690,152,564,139,415,222,377],[85,705,172,627,151,400,257,380],deep,1.5)+
    hatch(9,[70,665,85,614,76,403,62,355],[81,647,91,615,104,412,89,358],blue,1.3)+
    thread('M62 338Q172 330 273 380C153 387 176 626 85 714',4.8)+
    line('M71 344Q160 339 248 376C149 390 167 620 82 704',brass,2)+
    line('M89 664Q118 551 114 427M142 432Q152 384 181 370',mist,1.8)+spray+
    path('M53 698Q67 711 92 707L85 740Q64 735 53 723Z',gilt,ink,2.7)+
    hatch(6,[55,702,65,714,88,710],[56,719,66,730,84,734],bronze,1.3)+tassel
}

function sill() {
  const rng=random(193)
  const grain=repeat(172,()=>`M${f(175+rng()*574)} ${f(1227+85*rng())}q23 -2 ${f(12+88*rng())} 0`)
  return path('M173 1215H827L911 1327H89Z','url(#sill)',ink,5)+
    fade(.82,line(grain,blue,1.2))+line('M169 1216H832M108 1315H890',gilt,3.6)+
    box(83,1326,834,14,ink,gilt,2.6)+line('M90 1331H910',foil,2)+
    both(at(198,1294,leaf(),.79,50)+at(199,1295,leaf(),.68,95)+
      at(197,1292,leaf(),.47,-12))
}

function workbox() {
  const chain='M548 1240C622 1216 585 1310 688 1275C749 1254 707 1222 677 1257C638 1303 579 1319 523 1291'
  return oval(433,1294,40,6,ink)+oval(522,1291,33,7,ink)+
    line(chain,bronze,3.6)+`<g stroke-dasharray=".35 6.6">${line(chain,cream,3.9)}</g>`+
    at(534,1266,acorn(),1.04,28)+at(433,1264,thimble(),1.1,-13)+
    at(292,1246,oval(5,0,14,4,ink,cream,2.2)+
      path('M14 -4L151 0L14 4L18 0Z',mist,ink,1.5)+line('M17 -2L140 0',light,1.35),1,23)
}

export function nursery() {
  const opening='M169 433Q500 317 831 433V1220H169Z'
  return thread('M146 421Q500 292 854 421',6)+
    line('M177 420Q500 307 823 420',brass,2)+
    clip('out',path(opening,ink),box(165,368,670,860,'url(#sky)')+flight()+london())+
    thread('M169 433Q500 317 831 433',5)+
    sill()+milkyWay()+workbox()+
    both(casement()+curtain())+
    at(500,367,pair(at(-15,0,leaf(),.65,-88))+jewel(),.83)+
    at(500,1359,pair(at(-23,2,leaf(),.85,-89)+
      thread('M-18 2Q-160 -21 -204 9Q-210 15 -201 18Q-191 19 -192 10',3.8)+
      at(-111,0,leaf(),.5,-120))+jewel(),1.08)
}
