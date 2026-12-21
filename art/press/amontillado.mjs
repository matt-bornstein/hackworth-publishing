// Montresor's mask on the outside, Fortunato's bells on the inside.
// The promised wine, unlike the rest of the cellar, is never seen.
import {
  around, at, both, box, circle, clip, fade, gold, gradient, group, jacket, line,
  oval, path, random, repeat, ring, rules, star, type,
} from './woodcut.mjs'

const night='#090d15', ink='#130e17', wine='#340911', garnet='#99292b'
const copper='#a76435', ochre='#d6984d', brass='#f5ca77', bone='#ffebbe', ivory='#fff7dc'
const jade='#2c5d61', mint='#97c6b6', silk='url(#silk)', leafGold='url(#leaf)'
const { cos, sin, PI } = Math
const f = n=>Math.round(n*10)/10
const pair = body=>both(body,0)

function wash(id,cx,cy,r,stops) {
  return `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">`+
    stops.map(([p,c,a=1])=>`<stop offset="${p}" stop-color="${c}" stop-opacity="${a}"/>`).join('')+
    '</radialGradient>'
}

const inks =
  wash('dye',.43,.46,.68,[[0,'#711728'],[.68,'#55111d'],[1,'#1e0610']])+
  gradient('leaf',[copper,brass,ivory,ochre,'#7f4025',brass,bone],62)+
  gradient('face',[bone,'#e6b45d','#fff2bc','#efc479',ivory],92)+
  gradient('silk',['#070813','#407077','#1d323a','#080e19','#33454f','#10111b'],125)+
  gradient('ribbon',[ink,wine,garnet,'#cc6241','#841827',wine,ink,'#8c3742'],16)+
  gradient('bridge',['#0e2025','#6c9891',ivory,'#aca477','#443124','#102430',night],10)+
  gradient('arc',['#0c161f','#284951','#53877f','#29383d',night],25)+
  gradient('pillar',[ink,'#274348','#417371','#1d3840',night],5)+
  gradient('lining',['#131019','#591422',garnet,'#3d0d1c',ink],10)+
  `<linearGradient id="water" x2="0" y2="1">
    <stop stop-color="#764529" stop-opacity="0"/><stop offset=".23" stop-color="#845538" stop-opacity=".6"/>
    <stop offset=".62" stop-color="#173135"/><stop offset="1" stop-color="${night}"/>
  </linearGradient>`+
  gradient('azure',['#2d646e','#143854','#101d32'],68)+
  gradient('ormolu',[ochre,bone,'#e8ac54','#a45a2d','#743822',brass],67)+
  wash('well',.5,.66,.59,[[0,ivory],[.21,'#f0cd86'],[.42,'#77a796'],[.77,jade],[1,night]])+
  wash('taper',.5,.5,.5,[[0,ivory],[.16,'#ffcd62'],[.39,'#e88036',.6],[1,'#981c13',0]])

// A burin makes closely spaced, curved cuts following the volume of a form.
// Interpolate the handles too, so the strokes fan, rather than tiling a texture.
function hatch(n,from,to,color,width=1) {
  return line(repeat(n,i=>{
    const p=from.map((a,j)=>f(a+(to[j]-a)*i/(n-1)))
    return `M${p[0]} ${p[1]}${p.length===6?'Q':'C'}${p.slice(2).join(' ')}`
  }),color,width)
}

function thread(d,w=5) {
  return line(d,ink,w+3)+line(d,leafGold,w)+line(d,bone,w*.22)
}

function rosette() {
  return around(8,path('M0 -2Q-11 -11 0 -23Q11 -11 0 -2Z',gold,wine,1.3)+
    line('M0 -7V-17',copper,1.6))+circle(0,0,8,wine,brass,1.8)+circle(0,0,4,ivory)
}

// A split acanthus leaf, also used on the capitals and the arms.
function frond() {
  return path('M0 0C3 -41 25 -74 65 -82Q50 -71 52 -61Q39 -64 31 -49Q42 -55 57 -49Q39 -47 37 -39Q23 -39 17 -25Q24 -33 38 -28Q9 -17 0 0Z',leafGold,ink,2)+
    path('M0 0Q21 -57 56 -76Q15 -40 0 0M19 -35L26 -60L23 -41M32 -40L48 -48L34 -45',wine)+
    hatch(5,[28,-53,35,-70,45,-73],[37,-60,45,-62,50,-64],copper,1)+
    line('M4 -10Q19 -54 57 -78M15 -27Q20 -40 32 -42',bone,1.4)
}

function flourish() {
  return thread('M0 0C28 9 86 5 87 -32C89 -69 39 -67 43 -39C45 -24 62 -24 65 -36',4)+
    circle(64,-37,5,gold)+at(10,2,frond(),.79,-13)+
    at(86,-19,frond(),.56,43)+line('M86 -19Q83 11 123 -5Q137 -12 148 -6',brass,2.2)+
    circle(149,-6,3.5,ivory)
}

function frame() {
  const edge=(n,step)=>line('M0 0'+`h${n*step}`,copper,1.6)+repeat(n,i=>
    at((i+.5)*step,0,i%4===1 ? path('M-10 0L0 -5L10 0L0 5Z',brass,wine,1.1) :
      circle(0,0,2.7,i%2?copper:brass)))
  const corner=at(44,44,rosette(),1.02,22.5)+at(66,65,flourish(),.81,90)+
    group(at(65,66,flourish(),.81),'translate(0 132) scale(1 -1)')
  return fade(.67,box(0,0,1000,1450,'url(#dye)'))+rules(ink,8,25)+rules(ochre,3.6,25)+
    rules(brass,1.3,33)+rules(brass,1.45,55)+rules(copper,1,59)+
    both(at(44,66,edge(73,18),1,90))+
    at(68,44,edge(47,864/47))+at(68,1406,edge(47,864/47))+
    both(corner+group(corner,'translate(0 1450) scale(1 -1)'))
}

