import * as T from 'three'
import { pi, signs, tau } from '../../../furniture/workshop'
import { canvasMap, material, mesh, random } from '../../../world/workshop'
import { stock } from '../materials'

type Brush = CanvasRenderingContext2D
const { sin,cos } = Math

function ellipse(c: Brush,x: number,y: number,w: number,h: number,ink: string,turn=0) {
  c.fillStyle = ink
  c.beginPath()
  c.ellipse(x,y,w,h,turn,0,tau)
  c.fill()
}

function rub(c: Brush,w: number,h: number,seed: number) {
  const rng = random(seed*715+819)
  for (let j=0;j<Math.floor(w*h/123);j++) {
    c.fillStyle = j%3?'#ffefd12f':'#2a160d26'
    c.fillRect(w*rng(),h*rng(),.35+3.7*rng(),.2+1.7*rng())
  }
  // Islands of exposed gesso and parallel hairlines at the drying edge.
  for (let j=0;j<w/29;j++) {
    let x = rng()*w, y = rng()*h
    const dx = (rng()-.5)*6
    c.lineWidth = .43+rng()
    c.strokeStyle = '#28190457'
    c.beginPath()
    c.moveTo(x,y)
    for (let i=0;i<27;i++) {
      x += dx+(rng()-.5)*6
      y += rng()*3
      c.lineTo(x,y)
      if (rng()<.2) {
        c.fillStyle = '#f1dfb960'
        c.fillRect(x,y,rng()*4,rng()*2)
      }
    }
    c.stroke()
  }
}

function acanthus(c: Brush,x: number,y: number,size: number,angle: number) {
  c.save()
  c.translate(x,y)
  c.rotate(angle)
  c.scale(size,size)
  c.fillStyle = '#956229'
  c.beginPath()
  c.moveTo(0,0)
  c.bezierCurveTo(-26,-9,-13,-27,-5,-43)
  c.bezierCurveTo(-4,-28,24,-17,0,0)
  c.fill()
  c.fillStyle = '#f2d592'
  c.beginPath()
  c.moveTo(-1,-2)
  c.quadraticCurveTo(-19,-16,-6,-38)
  c.quadraticCurveTo(-8,-23,2,-9)
  c.fill()
  c.restore()
}

/** A hand-lettered and gilt shop fascia, with a separate edge moulding
 * supplied by the joiner. Candlelight behind the lettering is masked by
 * the same print; it cannot turn an entire wooden board into a lamp. */
export function lettering(g: T.Group, text: string, x: number,y: number,z: number,w: number,h: number,
  ground='#312328',ink='#efcd80') {
  const p = material(`campo:sign:${text}:${ground}:${ink}`,()=>{
    const map = canvasMap(1024,214,c=>{
      c.fillStyle = ground
      c.fillRect(0,0,1024,214)
      c.strokeStyle = ink
      for (const d of [7,15]) {
        c.lineWidth = d===7?4:1
        c.strokeRect(d,d,1024-d*2,214-d*2)
      }
      for (const x of [77,947]) {
        for (let j=0;j<10;j++) acanthus(c,x,107,.99,tau*j/10)
        ellipse(c,x,107,14,14,ink)
        ellipse(c,x,107,8,8,ground)
      }
      c.textBaseline = 'middle'
      c.textAlign = 'center'
      c.font = `600 ${text.length>15 ? 83:102}px Georgia, serif`
      c.fillStyle = '#160e0a'
      c.fillText(text,515,122,751)
      c.fillStyle = ink
      c.fillText(text,512,118,751)
      rub(c,1024,214,text.length)
    })
    map.name = `Gilded sign · ${text}`
    return new T.MeshStandardMaterial({name:'Painted timber',map,emissiveMap:map,emissive:0xffc06f,
      emissiveIntensity:.54,normalMap:stock('timber').normalMap,normalScale:new T.Vector2(.16,.16),roughness:.64})
  })
  const board = mesh(g,new T.PlaneGeometry(w,h),p,x,y,z)
  board.name = `Insegna · ${text}`
}

function border(c: Brush) {
  for (const s of signs) {
    c.save()
    c.translate(768,s>0?0:1024)
    c.scale(1,s)
    c.fillStyle = '#a75d3c'
    c.fillRect(-768,0,1536,99)
    for (const k of [12,19,84,92]) {
      c.fillStyle = '#ebd19e'
      c.fillRect(-768,k,1536,3)
    }
    for (let i=-10;i<=10;i++) {
      const x = i*76
      ellipse(c,x,51,26,26,'#683830')
      for (let j=0;j<8;j++) acanthus(c,x,51,.71,j*pi/4)
      ellipse(c,x,51,6,6,'#d9bf79')
      ellipse(c,x+38,51,8,16,'#efd89b')
    }
    c.restore()
  }
}

