import * as F from '../../furniture'
import { brass, gilt, ivory as bone, satinwood, walnut } from '../../furniture/finishes'
import { radial, signs } from '../../furniture/workshop'
import { actor, alternate, ivory, linen, navy, pace } from '../acting'
import { pillar } from '../architecture'
import { horse } from '../boroughs/victoria'
import { furnish, teaService } from '../dressing'
import { brass as gold, chalk, iron, paint, wood } from '../estates/finishes'
import { Mason } from '../estates/mason'
import { flowers, grasses } from '../garden'
import { lantern } from '../grounds/forge'
import { inset, path } from '../grounds/landscape'
import { pave } from '../grounds/paving'
import { bench, luggage, sundial } from '../grounds/sculpture'
import { vine } from '../grounds/vines'
import { boater, wireless } from '../interiors/collections/leisure'
import { parcel } from '../interiors/collections/shop'
import { postbox } from '../interiors/collections/voyage'
import { washday } from '../interiors/collections/wardrobe'
import { envelope, paper } from '../interiors/curios'
import { basket, exhibit, shoes, stand } from '../interiors/heirlooms/bench'
import { racquets } from '../interiors/heirlooms/games'
import { enamel, fabric, print } from '../interiors/studio'
import type { Stage } from '../stage'
import { box, group, half, PI, surface } from '../workshop'
import { awning, border, copse, croquet, games, nursery, tea } from './gardens'
import { clipped, footprint, lamppost, parked } from './plan'

/** A pair of saddled polo ponies, facing inward at a hitching bar. */
export function stable(s: Stage, x: number, z: number, direction: number) {
  const g=group(s.fixed,x,0,z,direction*half)
  const m=new Mason(false)
  const leather=paint('timber',0x583122,.476)
  for (const k of signs) {
    const u=k*1.63
    horse(s.fixed,x,z-direction*u,direction*half)
    footprint(s,x,z-direction*u,1.046,2.793,direction*half)
    const post=m.at(k*2.715,0,1.833)
    post.turn(wood,0,0,0,[[.114,0],[.116,.21],[.093,.298],[.087,1.061],[.128,1.166],[.127,1.311]],20)
    post.turn(gold,0,1.314,0,[[.139,0],[.138,.043],[.093,.054],[.051,.103],[0,.104]],24)
    post.bead(gold,0,1.467,0,.074,.104,.074,20)
    m.tube(leather,[[u,1.743,1.244],[u+.126,1.208,1.518],[u,1.091,1.692],
      [u,1.254,1.841],[u+.014,1.177,1.934],[u+.043,1.094,1.832]],.013,.013,10,31)
    for (let i=0;i<5;i++) m.at(u+i*.019,1.166,1.833,0,half)
      .turn(leather,0,0,0,[[.099,0],[.101,.016]],26)
  }
  m.at(0,1.166,1.833,0,half).turn(wood,0,-2.732,0,[[.092,0],[.092,5.464]],26)
  m.assemble(g)
  s.block(x+direction*1.833,z,.261,5.669)
  exhibit(s,'Saddle soap and the groom’s boots',[x,z,direction*half],1.062,.56,p=>{
    shoes(p,[-.25,0,.037],true)
    basket(p,[.222,0,0],.221,.198)
    p.disc(bone,[.181,.191,.013],.082,.059)
    p.hoop(gilt,[.181,.214,.013],.082,.007)
  })
}

function rental(s: Stage) {
  // Visitors can step up between the posts. Everything below rests on
  // the real planked porch, above the return from the brick path.
  exhibit(s,'Nick’s mail and morning paper',[-5.57,3.31,half],1.03,.473,m=>{
    stand(m,1,.449,.715)
    paper(m,[-.263,.717,0],print.tribune,-.112,.312,.397)
    envelope(m,[.013,.716,.028],.332)
    m.at([.297,.719,0],[0,.344,0],()=>boater(m))
    shoes(m,[.209,.003,.019],false)
  }).position.y=.134
  exhibit(s,'Back door shopping basket',[-12.463,2.63,-half],1.134,.574,m=>{
    basket(m,[-.22,0,0],.256,.275)
    parcel(m,[.224,0,.036],.36,.186,.29)
    parcel(m,[.211,.186,.029],.252,.108,.167,undefined,-.123)
  })
  if (s.id==='garden' || s.id==='arrival' || s.id==='rolls') mower(s,-6.96,6.323,.098)
}

