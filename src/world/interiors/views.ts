import type * as T from 'three'
import { brass, bronze, ivory, lit, paint, tone } from '../../furniture/finishes'
import { signs, type P, type Workshop } from '../../furniture/workshop'
import { skyline } from '../architecture'
import { hedge, tree } from '../garden'
import { gardenView, headland } from '../grounds/prospect'
import { water } from '../ripples'
import type { Stage } from '../stage'
import { box, group, plane, random, spark, surface } from '../workshop'
import { courtyard } from '../wings/lightwells'
import { courtyards } from './courtyards'
import { craft, darkWood, flat, iron } from './studio'
import type { Scheme } from './schemes'

const { sin, cos } = Math

function cityWindow(s:Stage,q:Scheme) {
  const g=s.fixed
  const park=q.style==='hotel'||q.style==='palms'
  const ashes=q.style==='worn'
  if (!ashes) skyline(g,-42,s.late,.79)
  plane(g,surface(ashes ? 'ashes' : park ? 'lawn' : 'street'),102,78,0,-7.22,-42,true)
  if (park) {
    const avenue=group(g,0,-8.5,-11)
    for(let i=-3;i<=3;i++) tree(avenue,i*5.9,-4-absMod(i),9.2+1.82*sin(i*2.3))
    ironwork(g,-5.81)
    return
  }
  if (ashes) {
    craft(g,'Valley of ashes · works',m=>{
      for(let j=-3;j<=3;j++) {
        const x=j*4.66, h=9+3*sin(j*3.8)
        m.turn(flat(0x947662),[x,-7,-23],[[0,.93],[h-.46,.51],[h-.38,.59],[h-.04,.59],[h,.53]],14)
        m.block(flat(0x6a5547),[x,-4,-21],[4.71,4.2,5])
      }
      for(let i=-6;i<=6;i++) {
        m.rod(darkWood,[i*3.68,-7,-12],[i*3.68,1.163,-12],.09)
        m.block(darkWood,[i*3.68,.83,-12],[.22,.087,1.34])
        for (const k of signs) m.tube(iron,[[i*3.68,.89,-12+k*.56],[i*3.68+1.84,.55,-12+k*.56],
          [i*3.68+3.68,.89,-12+k*.56]],.016,5,10)
      }
    })
    return
  }
  // Street-facing masonry, roof cisterns and fire escapes provide parallax
  // between the window mullions and the much more distant skyline.
  courtyards(s)
  const rng=random(494)
  for(const k of signs) {
    const mass=group(g,k*10.9,-7.16,k>0 ? -19.7 : -23.5)
    const floors=k>0 ? 4 : 5, h=floors*2.78
    box(mass,surface('brick',k>0 ? 0xe0bc99 : 0xb1917c),14.69,h,10,0,h/2,-5)
    craft(mass,'Tenement and rooftop cistern',m=>{
      const stone=flat(0xae987e)
      for(let j=0;j<floors;j++) {
        const y=j*2.78
        for(let i=-4;i<=4;i++) {
          const x=i*1.623
          const light=s.late && rng()<.37
          m.block(light ? tone(lit,.7) : flat(0x2c3942),[x,y+1.475,.031],[.998,1.811,.096])
          m.block(stone,[x,y+.533,.096],[1.189,.092,.295])
          m.block(stone,[x,y+2.407,.073],[1.206,.143,.22])
          m.block(iron,[x,y+1.584,.105],[1.08,.045,.067])
          if (rng()>.38) m.block(flat(0xc8a67c),[x,y+2.156,.098],[.937,.366,.038])
        }
        const x=-k*4
        for (const t of [0,1]) {
          m.block(iron,[x,y+.389+t*.89,1.15],[4.94,.048,.073])
          for(const p of signs) m.rod(iron,[x+p*2.41,y+.389+t*.89,0],[x+p*2.41,y+.389+t*.89,1.18],.035)
        }
        for (let i=-11;i<=11;i++) m.rod(iron,[x+i*.215,y+.389,1.15],[x+i*.215,y+1.28,1.15],.016,.016,5)
        for(let i=0;i<14;i++) m.block(iron,[x-2.055+i*.292,y+.41,.57],[.132,.085,1.14])
        if (j>0) for(let i=0;i<14;i++) {
          const t=i/14
          m.block(iron,[x-1.116+t*2.22,y+.389-2.78*t,.67],[.24,.063,.778])
        }
        m.rod(iron,[x-1.18,y+.4,1.03],[x+1.22,y-2.43,1.03],.056)
      }
      for(const [d,dy] of [[.48,-.35],[.84,-.12],[1.2,.09]]) m.block(stone,[0,h+dy,0],[14.86,.188,d])
      const x=-k*3.7
      m.turn(darkWood,[x,h,-2.78],[[1.42,1.429],[4.52,1.41]],24)
      m.turn(iron,[x,h,-2.78],[[4.5,1.58],[5.48,.035]],24)
      for(const t of [1.57,2.2,2.54,3.52,4.33]) m.hoop(iron,[x,h+t,-2.78],1.43,.032,24)
      for (const dir of signs) m.rod(iron,[x+dir,h,-1.81],[x+dir,h+1.49,-1.81],.081)
    })
  }
  if (q.style==='flat'||q.style==='moderne') ironwork(g,-5.53)
}

const absMod = (i:number) => Math.abs(i%2)*3.71

