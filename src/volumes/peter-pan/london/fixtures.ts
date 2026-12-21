import type { Matrix4 } from 'three'
import { brass, gilt, ivory, tone } from '../../../furniture/finishes'
import { leaf, rosette, screw, shell } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import { scroll } from '../../../world/grounds/forge'
import type { Stage } from '../../../world/stage'
import { group, half, spark } from '../../../world/workshop'
import type { Visit } from '../story'
import { bronze, build, copper, enamel, frame, gas, glass, iron, letters, origin, stone } from './atelier'

const { sin,cos }=Math

/** The glass and the chimney are separate. Four brass studs retain each
 * trapezoid; the flue is open between the cowl and the cap. Origin = wick. */
function lantern(m:Workshop,on:boolean) {
  m.turn(iron,origin,[[-.313,.046],[-.257,.063],[-.25,.107],[-.227,.126],
    [-.212,.158],[-.201,.164],[-.196,.118]],24)
  m.turn(brass,origin,[[-.195,.098],[-.168,.074],[-.129,.056],[-.113,.062],[-.082,.043]],18)
  m.turn(on?gas:ivory,origin,[[-.084,.041],[-.013,.068],[.064,.029],[.101,.017],[.125,0]],24)
  m.flutes(glass,origin,16,[[-.133,.07,0],[-.064,.096,.009],[.034,.079,.006],[.19,.049,0]])
  radial(4,a=>m.at(origin,[0,a,0],()=>{
    m.tube(iron,[[.125,-.212,.125],[.185,.193,.185],[.204,.236,.204]],.011,9)
    m.patch(glass,6,5,(u,v)=>{
      const w=.122+.067*v
      return [w*(2*u-1),-.197+.421*v,w+.005*sin(u*pi)*sin(v*pi)]
    })
    for (const k of signs) {
      m.bead(brass,[k*.121,-.19,.134],.012)
      m.bead(gilt,[k*.186,.193,.195],.012)
    }
    m.block(iron,[0,.208,.184],[.388,.035,.024],.004)
    m.rod(brass,[0,.361,.071],[0,.443,.071],.012)
    m.rod(copper,[.19,.224,.19],[.051,.353,.051],.008)
  }))
  m.at(origin,[0,pi/4,0],()=>m.turn(copper,origin,[[.214,.291],[.245,.271],
    [.257,.221],[.309,.151],[.351,.119]],4))
  m.turn(iron,origin,[[.342,.085],[.361,.102],[.375,.087],[.382,.046],
    [.439,.044],[.447,.106],[.474,.111],[.512,.06],[.525,.024]],24)
  m.hoop(brass,[0,.462,0],.111,.009,27)
  m.bead(gilt,[0,.548,0],[.032,.044,.032],12,7)
}

function standard(m:Workshop) {
  m.turn(iron,origin,[[0,.188],[.051,.191],[.088,.169],[.097,.153],
    [.172,.137],[.193,.122],[.263,.126],[.311,.103],[.613,.102],[.646,.131],
    [.681,.123],[.758,.079],[.793,.067],[2.428,.046],[2.513,.081],
    [2.593,.049],[2.752,.044],[2.803,.058],[2.868,.063]],32)
  m.flutes(iron,origin,18,[[.304,.107,0],[.338,.124,.009],[.59,.116,.012],[.624,.109,0]])
  radial(12,a=>m.at(origin,[0,a,0],()=>{
    m.rod(iron,[0,.792,.066],[0,2.434,.045],.009,.005,7)
    leaf(m,iron,[0,.677,.09],.183,.02)
  }))
  m.rod(iron,[-.364,2.547,0],[.364,2.547,0],.019,.019,12)
  for (const k of signs) {
    m.bead(brass,[.365*k,2.547,0],.034)
    scroll(m,iron,[[0,2.326],[k*.161,2.519],[k*.247,2.534],[k*.304,2.479],
      [k*.254,2.427],[k*.224,2.476]],0,.017,.031,18)
  }
  for (const [y,r] of [[.086,.168],[.269,.121],[.637,.124],[.779,.074],[2.513,.079]]) {
    m.hoop(brass,[0,y,0],r,.007,27)
  }
}

type Lamp = { name:string; pos:P; beats?:Visit['beat'][]; mount?:'wall'|'shed' }

const lamps:Lamp[]=[
  {name:'The poppy bed · garden standard',pos:[-16.126,3.168,9.777],beats:['flower']},
  {name:'No. 14 · crossing light',pos:[-3.489,3.168,-3.754],beats:['stars','cab','cheers']},
  {name:'No. 27 · crossing light',pos:[3.38,3.168,3.748],beats:['shadows']},
  {name:'School · crossing standard',pos:[8.487,3.168,-3.831],beats:['escort','practice']},
  {name:'Court · gas standard',pos:[7.238,3.168,3.83],beats:['grown']},
  {name:'The station · suspended mantle',pos:[30.064,3.979,2.1],beats:['future'],mount:'shed'},
  {name:'Kitchen yard · gas bracket',pos:[-1.437,2.938,-13.263],beats:['alarm'],mount:'wall'},
  {name:'The square · west entrance',pos:[-17.642,3.168,3.754]},
  {name:'The church porch',pos:[21.742,3.168,3.826]},
]

