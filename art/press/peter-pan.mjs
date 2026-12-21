// "The name stood out in bolder letters than any of the other words,
// and as Mrs. Darling gazed she felt that it had an oddly cocky appearance."
// The first chapter suggested a special set of punches for the face and
// spine: flying capitals and a pair of oversized, swept Ps.
import {
  at, both, box, circle, fade, gold, gradient, group, jacket, line, path, repeat,
  ring, rules, star, type,
} from './woodcut.mjs'
import {
  acorn, blue, brass, bronze, cream, deep, foil, gilt, ink, jewel, leaf, light,
  mist, pair, teal, thread,
} from './peter-pan-engraving.mjs'
import { peter } from './peter-pan-flight.mjs'
import { nursery } from './peter-pan-window.mjs'
import { address, brig } from './peter-pan-brig.mjs'
import { frontispiece } from './peter-pan-frontispiece.mjs'

function radial(id,stops,cx=.5,cy=.5,r=.5) {
  return `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">`+
    stops.map(([p,c,a=1])=>`<stop offset="${p}" stop-color="${c}" stop-opacity="${a}"/>`).join('')+
    '</radialGradient>'
}

const inks=radial('dye',[[0,'#183f60'],[.65,'#0d2946'],[1,'#05172e']],.49,.48,.68)+
  gradient('gilt',[bronze,foil,light,brass,'#aa6931',cream,brass],57)+
  gradient('sky',[ink,deep,'#0b3458','#164766','#286581','#628f91','#f5ce83','#e7a856',blue],90)+
  gradient('lamplight',[light,'#efb25e','#a95d27'],90)+
  gradient('glass',[deep,blue,'#275471',deep,ink,blue],68)+
  gradient('velvet',[ink,teal,blue,'#0b2340',teal,deep],17)+
  gradient('sill',[deep,'#1c485e',deep,ink],90)+
  gradient('offing',[ink,deep,blue,teal,'#b0ad84',brass,deep],90)+
  gradient('canvas',['#dc9c49','#ffe4a0',light,foil,brass],15)+
  radial('moon',[[0,light],[.66,'#ffecb1'],[.91,'#f9cb79'],[1,'#e2a65d']],.55,.4,.65)+
  radial('halo',[[0,cream],[.65,cream,.92],[.74,foil,.34],[1,mist,0]])+
  radial('spark',[[0,light],[.12,cream],[.28,foil,.64],[1,brass,0]])+
  radial('lantern',[[0,light],[.23,'#70dcad'],[1,'#32b283',0]])+
  `<linearGradient id="caps" gradientUnits="userSpaceOnUse" x1="0" y1="-23" x2="0" y2="139">
    <stop stop-color="${brass}"/><stop offset=".18" stop-color="${light}"/>
    <stop offset=".56" stop-color="${foil}"/><stop offset=".74" stop-color="${cream}"/>
    <stop offset="1" stop-color="${brass}"/>
  </linearGradient>`

// Outline and counters, then the strokes incised in the face of each die.
// The print is also used at a smaller size on the flat of the spine.
const dies={
  P:[
    'M0 -15C29 -11 41 -25 72 -22C132 -16 123 62 64 63Q51 63 44 61V105Q44 130 73 129V136Q39 132 0 137V130Q19 126 19 109V10Q19 -6 0 -9ZM44 -9V46C44 60 84 59 84 18Q84 -20 44 -9Z',
    'M29 3V66M29 106V122L22 127M59 -17C99 -21 118 28 88 47M99 30Q103 10 91 -2',
  ],
  E:[
    'M1 0H65L78 -2L81 29H75Q69 8 54 9H36V53H49Q65 53 66 37H71V80H65Q63 62 49 62H36V97Q36 109 46 109C65 111 72 105 80 87H86L79 119L1 118V112Q14 111 14 99V19Q14 7 1 6Z',
    'M23 13V105L18 111M43 114H69L76 106M49 5H72',
  ],
  T:[
    'M2 -5Q9 1 23 0H74Q87 0 93 -5L96 33H90C88 12 74 8 60 9V96Q60 111 79 112V118H16V112Q36 111 36 96V9Q9 7 6 33H0Z',
    'M44 15V101L38 111M14 5H78L87 9',
  ],
  R:[
    'M0 1C27 3 34 -2 54 -1C98 0 108 44 69 60L93 98Q110 122 129 119V125C78 136 74 113 46 65H37V96Q37 111 51 112V118H0V112Q14 111 14 96V22Q14 9 0 7ZM37 10V56Q68 62 68 33Q67 4 37 10Z',
    'M23 15V103L17 111M49 4Q92 7 77 42M56 68Q85 122 100 121',
  ],
  A:[
    'M0 118V112Q10 112 17 94L51 -4H58L96 100Q100 111 111 112V118H57V112Q76 112 68 93L63 79H32L26 98Q21 112 38 112V118ZM35 70H60L47 32Z',
    'M55 18L83 99L90 111M37 75H58',
  ],
  N:[
    'M0 0H35L92 76V24Q92 7 74 6V0H117V6Q102 7 102 25V121H96L26 30V96Q26 111 44 112V118H0V112Q15 110 15 95V18L8 10L0 6Z',
    'M20 8L93 103M94 9L98 7',
  ],
}

