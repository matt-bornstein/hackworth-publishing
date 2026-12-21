import { CircleGeometry, MeshStandardMaterial, type Group } from 'three'
import { pi, radial, signs, tau, type P } from '../../../furniture/workshop'
import { canvasMap, material, mesh, plane, random } from '../../../world/workshop'

type Brush = CanvasRenderingContext2D
const { sin, cos } = Math

export function pigments(name: string, width: number, height: number, paint: (g: Brush) => void) {
  return material(`Scuola · ${name}`, () => {
    const map = canvasMap(width, height, paint)
    map.name = name
    return new MeshStandardMaterial({ name:`stucco · ${name}`, map, bumpMap:map, bumpScale:.0016, roughness:.71 })
  })
}

function wash(g: Brush, x: number, y: number, a: number, b: number, color: string) {
  g.fillStyle = color
  g.beginPath()
  g.ellipse(x,y,a,b,0,0,tau)
  g.fill()
}

function ground(g: Brush, w: number, h: number, sky: string, horizon: string) {
  const field = g.createLinearGradient(0,0,0,h)
  field.addColorStop(0,sky)
  field.addColorStop(.74,horizon)
  field.addColorStop(1,'#b68d66')
  g.fillStyle = field
  g.fillRect(0,0,w,h)
  const rng = random(885)
  // Body colour, then a broken, finer edge of lead white on the sunward side.
  for (let i = 0; i < 21; ++i) {
    const x = w*rng(), y = h*rng()*.8, r = (1-y/h)*w*(.014+.057*rng())
    for (let j = 0; j < 105; ++j) {
      const t = (rng()-.5)*6, b = Math.exp(-.28*t*t)
      const u=x+t*r, v=y+.12*t*r-r*(b+rng()*.54)
      wash(g,u,v,r*(.64+rng()),r*(.21+b*rng()*.64),j<39?'#66524f10':'#f9edd517')
      wash(g,u,v-r*.41,r*(.33+rng()),r*.042,'#ffefcb14')
    }
  }
}

function age(g: Brush, w: number, h: number, seed: number) {
  const rng = random(seed)
  for (let j = 0; j < 11800; ++j) {
    g.fillStyle = j%3 ? '#2d171116' : '#fff3bb21'
    g.fillRect(w*rng(),h*rng(),rng()*6+.8,1+rng()*1.4)
  }
  for (let j = 0; j < 85; ++j) {
    let x = w*rng(), y = h*rng()
    const a = tau*rng(), b = 13*rng()+3
    g.beginPath()
    g.moveTo(x,y)
    for (let k = 0; k < b; ++k) {
      const dir = a + (rng()-.5)*1.66, step = 19*rng()+1
      x += step*sin(dir); y += step*cos(dir)
      g.lineTo(x,y)
      if (rng()<.14) wash(g,x,y,.5+rng()*3.8,.6+rng()*1.3,'#d2be94be')
    }
    g.lineWidth = .36 + .9*rng()
    g.strokeStyle = '#4c352871'
    g.stroke()
  }
}

// Quadratura in steep perspective. The painted loggia rushes inwards as
// the real plaster cove turns horizontal; swifts escape the last parapet.
function quadratura(g: Brush) {
  ground(g,1536,1536,'#568799','#ffe9be')
  const rng = random(186)
  g.save()
  g.translate(768,768)
  for (const [r,width,color] of [
    [699,154,'#694737'],[663,61,'#b98455'],[628,19,'#49312a'],[615,9,'#ffd794'],
    [536,29,'#805844'],[516,12,'#deaa6b'],[511,3,'#ffedc6'],
  ] as const) {
    g.beginPath(); g.arc(0,0,r,0,tau)
    g.lineWidth=width; g.strokeStyle=color; g.stroke()
  }
  radial(108,a=>{
    g.save()
    g.rotate(a)
    for (const [h,r] of [[614,5],[601,10],[586,8],[572,4],[565,6],[553,5]]) {
      wash(g,0,h,r,14,'#78523c')
      wash(g,2,h,r*.63,13,'#f0ce91')
    }
    g.restore()
  })
  radial(12,(a,j)=>{
    g.save()
    g.rotate(a)
    const lit = j<4 || j===11
    for (const k of signs) {
      g.beginPath()
      g.moveTo(k*17,401);g.lineTo(k*33,736);g.lineTo(0,736);g.lineTo(0,401);g.closePath()
      g.fillStyle = lit === (k>0) ? '#edd0a0' : '#8b5c43'
      g.fill()
      for(let i=1;i<=4;i++) {
        g.beginPath()
        g.moveTo(k*3.2*i,408); g.lineTo(k*6.5*i,723)
        g.lineWidth=3.1; g.strokeStyle='#4e302884';g.stroke()
      }
      for(let i=0;i<8;i++) {
        const b = .7+i*.25
        wash(g,k*(13+24*cos(b)),413-29*sin(b),10,16,i%2?'#c89a5a':'#6e4736')
        wash(g,k*(16+24*cos(b)),412-29*sin(b),4,12,'#e3b66f')
      }
    }
    for(const [h,r] of [[376,76],[385,66],[408,49],[626,61],[636,92],[707,129]]) {
      g.fillStyle='#52382c';g.fillRect(-r/2,h,r,12)
      g.fillStyle=lit?'#ffdf9f':'#c58a55';g.fillRect(-r/2,h+6,r,6)
    }
    g.beginPath();g.moveTo(30,700);g.bezierCurveTo(67,547,275,532,329,594)
    g.strokeStyle='#67412a';g.lineWidth=36;g.stroke()
    g.strokeStyle='#e3b276';g.lineWidth=17;g.stroke()
    g.strokeStyle='#f7d794';g.lineWidth=4;g.stroke()
    for(let i=0;i<25;i++) {
      const x=37+9.66*i, y=399+132*sin(i*pi/24)-i*.85
      wash(g,x,y,14,8,'#71602e')
      wash(g,x+3,y-6,11,5,'#aba257')
      if (i%3===1) wash(g,x,y+7,7,9,'#9e452c')
    }
    g.restore()
  })
  for(let j=0;j<16;j++) {
    g.save()
    g.translate((rng()-.5)*440, (rng()-.5)*550)
    g.rotate(rng()*1.8-1)
    const s = .3+rng()*.6
    g.scale(s,s); g.fillStyle='#403a34'
    g.beginPath();g.moveTo(-53,-12);g.quadraticCurveTo(-16,-12,0,5)
    g.quadraticCurveTo(20,-16,52,-18);g.quadraticCurveTo(23,-10,0,17)
    g.quadraticCurveTo(-29,-8,-53,-12);g.fill()
    g.restore()
  }
  g.restore()
  age(g,1536,1536,771)
}