function gaslights(s:Stage,v:Visit) {
  const posts:Matrix4[]=[], hot:Matrix4[]=[], cold:Matrix4[]=[]
  for (const lamp of lamps) {
    const {name,pos,mount}=lamp, [x,y,z]=pos
    const main=lamp.beats?.includes(v.beat)
    if (mount==='wall') {
      build(s.fixed,'The yard lamp’s open scroll bracket',m=>{
        m.rod(iron,[0,-.351,0],[0,-.351,.567],.023)
        m.at([0,0,.547],[0,half,0],()=>scroll(m,iron,[[0,-.879],[.076,-.526],
          [.322,-.368],[.461,-.422],[.407,-.546],[.297,-.51]],0,.023,.033))
        m.block(iron,[0,-.53,.53],[.184,.699,.086],.009)
        rosette(m,[0,-.53,.489],.079,bronze)
      },[frame(x,y,z)])
    } else if (mount==='shed') {
      build(s.fixed,'Hanger from the glass roof',m=>{
        m.rod(iron,[0,.521,0],[0,.819,0],.015)
        m.block(iron,[0,.765,0],[.285,.066,.162],.008)
      },[frame(x,y,z)])
    } else {
      posts.push(frame(x,0,z))
      s.block(x,z,.426,.426)
    }
    const on=main||s.late
    ;(on?hot:cold).push(frame(x,y,z))
    if (!on) continue
    if (main) {
      // An exposed mantle casts in all directions: a crossing can begin
      // behind it and end on the opposite pavement without a lighting cut.
      s.practical(name,{at:pos,color:0xffc985,intensity:s.late?43:v.light==='morning'?21:13,range:13.7,near:.402})
    } else {
      s.lightAt(x,y,z,0xffba74,17,8.2).name=name
    }
    spark(s.fixed,x,y,z,0xffb768,s.late?1.682:.694,s.late?.52:.182)
  }
  build(s.fixed,'Fluted iron standards and ladder rests',standard,posts)
  build(s.fixed,'Gas · incandescent mantles',m=>lantern(m,true),hot)
  build(s.fixed,'Gas · unlit chimneys',m=>lantern(m,false),cold)
}

function pillarBox(s:Stage,x:number,z:number,yaw:number) {
  const g=group(s.fixed,x,0,z,yaw)
  s.block(x,z,.653,.665)
  const red=enamel(0x972a1c)
  build(g,'Pillar box · collection plate and rain hood',m=>{
    m.turn(iron,origin,[[0,.291],[.056,.295],[.071,.264],[.099,.257],[.193,.238],
      [.229,.261],[.268,.263],[.279,.241]],44)
    m.turn(red,origin,[[.272,.236],[1.234,.236],[1.253,.261],[1.281,.249],
      [1.327,.311],[1.361,.323],[1.384,.292],[1.433,.201],[1.466,.113],[1.477,0]],44)
    for (const y of [.306,1.216,1.321,1.385]) m.hoop(tone(red,.89),[0,y,0],y<1.3?.239:.299,.009,42)
    m.block(red,[0,.811,.219],[.33,.779,.046],.016)
    m.block(iron,[0,1.164,.242],[.268,.062,.028],.007)
    m.block(red,[0,1.216,.263],[.304,.052,.093],.007)
    m.block(bronze,[0,.736,.245],[.209,.203,.013],.004)
    for (const k of signs) m.at([k*.086,.82,.252],front,()=>screw(m,origin,.006))
    for (const h of [.509,.911]) m.disc(bronze,[.16,h,.231],.016,.086,9)
    shell(m,[0,.896,.239],.118,gilt)
    m.disc(brass,[0,.446,.254],.019,.031,16)
  })
  letters(g,'POST  OFFICE',[0,1.061,.246],.28,.066,'#762920','#f0c391')
  letters(g,'COLLECTIONS',[0,.772,.254],.177,.041,'#e2d4b9','#1c2023')
  letters(g,'FIRST     LAST',[0,.696,.254],.177,.041,'#e2d4b9','#1c2023')
}

function drinkingFountain(s:Stage) {
  const x=-23.46,z=-3.829
  const g=group(s.fixed,x,0,z)
  s.block(x,z,2.113,.779)
  build(g,'Metropolitan drinking fountain and cattle trough',m=>{
    m.block(stone,[0,.258,0],[2.032,.117,.645],.017)
    for (const k of signs) {
      m.block(stone,[k*.724,.117,0],[.277,.234,.517],.017)
      m.block(stone,[0,.507,k*.286],[2.046,.473,.089],.018)
      m.block(stone,[k*.98,.507,0],[.095,.473,.543],.017)
      m.block(tone(stone,.78),[0,.742,k*.284],[2.068,.058,.112],.011)
    }
    m.block(enamel(0x476261),[0,.683,0],[1.846,.017,.479])
    m.turn(iron,[-.972,.718,0],[[0,.086],[.074,.098],[.099,.065],[.409,.041],
      [.466,.083],[.507,.041],[.594,0]],24)
    m.tube(brass,[[-.961,1.014,0],[-.881,1.059,0],[-.792,1.061,0],[-.776,1.018,0]],.018,11,14)
    m.hoop(copper,[-.776,1.022,0],.021,.006,18)
    if (!s.late) {
      m.tube(glass,sequence(22,i=>[-.776+.029*sin(pi*i/42),1.018-.331*(i/21)**2,.001*cos(i)]),.006)
      for (let j=0;j<3;j++) m.hoop(glass,[-.747,.697,0],.033+.041*j,.003,28)
    }
  })
  letters(g,'DRINKING   FOUNTAIN',[0,.518,.332],1.42,.161,'#635e52','#dbcaa6')
}

export function fixtures(s:Stage,v:Visit) {
  gaslights(s,v)
  pillarBox(s,-9.108,-3.818,0)
  pillarBox(s,17.344,3.787,pi)
  drinkingFountain(s)
}