// A cast clapper inside a pierced brass shell. The paper proof cuts this
// same design in monochrome at a much larger scale.
function bell(light=ivory,middle=gold,dark=ink) {
  return oval(0,-32,6,9,'none',dark,6)+oval(0,-32,6,9,'none',light,2.3)+
    circle(0,0,29,middle,dark,2.5)+
    fade(.61,hatch(12,[-26,-11,-19,-3,26,-9],[-14,-24,3,-28,22,-15],dark,.7))+
    line('M-21 -13Q-14 -24 0 -25M-25 -6L-24 -9',light,3.6)+
    hatch(7,[9,-23,22,-17,21,-8],[18,-19,28,-13,27,-4],dark,.8)+
    path('M-25 13Q-1 38 27 6Q19 30 -1 29Q-17 28 -25 13',dark)+
    line('M-29 -4Q0 5 29 -4',dark,7)+line('M-29 -5Q0 4 29 -5',light,2.6)+
    fade(.75,hatch(9,[-24,6,8,14,26,2],[-23,11,7,38,26,7],dark,.88))+
    circle(-19,7,2.5,dark)+
    circle(12,11,4.7,dark)+line('M11 10Q10 19 2 28',dark,3.2)+
    line('M-22 6Q-15 17 -5 19',light,2.8)
}

function ribbons() {
  const tail='M-266 -11C-365 -70 -407 28 -343 94C-215 221 -400 243 -338 390Q-333 336 -309 312Q-312 337 -267 363C-354 215 -209 224 -315 91C-376 9 -328 14 -257 38Z'
  return pair(path(tail,'url(#ribbon)',night,6)+line(tail,ochre,1.7)+
    line('M-277 -9C-362 -52 -394 28 -339 90C-222 215 -382 245 -336 366M-274 356Q-321 300 -288 216',brass,1.6)+
    path('M-342 95C-310 119 -299 133 -285 161Q-314 115 -357 105C-393 94 -410 189 -359 220Q-374 195 -350 147Q-331 124 -294 162', 'url(#ribbon)',night,2)+
    line('M-297 154C-366 75 -400 154 -362 215',ochre,2)+
    hatch(9,[-363,22,-374,43,-346,78],[-344,9,-360,35,-334,72],wine,1.5)+
    fade(.74,hatch(6,[-300,168,-267,227,-358,272,-339,364],[-292,146,-240,230,-327,267,-330,338],wine,1.2)))
}

// Montresor's black silk mask, picked out like goldwork on a Venetian
// half-mask. The sockets are left empty. A single fold bridges both halves.
function mask() {
  const wing='M0 -74C-35 -82 -76 -148 -160 -134C-228 -122 -256 -70 -335 -117C-331 -56 -294 -63 -300 3C-303 67 -237 100 -163 117C-95 133 -58 98 -31 136L-12 158Q-7 164 0 165'
  const eye='M-50 14C-76 -25 -150 -47 -233 -22C-194 31 -109 68 -50 14Z'
  const brow='M-31 2C-85 -71 -183 -24 -182 -72C-182 -120 -111 -104 -122 -74C-127 -57 -151 -63 -145 -76'
  const cheek='M-49 42C-132 82 -172 38 -207 59C-235 76 -154 119 -134 87C-126 73 -143 63 -152 72'
  const lace=thread(brow,10)+thread(cheek,6)+circle(-145,-76,5.4,bone)+circle(-152,72,4,gold)+
    path('M-36 -2Q-48 -90 -128 -115C-78 -114 -51 -78 -46 -62Q-47 -97 -80 -119Q-22 -99 -36 -2Z',leafGold,ink,2)+
    hatch(7,[-40,-22,-53,-86,-119,-111],[-40,-33,-42,-85,-87,-103],wine,1.45)+
    path('M-192 -40Q-219 -72 -176 -117Q-215 -111 -243 -73Q-226 -81 -216 -81Q-240 -68 -243 -49Z',leafGold,night,2)+
    line('M-199 -50Q-208 -84 -189 -107M-201 -60Q-216 -85 -191 -109',wine,1.8)+
    at(-268,-41,frond(),.69,-88)+
    path('M-221 -42C-254 -64 -289 -64 -317 -99C-276 -67 -251 -86 -221 -42Z',gold)+
    path('M-269 -13C-291 47 -236 32 -255 8C-243 32 -266 33 -263 13C-262 -3 -252 -12 -269 -13Z',bone)+
    thread('M-236 -15C-270 37 -185 55 -188 37Q-191 26 -204 34',4)+
    at(-207,77,frond(),.51,-88)+at(-43,53,frond(),.68,-172)+
    hatch(11,[-30,37,-39,80,-84,108],[-31,55,-33,91,-45,111],ochre,1.65)+
    thread('M-215 21Q-186 51 -137 57M-113 100Q-98 101 -76 90',2.6)
  const body=pair(path(wing,silk,night,13)+line(wing,leafGold,6)+
    line('M-19 -71C-63 -99 -97 -141 -164 -125C-255 -98 -253 -73 -319 -101',bone,2.4)+
    line('M-320 -98C-309 -58 -284 -63 -289 -2C-291 61 -243 86 -163 106Q-134 113 -107 109',gold,3)+
    hatch(15,[-281,-23,-287,39,-223,69],[-267,-28,-240,37,-216,42],ochre,1.1)+
    hatch(24,[-85,-105,-66,-85,-98,-34],[-190,-108,-195,-76,-174,-37],night,1.2)+
    hatch(24,[-128,56,-132,87,-110,104],[-224,37,-233,80,-207,93],jade,1.35)+
    line('M-285 -21Q-294 61 -194 85M-227 -102Q-125 -163 -70 -110',leafGold,3)+
    repeat(18,i=>at(-283+5*i,-75-40*(.5-.5*cos(i*.147)),circle(0,0,1.6,ivory)))+
    lace+path(eye,night,night,29)+line(eye,leafGold,23)+line(eye,bone,13)+
    path(eye,'#060711','#502e27',5)+
    line('M-57 12Q-113 -47 -222 -19',brass,2.7)+
    path('M-215 -11Q-153 45 -74 29Q-148 60 -215 -11',jade)+
    `<g stroke-dasharray=".8 6.4">${line('M-280 25Q-249 88 -114 108M-237 -61Q-216 -99 -166 -117',bone,3.5)}</g>`+
    thread('M-63 66C-79 94 -121 73 -113 62Q-105 56 -102 63',4)+
    circle(-162,-80,2.7,ivory)+circle(-170,-71,2.3,brass)+circle(-165,-61,1.7,brass))
  const bridge=path('M-21 -73C-7 -6 -30 58 -48 93Q-23 150 0 165Q26 147 48 93C30 58 7 -6 21 -73Z','url(#bridge)',night,3.4)+
    pair(hatch(10,[-40,90,-30,119,-5,149],[-20,79,-18,113,-4,143],ink,1.15)+
      hatch(6,[-8,-6,-6,38,-16,94],[-14,-36,-7,-3,-29,86],copper,.84)+
      line('M-25 -52C-5 -13 -30 54 -43 85',brass,3.1))+
    line('M-2 -48Q-10 90 -1 145',bone,3.2)
  const jewel=pair(at(-3,-64,frond(),.62,-66))+
    path('M0 -145C-4 -119 -33 -96 -27 -73L0 -25L27 -73C33 -96 4 -119 0 -145Z',gold,ink,3)+
    path('M0 -123L-20 -83L0 -44L20 -83Z',wine,ochre,3)+
    path('M0 -111L-13 -83L0 -60L13 -83Z',garnet)+path('M0 -111V-84H-13Z',bone)+
    circle(0,-23,5.5,gold,night,2)
  return body+bridge+jewel
}