/** Curved helical blades of a push reel and a split ash handle. */
function mower(s: Stage, x:number, z:number, yaw:number) {
  exhibit(s,'The gardener’s lawn roller and grass box',[x,z,yaw],.871,1.473,m=>{
    const green=enamel(0x215441), red=enamel(0x9d3b26)
    for (const k of signs) {
      m.at([k*.312,.193,.329],[0,0,half],()=>{
        m.hoop(green,[0,0,0],.166,.028,48)
        m.hoop(gilt,[0,.023,0],.168,.008,48)
        radial(10,a=>m.rod(green,[0,0,0],[.166*Math.cos(a),0,.166*Math.sin(a)],.011))
        m.disc(brass,[0,0,0],.034,.087)
      })
      m.rod(green,[k*.269,.196,.329],[k*.124,.59,-.079],.022,.019)
      m.rod(satinwood,[k*.124,.59,-.079],[k*.067,1.016,-.613],.024,.022)
    }
    m.rod(walnut,[-.341,1.016,-.611],[.341,1.016,-.611],.032,.032,24)
    m.rod(brass,[-.331,.194,.324],[.331,.194,.324],.028)
    radial(6,a=>m.patch(red,39,4,(u,v)=>{
      const t=a+u, r=.111+v*.051
      return [(u-.5)*.481,.194+r*Math.cos(t),.324+r*Math.sin(t)]
    }))
    m.block(green,[0,.044,-.009],[.508,.029,.359],.01)
    m.block(green,[0,.116,-.171],[.507,.14,.022],.005)
  })
}

export function westWalks(s: Stage) {
  const dusk = s.late || s.light==='dusk'
  const active = !['light','garden','silent'].includes(s.id)
  rental(s)
  // A circuit of the cottage. The seaward track connects both piers,
  // and the side passage reaches the back door and working garden.
  path(s,[[-.92,-7.852],[-5.04,-7.917],[-9.73,-8.36],[-15,-7.41],[-18.2,-8.07],[-20.8,-9.96]],1.119,'sand',false)
  path(s,[[-14.68,-7.544],[-14.74,1],[-14.493,7.517],[-14.97,11.22],[-18.18,13.98],[-23.04,15.31]],1.653,'drive')
  path(s,[[-14.81,1],[-11.842,1]],1.253,'stone')
  path(s,[[-14.46,7.386],[-9.251,7.9],[-5.916,9.25],[-1.17,10.02],[-2.68,13.15],[-3.31,16.98],[-2.72,22.451],[-.774,26.569]],1.488,'sand',false)
  path(s,[[-15.12,20.9],[2.4,20.9]],1.862,'stone')
  path(s,[[9.483,2.864],[10.718,7.215],[10.172,11.435],[8.489,16.61],[10.146,20.721],[15.557,22.992],[19.2,26.17]],2.788,'drive',false)
  path(s,[[2.37,20.9],[5.19,20.693],[9.344,19.642]],1.76,'drive',false)
  copse(s,[[-27.38,-6.534,11.4],[-11.215,-6.268,9.2],[-18.752,-2.38,10.2],[-9.216,10.82,10.73],
    [-28.571,12.62,12.71],[-27.63,17.173,8.83],[-13.865,14.723,8.55],[5.681,12.642,11.46],
    [11.933,17.971,9.937],[25.96,-5.971,12.73],[25.335,4.417,9.529],[26.493,17.225,11.76],
    [4.938,24.338,9.351],[8.956,28.748,12.728],[-15.918,28.06,10.74],[-27.811,29.846,12.477]])
  grasses(s.fixed,2.145,13.76,6.82,4.207,.193)
  grasses(s.fixed,-17.617,-5.392,5.935,1.866,.288)
  clipped(s,-16.323,23.487,8.79,1.008,half)
  clipped(s,-13.236,-1.672,2.809,.628,half)
  clipped(s,4.084,28.697,6.48,1.229)
  clipped(s,24.451,14.159,5.14,1.424,half)
  border(s,-23.151,5.451,4.582,half,'wild')
  border(s,-16.357,2.83,5.015,half,'rose')
  border(s,-8.516,14.284,5.372,0,'blue')
  border(s,-9.069,23.474,7.218,0,'rose')
  border(s,4.494,18.467,4.5,0,'wild')
  border(s,24.352,8.366,4.317,half,'blue')
  nursery(s,-22.697,-.971,half)
  awning(s,-18.81,9.719,0,0x547776,dusk && active)
  exhibit(s,'Zinc tub and washboard',[-17.019,8.808,-.431],1.049,.824,washday)
  exhibit(s,'The gardener’s seed baskets',[-17.366,10.523,-.291],1.49,.817,m=>{
    basket(m,[-.354,0,.017],.342,.322)
    basket(m,[.282,0,-.046],.226,.245)
    shoes(m,[.492,0,.212],true)
  })
  croquet(s,-22.123,22.417)
  games(s,-5.9,26.272,.299,'chess')
  bench(s,1.913,27.453,PI)
  bench(s,-10.673,-9.466,.242)
  bench(s,-21.611,1.782,half)
  lamppost(s,-13.384,9.81,dusk)
  lamppost(s,6.974,18.946,dusk && active,true)
  if (s.id==='garden' || s.id==='rolls') {
    parked(s,'ford',14.526,23.065,-1.921)
    luggage(s,17.357,24.38,.267)
  }
  s.company.push(()=>{
    if(s.id==='light') return
    if(s.id==='silent') {
      actor(s,'guest',0,0,0,pace([17.872,25.688],[13.03,25.688],[14,22],'listen',10),
        {name:'A man from the garage',color:'#252931'})
      return
    }
    if (s.id==='garden') {
      actor(s,'guest',0,0,0,pace([17.28,23.317],[20.93,23.829],[17.357,24.38],'kneel',4),
        {name:'The grocer’s man',color:'#765844'})
      return
    }
    const inRain = s.light==='rain'
    actor(s,'guest',-21.66,-.663,[-22.697,-.971],alternate(2.44,'reach','idle'),
      {name:'The gardener',color:'#716743',delay:1.937})
    if(s.id==='invitation') {
      actor(s,'guest',0,0,0,pace([9.432,11.692],[9.116,15.878],[14.395,15.827],'listen',4),
        {name:'A chauffeur',color:'#518297'})
      return
    }
    actor(s,'lady',0,0,0,pace([-14.631,6.99],[-14.625,1.002],[-12.19,1],'listen',4.6,2.17),
      {name:'Nick’s housekeeper',color:'#88838b',scale:.98,prop:inRain ? 'umbrella' : undefined,delay:4.118})
    if(!inRain) {
      actor(s,'guest',0,0,0,pace([9.141,2.417],[10.929,3.21],[13.1,3.4],'reach',5.4),
        {name:'The hall porter',color:'#353a46',prop:'letter'})
    }
    if(s.id==='cottage' || s.id==='rolls') {
      actor(s,'lady',-24.992,21.43,[-22.392,19.582],alternate(1.81,'reach','talk'),{name:'A neighbour',color:'#ab807d'})
      actor(s,'guest',-22.872,19.482,[-24.992,21.43],alternate(7.51),{name:'A neighbour',color:linen})
    }
  })
  if(s.id==='garden' || s.id==='arrival') s.hideaway(-20.372,8.779)
  else if(s.id==='light' || s.id==='west' || s.id==='cottage') s.hideaway(-23.11,-20.51)
  else s.hideaway(-10.2,26.8,PI)
}

