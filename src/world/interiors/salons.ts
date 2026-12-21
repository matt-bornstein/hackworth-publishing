import * as T from 'three'
import { clock } from '../../furniture'
import { brass, mahogany } from '../../furniture/finishes'
import { garland } from '../../furniture/ornament'
import { pi, signs } from '../../furniture/workshop'
import { hearth, picture } from '../dressing'
import { palm } from '../garden'
import type { Stage } from '../stage'
import { dressWings } from '../wings'
import { hall, returnWall } from '../wings/architecture'
import { crossband, extension, rear as entry, type Opening } from '../wings/plan'
import { box, group, half, put, surface } from '../workshop'
import { floor } from './floors'
import { entrance, panel, panelling } from './joinery'
import { lighting, sconce } from './practicals'
import { bond, chimneypiece } from './masonry'
import { scheme, type Scheme, type Style } from './schemes'
import { craft, darkWood, frame, mirror, print } from './studio'
import { balcony, ceiling, galleryRail, pilaster } from './vaults'
import { outlook } from './views'
import { windowWall } from './windows'

function sideTreatment(s:Stage,q:Scheme,g:T.Group,k:number,door?:Opening) {
  if (q.style==='kitchen'||q.style==='office'||q.style==='gothic'||q.style==='worn') return
  const grand=q.style==='grand'
  const left=k===1
  const y=grand ? 1.855 : q.dark ? 2.519 : Math.min(2.298,q.height*.606)
  const center=door ? -k*1.415 : 0
  if(q.style==='rose' && left && s.id!=='lunch') {
    chimneypiece(hearth(g,0,.489),q)
    s.block(-5.334,0,.86,2.5)
    craft(g,'Pier mirror above the fire',m=>mirror(m,[0,2.496,.143],1.532,1.706))
  } else if (s.id==='apartment'||s.id==='shirts'||s.id==='mckee'||s.id==='lunch'&&left) {
    // Furnished walls: leave the paper visible between fitted pieces.
  } else if (s.id==='jordan'||q.style==='hotel'||q.style==='grand'&&left) {
    craft(g,'Pier mirror',m=>mirror(m,[center,y,.118],grand ? 2.164 : 1.596,grand ? 1.208 : 1.791))
  } else if (q.style==='flat'||q.style==='cottage') {
    craft(g,'A grouping of sepia prints',m=>{
      frame(m,[center,y,.067],1.016,.824,print.sound)
      for(const j of signs) frame(m,[center+j*.894,y-.069,.058],.449,.614,j<0 ? print.bridge : print.sound)
    })
  } else {
    picture(g,center,y,.098,grand ? 1.719 : door ? 1.622 : 2.217,left)
  }
  for (const side of signs) {
    const x=side*(door ? 3.913 : q.gilded ? 3.076 : 2.679)
    if (q.style==='cottage'&&side===1&&!left) continue
    sconce(g,q,x,y,.112)
  }
}

function chimney(s:Stage,q:Scheme) {
  const g=group(s.fixed,0,0,-4.26)
  const gothic=q.style==='gothic', hotel=q.style==='hotel'
  const old=q.style==='cottage'
  const height=q.height
  const top=height-.319
  box(g,surface(old ? 'brick' : gothic ? 'panel' : 'marble',old ? 0xe4b693 : 0xf1dbbe),
    2.562,top,.245,0,top/2,-.332)
  chimneypiece(hearth(g,0,0),q)
  if(!gothic) bond(g,old ? 'clinker' : 'ashlar',[0,1.274,-.2095],2.562,top-1.274)
  s.block(0,-4.2,2.676,.86)
  if(!old) put(g,clock(),0,1.286,.086)
  if(hotel) craft(g,'Hotel trumeau',m=>mirror(m,[0,2.655,-.129],1.581,1.764))
  else if(gothic) {
    craft(g,'Panelled chimney breast',m=>{
      for (const k of signs) pilaster(m,q,k*1.269,-.122,top)
      panel(m,darkWood,mahogany,[0,2.677,-.205],2.072,2.379,.077,brass)
      frame(m,[0,2.591,-.117],1.29,1.663,s.id==='calls' ? print.cody : print.sound,true)
      for(let j=-4;j<=4;j++) {
        const x=j*.248
        m.block(q.trim,[x,4.135,-.131],[.197,.479,.212],.015)
        m.turn(brass,[x,4.318,-.019],[[0,.07],[.148,.042],[.166,.068],[.289,0]],9)
      }
      garland(m,[0,3.677,-.053],1.707,brass)
    })
    for(const k of signs) sconce(g,q,k*1.291,2.493,.126)
  } else if(old) craft(g,'Rain silvering',m=>mirror(m,[0,2.148,-.126],1.176,.909,false))
  else picture(g,0,2.505,-.124,1.715)
}

