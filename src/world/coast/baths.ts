import * as F from '../../furniture'
import { brass, ebony, gilt, ivory, mahogany, paint, walnut } from '../../furniture/finishes'
import { front, radial, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import { actor } from '../acting'
import { furnish } from '../dressing'
import { brass as gold, chalk, iron, marble, paint as glaze, verdigris } from '../estates/finishes'
import { shutter } from '../estates/joinery'
import { Mason, rect } from '../estates/mason'
import { gable } from '../estates/roof'
import { grasses } from '../garden'
import { lantern } from '../grounds/forge'
import { litter, path } from '../grounds/landscape'
import { pave } from '../grounds/paving'
import { buoy } from '../grounds/pier-rope'
import { bench } from '../grounds/sculpture'
import { boater } from '../interiors/collections/leisure'
import { bentwoodRack } from '../interiors/collections/shop'
import { paper } from '../interiors/curios'
import { basket, dial, exhibit, shoes, stand } from '../interiors/heirlooms/bench'
import { craft, enamel, fabric, print, velvet } from '../interiors/studio'
import type { Stage } from '../stage'
import { box, group, half, PI, put, sign, surface } from '../workshop'
import { border, copse } from './gardens'
import { site } from './plan'

const {cos,sin} = Math
const chrome = paint('metal',0xc5d1cf)
const terry = fabric(0xfff2d6)
const stripe = fabric(0x326f7e)

function roll(m: Workshop, pos: P, angle: number) {
  m.at(pos,[0,angle,half],()=>{
    m.disc(terry,[0,0,0],.09,.494,36)
    for (const k of signs) {
      for(const j of [0,1]) m.disc(stripe,[0,k*(.176+j*.025),0],.091,.013,36)
      m.tube(terry,sequence(108,i=>{
        const r=.008+.000712*i
        return [r*cos(i*.313),.247*k,r*sin(i*.313)]
      }),.0067,7)
    }
  })
}

function shower(m: Workshop) {
  for(const k of signs) {
    m.rod(chrome,[.241*k,.964,0],[0,.964,0],.021,.021,18)
    m.at([.24*k,.964,0],front,()=>{
      m.turn(chrome,[0,0,0],[[0,.082],[.028,.068],[.039,.049],[.064,.029],[.157,.027]],28)
      radial(4,a=>{
        m.rod(chrome,[0,.148,0],[.066*cos(a),.148,.066*sin(a)],.013)
        m.bead(ivory,[.068*cos(a),.148,.068*sin(a)],.016)
      })
      m.disc(enamel(k>0 ? 0x256a88 : 0xab4435),[0,.173,0],.019,.009)
    })
  }
  m.tube(chrome,[[0,.221,.012],[0,1.219,.012],[0,1.919,.012],[0,2.091,.096],[0,2.22,.321],[0,2.109,.54]],.027,16,43)
  m.turn(chrome,[0,1.994,.539],[[0,.174],[.02,.182],[.041,.161],[.069,.093],[.126,.033]],44)
  m.disc(gilt,[0,1.998,.539],.164,.014,48)
  for(let n=1;n<=4;n++) radial(n*8,a=>m.disc(ebony,[.036*n*sin(a),1.988,.539+.036*n*cos(a)],.006,.007,9))
  m.block(chrome,[0,-.005,.569],[.366,.036,.344],.005)
  for(let j=-6;j<=6;j++) for(const k of signs) m.block(ebony,[.023*j,.014,.569+.064*k],[.009,.003,.108],.002)
}

// Three separate, roofed bays. The two walls between the changing bench,
// the waiting bay and the shower end at the posts, leaving all doors open.
export function bathhouse(s: Stage, x:number, z:number, hotel=false) {
  const {solid,landing}=site(s,x,z,PI)
  const g=group(s.fixed,x,0,z,PI)
  const on=hotel && s.light==='dusk'
  const m=new Mason(on).closeUp()
  const sea=glaze('chalk',hotel ? 0x9c3933 : 0x215b67,.832)
  const cobalt=glaze('marble',hotel ? 0x975037 : 0x2b6477,1.86)
  box(g,surface('tile'),7.94,.124,2.588,0,-.046,-1.098)
  pave(group(g,0,0,-1.098),'marble',7.94,2.588,.026)
  landing((u,v)=>Math.abs(u)<3.97 && v> -2.392 && v<.196 ? .026 : 0)
  m.block(chalk,0,1.463,-2.23,7.714,2.97,.155,.013)
  solid(0,-2.23,7.784,.234)
  for(const u of [-3.75,-1.25,1.25,3.75]) {
    solid(u,-1.048,.249,2.391)
    m.block(chalk,u,1.42,-1.183,.103,2.89,2.114)
    for(let i=0;i<16;i++) {
      const t=-2.106+i*.133
      m.block(i%2 ? chalk : sea,u,1.469,t,.132,2.96,.128,.007)
    }
    m.turn(chalk,u,-.044,0,[[.141,0],[.148,.244],[.131,.281],[.097,.325],[.081,2.505],
      [.118,2.601],[.143,2.683],[.135,2.746]],32)
    for(const h of [.203,2.567]) m.turn(gold,u,h,0,[[.144,0],[.145,.014],[.137,.053]],28)
  }
  for (let b=-1;b<=1;b++) {
    const bay=m.at(2.5*b,0,-2.137)
    // Each little quatrefoil is glazed separately; the panels continue
    // behind the hooks, visible in the centre bay and over the basin.
    for (let i=-6;i<=6;i++) for(let j=0;j<10;j++) {
      bay.at(i*.179,.124+j*.179,0).stamp('Cabana · glazed quarter-turn tiles',[1,1,1],p=>{
        p.block(marble,0,0,0,.175,.175,.041,.006)
        p.rim(cobalt,rect(.151,.151),[[0,.023],[.004,.027],[.008,.022]])
        for(const k of signs) {
          p.bead(cobalt,.028*k,0,.019,.037,.016,.011,12)
          p.bead(cobalt,0,.028*k,.019,.016,.037,.011,12)
        }
        p.bead(gold,0,0,.026,.013,.013,.005,10)
      },.852+.113*sin(i+j))
    }
    bay.block(verdigris,0,1.853,.04,2.408,.073,.122,.007)
    for(const k of signs) {
      shutter(bay.at(.554*k,2.051,.021),sea,1.031,.52,k)
      bay.tube(iron,[[.817*k,1.85,.071],[.817*k,1.747,.118],[.817*k,1.773,.237],[.817*k,1.836,.244]],.018,.018,10,16)
      bay.bead(gold,k*.817,1.855,.241,.032)
    }
    const roof=m.at(2.5*b,2.823,.289)
    gable(roof,2.56,2.862,.949,chalk,sea)
    for (const v of [-2.527,-.207]) roof.panel(sea,[[-1.254,0],[1.254,0],[0,.928]],v-.063,v,.008)
    roof.block(chalk,0,-.047,.004,2.532,.195,.126,.009)
    for(let j=-5;j<=5;j++) roof.block(chalk,j*.204,-.173,.014,.134,.126,.119,.007)
    roof.turn(iron,0,-.372,-1.255,[[.014,0],[.014,1.092]],8)
    lantern(g,b*2.5,2.278,-.965,on).scale.setScalar(.654)
    if(on && !b) s.lightAt(x,2.278,z+.965,0xffd191,11.31,6.356)
  }
  m.assemble(g)
  solid(-2.5,-1.641,1.844,.737)
  solid(2.5,-1.964,.938,.442)
  craft(g,'Banded towels, fixed shower rose and chased taps',p=>{
    p.at([2.5,.027,-1.956],[0,0,0],()=>shower(p))
    p.at([-2.5,.027,-1.657],[0,0,0],()=>{
      stand(p,1.804,.622,.472,walnut)
      roll(p,[-.571,.564,-.076],.2)
      roll(p,[-.573,.565,.149],.187)
      roll(p,[-.573,.724,.039],.173)
      shoes(p,[.413,.001,.031],false)
      p.at([.586,.476,.051],[0,-.364,0],()=>boater(p))
    })
    p.at([0,3.191,.086],[0,0,0],()=>dial(p,[0,0,0],.205,hotel ? 6 : 2,hotel ? 14 : 19))
  })
  sign(g,hotel ? 'BATHS' : 'POOL',1.127,.231,0,2.806,.369,'#214750','#fceac4')
}

function pump(s: Stage) {
  exhibit(s,'Rubber hose and the chauffeur’s brass air pump',[6.43,5.074,-.715],1.363,.621,m=>{
    m.block(ebony,[-.219,.031,0],[.437,.053,.167],.008)
    m.turn(brass,[-.219,.054,0],[[0,.051],[.011,.058],[.083,.054],[.092,.042],[.526,.042],
      [.551,.062],[.569,.033]],26)
    m.disc(chrome,[-.219,.694,0],.017,.276,17)
    m.rod(mahogany,[-.397,.813,0],[-.041,.813,0],.024,.024,22)
    m.tube(ebony,[[-.19,.109,0],[-.094,.088,.129],[.026,.047,.199],[.18,.037,.213]],.012,9,19)
    m.tube(ebony,sequence(123,i=>{
      const a=i*tau/32,r=.197-.000626*i
      return [.187+r*sin(a),.037+.000431*i,r*cos(a)]
    }),.011,9)
    m.rod(brass,[.074,.089,.072],[.14,.109,.172],.023,.014)
  })
}

export function poolGarden(s: Stage) {
  bathhouse(s,0,7.335)
  pump(s)
  // Two dry routes between the changing bays and the steps through
  // the northern hedge. Preserve the original marble coping and well.
  path(s,[[0,-6.322],[0,-11.816]],1.097,'stone')
  for(const k of signs) {
    path(s,[[4.279*k,6.317],[5.131*k,8.053],[8.572*k,8.414],[12.904*k,6.938],[13.431*k,2.443]],1.447,'drive')
    border(s,k*7.376,9.866,4.893,0,'wild')
    grasses(s.fixed,k*8.21,7.11,3.884,.897,.156)
    litter(s.fixed,k*9.413,4.403,3.083,3.401,67,true)
    bench(s,k*8.367,-8.861,k*.071)
  }
  copse(s,[[-12.986,8.717,9.7],[13.215,-8.31,9.23],[-15.318,-8.92,11.82],[10.768,12.457,12.07],
    [-8.73,14.161,11.66],[16.991,6.875,10.825],[-18.226,3.86,11.34],[-3.628,16.323,9.54]],true)
  const side=furnish(s,F.table('side'),.687,.654,11.683,2.781,-half)
  put(side,F.telephone(),0,.723,0,-.148)
  exhibit(s,'Tennis whites left on the hook',[12.358,-1.859,-half],.822,.831,m=>bentwoodRack(m,velvet(0xede3cd)))
  exhibit(s,'Towels returned to the wicker hamper',[-6.823,4.867,-.173],1.115,.947,m=>{
    basket(m,[0,0,0],.419,.453,false)
    roll(m,[0,.398,.071],.128)
    roll(m,[.045,.463,-.101],-.227)
  })
  exhibit(s,'Lifebuoy and nickel bracket',[10.438,-3.918,-1.114],1.119,.412,m=>{
    for (const k of signs) {
      m.block(walnut,[k*.306,.663,0],[.073,1.342,.116],.01)
      m.tube(chrome,[[.303*k,1.188,0],[.303*k,1.155,.107],[.303*k,1.162,.197]],.016,9,14)
    }
    m.at([0,.857,.166],[0,0,0],()=>buoy(m))
  })
  const shade=furnish(s,F.table('cafe'),.961,.961,-11.276,-.083)
  shade.position.y=.232
  craft(shade,'The afternoon edition',m=>paper(m,[0,.762,0],print.post,.278,.344,.427))
  const stool = furnish(s,F.chair(),.5,.51,.122,8.773,PI-.238)
  stool.position.y = .026
  craft(stool,'The last two towels',m=>{
    roll(m,[0,.557,-.132],-.213)
    roll(m,[0,.564,.092],-.121)
  })
  s.company.push(()=>{
    actor(s,'guest',10.897,2.699,1.468,'idle',{name:'The butler',color:'#292932',delay:3.881})
    actor(s,'guest',6.771,-4.754,-.875,'idle',{name:'The gardener',color:'#6c6543',delay:1.31})
  })
  // Past the opening in the north hedge, hidden from the pool itself.
  s.hideaway(-4.579,-8.821,half)
}