// Barrel vault. Each bay contracts about the same point on the horizon;
// the near piers step out of the engraving and become the gilt border.
function rib() {
  const rng=random(1846)
  const stones=repeat(27,i=>{
    const shade=rng()
    return at(0,0,
      path('M-23 -398Q0 -400 23 -398L20 -347Q0 -349 -20 -347Z','url(#arc)',night,2.8)+
      path('M-19 -347L20 -347L18 -317L-18 -317Z',night)+
      fade(.34*shade,path('M-23 -398H22L19 -348H-19Z',night))+
      line('M-18 -349L17 -350M-20 -394L-18 -360',shade<.5?mint:ochre,2.1)+
      hatch(7,[-16,-380,-8,-391,4,-396],[-12,-355,1,-377,20,-385],night,1.4)+
      hatch(6,[-19,-346,-17,-330,-15,-319],[6,-346,9,-335,10,-329],jade,1)+
      line(`M${f(16*rng())} -396l-4 8 2 4 -8 9M-16 -354l13 -2 5 -4 6 4`,jade,1.5),1,180*(i+.5)/27-90)
  })
  const pier=box(-395,-3,55,495,'url(#pillar)',night,3)+
    path('M-340 0L-317 10V459L-340 492Z',night)+
    repeat(9,i=>at(-393,2+54*i,
      line('M0 0H52M30 1L15 18M11 50L5 49',night,3)+
      line('M7 52H49L50 16',i%2?jade:mint,1.6)+
      fade(.66,hatch(9,[18,3,8,7,0,16],[41,4,27,13,3,46],night,1.3))))+
    path('M-402 -12H-308L-320 11L-330 16L-339 44H-390L-396 14L-409 4Z','url(#pillar)',night,3)+
    line('M-401 -9H-313M-392 9H-321M-388 45H-339M-339 454V57',mint,2.2)+
    line('M-327 20L-336 45M-334 60V410M-401 0H-312',copper,2.5)+
    repeat(3,i=>at(-385+i*20,37,frond(),.24,-25))
  return line('M-364 3A364 364 0 0 1 364 3',night,90)+stones+
    line('M-343 0A343 343 0 0 1 343 0',mint,2.7)+
    line('M-333 0A333 333 0 0 1 333 0',jade,3)+pair(pier)
}

function floor() {
  const rng=random(771)
  const flags=repeat(23,i=>line(`M${500+(i-11)*25} 1060L${500+(i-11)*100} 1327`,night,i%5?1.5:3))+
    repeat(11,i=>line(`M80 ${f(1020+(i+4)**2*1.34)}h840`,ink,1.8))
  const flames=repeat(690,i=>{
    const u=rng(), y=1038+u*273, x=500+(i%2?-1:1)*(46+u*156)+(rng()-.5)*(68+125*u)
    return `M${f(x)} ${f(y)}l${f(1+rng()*u*41)} ${f(rng()*1.65-.8)}`
  })
  return box(68,980,865,345,'url(#water)')+fade(.33,flags)+
    fade(.75,line(flames,'url(#leaf)',1.45))+
    path('M399 1177L481 1163L419 1310L202 1311L377 1204L302 1200ZM525 1170L594 1177L756 1310L588 1310Z',night)+
    repeat(4,i=>line(repeat(100,()=>`M${f(145+rng()*704)} ${f(1040+rng()*267)}h${f(rng()*32)}`),
      [night,jade,'#69857b',ink][i],i%2?2.5:1.4))
}

