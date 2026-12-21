import {
  at, circle, clip, fade, line, path, random, repeat, ring, star, stars,
} from './woodcut.mjs'
import {
  blue, brass, bronze, cream, f, foil, hatch, ink, jewel, light, mist, teal,
} from './peter-pan-engraving.mjs'

// Four separate scissor cuts, in the order they leave the nursery (III).
// Little reflected lights in the folds, but keep the gesture legible in
// silhouette. The younger Darlings have not yet learnt to stop kicking.
export function peter(shade=ink) {
  const legs=path('M-12 -10Q-31 -16 -42 -12Q-48 -28 -56 -34L-59 -42Q-60 -45 -67 -42L-78 -42Q-81 -37 -66 -34Q-60 -25 -57 -8Q-56 1 -45 4L-17 9ZM-12 5Q-29 10 -40 19Q-58 16 -73 22L-83 20Q-94 16 -94 22L-87 26L-80 33Q-77 35 -72 30Q-62 28 -40 32Q-33 33 -28 30L0 17Z',shade)
  const arms=path('M26 -8C15 -16 -1 -22 -6 -31L-13 -53L-12 -63Q-13 -66 -16 -60L-18 -68Q-21 -71 -21 -64Q-27 -72 -25 -62L-29 -64L-27 -57L-21 -51L-17 -27L-2 -3L22 9ZM23 2Q33 0 48 4Q65 3 81 -3L91 -10Q97 -12 93 -7L103 -10Q106 -7 98 -5Q103 -5 102 -3L93 1Q86 1 81 4L55 15Q38 19 22 16Z',shade)
  const head=path('M30 -7L35 -13Q29 -14 26 -21L31 -20Q25 -22 23 -31Q31 -27 34 -30L26 -37Q37 -34 43 -40L41 -35Q49 -42 61 -36L56 -34Q65 -34 67 -25L62 -27Q66 -21 64 -20L68 -15L64 -13L64 -10L61 -9Q59 -4 55 -5L47 -7L43 7L32 8Z',shade)+
    line('M35 -29Q47 -34 53 -32M40 -22Q43 -27 48 -27M56 -21L60 -22',blue,1.8)
  const leaves=path('M29 -11Q17 -17 7 -15L10 -12Q-2 -18 -18 -16L-12 -11L-31 -10L-28 -6L-41 3L-32 5L-40 16L-30 14L-34 26L-17 19L-16 24L0 17L14 19L12 15L32 16Q40 3 29 -11Z',shade)+
    path('M-30 10L-10 -3L-18 8L-9 5L-17 16L-11 6L-23 10L-15 2ZM-4 -10Q11 -8 21 3Q8 -4 -4 -10M21 6Q26 -4 23 -11Q30 1 21 6',blue)+
    line('M-24 -7Q-16 -6 -9 -10M-10 15Q4 6 3 -5M-1 15L7 8L13 10M-50 26Q-43 25 -37 28',teal,1.35)
  return legs+arms+head+leaves
}

function john() {
  const hat=path('M5 -38Q0 -41 7 -43L17 -44L11 -71Q32 -77 52 -73L49 -44L61 -43Q66 -40 58 -38Q38 -36 5 -38Z',ink)+
    line('M18 -47Q31 -49 48 -47M17 -67Q24 -70 31 -69',teal,1.8)
  const boy=path('M14 -37Q18 -22 25 -19L19 -9L38 -2L39 -14Q48 -12 47 -19L49 -22L54 -25L49 -31L50 -41Z M13 -12Q2 -14 -10 -27L4 -40L6 -49L12 -51L16 -47L13 -39L9 -38L-1 -24L20 -18ZM28 0L56 14L81 12L90 7L99 7L96 10Q107 10 101 14L91 18L80 18L51 25L26 15Z',ink)+
    path('M-43 -6L-65 -5Q-69 -20 -76 -21L-83 -18L-92 -21Q-98 -20 -91 -15L-79 -6L-72 6L-39 13ZM-34 9L-46 30Q-70 29 -79 36L-89 32Q-94 33 -90 38L-81 47L-68 44Q-53 43 -40 45Q-30 44 -21 24Z',ink)
  const shirt=path('M20 -22Q14 -21 5 -15Q-20 -22 -56 -14Q-67 -13 -64 -2L-60 2Q-68 8 -56 18Q-57 25 -50 26Q-46 32 -41 32L-31 39Q-27 36 -25 32L8 17L35 22L42 3L34 -5L21 -8Z',ink)+
    path('M-57 -6Q-34 -10 -17 -1Q-48 -8 -57 -6M-54 3Q-32 1 -16 8Q-46 4 -54 3M-49 17Q-39 20 -16 16L-35 21Z',blue)+
    line('M-30 28L-16 20M22 -10L30 -5L26 2M37 14L35 18L26 16',teal,1.5)
  return boy+shirt+hat
}

