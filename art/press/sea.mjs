import {
  at, around, both, box, circle, clip, fade, gold, gradient, jacket, line, oval, path, random,
  repeat, ribbon, ring, rules, star, type,
} from './woodcut.mjs'

const ink='#072932', dim='#0a494e', sea='#076064', tide='#5ab7a4', foam='#acf3cd', brass='#f3bd65', light='#ffedb8'
const shell='#d66744', flesh='#ff9971'

function compass(){
  const ray=path('M0 -85L15 2H-14Z',gold,ink,1.7)+path('M0 -85V-4L-14 0Z',brass)
  return ring(69,brass,4)+ring(59,light)+around(40,line('M0 -56V-64',light,2.45))+
    around(4,at(0,0,ray,.755,45))+around(4,ray)+circle(0,0,12,foam,ink,3)
}

function boat(){
  return path('M-343 14L-285 -7Q-17 -76 183 -38L336 9Q106 94 -168 46Z',ink,light,4)+
    path('M-316 15Q-83 -28 199 -13L315 10L28 21Z',brass)+
    path('M-131 -35L-112 -82L-41 -81L-31 -49ZM61 -43L79 -76H129L136 -42Z',ink,brass,3)+
    line('M-110 -65H-59M90 -61H119M133 -43L160 -57L188 -38M-20 -58V-101',light,4)+
    line('M-271 30H208M-230 40H147M-188 50H106',tide,1.8)+
    repeat(21,i=>circle(-187+i*19,4,5.4,ink,light,1.4))+
    oval(0,6,49,29,ink,brass,5)+oval(0,6,39,19,foam,sea,3)+
    repeat(6,i=>line(`M${-26+i*9} -7l9 24`,light,2.2))+
    path('M238 -17L206 -97L252 -89L272 -12L272 37L223 68L232 14Z',ink,brass,2)+
    at(338,9,around(3,oval(0,-18,9,24,brass,ink,2)))
}

// Two linked Bézier curves form the taper, followed by a double row
// of engraved suckers placed on the same spiral.
function arm(){
  const outer='M-97 220C-38 169 -57 38 -95 -52C-137 -157 -85 -222 6 -211C97 -200 109 -85 54 -61C-3 -34 -41 -83 -12 -114C-24 -70 39 -58 57 -117C73 -171 -16 -214 -57 -170C-106 -118 -19 -12 -3 56Q14 148 -8 223Z'
  return path(outer,shell,ink,5)+line('M-67 212Q-14 100 -74 -33T-57 -197Q10 -221 57 -183',flesh,7)+
    repeat(25,i=>{
      const f=i/24,t=1-f
      const x=t*t*(-18)+2*t*f*11+f*f*(-75), y=212*t-104*f
      const r=12-f*6
      return circle(x,y,r,light,ink,2)+circle(x+1,y-1,r*.5,ink)+circle(x-17,y+2,r*.53,brass,ink,1)
    })
}

function depths(){
  const rng=random(160)
  const fish=path('M-14 0L-26 -8L-24 9Z M-16 0Q0 -17 19 -1Q0 14 -16 0Z',foam)+circle(8,-2,2,ink)
  const bed=box(-439,-402,878,809,'url(#abyss)')+
    fade(.24,repeat(27,i=>path(`M${-270+i*27} -400l-239 651 43 -51 211 -600Z`,i%4?sea:foam)))+
    repeat(340,()=>circle(rng()*826-413,rng()*811-411,rng()*2.9+.6,'none',foam,1.04))+
    repeat(43,i=>at(239-rng()*488,-183+rng()*94+27*Math.sin(i*.3),fish,.22+.84*rng(),165))+
    path('M-323 -52L-501 -283L-461 7Z','#a7c683')
  return bed+at(0,28,boat(),1.06,12)+
    at(-318,250,arm(),.936,-27)+at(255,261,arm(),.95,39)+at(59,409,arm(),.9,12)+
    at(-79,373,path('M-109 101C-125 -122 -7 -176 69 -164Q152 -152 203 -31L191 88Z',shell,ink,7)+
      oval(24,-79,59,37,light,ink,5)+oval(24,-79,17,33,ink)+circle(11,-94,9,'white')+
      line('M-34 -109Q31 -180 91 -103',brass,4))
}

function weed(){
  return line('M0 0Q-37 -75 -6 -191',brass,2)+repeat(9,i=>at(-12+9*Math.cos(i*.45),-18*i,
    path('M0 0Q-30 0 -42 -24Q-7 -21 0 0Z',i%3?brass:foam,ink,1.4),.9,i%2?84:4))
}

export function seaJacket(id,book) {
  const extra=gradient('abyss',[tide,sea,dim,ink,'#021325'],90)
  const frame=rules(brass,4,28)+rules(brass,1.9,39)+both(
    at(89,85,compass(),.481)+at(89,1365,compass(),.481)+
    repeat(6,i=>at(87,352+i*192,weed(),.91)))
  const scene=depths()
  const frameGlass=at(500,823,ring(353,brass,41)+ring(379,light,3)+
    ring(329,ink,9)+around(48,i=>at(0,-353,circle(0,0,7.7,dim)+
      line('M-4 -4L4 4',i%2?light:tide,2.7),1,19*i))+
    clip('glass',circle(0,0,325,'white'),scene)+ring(320,light,2))
  const cover=frameGlass+type('TWENTY THOUSAND',500,141,686,52,'bold',light,61)+
    type('LEAGUES',500,262,697,126,'bold',gold,34)+
    type('UNDER THE SEA',500,391,528,45,'caps',light,102)+
    both(line('M149 389H194 M237 1238H424',brass,3)+star(210,390,12,brass))+
    at(500,1228,compass(),.51)+type('JULES VERNE',500,1329,635,67,'caps',gold,122)
  const stamp=compass()
  const spine=ribbon({lines:['TWENTY THOUSAND','LEAGUES UNDER THE SEA'],face:'bold',size:46,
    author:'JULES VERNE',top:stamp,foot:at(0,0,boat(),.32,-18),
    trim:light,ink:gold,details:both(repeat(6,i=>at(36,369+i*169,weed(),.831)),250)})
  const drawing=at(460,330,clip('window',oval(0,0,422,303,'white'),scene)+oval(0,0,428,309,'none',brass,4))
  const back=fade(.39,at(500,694,around(10,at(0,-338,weed(),.82,142))))+at(500,1001,boat(),.68)
  return jacket({id,book,extra,frame,stamp,spine,cover,back,drawing,trim:light,ink:gold})
}
