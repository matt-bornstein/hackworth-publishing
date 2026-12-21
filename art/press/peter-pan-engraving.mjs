// The same few punches recur in the cloth, in the window fittings and on
// the spine. In particular these are the veined leaves found at the foot
// of the window (I), not the leaves of an English tree.
import {
  around, at, both, circle, fade, gold, line, oval, path, repeat, star,
} from './woodcut.mjs'

export const ink='#040f20', deep='#071d34', blue='#153f5a', teal='#347184', mist='#92bbb6'
export const bronze='#97552c', brass='#ce9049', foil='#f2c773', cream='#ffedb9', light='#fff9db'
export const gilt='url(#gilt)'
export const pair = body=>both(body,0)
export const f = n=>Math.round(n*10)/10

// Two bounding sweeps, tip to tip. Interpolating the handles makes the
// graver follow the turn of the surface, e.g. along a belly of canvas.
export function hatch(n,a,b,color,w=1) {
  return line(repeat(n,i=>{
    const p=a.map((v,j)=>f(v+(b[j]-v)*i/(n-1)))
    return `M${p[0]} ${p[1]}${p.length===6?'Q':'C'}${p.slice(2).join(' ')}`
  }),color,w)
}

export function thread(d,w=4) {
  return line(d,ink,w+3)+line(d,gilt,w)+line(d,cream,w*.29)
}

export function jewel() {
  return around(4,path('M0 -5L-12 -18L-5 -2Z',foil,ink,.9))+
    around(4,path('M0 -30Q2 -5 7 -4L0 2L-7 -4Q-2 -5 0 -30Z',gold,deep,.75)+
      path('M0 -28V-4H-5Z',light))+
    circle(0,0,5.5,deep,cream,1.4)+circle(0,0,2.5,light)
}

export function leaf() {
  const edge='M0 0Q-22 -12 -25 -32L-18 -30Q-31 -39 -26 -57L-20 -51Q-20 -72 0 -91'
  const ribs='M-1 -12Q-9 -14 -21 -27M-1 -21Q-13 -24 -24 -44M-2 -34Q-11 -38 -23 -51M-2 -48Q-9 -52 -16 -65M-2 -59L-10 -73'
  return path('M0 0Q-32 -20 -27 -51Q-22 -75 0 -91Q22 -75 27 -51Q32 -20 0 0Z',deep)+
    pair(path(edge,gilt,ink,2)+
      path('M0 -3Q-15 -23 -20 -48Q-21 -61 0 -87Z',blue)+
      line(ribs,ink,2.8)+line(ribs,foil,1.4)+
      line('M-9 -14L-8 -18M-15 -19L-14 -24M-10 -28L-10 -35M-15 -32L-16 -39M-6 -38L-6 -46M-12 -42L-13 -53M-9 -55V-63',mist,1.25)+
      line('M-24 -29Q-20 -18 -9 -10M-25 -53Q-25 -40 -20 -35M-17 -60Q-13 -73 -3 -83',cream,1.85))+
    path('M0 -87Q-3 -33 -1 6H2L0 -87Z',foil)+line('M0 -67V1',cream,1)
}

// The two "kisses" (III). Cut the cup of the button in overlapping scales
// and the tailor's guard with a staggered grid of punched dimples.
export function acorn() {
  return oval(0,-30,5,7,ink,foil,2.4)+
    path('M-22 -8C-22 22 -7 23 0 34C7 23 22 22 22 -8Z',gilt,ink,2.5)+
    path('M-18 -3Q-17 14 -5 22Q-12 8 -11 -3Z',cream)+
    hatch(6,[6,-3,7,13,2,25],[19,-3,19,10,7,20],bronze,1.25)+
    path('M-25 -8Q-24 -25 0 -28Q24 -25 25 -8Q1 1 -25 -8Z',bronze,ink,2)+
    repeat(3,i=>repeat(4+i,j=>{
      const u=(j-(3+i)/2)*7
      return at(u,-24+i*6+u*u*.016,
        path('M-4 1Q0 -7 4 1L0 5Z',i===2?gold:brass,ink,1)+circle(-.8,0,1,cream))
    }))+
    line('M-24 -7Q0 1 24 -7',foil,2.6)+star(-11,4,6,light)
}

export function thimble() {
  return path('M-26 21L-19 -20C-18 -34 18 -34 19 -20L26 21Q0 32 -26 21Z',gilt,ink,3)+
    oval(0,-24,18,5,gold,bronze,1.6)+
    repeat(6,i=>repeat(7,j=>{
      const x=(j-3+i%2*.5)*(5.1+i*.21)
      return at(f(x),f(-18+i*4.8-x*x*.008),
        oval(0,0,1.95,1.75,bronze)+line('M-1 1.6Q0 2.7 1 1.6',cream,.92))
    }))+
    fade(.8,line('M-12 -22L-16 11',light,2.6))+
    path('M-24 10Q0 17 24 10L26 21Q0 32 -26 21Z',deep,foil,1.7)+
    repeat(9,i=>at((i-4)*5.3,20-(i-4)**2*.222,star(0,0,4,cream)))+
    oval(0,23,26,4,ink,brass,1.5)
}
