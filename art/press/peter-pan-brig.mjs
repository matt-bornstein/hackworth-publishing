// The reverse is a view out to sea instead of a second view of London.
// XIV names the rig (a brig), the low hull and the one green light.
import {
  around, at, box, circle, clip, fade, gold, group, line, oval, path, random,
  repeat, ring, star, stars, type,
} from './woodcut.mjs'
import {
  acorn, blue, brass, bronze, cream, deep, f, foil, gilt, hatch, ink, jewel,
  leaf, light, mist, pair, teal, thread,
} from './peter-pan-engraving.mjs'

function canvas(x,y,w,h) {
  const belly='M-54 0Q-69 32 -68 77Q-6 55 69 68Q43 26 50 -7Z'
  const seams=hatch(8,[-46,0,-58,33,-55,71],[42,-5,33,32,58,66],bronze,1.4)
  const folds=hatch(9,[-52,3,-22,15,48,-4],[-61,30,-25,26,46,9],cream,1.35)+
    hatch(9,[-67,76,-23,57,65,67],[-66,61,-10,37,57,49],bronze,1.27)+
    hatch(9,[20,0,19,38,43,65],[45,-5,38,24,64,64],bronze,1.45)
  return group(path(belly,'url(#canvas)',ink,3.4)+seams+folds+
    path('M-62 66Q-45 46 20 49Q-45 48 -62 66M31 -2Q34 42 45 51Q37 28 31 -2',light)+
    line('M-63 1L62 -8',ink,5.7)+line('M-62 -1L61 -10M-60 73Q-12 54 66 65',foil,1.65)+
    repeat(12,i=>line(`M${i*9-52} ${f(-1-i*.62)}l2 5`,deep,1.45)),
  `translate(${x} ${y}) scale(${w/120} ${h/74})`)
}

function shrouds() {
  return hatch(7,[0,-10,-21,35,-41,102],[3,-10,7,42,14,102],ink,1.8)+
    repeat(16,i=>{
      const t=(i+1)/16
      return line(`M${f(-41*t)} ${f(-8+t*108)}l${f(52*t+2)} ${f(-4*t)}`,deep,1.85)
    })+
    line('M0 -10L-41 102M2 -10L14 102',brass,1.3)
}

function flag() {
  return path('M0 0C-21 18 -48 -1 -83 13L-68 26L-90 46C-43 26 -30 53 0 32Z',ink,foil,1.5)+
    line('M-33 36L-61 13M-32 14L-62 36',cream,3)+
    oval(-47,21,10,9,cream,ink,1.3)+box(-51,26,9,6,cream)+
    circle(-51,21,2.5,ink)+circle(-43,21,2.5,ink)+
    line('M-71 16L-64 14M-26 15Q-14 18 -4 11M-20 33L-12 31',blue,1.7)
}

function rigging() {
  const stays='M-227 33L-82 -211L118 52M-82 -211L66 -182L277 -18L126 72L-84 -179M-82 -147L-211 50M-81 -140L71 -101L213 48M-81 -140L124 -64L204 52M-125 -153L-168 49M-134 -90L-169 37M-12 -96L5 77M53 -170L278 -18'
  const gaff=path('M-143 -85L-203 -59Q-200 -16 -225 10Q-193 -5 -150 18Z',brass,deep,3)+
    hatch(11,[-197,-56,-186,-30,-210,1],[-153,-77,-169,-42,-159,11],bronze,1.4)+
    line('M-213 -54L-132 -90M-220 7Q-179 -5 -156 14',foil,2)
  const jibs=path('M88 -154Q130 -52 248 -21L219 -20L88 -103ZM139 -60Q175 -8 253 -16L201 19L153 19Z',gilt,ink,2.8)+
    hatch(10,[92,-143,130,-57,235,-24],[94,-111,137,-51,202,-25],bronze,1.24)+
    hatch(10,[144,-50,179,-5,243,-13],[155,13,162,15,198,14],bronze,1.3)+
    line('M96 -136Q154 -39 244 -23M148 -50Q169 -11 229 -15',cream,2)
  return line(stays,deep,2.5)+line(stays,brass,1.03)+gaff+jibs+
    line('M-57 58L-84 -220M86 55L65 -192M177 22L283 -22',ink,7)+
    line('M-60 55L-85 -220M83 55L63 -192M177 20L283 -24',foil,1.8)+
    at(-84,-217,flag())+circle(64,-194,5,gold)+
    canvas(-82,-193,76,44)+canvas(-77,-149,112,58)+canvas(-69,-85,142,91)+
    canvas(66,-164,58,38)+canvas(70,-124,97,49)+canvas(76,-68,116,77)+
    at(-65,-45,shrouds())+at(80,-43,shrouds(),1.04)+
    line('M-129 8L-168 70M12 -2L29 80M139 -2L176 44M-121 -89L-153 -6',cream,1.4)
}