function tun(angle) {
  const staves=path('M-6 -58Q41 -99 79 -89Q118 -68 111 -16Q99 17 38 48Z','#3f2626',night,4)+
    hatch(16,[11,-56,40,-81,72,-88],[44,38,92,14,108,-7],night,3)+
    hatch(10,[11,-56,40,-81,72,-88],[57,1,100,-29,111,-52],copper,1.3)+
    repeat(2,i=>at(i*38,-i*18,
      line('M20 -73Q84 -66 69 20',night,14)+line('M20 -73Q84 -66 69 20',jade,7)+
      line('M27 -74Q66 -60 71 -24',brass,1.9)))
  const head=circle(0,0,60,night)+circle(0,0,53,'#342125',copper,2)+
    repeat(13,i=>{
      const x=(i-6)*8, y=f(Math.sqrt(51*51-x*x))
      return line(`M${x} ${y}v${-2*y}`,night,3.2)+line(`M${x+2} ${y-1}v${-2*y+2}`,copper,1)+
        line(`M${x+5} ${f(y*.53)}q-3 -9 0 ${-y}`,ink,1.4)
    })+
    circle(9,14,6,night,ochre,1.2)+ring(49,night,6)+ring(57,jade,2.5)+
    line('M-35 -46A58 58 0 0 1 53 24',brass,2.5)+
    around(12,circle(0,-55,1.7,mint))
  return staves+group(at(0,0,head,1,angle),'scale(.88 1)')
}

function gallery() {
  const rng=random(247)
  const stone=rib()
  const bays=[.153,.236,.341,.486,.665,.796,1].map((scale,i)=>
    at(500,970-153*scale,fade(.33+i*.11,stone),scale)).join('')
  const racks=at(161,1214,tun(-17),.94)+at(253,1205,tun(14),.87)+at(207,1121,tun(-34),.91)
  const damp=repeat(260,()=>{
    const x=128+rng()*260, y=817-Math.sqrt(375**2-(500-x)**2)
    return line(`M${f(x)} ${f(y)}v${f(rng()**4*69+1)}`,mint,1.15)
  })
  const lining=repeat(24,i=>line(`M${169+1.7*i} 819A${331-1.7*i} ${330-2*i} 0 0 1 ${831-1.7*i} 819`,jade,1.2))
  return box(92,404,816,918,'url(#well)')+floor()+fade(.7,lining)+
    fade(.55,hatch(70,[114,769,499,412,886,769],[109,916,488,763,889,916],night,1.35))+
    bays+both(fade(.44,damp)+racks)
}

function flambeau() {
  return circle(0,-25,109,'url(#taper)')+
    path('M-5 -2C-26 -23 5 -30 -11 -61Q2 -56 5 -40Q9 -51 6 -72C29 -36 8 -37 10 -15Q14 -15 17 -27Q19 -8 5 -2Z','#ffb63c')+
    path('M-4 0C-15 -17 7 -25 -3 -52C21 -24 -5 -16 8 -2Z',ivory)+
    line('M-18 -46L-18 -51M15 -62L17 -72M19 -86L18 -89M-8 -77L-6 -83',bone,2)+
    path('M-9 -5L-7 13L0 24L7 13L9 -5Z',ink,ochre,1.8)+
    line('M-8 1H7M-6 10H6',brass,2)
}

function montresor() {
  const boots=path('M-93 -84L-87 -52Q-97 -41 -93 -14Q-97 -9 -105 -8Q-115 -5 -109 0L-92 -1L-80 1L-78 -16L-65 -54L-59 -86ZM-57 -69Q-52 -39 -45 -37L-40 -14Q-55 -9 -51 -6L-29 -5L-31 -51L-33 -78Z',night,ink,2)+
    line('M-81 -44L-90 -13M-94 -5H-84M-36 -33L-35 -16',jade,2.5)+
    line('M-106 -6L-98 -8M-92 -22Q-94 -35 -87 -42M-44 -12L-37 -12',brass,1.45)
  const hand=path('M-127 -177Q-115 -165 -117 -159L-87 -164L-78 -144C-121 -132 -128 -131 -133 -151L-143 -169Z',ink,ochre,1.7)+
    path('M-144 -177Q-150 -188 -142 -190L-137 -190L-134 -186Q-124 -189 -126 -181L-128 -171L-139 -167Z',copper,night,2)+
    line('M-142 -185L-135 -187M-141 -181L-133 -183M-140 -177L-131 -179M-138 -169L-127 -173',brass,1.5)+
    hatch(6,[-135,-165,-128,-163,-123,-170],[-128,-149,-126,-149,-119,-157],jade,1.3)
  const head=path('M-70 -195C-81 -194 -73 -203 -78 -211Q-79 -231 -64 -231C-58 -234 -44 -229 -43 -224Q-39 -221 -42 -217L-36 -210L-40 -209L-41 -201Q-49 -202 -48 -187Z',night,ochre,1.35)+
    hatch(5,[-74,-222,-65,-224,-52,-229],[-76,-209,-67,-204,-53,-224],jade,1)+
    path('M-40 -219Q-72 -207 -78 -211C-84 -218 -89 -213 -81 -209Q-87 -209 -91 -202L-80 -206Q-83 -199 -93 -197Q-79 -196 -75 -206L-40 -213Z',ink)+
    line('M-41 -218L-72 -210M-87 -203Q-80 -210 -74 -209M-64 -230Q-70 -231 -75 -225',ochre,1)
  const cloak=path('M-77 -199L-41 -196L-34 -183Q-9 -173 -13 -151Q-13 -94 10 -56Q-12 -51 -12 -40Q-25 -38 -38 -19Q-74 -23 -106 -44Q-123 -41 -145 -40Q-117 -90 -101 -148L-94 -178L-75 -188Z','url(#lining)',night,3.6)+
    path('M-79 -198Q-59 -201 -43 -195L-37 -181Q-8 -172 -15 -149C-31 -120 8 -58 -38 -43Q-61 -26 -85 -43Q-102 -52 -145 -40C-113 -90 -111 -123 -97 -168Q-96 -180 -79 -187Z',night)+
    path('M-91 -168Q-83 -180 -67 -181C-113 -133 -87 -104 -129 -60L-102 -106Q-105 -91 -136 -55Q-101 -126 -91 -168M-53 -175Q-41 -173 -35 -165L-42 -97Q-45 -164 -53 -175',jade)+
    hatch(12,[-89,-153,-85,-92,-127,-50],[-61,-171,-62,-84,-66,-46],'#263945',1.3)+
    hatch(8,[-42,-142,-28,-93,-48,-48],[-32,-155,-9,-92,-26,-66],'#384f53',1.4)+
    hatch(5,[-75,-42,-46,-37,-26,-56],[-65,-42,-46,-40,-34,-50],jade,1.1)+
    line('M-143 -42Q-111 -95 -98 -168Q-96 -179 -80 -185L-79 -198L-61 -198M-25 -171Q-12 -167 -14 -148',brass,2)+
    line('M-140 -44C-95 -63 -94 -32 -62 -40Q-16 -43 -18 -123M-80 -188L-43 -183M-80 -177Q-70 -183 -62 -178',copper,1.6)+
    path('M-28 -168Q-9 -175 -3 -150L9 -158L13 -142Q-13 -116 -19 -140Z',night,copper,1.7)+
    path('M-1 -157L6 -164Q10 -167 15 -159L15 -151L4 -148Z',copper,night,1.4)
  return boots+hand+head+cloak
}