function michael() {
  return path('M-15 -14Q-26 -18 -41 -10L-51 -7L-59 -10L-58 -6L-69 -6Q-72 -4 -66 -3L-68 0L-60 3L-51 1L-27 -1L-12 4ZM13 -16L38 -38L44 -58L43 -67Q44 -72 47 -66L51 -77Q54 -80 54 -71L60 -74Q61 -70 52 -60L48 -36L23 -7Z',ink)+
    path('M-17 22L-26 49L-40 56Q-45 60 -44 67Q-39 71 -37 65L-17 58L-6 40ZM-3 31L18 56L31 65Q38 63 32 58L25 48L11 24Z',ink)+
    path('M-10 -11L-9 -20Q-18 -21 -14 -30Q-24 -33 -17 -42Q-20 -50 -10 -51Q-12 -60 -1 -57Q5 -64 11 -58Q23 -61 23 -53Q33 -51 27 -45L24 -46L24 -39L29 -35L23 -31L22 -26L17 -23L10 -23L12 -14Z',ink)+
    path('M-6 -18Q-20 -25 -33 -17L-30 -2L-19 1Q-20 9 -40 22L-29 34L-16 32L-5 42Q17 41 30 28L26 15Q32 9 24 1L21 -9L32 -14L25 -30Q10 -22 6 -16Z',ink)+
    path('M-28 23L-11 3L-15 15L-7 14ZM-6 31Q6 18 2 0Q9 11 5 28L1 24ZM13 -4Q22 3 23 22Z',blue)+
    line('M-9 -20L2 -10L10 -19M-30 24L-24 29L-15 25M11 33L21 27',teal,1.4)
}

function nightgown() {
  const feet=path('M-71 1Q-88 0 -101 6L-112 3Q-119 -2 -126 0Q-129 5 -122 6L-105 17L-72 15ZM-62 22Q-78 27 -90 24L-104 19Q-113 17 -111 23L-99 30Q-96 39 -88 35Q-82 31 -65 36Z',ink)
  const reach=path('M39 -5Q70 -5 81 -10L112 -19L122 -29Q129 -33 123 -25L135 -28Q142 -26 129 -22L138 -21Q137 -18 127 -17L118 -13L106 -9Q91 -1 78 1L44 12Z',ink)
  const hair=path('M20 -13L29 -23Q18 -23 9 -35C-11 -61 -30 -42 -49 -56C-26 -48 -28 -65 -6 -59C6 -56 14 -43 22 -44C12 -50 7 -57 10 -66C10 -56 21 -53 29 -51Q47 -59 58 -46Q62 -42 61 -33L68 -27L64 -25L64 -21L61 -20Q62 -15 56 -14L48 -15Q43 -13 44 -5Z',ink)+
    path('M42 -46C5 -33 3 -81 -38 -62C-13 -82 4 -63 10 -62C1 -72 3 -77 6 -81C4 -62 25 -55 42 -46M32 -26C4 -15 -13 -56 -33 -39C-15 -61 9 -26 32 -26M14 -31Q-4 -28 -20 -38Q-9 -29 20 -25Z',ink)+
    line('M-14 -64Q-5 -64 4 -56M9 -49Q20 -40 29 -42M35 -45Q49 -51 53 -43',teal,1.4)
  const sleeve=path('M28 4Q35 14 31 30Q24 45 4 61L-8 65Q-13 66 -11 69L-4 68L-9 73Q-10 77 -3 73L0 77Q8 74 12 65L41 45Q52 32 53 6Z',ink)
  const gown=path('M22 -20Q42 -19 56 -7Q70 -8 73 -4Q73 9 67 14L52 10L43 24L18 15Q-12 23 -33 44Q-45 56 -65 58Q-66 52 -73 54Q-85 51 -83 41Q-93 41 -90 29L-84 17Q-101 15 -104 6Q-114 4 -110 -8Q-115 -19 -102 -21Q-111 -34 -96 -40Q-72 -29 -56 -30C-25 -33 -10 -11 22 -20Z',ink)+
    path('M-95 -31C-68 -15 -55 -31 -24 -14Q-62 -26 -95 -31M-102 -15Q-57 -1 -1 -7Q-61 1 -102 -15M-99 3Q-63 8 0 -2C-31 7 -78 12 -99 3M-81 17Q-59 19 -9 5Q-40 18 -81 17M-76 35Q-36 29 -5 8Q-55 43 -76 35M-64 49Q-41 33 -17 29Q-44 47 -64 49',blue)+
    line('M-100 -23Q-80 -15 -69 -16M-78 26Q-59 27 -46 22M-65 45Q-46 40 -35 34M8 -15Q-2 -4 7 15M35 -10Q45 -4 52 -6M50 14L41 19L31 15',teal,1.7)+
    hatch(5,[-87,-30,-79,-18,-80,-12],[-98,-26,-89,-19,-91,-13],blue,1.15)+
    line('M22 -18Q28 -8 38 -8M14 -13Q8 -4 13 6M-90 -11L-78 -10',brass,1.35)+
    circle(38,-6,2.3,foil)+
    `<g stroke-dasharray=".6 5">${line('M-97 -32Q-111 -26 -94 -17Q-115 -15 -99 -2Q-99 6 -76 12Q-89 25 -79 35Q-79 48 -64 50',teal,1.9)}</g>`
  return feet+reach+hair+sleeve+gown
}

