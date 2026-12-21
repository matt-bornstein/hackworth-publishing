import * as T from 'three'
import type { VolumeVisit } from '../volumes/contract'
import type { Stage } from './stage'
import { canvasMap, random } from './workshop'

// The foot of the panorama is below the set, never tied to the observer.
// Two separate cylinders let distant shores slip behind nearer headlands.
const width = 3584, height = 576, horizon = 411
const { sin,cos,PI } = Math
const tau = 2*PI
type Brush = CanvasRenderingContext2D
type Point = [number,number]

function sweep(s: Stage, name: string, radius: number, draw: (brush: Brush)=>void) {
  const map = canvasMap(width,height,draw)
  map.name = name
  map.wrapS = T.RepeatWrapping
  const wall = new T.Mesh(new T.CylinderGeometry(radius,radius,114,192,1,true),
    new T.MeshBasicMaterial({ map,side:T.BackSide,fog:false,alphaTest:.18,toneMapped:false }))
  wall.name = `Horizon · ${name}`
  wall.position.y = (horizon/height-.5)*114
  s.scene.add(wall)
}

function polygon(c: Brush, tone: string, ...points: Point[]) {
  c.fillStyle = tone
  c.beginPath()
  c.moveTo(...points[0])
  for (const point of points.slice(1)) c.lineTo(...point)
  c.closePath()
  c.fill()
}

function wash(c: Brush, stops: string[], start=0, end=height) {
  const g = c.createLinearGradient(0,start,0,end)
  stops.forEach((color,i)=>g.addColorStop(i/(stops.length-1),color))
  c.fillStyle = g
  c.fillRect(0,start,width,end-start)
}

function openWater(s: Stage) {
  const night = s.late, warm = s.light==='morning' || s.light==='dusk'
  const rng = random(711)
  sweep(s,'Offing',169,c=>{
    wash(c, night ? ['#4b637a','#152537','#0d1f2e'] : warm
      ? ['#deb495','#6d8487','#274d5a'] : ['#a0bec7','#628b9b','#144558'],horizon)
    for (let i=0;i<3900;i++) {
      const x=rng()*width, wave=rng()**2
      c.fillStyle = i%3===0 ? '#efe5b744' : '#152d4129'
      c.fillRect(x,horizon+wave*167,1+(.8+wave*7)*rng()*3,.35+wave*1.14)
    }
  })
}

function ocean(s: Stage) {
  const rng = random(754)
  sweep(s,'Abyssal light',159,c=>{
    wash(c,s.late ? ['#031620','#073149','#062734','#00101d'] :
      ['#57bfbf','#19768c','#073f55','#041f31'])
    for (let i=0;i<126;i++) {
      const x=width*rng(), h=84+375*rng(), reach=58+69*rng()
      polygon(c,'#b9fff208',[x,0],[x+reach,0],[x-244,h],[x-331,h])
    }
    for(let i=0;i<2400;i++) {
      const x=width*rng(), y=height*rng()
      c.fillStyle=i%6 ? '#73ede737':'#c9ffdf70'
      c.fillRect(x,y,1+rng(),1+rng())
    }
  })
  sweep(s,'The edge of the reef',96,c=>{
    for(let x=0;x<=width;x+=2) {
      const t=tau*x/width
      const y=414-33*cos(5*t)-13*sin(21*t)-5*sin(73*t)-11*rng()
      c.fillStyle='#072d3c'
      c.fillRect(x,y,2,height-y)
      if (rng()>.64) {
        const k=x+8*sin(t*16), h=y-9-43*rng()
        polygon(c,'#204857',[x-2,y+23],[k,h],[x+3,y+22])
      }
    }
    // Shoals cluster below the shafts of light, sparser at greater depth.
    for(let j=0;j<14;j++) {
      const shoal=rng()*width, level=122+rng()*222, side=j%2?1:-1
      for(let i=0;i<24;i++) {
        const x=shoal+(rng()-.5)*203,y=level+(rng()-.5)*36+8*cos(x*.09), r=(3+rng()*5)*side
        polygon(c,'#0d3441',[x,y],[x+r*.7,y-1.6],[x+r*2,y+2.22],[x+r*2,y-2.22],[x+r*.7,y+1.6])
      }
    }
  })
}

