// Reproduce the plates at build time. The browser receives only finished WebPs.
import { mkdirSync, readdirSync, statSync } from 'node:fs'
import sharp from 'sharp'
import { catalog } from '../../src/volumes/catalog.ts'
import { random } from './woodcut.mjs'

const plates = {
  leagues: ['sea','seaJacket'],
  'time-machine': ['clock','clockJacket'],
  amontillado: ['amontillado','amontilladoJacket'],
  'peter-pan': ['peter-pan','peterPanJacket'],
  'peter-rabbit': ['peter-rabbit','peterRabbitJacket'],
}

const clamp = x=>Math.max(0,Math.min(255,Math.round(x)))
const { abs,cos,sin,exp,PI } = Math
function letterpress({data,info:{width:w,height:h}},cloth,plate) {
  const base = cloth.slice(1).match(/../g).map(n=>parseInt(n,16))
  const rand=random(1895+w)
  const source=Buffer.from(data)
  const spine=plate==='spine', front=plate==='cover', proof=plate==='frontispiece'
  const warp=Array.from({length:w},()=>rand()-.5)
  const weft=Array.from({length:h},()=>rand()-.5)
  const brightness = i => .24*source[i]+.62*source[i+1]+.14*source[i+2]
  for(let y=0;y<h;y++) {
    const pressure=weft[y]*3.6
    for(let x=0;x<w;x++) {
      const i=(y*w+x)*3, u=x/w, v=y/h
      if (proof) {
        // A single ink plate on paper, with crosshatching in the half tones.
        const depth=Math.min(1,Math.max(...base.map((b,j)=>abs(source[i+j]-b)))/132)
        const tone=depth*(.87+.1*sin((x-y)*1.76)+.07*rand())
        data[i]=clamp(255-224*tone)
        data[i+1]=clamp(255-202*tone)
        data[i+2]=clamp(255-207*tone)
        continue
      }
      const grain=warp[x]*6+pressure+(rand()-.5)*13+sin(x*1.84+sin(y*.075))*3.5*cos(y*1.614)
      const glaze=.051*sin(17*u+v*7)+.027*cos(u*57+v*28)+.029*cos(v*31-u*15)
      const edge=spine ? Math.min(u,1-u) : front ? u : 1-u
      const joint=spine ? .1-.17*cos(2*PI*edge) :
        -.26*exp(-(((edge-.044)*92)**2)) + .1*exp(-(((edge-.056)*87)**2))
      const relief=x>0&&y>0&&x<w-1&&y<h-1
        ? (brightness(i+3)-brightness(i-3)+brightness(i+3*w)-brightness(i-3*w))*.089 : 0
      const highlight = brightness(i)>148 ? glaze*1.38 : glaze
      for(let j=0;j<3;j++) data[i+j]=clamp(source[i+j]*(.995+joint+highlight)+grain+relief)
    }
  }
  return sharp(data,{raw:{width:w,height:h,channels:3}})
}

const dimensions = { spine:300, cover:1100, back:860, frontispiece:920 }
const inputs = ['src/volumes/catalog.ts','package-lock.json',...readdirSync('art/press').map(p=>`art/press/${p}`)]
const latest = Math.max(...inputs.map(path=>statSync(path).mtimeMs))
const requested = process.argv.slice(2)
for (const id of requested.length ? requested : Object.keys(plates)) {
  const [file,fn]=plates[id], book=catalog[id]
  const dir=`public/binding/press/${id}`
  const filename=plate=>`${dir}/${plate}.webp`
  if (!requested.length && Object.keys(dimensions).every(plate=>
    statSync(filename(plate),{throwIfNoEntry:false})?.mtimeMs>=latest)) continue
  const jacket=(await import(`./${file}.mjs`))[fn]
  const drawings=jacket(id,book)
  mkdirSync(dir,{recursive:true})
  for(const [plate,width] of Object.entries(dimensions)) {
    const pixels=await sharp(Buffer.from(drawings[plate]),{density:144})
      .resize(width).removeAlpha().raw().toBuffer({resolveWithObject:true})
    await letterpress(pixels,book.cloth,plate)
      .webp({quality:plate==='back'?81:90,smartSubsample:true,effort:4}).toFile(filename(plate))
  }
}