function moon() {
  const rng=random(1911)
  const corona=repeat(208,i=>{
    const r=263+32*rng()+(i%4===0?43:0)
    return at(0,0,path(`M-1.8 -256L0 -${f(r)}L1.8 -256Z`,i%4?mist:foil),1,360*i/208)
  })
  // The seas are pools of shallow point work, not another flat wash.
  const seas=[[68,-148,77,50],[-93,-127,70,56],[50,21,59,74],[143,42,66,93],[-161,81,71,68]]
  const dots=seas.map(([x,y,w,h])=>line(repeat(440,()=>{
    const a=rng()*Math.PI*2, t=rng()*(1+.18*Math.sin(a*7))
    return `M${f(x+w*t*Math.sin(a))} ${f(y+h*t*Math.cos(a))}l.55 -.3`
  }),bronze,1.95)).join('')
  // Feather both ends of the curved shade so it recedes into the disk.
  const limb=repeat(54,i=>{
    const r=246-i*1.32
    const point=a=>`${f(r*Math.cos(a))} ${f(r*Math.sin(a))}`
    return line(`M${point(3.86-.023*i-.48*rng())}A${f(r)} ${f(r)} 0 0 0 ${point(.62+.021*i+.44*rng())}`,brass,1.15-i*.016)
  })
  return circle(0,0,358,'url(#halo)')+fade(.7,corona)+ring(256,foil,1.8)+
    circle(0,0,248,'url(#moon)',light,3.5)+
    clip('seas',circle(0,0,245,light),fade(.25,dots)+fade(.49,limb))+
    ring(241,cream,1.8)
}

// Wendy's thread runs off the sill, past a spire and into Tink's halo
// (IV). As the needlework leaves the roofs it comes unstitched into stars.
export function milkyWay() {
  const rng=random(27)
  const dust=repeat(390,i=>{
    const a=i/390*4.35-2.01, radius=272+17*Math.sin(a*3)+24*(rng()+rng()-1)
    const x=500+Math.sin(a)*radius, y=702-Math.cos(a)*radius
    return i%37===0?star(f(x),f(y),11,light):circle(f(x),f(y),f(rng()*1.4+.6),i%3?foil:light)
  })
  const loose='M292 1246C229 1200 356 1190 314 1114C258 1012 185 1069 202 979C213 923 290 998 239 1001C195 1003 196 904 231 823'
  const running='M231 823C316 657 106 609 330 471Q480 377 611 462T726 507'
  return line(loose,ink,4.7)+line(loose,foil,2.25)+
    `<g stroke-dasharray="7 7">${line(running,ink,3.75)+line(running,cream,2.1)}</g>`+
    at(231,823,jewel(),.62,-15)+
    dust+at(726,507,circle(0,0,63,'url(#spark)')+jewel(),1.16,13)
}

export function flight() {
  return stars(206,165,383,670,572,cream,14)+
    at(500,702,moon())+
    at(580,585,peter(),.94,-24)+at(397,633,john(),.93,-18)+
    at(621,718,michael(),.91,20)+at(427,792,nightgown(),1.04,-19)+
    at(288,518,jewel(),.59,10)+at(749,813,jewel(),.63,-13)
}