function ironwork(g:T.Object3D,z:number) {
  craft(g,'Pierced balcony rail',m=>{
    for(const h of [.106,.864,.927]) m.block(iron,[0,h,z],[13,.043,.063])
    for(let j=-27;j<=27;j++) {
      const x=j*.232
      m.rod(iron,[x,.106,z],[x,.927,z],.014,.014,6)
      if(j%2) {
        m.bead(brass,[x,.464,z],[.031,.069,.031])
        for (const k of signs) m.tube(iron,[[x,.864,z],[x+k*.153,.63,z],[x+k*.109,.516,z],
          [x,.464,z],[x+k*.179,.318,z],[x+k*.061,.218,z],[x+k*.034,.271,z]],.012,5,19)
      }
    }
  })
}

function sail(m:Workshop,x:number,z:number,a:number,scale:number) {
  m.at([x,-1.12,z],[0,a,0],()=>{
    const l=scale
    m.turn(ivory,[0,0,0],[[-.14,l*.813],[.34,l],[.46,l*1.039]],14,.298)
    m.rod(darkWood,[0,0,0],[0,l*2.053,0],.047,.022)
    for(const side of signs) m.patch(ivory,6,4,(u,v)=>{
      const t=side>0 ? u : 1-u
      return [side*l*(.024+.91*t)*(1-v),l*(.227+v*(side>0 ? 1.706 : 1.484)),
        .22*l*t*(1-t)*(1-v),1]
    })
  })
}

/** A low sweep of old garden roses, with a mass of darker leaves beneath. */
function borders(g:T.Object3D,x:number,z:number,len:number) {
  hedge(g,x,z,len,.56)
  const rng=random(x*9845+525)
  craft(g,'Roses in the lawn',m=>{
    for (let i=0;i<len*11;i++) {
      const u=x+(rng()-.5)*len,v=.66+.224*rng(),w=z+(rng()-.5)*.65
      const color=flat([0xd57a78,0xefb69b,0x912c35,0xf0a3a3][i%4])
      m.rod(flat(0x5c6537),[u+.024,.45,w],[u,v,w],.006,.006,4)
      for(let j=0;j<5;j++) {
        const a=j*2.39
        m.bead(color,[u+.034*sin(a),v+j*.009,w+.034*cos(a)],[.046,.043,.035],5,2)
      }
    }
  })
}

function shore(s:Stage,q:Scheme) {
  const g=s.fixed
  const lawn=q.style==='rose'||q.style==='grand'||q.style==='gothic'||q.style==='boudoir'
  const upstairs=s.id==='shirts'
  const country=group(g,0,upstairs ? -3.1 : 0,0)
  plane(country,surface('turf'),102,lawn ? 14 : 52,0,-.161,lawn ? -11.75 : -30,true)
  const deck=surface(q.plain ? 'weathered' : 'pavers',0xe0c4ac,.6)
  plane(g,deck,20,2.64,0,-.031,-5.993,true)
  if (upstairs) ironwork(g,-6.67)
  for (const k of signs) {
    tree(country,k*9.25,-12.5,9.48)
    tree(country,k*15.4,-10.33,10.2,true)
    borders(country,k*4.86,-8.41,4.35)
  }
  if (q.plain || s.id==='parting') {
    hedge(country,0,-12.46,31,.84)
    for(let j=-2;j<=2;j++) tree(country,4.41*j,-16.47-absMod(j),8.64+sin(j),s.id==='parting')
  }
  gardenView(s,country,lawn)
  if (!lawn) return
  water(s,0,country.position.y-1.16,-68.5,240,102)
  headland(s,country,-9,-1.16,q.style==='rose')
  craft(country,'Sound · sailboats and jetty',m=>{
    sail(m,-5.19,-40,-.34,2.15)
    sail(m,16.84,-60,.26,2.65)
    m.block(darkWood,[3.26,-.429,-61],[1.38,.21,29])
    for(let i=0;i<8;i++) for(const k of signs) {
      m.rod(darkWood,[3.26+k*.68,-1.48,-47-4*i],[3.26+k*.68,.464,-47-4*i],.153)
    }
    if(s.late||upstairs) m.bead(paint('filament',0x33f38e),[3.26,.69,-47],.154)
  })
  if (s.late || upstairs) spark(country,3.26,.69,-46.76,0x43ffae,1.86,.71)
  if (q.style==='grand' && s.id==='singing') {
    craft(g,'Terrace strings of lamps',m=>{
      for(let j=0;j<2;j++) {
        const points:P[]=[]
        for(let i=-24;i<=24;i++) {
          const x=i*.558,y=3.37-.79*cos(x*.46+j),z=-10.2-3.01*j
          points.push([x,y,z])
          m.bead(lit,[x,y-.068,z],[.071,.102,.071],8,4)
        }
        m.tube(iron,points,.014,5)
      }
    })
  }
}

export function outlook(s:Stage,q:Scheme) {
  if(q.city) cityWindow(s,q)
  else shore(s,q)
  courtyard(s,q)
  if(s.id==='salon' || s.id==='lunch') {
    craft(s.fixed,'Buchanan linen sun awnings',m=>{
      for(let j=-1;j<=1;j++) {
        const x=j*3.83
        for(let i=-6;i<6;i++) {
          const cloth=i%2 ? tone(ivory,.91) : flat(0x567060)
          m.patch(cloth,1,6,(u,v)=>[x+.276*(i+u),2.62+.61*v,-6.16+1.39*v,.84+.16*v])
          m.patch(cloth,6,1,(u,v)=>[x+.276*(i+u),2.55-.148*cos((u-.5)*2.2)*(1-v)+v*.08,-6.16])
        }
        for(const k of signs) m.rod(bronze,[x+k*1.624,2.61,-6.146],[x+k*1.624,2.044,-4.74],.023)
      }
    })
  }
}