export function lanternSky(g: Group, height: number, a: number, b: number) {
  const fresco = pigments('Swifts above an imaginary loggia',1536,1536,quadratura)
  const dome = mesh(g,new CircleGeometry(1,128),fresco,0,height,0)
  dome.name = 'Quadratura · swifts above an imaginary loggia'
  dome.rotation.x = pi/2
  dome.scale.set(a,b,1)
}

function lagoon(g: Brush, evening: boolean) {
  const rng = random(evening ? 191 : 571)
  ground(g,1280,832,evening?'#594858':'#37515d',evening?'#d17e47':'#ffdfaa')
  const sun = evening ? 588 : 891
  wash(g,sun,449,49,49,'#ffe7ab')
  for(let i=0; i<4; ++i) {
    const baseline = 470+42*i
    let x = -12
    while(x<1280) {
      const w=14+36*rng(),h=(w+53*rng())*(1+i*.12),y=baseline-h
      if(i>1 && x>185+44*(i-2) && x<958-42*i) { x+=w; continue }
      if (rng()<.114) {
        const a=y-40-rng()*143
        g.fillStyle=i>0?'#694634':'#9e775d';g.fillRect(x,a,22,baseline-a)
        g.fillStyle='#302e29';g.fillRect(x+3,a+4,15,24)
        g.beginPath();g.moveTo(x-3,a);g.lineTo(x+11,a-62);g.lineTo(x+25,a);g.fill()
        g.fillStyle='#e3bf83';g.fillRect(x+19,a,4,baseline-a)
      }
      g.fillStyle=['#ae886a','#8b674f','#6e5240','#3d3631'][i]
      g.fillRect(x,y,w,h)
      g.fillStyle=evening?'#b86c3b':'#d3ad75';g.fillRect(x,y+2,w*rng()*.44,h-4)
      g.fillStyle='#503529';g.fillRect(x-2,y-5,w+5,6)
      for(let u=x+4;u<x+w-4;u+=9) for(let v=y+4;v<baseline-9;v+=15) {
        g.fillStyle=evening && rng()<.21?'#f1bb5c':'#342d28'
        g.fillRect(u,v,4,8)
      }
      x+=w
    }
  }
  const lake=g.createLinearGradient(0,523,0,832)
  lake.addColorStop(0,evening?'#ad6c4b':'#8f9076');lake.addColorStop(1,'#253437')
  g.fillStyle=lake;g.fillRect(0,524,1280,308)
  for(let j=0;j<4700;j++) {
    const x=rng()*1280,y=524+rng()*310
    g.fillStyle=Math.abs(x-sun)<50+rng()*125?'#ffd77f92':j%2?'#292b2792':'#c1a67060'
    g.fillRect(x,y,1+39*rng(),1+3*rng())
  }
  for (const [x,y,s] of [[281,585,.58],[441,561,.37],[936,628,.83],[617,746,1.07]]) {
    g.save()
    g.translate(x,y);g.scale(s,s)
    g.fillStyle='#241f1c';g.beginPath();g.moveTo(-205,-34);g.quadraticCurveTo(-74,-3,168,-35)
    g.quadraticCurveTo(143,-2,92,0);g.lineTo(-143,0);g.fill()
    g.fillRect(0,-395,7,375)
    g.beginPath();g.moveTo(-164,-61);g.lineTo(-2,-362);g.quadraticCurveTo(-43,-166,-13,-90)
    g.fillStyle='#c1854e';g.fill()
    g.beginPath();g.moveTo(16,-338);g.quadraticCurveTo(42,-215,164,-65)
    g.lineTo(16,-93);g.fillStyle=evening?'#dba56a':'#e9d3a1';g.fill()
    for(const k of signs) {
      g.beginPath();g.moveTo(2,-380);g.lineTo(k*166,-34)
      g.strokeStyle='#38281e';g.lineWidth=2;g.stroke()
    }
    g.restore()
  }
  age(g,1280,832,240)
}

export function canvas(g: Group, w: number, h: number, at: P, evening = false) {
  const painting = pigments(evening?'Vespers':'The outer lagoon',1280,832,c=>lagoon(c,evening))
  const panel = plane(g,painting,w,h,...at)
  panel.name = `Veduta · ${painting.name}`
  return panel
}
