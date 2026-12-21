import { Group } from 'three'
import { brass, bronze, gilt, paint, silver, tone, walnut, type Paint } from '../../../furniture/finishes'
import { oval, pi, radial, sequence, signs, type Workshop } from '../../../furniture/workshop'
import { build } from '../london/atelier'
import { blueSteel, cream, hinge, indiaRubber, origin } from './joinery'

const { sin, cos } = Math
const wrought = paint('metal',0x3c3435)
const side: [number,number,number] = [0,0,-pi/2]
type Tyre = 'iron'|'solid'|'wire'

/** Viewed down the axle, not along the line of travel. The ash spokes go
 * into mortices on alternating sides of the nave. Wire ones cross in pairs. */
function wheel(m: Workshop, tyre: Tyre, r: number, colour: Paint) {
  const fine = tyre==='wire', motor = tyre==='solid'
  const rim = fine ? .014 : motor ? .121 : .048
  const w = fine ? .018 : motor ? .112 : .038
  const h = fine ? .028 : motor ? .145 : .096
  const axle = fine ? .027 : motor ? .106 : .061
  m.at(origin,side,()=>{
    m.turn(wrought,origin,[[-h,axle*.64],[-h*.92,axle],[-h*.54,axle*1.08],[0,axle],
      [h*.64,axle*1.12],[h*.85,axle],[h*.93,axle*.87],[h,axle*.64]],28)
    for (const k of signs) {
      m.hoop(brass,[0,h*.84*k,0],axle*1.01,axle*.073,28,7)
      m.disc(colour,[0,h*.42*k,0],1.27*axle,h*.23)
    }
    m.turn(brass,[0,h,0],[[-.01,axle*.81],[.004,axle*.74],[.007,axle*.54],[.023,axle*.46]],14)
    radial(fine?24:14,(a,j)=>m.at(origin,[0,a,0],()=>{
      const k = j%2===1 ? -1 : 1
      if (fine) {
        m.rod(silver,[k*.021,k*h*.51,.016],[0,-k*.003,r-rim],.00154,.00132,6)
        m.bead(brass,[0,-k*.003,r-rim],.0033,7)
      } else {
        m.tube(colour,[[0,0,axle],[0,0,axle+.043],[0,.005*k,r*.57],[0,.011*k,r-rim]],
          [motor?.034:.022,motor?.029:.021,.014,.019],10)
        m.tube(tone(colour,1.28),[[0,0,r-rim-.017],[0,0,r-rim+.011]],.024,10)
        m.bead(brass,[0,w+.003,r-rim*.61],[.009,.005,.009])
        m.rod(gilt,[0,.021,axle+.018],[0,.016+k*.01,r-rim-.025],.0017)
      }
    }))
    // No disc under the spokes: run the section round, including inside face.
    const felloe = (p: Paint, radius: number, inside: number, half: number) =>
      m.turn(p,origin,[[-half,inside],[-half,radius-.004],[-half*.77,radius],[half*.77,radius],
        [half,radius-.004],[half,inside],[half*.78,inside-.002],[-half*.79,inside-.002],[-half,inside]],64,1,false)
    felloe(colour,r-rim*.26,r-rim,w)
    felloe(tyre==='iron'?blueSteel:indiaRubber,r,r-rim*(motor?.61:.28),w*1.07)
    if (!fine) {
      m.hoop(brass,[0,w,0],r-rim*.82,.0027,72)
      m.hoop(cream,[0,-w,0],r-rim*.82,.0025,72)
    }
    if (motor) radial(64,a=>m.at(origin,[0,a,0],()=>{
      for (const k of signs) m.rod(indiaRubber,[0,0,r-.004],[.018,k*w,r-.004],.007)
    }))
  })
}

/** Elliptic leaf springs with apart leaves at the ends and binding plates
 * through the middle; brass shackles rather than a solid valance. */
function spring(m:Workshop,x:number,y:number,z:number,size:number) {
  for (const k of signs) {
    for (let i=0;i<4;++i) {
      const d = size*(.395-.057*i)
      m.patch(blueSteel,4,20,(u,v)=>{
        const q = (2*v-1)*d, a = 2*pi*u
        return [x+.038*sin(a),y+k*(.12-.012*i-.115*(q/(size*.395))**2)+.006*cos(a),z+q]
      },true)
    }
    m.block(bronze,[x,y,z+.166*k],[.057,.208,.029],.004)
    m.at([x,y,z+size*.39*k],side,()=>{
      m.hoop(wrought,origin,.023,.008,14)
      m.rod(brass,[0,-.047,0],[0,.047,0],.008)
      m.disc(gilt,[0,.046,0],.014,.013,6)
    })
  }
}

