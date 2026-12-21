import type { Blocking } from '../../cast'
import { strideLength } from '../../cast/performance'
import { armchair, bed, bookcase, clock, desk, lamp, sofa, table } from '../../furniture'
import { brass, bronze, ebony, gilt, ivory, paint, rosewood, silver, walnut } from '../../furniture/finishes'
import { garland, rosette, screw, shell } from '../../furniture/ornament'
import { front, oval, signs, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../../world/stage'
import { ball, box, glass, group, half, lit, metal, PI, plane, put, sign, surface } from '../../world/workshop'
import { cell, collection, roomBusiness } from './gallery'
import { action, ease, ramp, type Log } from './log'
import { camera, dials, machine, picture, rack, sideboard, specimen, stairs, surgery } from './pieces'
import { plate, writingSet } from './playing'
import { extra } from './wardrobe'
import type { Visit } from './story'
import { book, copper, fixture, form, globe, Impressions, ink, iron, keyLight, oak, pane, sable, steel, trunk, zero } from './yard'

const forward = ['dining','library','gallery','cabinet','guest'] as const
const aft = ['cell','stair','lock','galley','engine','sickbay'] as const
const town = ['café','hotel','newsroom','cottage','cabin'] as const
type Room = typeof forward[number]|typeof aft[number]|typeof town[number]|'wheelhouse'
const spacing=9.6, beam=3.82, lid=3.519
const titles: Record<Room,string> = {
  dining:'Salle à manger', library:'Bibliothèque', gallery:'Grand salon',
  cabinet:'N', guest:'Professeur Aronnax', cell:'III', stair:'Passerelle', lock:'Scaphandres',
  galley:'Cuisine', engine:'Machines', sickbay:'Infirmerie', wheelhouse:'Pilote',
  café:'Café', hotel:'Fifth Avenue', newsroom:'Herald', cottage:'Loffoden', cabin:'A. Lincoln',
}

function course(s: Stage,v:Visit, room: Room, x: number, metalwork:boolean) {
  const floor=metalwork?surface('metal',0x4b656a):surface('oak',0xb47e57)
  box(s.fixed,floor,spacing,.175,beam*2,x,-.0875,0)
  const polished=metalwork?steel:brass
  const trim=metalwork?iron:walnut
  const beams=form(`Deck inlays and ceiling ribs ${metalwork}`,m=>{
    for(let j=0;j<3;j++) {
      m.outline(j===1?trim:polished,[0,.002,0],oval(8.01+j*.076,6.24+j*.076,.27),.006,7)
    }
    for(const k of signs) {
      m.block(trim,[0,.042,k*3.737],[9.6,.084,.127],.009)
      for(const y of [.192,2.746,3.32]) {
        m.block(trim,[0,y,k*3.747],[9.6,.137,.14],.012)
        m.rod(polished,[-4.8,y+.046,k*3.667],[4.8,y+.046,k*3.667],.015)
      }
      for(let j=-3;j<=3;j++){
        const dx=j*1.452
        m.block(trim,[dx,3.424,k*1.91],[.124,.19,3.82],.021)
        m.rod(polished,[dx,3.333,0],[dx,3.333,k*3.798],.014)
        m.at([dx,2.764,k*3.706],[0,k===1?PI:0,0],()=>{
          m.tube(trim,[[0,0,0],[0,.341,.093],[0,.51,.288],[0,.57,.757]],.083,13,22)
          m.tube(polished,[[0,0,.021],[0,.087,.121],[0,.32,.142],[0,.432,.343],[0,.52,.755]],.023,10,24)
          if(!metalwork) garland(m,[0,.348,.094],1.084,gilt)
        })
      }
    }
    for(let j=-22;j<=22;j++) {
      const z=j*.166
      m.block(metalwork?iron:sable,[0,.001,z],[9.593,.003,.004])
      for(const k of signs) {
        const x=k*(3.212-.339*(j%4))
        m.block(iron,[x,.0018,z+.081],[.004,.002,.161])
        for(const i of signs) screw(m,[x+.028*i,.002,z+.081],.009,polished)
      }
    }
  })
  fixture(s,beams,x,0,0)
  box(s.fixed,surface(metalwork?'metal':'ivory',metalwork?0x586177:0xefd5aa),spacing,.112,beam*2,x,lid+.056,0)
  if (!metalwork&&room!=='cabin'&&room!=='cottage') {
    plane(s.fixed,surface('rug',room==='library'?0xddbb75:0xffe1b9),5.691,3.91,x,.012,-.301,true)
  }
  if (x) {
    globe(s.fixed,x,3.001,0,metalwork?0xa7efff:0xffe0b8)
    box(s.fixed,metal(),.051,.221,.051,x,3.416,0)
    s.lightAt(x,2.813,0,metalwork?0x89ecff:0xffc87d,21,7.79)
  } else keyLight(s,`${titles[room]} · overhead globe`,true,metalwork&&(v.light==='night'||room==='engine'))
}

function threshold(s: Stage,x: number, room: Room, crafted: boolean) {
  const stock=crafted?sable:iron
  // A clear 1.88 m opening with a raised head and a flush sill.
  for(const [z,d] of [[-1.608,4.424],[3.213,1.214]]) {
    s.block(x,z,.41,d)
    box(s.fixed,surface(crafted?'panel':'metal',crafted?0x875039:0x506870),.19,lid,d,x,lid/2,z)
  }
  box(s.fixed,surface('metal',0x384550),.233,.906,2.016,x,3.066,1.603)
  fixture(s,form('Gasket and folding doors '+crafted,m=>{
    for(const k of signs) {
      m.block(stock,[0,1.288,k*1.009],[.309,2.59,.124],.014)
      for(const j of signs) {
        m.block(steel,[.127*j,1.231,k*1.076],[.024,2.495,.131],.009)
        for(let l=0;l<20;l++) m.bead(brass,[j*.146,.075+l*.128,k*1.079],.017)
        m.at([j*.127,2.778,0],[0,half*j,0],()=>shell(m,[0,-.11,.019],.239))
        m.at([j*.123,1.304,k*1.339],[0,half*j,0],()=>rosette(m,[0,0,0],.087,brass))
      }
      m.block(steel,[k*.123,2.583,0],[.071,.088,2.019],.008)
      m.rod(copper,[0,.011,k*.969],[0,2.538,k*.969],.026)
      m.tube(bronze,[[0,2.178,.959*k],[0,2.41,.916*k],[0,2.52,.781*k],[0,2.536,0]],.045,11,19)
    }
    m.block(iron,zero,[.283,.018,1.963])
    m.block(steel,[0,.01,0],[.179,.006,1.963])
  }),x,0,1.605)
  const g=group(s.fixed,x-.113,2.912,-.943,-half)
  sign(g,titles[room],1.292,.248,0,0,0)
}

function windows(s: Stage, v: Visit, x: number, room: Room, dry: boolean, main: boolean) {
  const attack=main&&v.motif==='closed'
  const grand=room==='gallery'||room==='wheelhouse'||attack
  const solid=room==='cell'||room==='engine'||room==='lock'||room==='cabinet'||room==='stair'&&!attack
  const wall=surface(dry?'wallpaper':'panel',dry?0xc99767:0xa46d4b)
  const alloy=surface('metal',0x688187)
  const w=grand?5.546:dry?3.661:2.336
  const h=grand?2.11:dry?2.075:1.287, r=grand?.755:dry?.04:.632
  const base=grand?.507:dry?.482:.955
  for(const k of signs) {
    const z=k*beam,yaw=k===1?PI:0
    if ((k===1&&!grand)||solid) {
      box(s.fixed,solid?alloy:wall,spacing,lid,.128,x,lid/2,z)
    } else {
      // A true opening, including the curved corners. The see-through
      // pane is a different mesh from the heavy frame and gasket.
      const part=form(`Pressure window ${w}`,m=>{
        const contour=oval(w,h,r,13)
        m.at([0,base+h/2-lid/2,0],front,()=>{
          const sheet=oval(spacing,lid,0).map(([a,b]):[number,number]=>[a,b+base+h/2-lid/2])
          for(const back of [true,false]) m.face(dry?oak:iron,[0,back?-.081:.046,0],sheet,back,undefined,[contour])
          m.face(pane,zero,contour)
          for(const f of [0,.056,.141,.203])m.outline(f===.056?ebony:f===.141?copper:brass,[0,.064,0],
            oval(w+2*f,h+2*f,r+f,14),f===.141?.051:.026,9)
          const border=oval(w+.286,h+.286,r+.143,15)
          for (const [u,t] of border) screw(m,[u,.114,t],.018,gilt)
          for(let i=-6;i<=6;i++) for(const j of signs) screw(m,[i*w*.051,.114,j*(h/2+.143)],.021,silver)
        })
        if(dry) {
          for (let i=-2;i<=2;i++) m.block(sable,[i*w/6,0,.04],[.047,h,.08])
          m.block(sable,[0,-.193,.04],[w,.042,.08])
        }
        for(const j of signs) {
          const edge=j*(w*.5+.474)
          m.turn(walnut,[edge,-1.63,.165],[[0,.127],[.248,.113],[.336,.082],[2.855,.096],[2.93,.164],[3.15,.163]],23)
          for(const y of [-1.33,-1.27,1.148,1.292]) m.hoop(gilt,[edge,y,.166],.114,.018)
        }
      })
      fixture(s,part,x,lid/2,z,yaw)
      if(main&&grand) {
        const slider=group(s.live,x,base+h/2,z-k*.031,yaw)
        for(const side of signs) {
          const plate=group(slider)
          box(plate,alloy,w*.51,h+.37,.078,0,0,0)
          for(let i=0;i<=14;i++) box(plate,metal(0x455361),w*.508,.037,.048,0,(i-7)*.156,.049)
          plate.name=`Shutter ${k} · ${side}`
          action(s,p=>{
            const open=v.motif==='palace'||v.motif==='journal'?0:v.motif==='shoals'?ease(p,28,28.26)-ease(p,37.1,37.43):
              v.motif==='passage'?ease(p,18.1,18.59):v.motif==='tin'?ease(p,45.7,45.959):
              v.motif==='proteus'?1-ease(p,53.83,54):v.motif==='pesca'?ease(p,55.331,55.574):
              v.motif==='heat'||v.motif==='chime'?0:v.motif==='santorin'?ease(p,95,95.061):
              v.motif==='avenger'?1-ease(p,12.213,12.321)+ease(p,12.747,12.834):
              v.motif==='closed'?ease(p,49.571,49.79):
              v.motif==='stopped'?1-ease(p,46.782,46.844):1
            plate.position.x=side*w*(.25+.581*open)
          })
        }
      }
    }
    if ((!grand||!main)&&room!=='cell') for(const j of signs) {
      const u=x+j*3.805
      fixture(s,form('Swan neck wall sconce',m=>{
        m.tube(brass,[[0,.228,.037],[0,.297,.091],[0,.361,.224],[0,.281,.224]],.014,9,13)
        rosette(m,[0,.228,.061],.066)
      }),u,2.859,z,yaw)
      globe(s.fixed,u,2.859,z-k*.219,dry?0xffb862:0xffdfaf)
    }
  }
}

function bunk(m: Workshop) {
  for(const j of signs)for(const k of signs){
    const x=k*.523,z=j*1.029
    m.disc(iron,[x,.47,z],.031,.94)
    m.bead(brass,[x,.981,z],.049,18,8)
    for(const y of [.309,.452,.824])m.rod(iron,[x,y,z],[-x,y,z],.019)
  }
  m.block(iron,[0,.338,0],[1.041,.082,2.113],.011)
  m.block(ivory,[0,.446,0],[1.022,.167,2.017],.061,.113)
  m.block(paint('damask',0x264554),[0,.531,.279],[1.039,.054,1.372],.021,.087)
  m.bead(ivory,[0,.597,-.732],[.424,.127,.237],31,14)
}

function library(s:Stage,x:number) {
  const shelves=new Impressions(),bay=bookcase()
  for(const k of signs) for(let i=-2;i<=2;i++) {
    if (k===-1&&Math.abs(i)<2) continue
    shelves.add(bay,x+i*1.492,0,k*3.458,k<0?0:PI)
    s.block(x+i*1.492,k*3.458,1.483,.456)
  }
  shelves.mount(s.fixed)
  fixture(s,sofa('#6f402e'),x,0,-2.882,0,3.04,1.01)
  for(const k of signs) {
    fixture(s,armchair('#7d492e'),x+k*3.04,0,2.069,PI,1.075,1.012)
    fixture(s,form('Book rest',m=>{
      m.disc(brass,[0,.322,0],.024,.647)
      m.disc(bronze,[0,.031,0],.196,.053)
      m.block(walnut,[0,.651,0],[.487,.047,.333],.009)
      bookAt(m)
    }),x+2.121*k,0,2.028,PI,.52,.4)
  }
}
function bookAt(m:Workshop) { m.at([0,.676,0],zero,()=>book(m,ink,true)) }

function furniture(s: Stage, v: Visit, room: Room, x:number, main:boolean) {
  const centre=room==='gallery', captain=room==='cabinet'
  if (room==='library') library(s,x)
  if (centre) {
    collection(s,x)
    for(const k of signs) {
      fixture(s,specimen(k===1?1:0),x+3.559*k,0,-2.066,-k*.451,1.42,.73)
      fixture(s,specimen(2),x+3.068*k,0,2.967,PI,1.42,.73)
      picture(s,k>0?'sunset':'dawn',x+k*4.603,1.609,-1.342,-k*half,1.65)
    }
    if(main&&v.venue==='chart') picture(s,'chart',x,1.717,-3.424,0,3.348)
    if(main&&v.motif==='camera')put(s.live,camera(),1.337,0,-2.421)
    if(main&&v.motif==='chime') fixture(s,clock(),-3.053,1.221,2.979,PI)
    if(main&&['hours','list','sealed'].includes(v.motif)) fixture(s,dials(),-3.043,1.514,-3.478)
    if(!main) fixture(s,sofa('#267577'),x,0,2.647,PI,3.053,1.013)
  }
  if (room==='guest'||room==='hotel'||room==='cabin'||room==='cottage') {
    const large=room==='hotel'||room==='guest'
    fixture(s,large?bed():form('Ship’s bunk',bunk),x-3.184,0,-2.339,0,large?2.072:1.148,2.25)
    picture(s,room==='cottage'?'snow':'dawn',x-3.152,2.159,-3.594,0,1.347)
    fixture(s,desk(),x+3.091,0,-2.92,0,1.73,.849)
    fixture(s,form('Desk calendar and ink',writingSet),x+3.091,.786,-2.918)
    fixture(s,lamp(),x+3.701,.784,-2.96)
    fixture(s,bookcase(),x+2.997,0,3.471,PI,1.47,.426)
    fixture(s,form('The travelling trunk',m=>trunk(m)),x-3.239,0,2.721,PI,.91,.672)
    picture(s,'isle',x-2.979,1.584,3.63,PI)
    if(room==='cottage') {
      for(let i=-1;i<=1;i++) fixture(s,form('Norwegian roof beam',m=>{
        m.block(rosewood,[0,0,0],[.273,.238,7.512],.016)
      }),x+3.384*i,3.234,0)
    }
  }
  if (captain||room==='sickbay') {
    fixture(s,form('Ship’s bunk',bunk),x-3.27,0,-2.142,0,1.161,2.19)
    fixture(s,form('Medicine bottles',surgery),x+3.091,0,-2.935,0,1.35,.695)
    fixture(s,dials(),x-2.689,1.721,3.459,PI)
    if(captain) {
      picture(s,v.motif==='portrait'?'family':'chart',x,1.771,-3.604,0,2.616)
      fixture(s,desk(),x+2.681,0,2.873,PI,1.72,.867)
      fixture(s,form('A private manuscript',writingSet),x+2.681,.786,2.903,PI)
      picture(s,'dawn',x+2.681,1.819,3.657,PI)
    } else {
      fixture(s,form('Ship’s bunk',bunk),x+2.85,0,2.431,PI,1.14,2.173)
      picture(s,'snow',x,1.878,-3.64)
    }
  }
  if (room==='dining'||room==='café'||room==='galley') {
    const cook=room==='galley'
    for (const k of signs) {
      fixture(s,form('Inlaid oak and porcelain',sideboard),x+3.051*k,0,cook?3.299:-3.307,cook?PI:0,2.631,.575)
      if(cook) machine(s,x+2.849*k,-2.713,true)
      else {
        fixture(s,table('tea'),x+2.901*k,0,2.472,PI,1.546,.798)
        fixture(s,form('Tea for the crossing',m=>plate(m,0,0,k+1)),x+2.91*k,.482,2.477,PI)
        picture(s,k<0?'dawn':'isle',x+2.809*k,1.808,3.636,PI)
      }
    }
    if(!main&&!cook) {
      fixture(s,table('dining'),x,0,-1.428,0,3.173,1.227)
      fixture(s,form('Bell metal and china',m=>{
        for(const k of signs)for(let i=-1;i<=1;i++)m.at([i*.751,0,k*.376],[0,k===1?0:PI,0],()=>plate(m,0,0,i+1))
      }),x,.774,-1.421)
    }
  }
  if(room==='stair'||room==='wheelhouse') {
    for(const k of signs) {
      fixture(s,stairs(),x+k*3.256,0,-2.135,0,1.34,2.142)
      fixture(s,dials(),x+k*2.734,1.516,3.455,PI)
    }
    if(room==='stair') {
      if(main&&v.motif==='closed')picture(s,'chart',x+4.602,1.718,-1.337,-half,2.718)
      else picture(s,'chart',x,1.718,-3.649,0,2.718)
    }
  }
  if(room==='engine'||room==='lock'||room==='cell') {
    if(room==='cell')cell(s,v,x)
    for(const k of signs) {
      if(room==='engine') {
        machine(s,x+2.71*k,-2.667)
        fixture(s,dials(),x+k*2.717,1.768,3.439,PI)
      } else if(room==='lock') {
        fixture(s,form('The diving wardrobe',rack),x+k*2.878,0,-3.238,0,2.418,.751)
        fixture(s,form('Diver’s sea chest',m=>trunk(m)),x+3.036*k,0,2.876,PI,.901,.679)
      }
    }
    fixture(s,form('Air vents',m=>{
      m.block(iron,zero,[1.097,.47,.118],.031)
      for(let i=-4;i<=4;i++) m.block(steel,[0,i*.043,.081],[.998,.021,.063],.003)
      for(const k of signs) for(let j=-1;j<=1;j++) m.bead(brass,[k*.528,.157*j,.052],.016)
    }),x,2.344,-3.649)
  }
  if(room==='newsroom') {
    for(const k of signs) {
      fixture(s,desk(),x+k*2.86,0,-2.762,0,1.723,.834)
      fixture(s,form('Copy and ink',writingSet),x+k*2.76,.786,-2.762)
      fixture(s,bookcase(),x+k*2.906,0,3.431,PI,1.46,.447)
      picture(s,'paper',x+3.135*k,1.917,-3.618)
    }
  }
}

// The copy crosses the adjoining room once. In the café the readers see
// the cartoon; in the newsroom they recoil from the demonstrated tusk.
export function newspaperCompany(r:Log, send:number, delivered:number, react:number, settle:number) {
  const {s,v}=r
  const cafe=v.motif==='papers'
  const reacting=()=>r.position>=react&&r.position<settle
  extra(s,v,'press',-2.967,-1.841,[0,0],()=>r.position<delivered?'read':'listen')
  extra(s,v,'teacher',2.921,-1.58,[-.1,0],()=>reacting()?'reach':'listen')
  extra(s,v,'lady',2.849,.718,[2.921,-1.58],()=>reacting()?(cafe?'talk':'brace'):'listen')
  const next=cafe?-spacing:spacing
  const motion:Blocking={steps:0,stroke:0,snap:true}
  extra(s,v,'porter',next-1.4,.955,half,(_time,_line,g)=>{
    const u=ramp(r.position,send,delivered)
    const distance=3.245*u
    g.position.x=next-1.4+distance
    g.rotation.y=half+half*ease(u,.85,1)
    motion.steps=distance/(strideLength('walk')*g.scale.y)
    motion.stroke=u
    return u>0&&u<1?'walk':'listen'
  },motion)
}

/** A complete promenade through the watertight partitions. Shift the
 * building, not the camera, so the scored room is always at the origin. */
export function chambers(s: Stage, v: Visit) {
  const where=v.venue
  const room: Room=where==='organ'||where==='port'||where==='chart'?'gallery':where as Room
  const townHouse=town.some(t=>t===room)
  const middle=room==='wheelhouse'
  const second=aft.some(t=>t===room)
  const plan: readonly Room[]=middle?['stair','wheelhouse','engine','galley']:
    room==='cottage'?['cabin','cottage','galley','dining']:
    room==='cabin'?['cabin','dining','stair','galley']:
    townHouse?['newsroom','café','dining','hotel','library']:second?aft:forward
  const current=plan.indexOf(room)
  if(current<0) throw Error(`Unknown chamber ${room}`)
  const left=-current*spacing-spacing/2,right=left+spacing*plan.length
  s.inside=true
  s.bounds=[left+.318,right-.318,-beam+.317,beam-.317]
  plan.forEach((name,i)=>{
    const x=(i-current)*spacing, metalwork=aft.some(t=>t===name)||name==='wheelhouse'
    course(s,v,name,x,metalwork)
    windows(s,v,x,name,townHouse,i===current)
    furniture(s,v,name,x,i===current)
    if(i>0) threshold(s,x-spacing/2,name,!metalwork)
    if(!metalwork&&!townHouse) for(const k of signs) {
      ball(s.fixed,lit(0xffebbd),.15,.039,.128,x+k*2.18,3.327,1.593)
    }
  })
  for(const x of [left,right]) {
    box(s.fixed,surface(townHouse?'panel':'metal'),.154,lid,2*beam,x,lid/2,0)
    const g=group(s.fixed,x+(x===left?.088:-.088),1.957,0,x===left?half:-half)
    box(g,glass(0xc6c18c),3.231,.96,.017,0,0,0)
    sign(g,townHouse?titles[room]:'MOBILIS IN MOBILI',2.18,.327,0,0,.024)
  }
  const far=current>=plan.length/2?left+1.066:right-1.066
  s.hideaway(far,.258,far<0?half:-half)
  roomBusiness(s,v)
  if (room==='engine'||room==='galley'||room==='lock') {
    extra(s,v,'crew',-2.955,-1.298,PI,'reach')
    extra(s,v,'crew',3.037,-1.468,PI,'pull')
  } else if(v.motif==='bolts') {
    for(const k of signs)for(let i=0;i<2;i++)extra(s,v,'crew',3.291+i*.8,1.54+.61*k,[0,1],'listen',undefined,0,[29,30.36])
  } else if(v.motif==='ingots') {
    for(let i=0;i<3;i++)extra(s,v,'crew',3.161+i*.71,1.456,[0,-.5],'pull',undefined,0,[70.394,71])
  } else if(v.motif==='afloat') {
    for(const k of signs) {
      extra(s,v,'islander',k*2.186,-2.392,[0,-.73],'listen',undefined,0,[99,103])
      extra(s,v,'islander',k*1.141,-2.743,[0,-.73],'idle',undefined,0,[99,103])
    }
  }
}
