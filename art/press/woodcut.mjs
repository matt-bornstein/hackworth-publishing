// In the working drawings one board measures 1000 × 1450. The round spine
// is printed flat, then wrapped around the case by bindingCloth().
import { openSync } from 'fontkit'
import { publisher } from '../../src/volumes/catalog.ts'

const book = openSync('node_modules/@fontsource-variable/eb-garamond/files/eb-garamond-latin-wght-normal.woff2')
const faces = {
  roman: book.getVariation({ wght: 580 }), bold: book.getVariation({ wght: 740 }),
  caps: openSync('node_modules/@fontsource/cinzel/files/cinzel-latin-500-normal.woff2'),
}

export const gold = 'url(#gold)'
export const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
export function random(seed) {
  return () => ((seed = Math.imul(1664525,seed)+1013904223 >>> 0) / 4294967296)
}
export const group = (body,transform='',opacity=1) => `<g transform="${transform}" opacity="${opacity}">${body}</g>`
export const at = (x,y,body,scale=1,angle=0) => group(body,`translate(${x} ${y}) rotate(${angle}) scale(${scale})`)
export const both = (body,width=1000) => body+group(body,`translate(${width} 0) scale(-1 1)`)
export const fade = (alpha,body) => group(body,'',alpha)
export const around = (count,body) => repeat(count,i=>at(0,0,typeof body==='function'?body(i):body,1,i*360/count))
const paint = (fill,stroke='none',weight=1) => `fill="${fill}" stroke="${stroke}" stroke-width="${weight}"`
export const box = (x,y,w,h,...color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${paint(...color)}/>`
export const circle = (x,y,r,...color) => `<circle cx="${x}" cy="${y}" r="${r}" ${paint(...color)}/>`
export const oval = (x,y,w,h,...color) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" ${paint(...color)}/>`
export const path = (d,...color) => `<path d="${d}" ${paint(...color)}/>`
export const line = (d,c,w=2) => path(d,'none',c,w)
export const ring = (r,c,w=2) => circle(0,0,r,'none',c,w)
export const star = (x,y,r,c) => at(x,y,path('M0 -12 Q1 -1 8 0 Q1 1 0 12 Q-1 1 -8 0 Q-1 -1 0 -12Z',c),r/12)
export const clip = (id,shape,body) => `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${body}</g>`
export function gradient(name,colors,angle=0) {
  return `<linearGradient id="${name}" gradientTransform="rotate(${angle} .5 .5)">`+
    colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')+'</linearGradient>'
}

// Shape and outline using the project's own font files. Even the spine of a
// partially rotated book must not depend on what fonts the host has installed.
export function type(text,x,y,width,height,face='caps',ink=gold,spacing=45) {
  const font=faces[face]
  const { glyphs, positions } = font.layout(text)
  let advance=0
  const letters=glyphs.map((glyph,i)=>{
    if (!glyph.id) throw new Error(`Missing glyph in ${text}`)
    const position=positions[i]
    const shape=glyph.path.toSVG()
    const offset=advance+position.xOffset
    advance+=position.xAdvance+spacing
    return shape ? `<path transform="translate(${offset} ${position.yOffset})" fill="${ink}" d="${shape}"/>` : ''
  }).join('')
  advance-=spacing
  return group(letters,`translate(${x-width/2} ${y+height/2}) scale(${width/advance} ${-height/font.capHeight})`)
}

export function stars(count,x,y,w,h,color,seed=754) {
  const rng=random(seed)
  return repeat(count,i=>{
    const u=x+w*rng(), v=y+h*rng(), r=1.2+1.5*rng()
    return i%8===0 ? star(u,v,r*4.2,color) : circle(u,v,r,color)
  })
}

export function rules(color,weight=2,inset=38) {
  return box(inset,inset,1000-2*inset,1450-2*inset,'none',color,weight)
}

// Emblems have an 80-unit radius. Each spine has its own border, lettering
// and head and foot stamps; keep the titles clear of both curved shoulders.
export function ribbon({ lines, author, top, foot, ink, trim, face='caps', size, weight=32, details='' }) {
  const long = lines.length>1, split=long ? 930 : 907
  const rules = [34,43,201,1249,1407,1416].map((y,i)=>box(0,y,250,i%3===0?5:2,trim)).join('')
  return rules + details + at(125,121,top,.893) + at(125,1327,foot,.884) +
    at(125,0,lines.map((word,i)=>type(word,(split+231)/2,long?(i-.5)*65:0,split-231,
      size??(long?49:73),face,ink,weight)).join('') +
      star(split+32,0,12,trim) +
      type(author,(split+67+1210)/2,0,1210-split-67,author.length>11?29:33,
        face==='bold'?'roman':face,trim,35),1,90)
}

export function jacket({ id, book, trim, ink, frame, stamp, spine, cover, drawing, back, extra='' }) {
  const definitions = gradient('gold',['#cc9040','#fff1a7','#e5b257','#ffefb5','#dba856'],36) + extra
  const svg = (width,height,body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"
    width="${width}" height="${height}" stroke-linejoin="round" stroke-linecap="round"><defs>${definitions}</defs>
    ${box(0,0,width,height,book.cloth)}${body}</svg>`
  const backing = frame + (back ?? '') + at(500,694,stamp,2.09) +
    type(publisher.toUpperCase(),500,1238,580,28,'caps',ink,130) +
    type(book.imprint.split('·')[1].trim(),500,1300,102,23,'roman',trim,138)
  const result = {
    cover: svg(1000,1450,frame+cover),
    spine: svg(250,1450,spine),
    back: svg(1000,1450,backing),
    frontispiece: svg(920,652,drawing),
  }
  for (const [key,source] of Object.entries(result)) {
    if (/\b(undefined|NaN|Infinity)\b/.test(source)) throw new Error(`Invalid ${id} ${key}`)
  }
  return result
}