function fortunato() {
  const cap=path('M24 -217Q40 -267 88 -264L104 -251Q67 -261 68 -220L65 -212Z',garnet,night,3)+
    path('M31 -218Q43 -257 79 -261Q52 -253 43 -217ZM54 -215Q56 -252 82 -258Q65 -252 62 -214Z',brass)+
    line('M24 -218Q46 -223 69 -217',night,6)+line('M23 -220Q43 -225 70 -219',brass,2.5)+
    at(109,-244,bell(),.225,-28)+at(22,-211,bell(),.18,12)+at(72,-208,bell(),.18,-15)
  const belt=path('M24 -117Q60 -109 90 -120L88 -110Q50 -101 24 -109Z',night,copper,1.6)+
    repeat(5,i=>circle(33+i*11,-111-i*.34,1.3,bone))
  const hose=path('M24 -111L89 -116Q105 -96 90 -59Q98 -43 85 -15L96 -3L80 0L74 -12Q63 -46 68 -57L56 -81Q39 -61 45 -52L43 -22L33 -11L23 -13L29 -27Q25 -38 23 -51Q12 -80 24 -111Z','url(#lining)',night,3)+
    path('M33 -103L47 -103Q31 -72 35 -57L39 -28L35 -22Q26 -59 27 -69ZM70 -106L83 -109Q96 -87 83 -54Q90 -41 81 -12L76 -14Q68 -41 73 -54Q84 -71 70 -106Z',ochre)+
    hatch(5,[20,-77,32,-85,47,-79],[25,-72,25,-75,38,-76],wine,1.15)+
    hatch(7,[66,-76,80,-85,94,-77],[71,-64,71,-74,82,-77],wine,1.1)+
    path('M75 -17L87 -22Q87 -9 99 -8Q108 -7 102 0L80 1ZM25 -25L44 -26Q53 -12 39 -9Q14 -7 21 -20Z',night)+
    line('M78 -13L89 -17M26 -21H39M24 -56L45 -59M70 -59L90 -61M95 -91Q97 -81 91 -71M87 -20L93 -11',brass,1.8)
  return hose+
    path('M36 -177L29 -203L30 -218L64 -221L68 -207L62 -193L68 -180Z',copper,night,2)+
    path('M29 -222L68 -222C72 -218 68 -208 63 -205Q66 -198 56 -195Q55 -190 46 -193Q38 -188 34 -198L31 -196Z',ink)+
    hatch(5,[43,-219,49,-210,65,-214],[34,-207,40,-193,58,-200],copper,1.15)+cap+
    path('M37 -188L61 -191L74 -183Q89 -191 97 -179L112 -158L135 -172L145 -156Q124 -137 113 -135Q104 -134 88 -145Q95 -131 91 -118Q56 -105 22 -115Q16 -128 24 -144Q15 -128 -3 -146L3 -158L15 -159Q17 -185 37 -188Z','url(#lining)',night,3.2)+
    path('M32 -182Q28 -152 34 -115L43 -113L41 -184ZM53 -185Q61 -147 54 -112L67 -114Q74 -145 63 -186ZM73 -183Q88 -155 79 -118L87 -119Q93 -158 81 -182Z',ochre)+
    path('M22 -180L20 -154L5 -154L1 -149L18 -142L29 -173ZM86 -180L110 -147L134 -165L138 -159L109 -138L86 -163Z',brass)+
    path('M140 -178Q143 -189 152 -182Q157 -179 153 -172L143 -160L135 -165Z',copper,night,1.6)+
    line('M148 -180L152 -177M146 -176L150 -173M144 -172L148 -169M24 -184Q48 -191 79 -185M87 -180L108 -156',bone,2)+
    path('M78 -185C93 -168 90 -127 82 -116L89 -119Q96 -156 78 -185',brass)+
    hatch(5,[28,-174,55,-162,73,-168],[32,-173,45,-164,55,-161],wine,1.15)+
    hatch(5,[24,-129,38,-124,69,-132],[26,-124,30,-120,54,-128],wine,1.2)+
    hatch(5,[86,-160,96,-142,104,-143],[95,-163,103,-153,106,-144],wine,1.2)+
    line('M125 -165L137 -151M119 -161L129 -144M24 -180Q44 -179 63 -182',ink,2.2)+belt
}