export function room(s:Stage,style:Style) {
  const q=scheme(s,style)
  s.inside=true
  floor(s,q)
  const plan=hall(s,q)
  const frontWall=windowWall(s,q)
  if(q.gilded && style!=='hotel'||style==='office') {
    for(const side of signs) {
      const x=side*1.914
      craft(frontWall,'Window pier',m=>pilaster(m,q,x,.214,q.height-.299))
      if(q.gilded) sconce(frontWall,q,x,2.161,.338)
    }
  }
  for(const wing of [plan.left, plan.right]) {
    const g=returnWall(wing)
    if(style==='gothic'||style==='grand') {
      craft(group(g,wing.side*extension/2),'Return gallery',m=>balcony(m,q,2*crossband+extension))
    }
    sideTreatment(s,q,g,-wing.side,wing.door)
  }
  const both=style==='rose'
  const rear=both ? windowWall(s,q,true) : group(s.fixed,0,0,entry,pi)
  if(!both) box(rear,q.wall,11.8,q.height,.18,0,q.height/2,-.09)
  if(style==='cellar') bond(rear,'cellar',[0,.934,0],11.62,q.height-.967)
  if(style==='worn') bond(rear,'limewash',[0,0,0],11.62,q.height)
  craft(rear,'Entrance',m=>{
    if(!both && style!=='worn') panelling(m,rear,q,11.62,true)
    if(['preparations','tea','kitchen','gallery','salon','upstairs','office','plaza'].includes(s.id)) {
      const slab=group(s.live,0,0,entry-.125,pi)
      slab.name='Working door'
      slab.userData.width=q.gilded||q.dark||style==='office'?1.89:1.138
      craft(group(slab,0,0,-.125),'Door panels and hardware',leaf=>entrance(m,q,leaf))
    } else entrance(m,q)
    if(style==='grand') balcony(m,q,11.62)
  })
  if(!both && style!=='worn' && style!=='kitchen') {
    for(const k of signs) sconce(rear,q,k*2.46,Math.min(2.181,q.height*.627),.113)
  }
  if(style==='gothic'||style==='hotel'||style==='cottage'||s.id==='parting') chimney(s,q)
  if(style==='gothic'||style==='grand') {
    galleryRail(s,q)
    for(const k of signs) {
      for(const z of style==='gothic' ? [-2.235,2.235,4.47] : [-2.81,2.82,4.59]) {
        const x=k*(style==='gothic' ? 5.025 : 5.34)
        const pier=group(s.fixed,x,0,z,-k*half)
        craft(pier,'Gallery support',m=>pilaster(m,q,0,0,style==='grand' ? 2.974 : 2.557))
        s.block(x,z,.48,.51)
      }
    }
  }
  ceiling(s,q)
  lighting(s,q)
  if(!['worn','office','kitchen','gothic','flat','cellar'].includes(style)) {
    for(const dir of signs) {
      if(style==='boudoir'&&dir>0) continue
      if(style==='club'&&dir<0) continue
      palm(s.fixed,dir*5.157,-3.947)
      s.block(dir*5.157,-3.947,.578,.514)
    }
  }
  outlook(s,q)
  dressWings(s,plan)
}