function wordmark(title,x,y,width) {
  // Leave 28 units after the R tail, then tuck the A under the second bowl.
  const positions=[0,121,215,320,415,572,660,783]
  const text=[...title.toUpperCase().replace(' ','')].map((letter,i)=>{
    const [cut,incision]=dies[letter]
    return at(positions[i]-450,-56,at(1.5,5,path(cut,ink,ink,5))+
      path(cut,'url(#caps)',cream,1.35)+line(incision,brass,1.55)+
      (letter==='P'?star(29,85,13,bronze)+star(29,85,8,cream):''))
  }).join('')
  return at(x,y,`<g fill-rule="evenodd">${text}</g>`,width/900)
}

function frame() {
  const bead=path('M0 -5L3 0L0 5L-3 0Z',foil)
  const sprig=thread('M18 0C67 8 91 -10 123 6Q147 17 157 0',3.6)+
    at(22,0,leaf(),.62,100)+star(174,0,10,foil)
  const corner=at(52,52,sprig+at(0,0,sprig,1,90)+jewel())
  return fade(.72,box(0,0,1000,1450,'url(#dye)'))+
    rules(ink,8,25)+rules(gilt,4,25)+rules(brass,1.55,32)+rules(foil,1.5,51)+
    both(repeat(81,i=>at(41,85+16*i,i%4?circle(0,0,1.6,brass):bead))+
      corner+group(corner,'translate(0 1450) scale(1 -1)'))+
    at(500,62,pair(line('M-32 0H-202M-51 6H-167',brass,1.7)+star(-213,0,8,foil))+jewel(),.83)
}

function heading(book) {
  return wordmark(book.title,500,176,846)+
    `<g stroke="${cream}" stroke-width="13">`+
      type(book.author.toUpperCase(),500,299,516,48,'caps',cream,94)+'</g>'+
    both(line('M102 298H197M118 306H184',brass,2.3)+at(212,298,jewel(),.52))
}

function spine(book) {
  const band=box(0,-8,250,16,ink)+box(0,-2,250,4,foil)+
    line('M0 -8H250M0 8H250',brass,2.2)+
    repeat(9,i=>at(13+i*28,0,path('M-7 0L0 -5L7 0L0 5Z',gold,deep,1)))
  const shoulder=both(line('M30 28V1418M45 28V1418',brass,1.85)+
    repeat(52,i=>at(37,51+i*26,i%4===0?star(0,0,8,cream):circle(0,0,2,brass))),250)
  const top=ring(70,brass,2.7)+circle(0,0,62,'url(#moon)',light,1.8)+at(0,2,peter(),.59,-22)
  const foot=pair(at(-12,12,leaf(),.82,-54)+at(-20,20,leaf(),.55,-100))+at(0,5,acorn(),1.28)
  return shoulder+[30,198,884,1271,1419].map(y=>at(0,y,band)).join('')+
    at(125,114,top)+at(125,1346,foot)+
    at(125,0,wordmark(book.title,541,0,624)+
      type(book.author.toUpperCase(),1076,0,350,41,'bold',cream,53),1,90)
}

export function peterPanJacket(id,book) {
  return jacket({
    id,book,extra:inks,frame:frame(),cover:heading(book)+nursery(),spine:spine(book),
    back:address()+brig(),stamp:'',drawing:frontispiece(),ink:gold,trim:cream,
  })
}