// The same shore painted as at the four times of day. The final lunette
// has no sun, only a crescent above the domes and the lights of the boats.
function lunette(c: Brush, hour: number) {
  const rng = random(4817+hour)
  const sky = c.createLinearGradient(0,100,0,900)
  sky.addColorStop(0,['#638091','#5993ab','#355273','#1e394e'][hour])
  sky.addColorStop(.67,['#edd09d','#e6c594','#e39a69','#567787'][hour])
  sky.addColorStop(1,'#5c827d')
  c.fillStyle = '#e0b57a'
  c.fillRect(0,0,1536,1024)
  for (let j=0;j<15;j++) for (let i=0;i<24;i++) {
    const x = (i+.5)*64, y = (j+.5)*68
    acanthus(c,x,y,.88,i%2?-.74:.74)
  }
  for (const [r,col] of [[678,'#8c4d32'],[664,'#f1d99d'],[651,'#7e5941'],[637,'#ffdca2']] as const) {
    ellipse(c,768,512,r,r*.618,col)
  }
  c.save()
  c.beginPath()
  c.ellipse(768,512,629,382,0,0,tau)
  c.clip()
  c.fillStyle = sky
  c.fillRect(0,0,1536,1024)
  const disk = 480+153*hour, altitude = [427,292,394,353][hour]
  ellipse(c,disk,altitude,73,73,'#f5dfa8')
  if (hour===3) ellipse(c,disk-20,altitude-14,71,71,'#324e5f')
  for (let i=0;i<41;i++) {
    const x = 220+rng()*1118, y = 164+340*rng()
    for (let j=0;j<14;j++) ellipse(c,x+116*rng(),y+22*rng(),15+36*rng(),5+8*rng(),'#fae6bf19')
  }
  c.fillStyle = '#557774'
  c.fillRect(0,641,1536,383)
  for (let i=0;i<460;i++) {
    const x = 180+1230*rng(), y = 652+229*rng()
    c.fillStyle = Math.abs(x-disk)<133*rng()?'#fbe3ad81':i%3?'#b4c3a964':'#364f5864'
    c.fillRect(x,y,4+rng()*93,1+3*rng())
  }
  for (let i=0;i<21;i++) {
    const x = 136+61*i, y = 509+81*rng()
    c.fillStyle = i%3?'#a46948':'#dbc190'
    c.fillRect(x,y,61,641-y)
    c.fillStyle = '#784439'
    c.fillRect(x-4,y-5,70,9)
    if (i%5===0) {
      ellipse(c,x+31,y-7,31,44,'#47625f')
      c.fillRect(x+29,y-70,4,25)
    }
    c.fillStyle = hour===3?'#f2c580':'#4f4337'
    for (let j=0;j<3;j++) for (let k=y+14;k<622;k+=29) c.fillRect(x+6+j*18,k,9,17)
  }
  for (let i=0;i<3;i++) {
    c.save()
    c.translate(432+i*286,692+56*(i%2))
    c.fillStyle = '#4c352a'
    c.beginPath()
    c.moveTo(-121,-38)
    c.quadraticCurveTo(0,3,111,-23)
    c.quadraticCurveTo(46,52,-94,6)
    c.closePath()
    c.fill()
    c.fillRect(-7,-226,4,221)
    c.fillStyle = i===1?'#ae5234':'#dfcda8'
    c.beginPath()
    c.moveTo(-1,-211)
    c.quadraticCurveTo(73,-184,110,-68)
    c.lineTo(-2,-48)
    c.fill()
    c.restore()
  }
  c.restore()
  for (let j=0;j<92;j++) acanthus(c,768+643*cos(j*tau/92),512+393*sin(j*tau/92),.73,j*tau/92+pi/2)
  border(c)
  rub(c,1536,1024,hour+2)
}

/** Pigment follows the soffit of the barrel vault, not a flat decal
 * suspended below it. The soffit's normals face into the passage. */
export function fresco(parent: T.Group,x: number,hour: number) {
  const pigment = material(`campo:fresco:${hour}`,()=>{
    const map = canvasMap(1536,1024,c=>lunette(c,hour))
    map.name = `Four hours of the port · ${hour+1}`
    const calce = stock('plaster',0xffffff,.32)
    return new T.MeshStandardMaterial({name:'Fresco · lime plaster',map,
      roughnessMap:calce.roughnessMap,normalMap:calce.normalMap,normalScale:new T.Vector2(.43,.43),
      aoMap:calce.aoMap,aoMapIntensity:.63,roughness:.96})
  })
  const geo = new T.PlaneGeometry(1,1,72,1)
  const { position,uv } = geo.attributes
  for (let j=0;j<position.count;j++) {
    const a = (uv.getX(j)-.5)*pi
    position.setXYZ(j,1.82*sin(a),2.88+1.843*cos(a),3.38*(uv.getY(j)-.5))
  }
  geo.computeVertexNormals()
  const arc = mesh(parent,geo,pigment,x,0,-11.95)
  arc.name = 'Loggia · frescoed barrel vault'
}
