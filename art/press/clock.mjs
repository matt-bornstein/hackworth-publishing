import {
  around, at, both, box, circle, clip, fade, gold, gradient, jacket, line, oval, path,
  random, repeat, ribbon, ring, rules, star, stars, type,
} from './woodcut.mjs'

const black='#1e151e', gilding='#e7ad54', pearl='#ffedb6', brass='#b06e32', sepia='#533321', ivory='#fff8e8'

function gear(radius,teeth,spokes) {
  return at(0,0,around(teeth,box(-5,-102,10,16,gilding,black,1.8))+
    circle(0,0,92,black,brass,4)+ring(85,gilding,10)+ring(72,pearl,1.6)+
    around(spokes,path('M-11 -5 Q-2 -27 -7 -76 H7 Q2 -27 11 -5Z',gold)+
      circle(0,-63,2.76,black))+
    circle(0,0,24,brass,black,3)+ring(21,pearl,2)+circle(0,0,11,black)+ring(6,gilding),radius/100)
}

function dial(){
  return circle(0,0,86,black,gilding,4)+ring(73,pearl,2)+
    around(48,i=>line(`M0 -84V${i%4?-78:-65}`,pearl,i%4?1.44:4.5))+
    path('M-4 6L-35 -42L5 -4L36 -62L8 1L14 9L7 14Z',gold)+circle(0,0,9,brass,pearl,2)
}

function flower(){
  return around(5,path('M-4 -2C-17 -10 -24 -41 -5 -42C15 -46 23 -11 4 -1Z',ivory,black,1.45)+
    line('M-2 -6L-3 -26M0 -5Q5 -19 5 -34',brass,1.4))+
    circle(0,0,8,black,gilding,3)+around(8,circle(0,10,2.2,pearl))
}

function escapement(){
  const rods=repeat(5,i=>at(i*16,-i*5,line('M-254 140L-115 -62H54L106 144H-254L57 -62',black,9)+
    line('M-254 140L-115 -62H54L106 144H-254L57 -62',i%2?gilding:brass,4)))
  return line('M-301 156H285M-292 139H279',black,16)+line('M-312 159H302M-282 139H292',pearl,5)+
    at(-168,74,gear(62,30,7))+at(-59,107,gear(49,18,5))+at(22,100,gear(36,16,5))+
    rods+at(137,7,gear(119,45,8))+at(97,101,gear(45,18,6))+
    line('M-215 104L-213 -87L-176 -119M-93 83V-108M-33 116V-109M53 12L83 -142',black,13)+
    line('M-215 104L-213 -87L-176 -119M-93 83V-108M-33 116V-109M53 12L83 -142',gilding,5)+
    path('M-109 -115C-81 -95 -28 -139 8 -156L26 -204Q53 -190 44 -161L34 -80Q-86 -60 -113 -93Z',sepia,pearl,4)+
    line('M-209 -42L-126 -168M-193 -44L-144 -243',gilding,6)+
    circle(-126,-168,13,pearl,black,3)+circle(-144,-243,12,brass,pearl,4)+
    at(-208,-84,dial(),.53)+
    repeat(10,i=>circle(-257+i*58,149,4,gilding))
}

function distance(){
  const rng=random(851)
  const sky=box(-420,-380,840,790,'url(#amber)')+stars(102,-314,-352,630,383,ivory)+
    circle(136,-142,117,'url(#lastsun)')+
    repeat(10,i=>line(`M21 ${-146+11*i}h209`,brass,1.3))
  const skyline=repeat(54,i=>{
    const x=-423+i*16, y=-rng()*131-45
    return box(x,y,22,240,sepia)+path(`M${x-3} ${y}l14 -25 14 25Z`,sepia)+
      (i%3?'':box(x+4,y-68,3,60,sepia))+repeat(6,j=>circle(x+7,y+9+j*12,2.77,pearl))
  })
  const road=path('M-426 -11Q0 -3 426 -11V401H-426Z',black)+
    repeat(33,i=>line(`M0 -31L${(i-16)*118} 382`,brass,1.8))+
    repeat(26,i=>line(`M-436 ${-10+i*i*.696}H438`,brass,1.66))
  return sky+skyline+road+at(0,-1,escapement(),1.07)
}

export function clockJacket(id,book){
  const extra=gradient('amber',[black,'#b7472b','#ed9352','#fee9a0'],90)+
    gradient('lastsun',['#fbd15f','#f68537','#ab2832'],74)
  const cartouche=both(at(90,78,gear(48,20,5))+at(66,138,gear(21,16,6))+
    at(89,1370,gear(47,20,5))+at(139,1323,gear(25,18,5))+
    repeat(18,i=>star(61,183+i*62,i%2?7:11,gilding)))
  const frame=rules(gilding,3,27)+rules(gilding,1.68,39)+cartouche
  const wreath=at(500,766,clip('future',circle(0,0,352,'white'),distance())+
    ring(358,pearl,4)+ring(370,black,13)+ring(386,gilding,4)+ring(397,gilding,1.72)+
    around(144,i=>line(`M0 -383V${i%6?-371:-361}`,i%6?gilding:pearl,i%6?2.2:5.57)))
  const flowers=at(490,1112,flower(),1.12,-22)+at(550,1143,flower(),.877,30)+
    line('M504 1137Q515 1168 482 1195M539 1169Q496 1172 480 1195',pearl,2)
  const cover=wreath+
    both(line('M194 109H372M204 118H356',gilding,2)+star(390,113,19,pearl))+
    type('THE',500,109,156,44,'roman',pearl,82)+
    type('TIME MACHINE',500,260,807,124,'bold',gold,26)+
    at(207,1036,gear(112,36,7))+at(354,1107,gear(59,22,5))+
    at(812,1024,gear(97,28,7))+at(716,1114,gear(45,19,5))+
    flowers+type('H. G. WELLS',500,1280,560,68,'roman',gold,122)+
    both(line('M241 1358H408L423 1345H477',gilding,3))+star(500,1343,18,pearl)
  const stamp=dial()
  const spine=ribbon({lines:['THE TIME MACHINE'],face:'bold',ink:gold,trim:pearl,author:'H. G. WELLS',size:65,
    top:stamp,foot:at(-27,2,flower(),1.04)+at(30,-10,flower(),.82,29),
    details:both(line('M39 227V1217M32 244V1200',gilding,2)+repeat(39,i=>line(`M16 ${249+25*i}h${i%4?9:17}`,gilding,3)),250)})
  const drawing=at(460,370,escapement(),1.394)+at(365,568,flower(),1.18)+at(451,570,flower(),.87,-21)
  const back=at(500,694,fade(.57,gear(408,56,12))+oval(0,0,202,202,sepia,pearl,3))
  return jacket({id,book,trim:pearl,ink:gold,frame,stamp,spine,cover,drawing,back,extra})
}