/** Open the returns behind the porch rail into a chain of marble verandas.
 * The uprights flank the new routes; no cuts through the Georgian facade. */
function gallery(s: Stage, k: number) {
  const x=k*8.596, z=5.303
  const g=group(s.fixed,x,0,z)
  box(g,surface('marble'),4.892,.309,3.464,0,-.145,0)
  pave(g,'marble',4.892,3.464,.015)
  box(g,surface('plaster',0xe4d8b8),4.702,.238,3.658,.155*k,4.4,0)
  const m = new Mason(false)
  const blue=paint('cut',0x396261)
  for(const d of signs) {
    m.block(chalk,0,4.159,d*1.595,4.912,.278,.205,.011)
    for(let i=-11;i<=11;i++) m.block(blue,i*.214,4.019,d*1.614,.086,.088,.193,.011)
  }
  for(const u of [-1.599,-.68,.68,1.599]) m.block(chalk,u,4.226,0,.113,.124,3.344,.009)
  for(const u of [-2.306,2.306]) m.block(blue,u,.019,0,.037,.011,3.386)
  m.block(iron,0,3.945,0,.032,.722,.032)
  m.assemble(g)
  pillar(g,k*2.057,-1.422,4.293,.184)
  s.block(x+k*2.057,z-1.422,.549,.549)
  vine(g,-2.487,4.171,-1.684,4.986,k*826)
  const on=s.late || s.light==='dusk'
  lantern(g,0,3.274,0,on)
  if(on) s.lightAt(x,3.274,z,0xffcd93,8.61,6)
  if(k<0) {
    exhibit(s,'Estate correspondence and sealing wax',[x,6.241,PI],.939,.549,postbox)
    exhibit(s,'Two ash frames for the lawn',[x-1.393,6.22,PI],.912,.462,racquets)
  } else {
    exhibit(s,'Crystal detector and loop aerial',[x,6.142,PI],1.082,.619,wireless)
    const table=furnish(s,F.table('side'),.683,.683,x-1.481,6.14)
    flowers(table,0,.723,0,0xffc6c4)
  }
}