function descent() {
  const sticks='M-151 -225L-119 -121M155 -223L132 -125'
  return line(sticks,ink,6)+line(sticks,copper,2)+at(-155,-235,flambeau())+
    at(160,-241,flambeau(),.96,12)+montresor()+fortunato()
}

function grapes() {
  const fruit=circle(0,0,11,leafGold,wine,1.4)+circle(-4,-4,2.8,ivory)+
    line('M-4 8Q7 10 8 0',wine,1.4)
  return line('M0 0C-7 -12 3 -22 8 -28',brass,3)+
    repeat(5,i=>repeat(5-i,j=>at((j-2+i/2)*19,17*i,fruit,1-.046*i,15*cos(i*4+j*6))))
}

function portal() {
  const arch='M101 1289V817A399 399 0 0 1 899 817V1289Z'
  const main='M84 1299V817A416 416 0 0 1 916 817V1299Z'
  const carving=both(
    line('M73 637V397H330M79 614V403H289',ochre,2)+
    thread('M94 578C99 530 83 483 97 443C119 381 192 444 165 464C138 485 115 454 136 444',4)+
    circle(137,443,4.2,bone)+at(170,460,frond(),.84,31)+at(216,453,frond(),.59,0)+
    at(148,483,grapes(),.8,19)+at(100,526,frond(),.53,-30)+at(104,436,frond(),.51,55))
  return carving+line(main,ink,11)+line(main,leafGold,6)+
    clip('portal',path(arch,ivory),gallery()+at(500,1184,descent(),1.06))+
    line(arch,brass,3.8)+
    at(500,817,repeat(155,i=>at(0,0,circle(0,-407.5,i%4===1?3:1.4,i%4===1?bone:ochre),1,(i-77)*1.15)))+
    both(line('M92 828V1286',ochre,2)+repeat(17,i=>path(`M92 ${839+i*26}l4.8 5 -4.8 5 -4.8 -5Z`,brass)))+
    at(500,698,group(ribbons(),'scale(1 .88)')+mask())+at(500,405,rosette(),.88,22.5)+
    at(500,1295,pair(at(-23,0,flourish(),1.24,181)+at(-35,3,frond(),1.01,-117))+
      at(0,41,bell(),1.14,-8)+rosette())
}

// The outer bookend stands in front of the foot of the board. Keep all
// three lines of type in the head, above the extrados of the arch.
function title(book) {
  const roman=(text,x,y,w,h,spacing)=>type(text,x+1.7,y+4.5,w,h,'bold',ink,spacing)+
    type(text,x,y,w,h,'bold','url(#face)',spacing)
  const caps=(text,x,y,w,spacing)=>`<g stroke="${bone}" stroke-width="9">`+
    type(text,x,y,w,38,'caps',bone,spacing)+'</g>'
  // Centre the printed outlines, correcting for the side bearings of K, F and O.
  return both(line('M185 102H307M197 165H307',ochre,1.8)+star(173,102,8,brass)+
    line('M82 344H152M97 352H142',brass,2.2)+star(163,344,9,bone))+
    caps('THE',246,133,122,75)+roman('CASK',498,132,325,79,38)+
    caps('OF',756,133,90,95)+roman('AMONTILLADO',502,247,835,88,18)+
    caps(book.author.toUpperCase(),500,347,625,92)
}

function spine(book) {
  const band=box(0,-9,250,18,wine)+box(0,-2.5,250,5,ochre)+
    line('M0 -8H250M0 -2H250M0 8H250',bone,1.45)+
    repeat(9,i=>circle(13+28*i,0,3.4,brass,wine,1))
  const shoulder=both(line('M32 42V1408M45 42V1408',ochre,1.7)+
    repeat(55,i=>path(`M38 ${57+i*24}l3.5 6 -3.5 6 -3.5 -6Z`,brass)),250)
  // The flat of the spine occupies x ≈ 42…208 in the unwrapped drawing.
  return shoulder+[33,194,874,1284,1417].map(y=>at(0,y,band)).join('')+
    at(125,109,mask(),.217)+
    at(125,0,type('THE CASK OF',534,-37,583,57,'bold',bone,66)+
      type('AMONTILLADO',534,36,603,62,'bold','url(#face)',22)+
      type(book.author.toUpperCase(),1079,0,365,36,'bold',bone,46),1,90)+
    at(125,1355,pair(at(-18,11,frond(),.49,-97))+bell(),1.14)
}

// Engrave the viper from tail to head, so the last bend crosses the first
// one. Each row of scales turns with the normal of the cubic.
function coils() {
  const bends=[
    [-84,-104,-183,-128,-175,76,-100,61],
    [-100,61,-51,51,-35,14,8,52],
    [8,52,51,90,21,151,-24,115],
    [-24,115,-69,79,-5,57,43,87],
    [43,87,91,117,144,74,136,32],
  ]
  const scale=line('M-2 -12Q11 -2 -2 12',night,2.1)+
    path('M-2 -11Q6 -6 3 1L-2 -3Z',mint)+line('M0 8L3 5',brass,1.7)
  return bends.map((bend,i)=>{
    const rows=i===0?29:15
    const section=Array.from({length:rows+1},(_,j)=>{
      const t=j/rows, s=1-t
      const curve=([a,b,c,d])=>a*s**3+3*b*s*s*t+3*c*t*t*s+d*t**3
      const axis=k=>[bend[k],bend[k+2],bend[k+4],bend[k+6]]
      const slope=([a,b,c,d])=>(b-a)*s*s+2*(c-b)*s*t+(d-c)*t*t
      const a=Math.atan2(slope(axis(1)),slope(axis(0)))
      return {x:curve(axis(0)),y:curve(axis(1)),a,r:i?14:14*sin(t*PI/2)}
    })
    const edge=k=>section.map(({x,y,a,r})=>`${f(x-k*r*sin(a))} ${f(y+k*r*cos(a))}`)
    const top=edge(-1).join('L'), bottom=edge(1).reverse().join('L')
    return path(`M${top}L${bottom}Z`,jade)+line(`M${top}M${bottom}`,night,6)+
      line(`M${top}M${bottom}`,brass,2.3)+
      section.slice(1).map(({x,y,a,r})=>at(f(x),f(y),scale,r/14,f(a*180/PI))).join('')
  }).join('')
}