function hull() {
  const plank='M-225 24Q-103 80 220 23L194 61Q153 121 -134 116L-187 95Z'
  return path(plank,ink,foil,3.4)+
    hatch(9,[-182,85,-62,120,190,67],[-159,100,-66,134,169,86],blue,1.65)+
    line('M-199 62Q-85 105 207 44M-192 71Q-84 117 202 52',brass,2.3)+
    line('M-217 31Q-87 88 214 27',cream,2.75)+
    repeat(17,i=>{
      const x=-143+20*i, y=70-x*.052-x*x*.00065
      return at(x,f(y),circle(0,0,4.7,blue,brass,1.4)+circle(-.6,0,2.9,i%3?ink:cream))
    })+
    path('M-231 -1L-161 13L-147 62L-210 49Z',deep,brass,2.8)+
    repeat(5,i=>at(-221+12*i,12+i*2.4,box(0,0,7,20,foil)+line('M3 0V20M0 7H7',ink,1.5)))+
    line('M-223 37L-145 54M-222 4L-157 19M-226 -25V4',cream,2.4)+
    path('M157 27L245 1L221 28L165 41Z',deep,brass,2)+
    line('M166 28Q212 19 235 6M190 33L198 24',cream,2.4)+
    at(-226,-25,circle(0,0,32,'url(#lantern)')+circle(0,0,7,'#53d79c',ink,1)+
      line('M-6 -8H6M-6 8H6',deep,2)+star(0,0,11,light))
}

function water() {
  const rng=random(16)
  const glints=repeat(5,j=>line(repeat(177,()=>{
    const v=rng()
    return `M${f(rng()*580-299)} ${f(75+v*227)}q${f(6+v*8)} ${f(rng()*4)} ${f(5+rng()*v*48)} ${f(rng()*4-2)}`
  }),[deep,teal,mist,blue,ink][j],1.7))
  const breaker=path('M-293 115Q-201 41 -100 124C-33 169 51 52 179 79Q134 77 127 102Q159 80 208 109Q247 121 283 80V144Q207 151 129 129Q29 166 -72 158Q-144 88 -221 150Z',deep)+
    hatch(13,[-103,124,-4,188,76,53,167,80],[-94,153,26,191,92,92,124,99],teal,1.27)+
    hatch(11,[-269,99,-182,42,-76,146],[-236,114,-156,86,-105,139],teal,1.3)+
    line('M-287 112Q-199 43 -97 126C-25 166 53 54 171 79Q141 81 127 100Q158 78 201 107Q243 125 267 100',mist,2.64)+
    line('M-215 85Q-179 70 -147 96M-197 85Q-152 80 -125 114M117 79Q168 62 191 87M90 89Q150 68 139 81M86 105Q108 90 123 90',cream,1.5)+
    repeat(109,()=>{
      const x=rng()*72
      return circle(f((rng()>.53?-1:1)*(125+x)),f(75+24*rng()-10*Math.sin(x*.12)),f(.6+1.2*rng()),mist)
    })
  return box(-300,68,600,235,deep)+glints+hull()+breaker+
    fade(.84,line(repeat(117,()=>`M${f(rng()*207-118)} ${f(143+rng()*149)}l${f(1+rng()*25)} -2`),foil,1.5))
}

function engraving() {
  const sky=box(-300,-300,600,600,'url(#offing)')+
    fade(.35,hatch(120,[-300,-253,0,-288,300,-253],[-300,112,0,41,300,112],ink,1.26))+
    stars(117,-300,-295,600,325,cream,16)+
    at(125,-191,jewel(),1.2,13)+at(-197,-124,jewel(),.6,-19)+
    path('M-300 45Q-221 -11 -151 27L-69 24L31 -15L70 1L168 -42L236 27L310 10V88H-300Z',blue)
  return clip('sea',circle(0,0,295,light),sky+rigging()+water())
}

export function brig() {
  const bezel=ring(296,ink,13)+ring(298,foil,6)+ring(305,brass,1.7)+ring(321,gilt,4)+
    around(144,i=>i%9?at(0,-313,oval(0,0,1.6,4,foil),1,33):star(0,-313,9,light))+
    ring(331,brass,2.4)+pair(
      repeat(8,i=>at(0,0,at(-330,0,leaf(),i%2?.66:.85,-26),1,-56+17*i))+
      thread('M-7 -333C-78 -324 -94 -400 -128 -363C-146 -341 -101 -336 -111 -357',3.7)+
      at(-18,-333,leaf(),.77,-72)+at(-7,331,leaf(),1.05,-109)+
      at(-79,325,leaf(),.86,-123))+
    at(0,-333,jewel(),1.45)+at(0,338,acorn(),1.49)
  return at(500,739,engraving()+bezel)
}

export function address() {
  // The exact address he gives at the start of IV, and no star added to it.
  return type('“Second to the right,',500,161,501,42,'roman',cream,29)+
    type('and straight on till morning.”',500,240,730,43,'roman',cream,29)+
    at(500,323,pair(line('M-36 0H-237M-42 6H-194',brass,1.7)+star(-247,0,9,foil))+jewel(),.84)+
    at(500,1300,pair(line('M-74 0H-158',brass,2)+star(-168,0,10,foil)))
}