export function runningGear(root: Group, kind: Tyre, colour: Paint, track: number,
  ...pairs: [z: number, radius: number][]) {
  const masters = new Map<number,Group>()
  const all: {g:Group;r:number}[] = []
  for (const [z,r] of pairs) {
    build(root,'Axle and pinned springs',m=>{
      const small = kind==='wire'
      m.rod(wrought,[-track,r,z],[track,r,z],small?.009:.037,small?.009:.037,14)
      for (const k of signs) {
        if (!small) spring(m,k*track*.75,r+.124,z,kind==='solid' ? 1.68 : 1)
        const centre = k*track*.75
        m.at([centre,r,z],side,()=>m.turn(bronze,origin,
          [[-.062,.04],[-.04,.056],[.04,.056],[.062,.04]],17))
      }
    })
    for (const k of signs) {
      const spare = masters.get(r)
      const g = spare ? spare.clone() : hinge(root,'Rolling stock',[0,0,0],m=>wheel(m,kind,r,colour))
      if (!spare) masters.set(r,g)
      else root.add(g)
      g.position.set(k*track,r,z)
      g.rotation.y = k>0 ? 0 : pi
      g.name = `${kind} wheel · ${k>0 ? 'near' : 'far'}`
      all.push({g,r})
    }
  }
  return (distance:number) => {
    for (const {g,r} of all) g.rotation.x = distance/r
  }
}

/** One gas-proof kerosene case. The street scenes with wheels all play
 * by day: these lenses are reflectors, not glowing imitations of lamps. */
export function carriageLamp(m: Workshop) {
  m.turn(blueSteel,origin,[[-.171,.022],[-.154,.041],[-.12,.028],[-.105,.052],[-.081,.067]],12)
  m.block(brass,origin,[.141,.161,.127],.009)
  for (const k of signs) {
    m.block(wrought,[k*.074,0,0],[.015,.138,.09],.004)
    m.rod(brass,[k*.077,-.081,-.079],[k*.077,.081,-.079],.005)
  }
  m.at([0,0,.069],[pi/2,0,0],()=>{
    m.disc(silver,origin,.059,.012,28)
    m.hoop(wrought,[0,.009,0],.061,.006,31)
    m.bead(paint('prism',0xffeabb),[0,.014,0],[.057,.021,.057],24,12)
  })
  m.turn(wrought,origin,[[.078,.088],[.087,.088],[.119,.029],[.126,.027],[.144,.04],[.147,.038]],16)
  m.hoop(gilt,[0,.081,0],.088,.0026,20)
  m.bead(brass,[0,.155,0],.009)
}

export function bench(m: Workshop, width:number, colour:Paint) {
  m.block(walnut,[0,-.115,0],[width,.082,.45],.013)
  m.block(colour,[0,-.049,0],[width-.006,.099,.472],.038,.057)
  m.outline(tone(colour,.7),[0,-.052,0],oval(width,.474,.058),.0038)
  for (const k of signs) m.tube(blueSteel,
    [[k*(width*.5-.029),-.14,.2],[k*(width*.5-.029),-.14,-.23],
      [k*(width*.5-.029),.29,-.299],[k*(width*.5-.029),.385,-.287]],.018,8,12)
  m.at([0,.179,-.247],[-.165,0,0],()=>{
    m.block(colour,origin,[width,.442,.122],.05)
    for (let j=0;j<3;++j) for (let i=0;i<7;++i) {
      const x = (i-3+.33*(j%2))*width/8, y=.118*(j-1)
      m.bead(tone(colour,.57),[x,y,.06],[.019,.019,.004])
      m.bead(brass,[x,y,.064],[.008,.008,.006])
      if (j!==2 && i<6) for (const k of signs) {
        m.rod(tone(colour,1.23),[x,y,.06],[x+width*.06*k,y+.059,.063],.0026)
      }
    }
    m.tube(tone(colour,1.34),sequence(18,i=>[width*(i/17-.5)*.93,.172+.008*cos(i*.36),.057]),.004)
  })
}