function ridges(s: Stage, district: 'mountains'|'desert'|'forest'|'cave') {
  const rng=random(454),sand=district==='desert',wood=district==='forest',rock=district==='cave'
  const light = s.light==='dusk' || s.light==='morning'
  const sky = rock ? ['#090e19','#142333','#263640','#101422'] :
    s.late ? ['#363e5d','#263047','#202d39','#0d1e2d'] :
    wood ? ['#aab9ad','#738f81','#426656','#284c41'] :
    sand ? light ? ['#ffc286','#c47b57','#914322','#673126'] :
      ['#eec69b','#de9d64','#bb7143','#844428'] :
    ['#d9d9d5','#a5abbb','#637d92','#43565c']
  for (const far of [true,false]) {
    sweep(s,`${district} · ${far?'high ridge':'escarpment'}`,far ? 155 : 98,c=>{
      if (far && rock) wash(c,['#060815','#24394b','#47596c','#192b3e','#091525'])
      const n=far ? 7:11
      const ridge=(t:number) => {
        const undulation = .46*sin(n*t)+.27*cos((n+4)*t)+.19*sin((4*n-1)*t)
        const relief = sand ? (1.05+undulation)**1.5 :
          1.06+undulation+.13*sin(33*n*t)+.064*cos(91*t)
        return 432-relief*(far?1:.52)*(rock?125:wood?59:sand?71:134)
      }
      for (let x=0;x<=width;x++) {
        const t=tau*x/width, y=ridge(t)
        const side = ridge(t+.01)<y ? 1:0, color=sky[(far ? 0 : 2)+side]
        c.fillStyle = color
        c.fillRect(x,y,1,height)
        if (!wood && !rock) {
          c.fillStyle = sand ? '#ffd8942a' : '#c3d4dd42'
          c.fillRect(x,y,1,1+4*rng())
        }
        if (rock) {
          const tooth=112+36*cos(9*t)+31*sin(17*t)+8*rng()
          c.fillStyle=sky[far?1:0]
          c.fillRect(x,0,1,tooth)
          if (x%13===0) polygon(c,color,[x-14,tooth-43],[x+9,tooth-39],[x,tooth+rng()*81])
        }
        if (!wood || x%4) continue
        const h = 13+rng()*43
        c.fillRect(x,y-h,1.3,h+3)
        for(let j=0;j<4;j++){
          c.beginPath()
          c.arc(x+12*rng()-6,y-h+rng()*11,4+rng()*9,0,tau)
          c.fill()
        }
      }
    })
  }
}

function rooftops(s: Stage) {
  const colors = s.late ? ['#374155','#242f44','#1a2632','#111c25'] :
    ['#a7a397','#999384','#715f56','#624d43']
  const rng=random(626)
  sweep(s,'Far roofs and towers',132,c=>{
    for (const back of [true,false]) {
      for (let x=-3; x<width;) {
        const w = 18+Math.floor(rng()*44)
        const pointed=rng()>.91
        const h=34+(back?46:0)+rng()*46+(pointed?34:0)
        const y=427-h+31*sin(x*.008)
        const wall=colors[back?0:1], roof=colors[back?2:3]
        c.fillStyle=wall
        c.fillRect(x,y,w,height-y)
        const ridge=x+w/2
        if (pointed) {
          polygon(c,roof,[x,y],[ridge,y-54],[x+w,y])
          c.fillRect(ridge,y-64,1.2,69)
        } else {
          polygon(c,roof,[x-1,y],[x+5,y-12],[x+w-8,y-12],[x+w+1,y])
          c.fillRect(x+5,y-23,5,18)
        }
        for (let u=x+4;u<x+w-4;u+=8) for(let row=y+6;row<425;row+=11) {
          c.fillStyle=s.late && rng()<.43 ? '#ffdba2' : roof
          c.fillRect(u,row,3.6,6)
        }
        x+=w-1
      }
    }
  })
}

export function vista(s: Stage, visit: VolumeVisit) {
  switch (visit.horizon) {
    case 'city': return rooftops(s)
    case 'sea': case 'coast': return openWater(s)
    case 'underwater': return ocean(s)
    case 'forest': case 'desert': case 'mountains': case 'cave': return ridges(s,visit.horizon)
  }
}