// The reverse answers “I forget your arms.” The ball of the foot goes
// over the serpent, but the jaws must go over the heel.
function arms() {
  const shield='M0 -226C53 -186 133 -167 201 -193C135 -73 232 -31 164 80C117 151 48 145 0 213C-48 145 -117 151 -164 80C-232 -31 -135 -73 -201 -193C-133 -167 -53 -186 0 -226Z'
  const foot=path('M16 -217C30 -132 10 -69 -49 -23L-86 6Q-98 15 -131 17Q-153 17 -151 34Q-150 44 -137 46Q-101 57 -74 53C-42 51 -17 14 20 15Q37 14 66 32C100 52 122 23 115 -9Q93 -56 108 -108L136 -212Z','url(#ormolu)',ink,5)+
    path('M21 -86Q32 -63 61 -57Q36 -46 21 -33Q14 -26 -16 -20Q16 -45 21 -86M-107 27Q-81 22 -48 12Q-77 40 -107 27',gold)+
    path('M22 -148Q17 -70 -35 -31Q21 -69 22 -148M-134 36Q-66 58 -22 7Q-31 21 -2 10Q-46 39 -70 48Q-104 54 -134 36M43 8Q89 20 103 -37Q127 25 90 29Z','#8a4329')+
    hatch(13,[74,-190,52,-95,75,-58],[117,-190,81,-73,104,-24],copper,1.6)+
    hatch(9,[9,-78,-11,-35,-95,12],[23,-67,3,-30,-37,-17],copper,1.3)+
    hatch(9,[-131,37,-107,47,-59,35],[-100,49,-72,52,-34,23],wine,1.3)+
    hatch(7,[32,-168,46,-122,26,-85],[56,-181,46,-114,39,-76],brass,1.35)+
    hatch(8,[40,-6,42,16,67,13],[49,-5,45,3,59,3],copper,1.1)+
    hatch(9,[33,11,94,46,109,-14],[53,23,94,54,113,12],wine,1.35)+
    path('M-146 27Q-141 21 -132 21Q-126 24 -131 29L-146 31Z',bone,copper,1.3)+
    line('M22 -192Q32 -141 15 -99M0 -65Q-19 -38 -73 5M-125 20L-138 22Q-148 25 -146 33M52 -20Q53 -41 76 -36',bone,3.5)+
    line('M-119 20Q-117 28 -123 32M-114 36Q-107 29 -109 25M-96 18L-99 24M-83 21L-85 28M-27 -8L9 -25M45 -17Q34 -4 49 3',copper,2.5)
  const bite=path('M150 46C169 23 140 -17 110 -13L96 -6L102 5L130 17L118 35L95 31L73 35Q87 56 123 57Z',jade,night,5)+
    path('M102 1L96 17L114 6ZM110 35L100 23L100 36Z',bone,wine,1.5)+
    line('M100 -6Q134 -18 149 21M79 39Q104 57 126 47M114 13L134 18L116 35L83 35',brass,2.7)+
    oval(132,4,6,5,ochre,ink,2)+oval(132,4,1.7,4,night)+
    hatch(5,[127,44,140,40,145,27],[132,53,150,46,153,33],mint,1.4)
  const field=clip('azureField',path(shield,ivory),
    path(shield,'url(#azure)')+fade(.36,hatch(116,[-217,-224,0,-243,217,-224],[-217,230,0,202,217,230],mint,1.5))+
    coils()+foot+bite)
  return line(shield,ink,36)+line(shield,'url(#ormolu)',29)+line(shield,wine,17)+
    field+line(shield,gold,5)+pair(
      at(-186,-177,flourish(),1.21,101)+at(-195,-190,frond(),1.13,34)+
      at(-199,29,frond(),1.25,-50)+at(-109,146,flourish(),.96,-129)+
      at(0,214,frond(),1.49,-101))+
    at(0,-226,rosette(),1.68)+at(0,210,rosette(),1.35)
}

function back() {
  const vine=thread('M0 -339A306 339 0 0 0 0 339',5)+
    repeat(90,i=>circle(f(-299*sin(i*PI/90)),f(-340*cos(i*PI/90)),i%4===0?3.7:1.85,brass))+
    repeat(13,i=>{
      const a=(i+1)*PI/15
      return at(-306*sin(a),-339*cos(a),frond(),.84+sin(a)*.44,i%2?220-180*a/PI:298-180*a/PI)
    })+
    at(-199,-253,grapes(),.84,22)+at(-317,-80,grapes(),1,18)+at(-270,183,grapes(),.83,-22)
  return at(500,697,oval(0,0,289,338,'none',copper,2)+oval(0,0,294,345,'none',brass,1.6)+
    pair(vine+at(0,344,flourish(),1.1,189)+at(-1,-349,frond(),1.38,-107))+
    at(0,-350,rosette(),1.48)+at(0,346,rosette(),1.48))+
    both(line('M132 270H465M208 277H441M234 165H445M262 1155H458',ochre,2.3)+
      star(120,270,10,brass)+at(448,163,frond(),.71,-122))+
    at(500,161,rosette(),1.13)+at(500,273,rosette(),.76)+
    type('NEMO ME IMPUNE LACESSIT.',500,218,719,32,'caps',bone,80)+
    at(500,1155,rosette(),.98)+
    both(line('M343 1300H420',brass,2)+star(327,1300,12,ochre))
}