export function eastWalks(s: Stage) {
  const warm = s.late || s.light==='dusk'
  for(const k of signs) {
    gallery(s,k)
    path(s,[[12.369*k,1.489],[12.74*k,6.239],[12.489*k,14.344],[9.277*k,17.803],[7.744*k,18.572]],1.692,'drive')
    border(s,k*14.224,6.51,5.765,half,'rose')
    clipped(s,k*14.212,12.277,4.958,1.051,half)
    lamppost(s,k*11.128,15.937,warm)
  }
  path(s,[[-8.112,18.54],[7.718,18.54]],1.85,'stone')
  path(s,[[-.343,-14.153],[-7.838,-14.248],[-12.2,-14.43]],1.056,'sand',false)
  path(s,[[-12.157,-14.443],[-13.056,-8.248],[-13.411,-3.182],[-12.369,1.489]],1.571,'drive')
  path(s,[[-12.38,1.735],[-16.26,-.943],[-21.094,.226],[-22.973,5.77],[-22.873,13.637]],1.822,'drive',false)
  path(s,[[12.369,1.489],[14.85,-4.93],[16.237,-7.278],[19.316,-7.321]],1.383,'drive')
  copse(s,[[-21.134,-11.639,9.481],[-23.724,-6.748,10.65],[-19.511,-3.672,8.118],[-13.66,2.974,9.156],
    [-14.221,16.111,11.426],[-22.173,18.615,10.61],[10.217,19.78,9.63],[24.392,16.852,10.733],
    [23.227,6.098,8.459],[18.854,3.111,10.613],[15.086,-1.325,8.08],[23.611,-12.713,11.768]])
  stable(s,-20.871,6.76,1)
  exhibit(s,'Brushes and towels at the stable gate',[-22.535,12.339,half],.976,.844,washday)
  nursery(s,18.209,-3.581,-half)
  croquet(s,18.922,12.51)
  games(s,-19.176,17.372,.32,'bridge')
  inset(s.fixed,-20.515,-7.434,2.492,1.923)
  sundial(s,-20.515,-7.434)
  bench(s,-22.172,-6.187,1.989)
  border(s,-18.384,-10.672,4.096,0,'blue')
  border(s,15.724,18.821,7.31,0,'rose')
  const drinks=furnish(s,F.table('side'),.697,.697,-.77,5.879)
  teaService(drinks,.72)
  if(s.id==='sound') {
    exhibit(s,'High summer · tennis whites',[2.651,2.491,.137],1.179,.61,m=>{
      stand(m,1.151,.564,.633)
      for(const k of signs) m.block(fabric(0xfff6e5),[.216*k,.673,.018],[.397,.079,.419],.029)
      m.at([.226,.724,0],[0,.261,0],()=>boater(m))
    })
  }
  if (s.id==='east') tea(s,-23.416,-2.923)
  s.company.push(()=>{
    actor(s,'guest',-18.45,5.62,[-20.871,5.13],alternate(2.641,'reach','listen'),
      {name:'The head groom',color:'#90664d'})
    if (s.id==='veranda') return
    actor(s,'guest',0,0,0,pace([-16.34,9.119],[-16.763,3.037],[-20.83,5.147],'listen',4.416,1.833),
      {name:'A stable hand',color:'#a29772',delay:1.82,scale:.961})
    if (s.id==='supper') {
      actor(s,'guest',0,0,0,pace([-2.68,2.011],[-2.667,.187],[-1.93,0],'talk',6.1),
        {name:'The butler',color:'#242432',delay:2.18})
      actor(s,'lady',0,0,0,pace([7.339,4.663],[10.123,4.663],[8.596,6.142],'idle',5.731),
        {name:'A parlour maid',color:'#525168',scale:.986})
    } else {
      actor(s,'guest',0,0,0,pace([-8.472,5.34],[-3.439,5.338],[.122,-.71],'listen',4.629),
        {name:'The butler',color:navy,delay:2.91})
      actor(s,'lady',16.037,11.897,[18.54,9.382],alternate(0,'reach','listen'),{name:'A guest on the lawn',color:'#97b2a9'})
      actor(s,'guest',18.12,9.779,[16.037,11.897],alternate(5.7),{name:'A guest on the lawn',color:ivory})
    }
    actor(s,'lady',0,0,0,pace([3.757,18.54],[-4.073,18.54],[-19.176,17.372],'idle',4.72,1.032),
      {name:'The housekeeper',color:'#69636b',prop:'letter',delay:3.935})
  })
  if (s.id==='veranda' || s.id==='supper') s.hideaway(-14.56,-25.01)
  else s.hideaway(21.586,5.368)
}