// On the paper plate zero ink is the stock colour. The letterpress maps a
// 132-level departure from that stock to a fully loaded impression.
function frontispiece(paper) {
  const dark='#ce1019', shadow='#b21019', middle='#8b1019', grey='#611019'
  const rng=random(178)
  const table=repeat(3,j=>line(repeat(230,()=>{
    const x=rng()-.5, y=(rng()-.5)*Math.sqrt(1-4*x*x)
    return `M${f(415+x*792)} ${f(498+y*195)}l${f(12+rng()*72)} ${f(rng()*2-1)}`
  }),[grey,middle,shadow][j],j===1?2:1))

  // Lay the gores out along two rails, from the bell-band up to the kink.
  const seam=u=>[113+500*u,401-14*u+33*sin(PI*u),227+317*u,132+67*u,492+110*u,6+121*u,641+35*u,97+65*u].map(f)
  const fold=p=>`Q${f(p[6]+(p[6]-p[4])*.51)} ${f(p[7]+(p[7]-p[5])*.51)}`
  const cone=repeat(9,i=>{
    const a=seam(i/9), b=seam((i+1)/9)
    const d=`M${a[0]} ${a[1]}C${a.slice(2).join(' ')}${fold(a)} 745 232${fold(b)} ${b[6]} ${b[7]}C${b[4]} ${b[5]} ${b[2]} ${b[3]} ${b[0]} ${b[1]}Z`
    return path(d,i%2?paper:shadow,dark,2.5)+
      hatch(8,a,seam((i+.36)/9),dark,1.4)+hatch(6,seam((i+.63)/9),b,i%2?grey:middle,1.8)+
      hatch(3,seam((i+.39)/9),seam((i+.54)/9),i%2?middle:grey,1)
  })
  const folds=hatch(8,[126,378,227,373,254,402],[151,390,216,380,238,391],dark,.94)+
    hatch(13,[340,364,407,392,575,302],[406,388,446,385,574,304],dark,1.15)+
    fade(.66,hatch(16,[477,150,599,152,669,159],[551,125,611,133,671,158],dark,1.35))+
    path('M169 313Q317 265 341 290Q308 276 169 313M353 366Q490 391 574 293Q500 397 353 366',dark)+
    line('M357 374Q428 395 500 359M165 312Q270 295 283 298M650 144Q707 166 737 214',paper,2.2)
  const rim=path('M106 396Q353 454 613 376L622 414Q361 502 106 435Z',grey,dark,4)+
    line('M112 402Q357 461 610 383M112 428Q353 493 615 408',dark,3)+
    repeat(33,i=>{
      const u=(i+.5)/33
      return at(110+504*u,415+129*u-151*u*u,
        path('M-7 0L0 -9L7 0L0 9Z',shadow)+circle(0,0,2.6,paper),1,13-31*u)
    })
  const bells=line('M743 227L749 242',dark,4)+at(759,288,bell(paper,grey,dark),1.34,-13)+at(123,469,bell(paper,grey,dark),1.12,24)+
    at(282,492,bell(paper,grey,dark),1.09,-7)+at(571,451,bell(paper,grey,dark),.93,-32)
  const tool=path('M248 558L586 481L638 555L630 565L251 572Z',shadow,dark,3)+
    path('M248 558L578 476L638 555L251 564Z',grey,dark,3)+
    hatch(29,[270,554,430,534,571,483],[299,560,495,550,622,548],middle,1.1)+
    path('M279 558L572 504L611 529L572 521Z',shadow)+
    path('M549 504L612 487L626 439L703 416L711 435L643 451L627 501L560 523Z',shadow,dark,4)+
    line('M555 505L616 490L630 443L687 426M629 492L641 449',paper,2.5)+
    path('M661 417Q698 380 743 389C786 399 813 355 851 366C884 376 876 417 847 424C778 424 719 427 676 453Z',middle,dark,4)+
    hatch(11,[674,411,756,372,773,404,850,370],[683,449,715,419,786,420,853,417],dark,2.4)+
    line('M709 399Q750 408 794 392M863 391Q866 403 846 413',paper,3.6)+
    line('M689 400L700 444M700 398L711 438M833 367Q858 393 835 423',dark,5)
  const key=at(789,503,
    oval(0,0,34,16,'none',dark,11)+oval(0,-2,34,16,'none',grey,3)+
    pair(oval(6,0,16,8,'none',dark,3))+circle(0,0,4,dark)+
    path('M-32 -6V6H-132V-5ZM-128 4V18H-118V14H-112V22H-104V4Z',middle,dark,4)+
    line('M-46 -10V9M-53 -10V9M-100 -8V8',dark,5)+
    line('M-32 -3H-129M-48 -8V5M-97 -7V6',paper,2.2),1,-14)
  const shadows=hatch(30,[104,427,384,454,616,407],[183,481,356,505,591,452],dark,1.3)+
    hatch(8,[252,568,467,581,669,559],[306,579,471,588,621,566],middle,1.4)
  return table+shadows+
    oval(364,407,255,57,shadow,dark,4)+oval(364,415,232,36,dark,paper,2)+
    cone+folds+rim+bells+tool+key
}

export function amontilladoJacket(id,book) {
  return jacket({
    id,book,extra:inks,frame:frame(),cover:title(book)+portal(),spine:spine(book),
    back:back(),stamp:at(0,0,arms(),1/2.09),drawing:at(12,-5,frontispiece(book.cloth)),ink:gold,trim:bone,
  })
}
