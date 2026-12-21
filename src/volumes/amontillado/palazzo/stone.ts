import { brass, bronze, ebony, gilt, rosewood, tone } from '../../../furniture/finishes'
import { garland, leaf, rosette, shell } from '../../../furniture/ornament'
import { front, mix, oval, pi, radial, ring, sequence, signs, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { group, random } from '../../../world/workshop'
import { lanternSky } from './painting'
import { carve, ground, origin, scan, verdigris, type Palace } from './shop'

const { sin, cos, ceil, min, max } = Math
const alabastro = ground(0xfff3d7), nero = ground(0x413f3a), rosso = ground(0x9a4635), verde = ground(0x546661)
const warmGold = tone(gilt,.76)

/** Ogee in cross-section, hollow flutes and a pair of ionic scrolls.
 * Profile feet stop precisely on the reveal; the fillets are real gaps. */
function lesene(m: Workshop) {
  for (const [y,w,h,d] of [[.064,.307,.128,.147],[.182,.266,.121,.117],[.269,.298,.061,.154],
    [.324,.273,.054,.116],[2.101,.259,.068,.115],[2.156,.294,.058,.133],[2.347,.312,.093,.152],
    [2.404,.343,.043,.171],[2.439,.365,.035,.187]]) {
    m.block(alabastro,[0,y,d/2],[w,h,d],.007)
  }
  m.block(verde,[0,1.204,.037],[.233,1.751,.083],.006)
  for (let j = -3; j <= 3; ++j) {
    m.patch(alabastro,10,6,(u,v)=>{
      const chisel=sin(pi*u)**.7*min(1,v*7,(1-v)*7)
      return [j*.032+.0316*(u-.5),.351+1.715*v,.105-.021*chisel, .98-.35*chisel]
    })
    m.bead(brass,[.032*j,.374,.101],[.011,.026,.009])
  }
  for (const k of signs) {
    m.tube(warmGold,sequence(51,i=>{
      const a=2.87*pi*i/50, r=.066-.00116*i
      return [k*(.092-r*cos(a)),2.246+r*sin(a),.141+r*.34]
    }),[.017,.011,.009],9)
    m.bead(verdigris,[k*.094,2.247,.156],[.019,.019,.013])
    m.tube(bronze,[[k*.074,2.162,.08],[k*.126,2.254,.098],[k*.145,2.309,.139]],.032,9,9)
  }
  shell(m,[0,2.153,.148],.133)
  for (const y of [.296,2.137,2.387]) m.block(warmGold,[0,y,.139],[.303,.011,.016],.003)
  rosette(m,[0,.174,.116],.053)
}

function lunette(m: Workshop) {
  garland(m,[0,0,.01],.585,warmGold)
  shell(m,[0,-.063,.043],.186)
  for(const k of signs) {
    m.at([k*.13,-.015,.024],[0,0,-k*.75],()=>leaf(m,brass,origin,.147,.048,.029*k))
    m.bead(gilt,[k*.192,.03,.032],[.021,.028,.021])
  }
}

type Mode = 'outside' | 'paired' | 'torch' | 'stone' | 'plain'
export type Opening = { at: number; r: number; spring?: number; rise?: number; sill?: number }
type Bay = { x: number; r: number; spring: number; rise: number; sill: number }

function archivolt(m: Workshop, { r, spring, rise }: Bay, crypt: boolean) {
  const section = [[0,.155,.62],[.002,.188,.85],[.012,.195,1],[.024,.193,1],[.029,.181,.69],
    [.041,.177,.65],[.049,.19,.86],[.055,.202,.96],[.064,.213,1],[.08,.22,.93],
    [.109,.22,1],[.124,.214,.91],[.135,.193,.84],[.141,.213,1],[.153,.226,1],[.17,.226,.96],
    [.175,.206,.81],[.19,.205,.89],[.19,.151,.46]]
  m.patch(crypt ? ground(0x9a927d) : alabastro,56,section.length-1,(u,_v,_i,j)=>{
    const a = (1-u)*pi, [d,z,light]=section[j]
    return [(r+d)*cos(a),spring+(rise+d)*sin(a),z,light,r*a,d]
  })
  for(const d of [.031,.131]) m.tube(crypt ? bronze : gilt,
    sequence(61,i=>[(r+d)*cos(i*pi/60),spring+(rise+d)*sin(i*pi/60),.206]),.007,7)
  for(let j = 0; j < 17; ++j) {
    const a=(j+.5)*pi/17
    if(crypt) {
      m.tube(ground(0x54493c),[[r*cos(a),spring+rise*sin(a),.202],
        [(r+.188)*cos(a),spring+(rise+.188)*sin(a),.228]],.004)
    } else {
      m.at([(r+.092)*cos(a),spring+(rise+.09)*sin(a),.225],[0,0,a-pi/2],()=>{
        m.bead(warmGold,origin,[.013,.023,.01])
        for(const k of signs) leaf(m,warmGold,[k*.011,-.021,0],.039,.008,k*.011)
      })
    }
  }
}

/** Wall endpoints run from left to right as seen from the *room*.
 * Opening.at is a world coordinate on the long axis. The same interval
 * cuts the structure and its collision plan. Angle jambs carry through
 * the full 32 cm thickness, even on the backs of the arches. */
export function wall(p: Palace, start: XY, end: XY, h: number,
  holes: Opening[] = [], mode: Mode = 'outside', y = 0) {
  const [x,z] = start, dx=end[0]-x, dz=end[1]-z, width=Math.hypot(dx,dz)
  const yaw = Math.atan2(-dz,dx), sign = (dx || dz)/width
  const at: P = [x+dx/2,y,z+dz/2]
  const g = p.place(`Stucco and cut work · ${x}, ${z} to ${end}`,at,yaw)
  const bays = holes.map(({at,r,spring=2.36,rise=r,sill=0}) =>
    ({x:sign*(at-(dx ? x : z))-width/2,r,spring,rise,sill})).sort((a,b)=>a.x-b.x)
  const crypt = mode==='stone', twin = mode==='paired'||mode==='torch'
  const front: number[] = twin ? [0,pi] : [0]
  const finish = scan(crypt?'limestone':'plaster',crypt?0xc7b799:0xfff4df,1.86,crypt?.71:.034)
  function block(a: number,b: number) {
    const center=(a+b)/2, thick = .538
    p.s.block(at[0]+center*dx/width,at[2]+center*dz/width,
      dx ? b-a : thick, dz ? b-a : thick)
  }
  function pier(m: Workshop, a: number, b: number) {
    const middle=(a+b)/2, w=b-a
    if(w<.001) return
    block(a,b)
    m.block(ground(),[middle,h/2,0],[w,h,.32])
    for (const side of front) {
      m.at([middle,0,0],[0,side,0],()=>{
        if (crypt) {
          const n = ceil(h/.315)
          for(let j=0;j<n;j++) {
            const cuts = ceil(w/.68), step=w/cuts
            for(let i=0;i<cuts;i++) m.block(tone(alabastro,.81+.15*sin(9*i+7*j)),
              [(i+.5)*step-w/2,h/n*(j+.5),.172],[step-.006,h/n-.006,.067],.012)
          }
          return
        }
        for(const [k,t,d] of [[.061,.122,.083],[.14,.04,.057],[.176,.031,.039],
          [.968,.033,.045],[1.011,.059,.067],[1.054,.028,.082]]) {
          m.block(k===1.054?warmGold:ground(0xd6bea0),[0,k,.157+d/2],[w,t,d],.004)
        }
        const trim = w-(holes.length?.59:.24)
        if (trim<.35) return
        const n = ceil(trim/.91), cell=trim/n
        for(let i=0;i<n;i++) {
          const c = (i+.5)*cell-trim/2
          m.block(ground(0xc7ad92),[c,.581,.173],[cell-.043,.682,.046],.017)
          m.block(ground(0xf0dcc0),[c,.581,.196],[cell-.104,.616,.026],.011)
          m.at([c,.581,.21],[pi/2,0,0],()=>{
            m.outline(warmGold,origin,oval(cell-.129,.582,.045,5),.004)
          })
        }
      })
    }
  }
  carve(g,m=>{
    let last = -width/2
    for (const bay of bays) {
      const {x,r,sill,rise,spring} = bay
      pier(m,last,x-r)
      last=x+r
      if (sill) {
        block(x-r,x+r)
        m.block(ground(),[x,sill/2,0],[2*r,sill,.32])
      }
      m.patch(ground(0xd5c1a4),48,1,(u,v)=>{
        const a=(1-u)*pi
        return [x+r*cos(a),spring+rise*sin(a),mix(-.16,.16,v),.83,v*.32,r*a]
      })
      for(const k of signs) {
        m.patch(ground(),48,1,(u,v)=>{
          const a=(1-u)*pi
          return [x+r*cos(a),mix(spring+rise*sin(a),h,v),k*.16]
        },false,k<0)
      }
    }
    pier(m,last,width/2)
  },finish)
  if(mode!=='plain') for(const bay of bays) for(const side of front) {
    const {x,r,spring,rise,sill} = bay
    const frame=group(g,x,0,0,side)
    frame.name=crypt?'Cut stone voussoirs':'Architrave in pale marble'
    carve(frame,m=>archivolt(m,bay,crypt),scan(crypt?'granite':'marble',0xfff3d9,1.4,crypt?.59:.085))
    if(!crypt) {
      for(const k of signs) {
        if(mode==='torch' && !side && k<0) continue
        p.stamp(frame,'Istrian marble · fluted jamb', [k*(r+.154),sill,.158],origin,
          lesene,[1,(spring-sill)/2.45,.85],1,scan('marble',0xf3e6d3,1.16))
      }
      p.stamp(frame,'Shell and acanthus · keystone',[0,spring+rise+.104,.219],origin,lunette)
    }
  }
  return g
}

function tile(m: Workshop) {
  const chip = (s:number): XY[]=>[
    [.171,s],[s,.171],[s,-.171],[.171,-s],[-.171,-s],[-s,-.171],[-s,.171],[-.171,s],
  ]
  m.mould(ground(),origin,[[-.018,chip(.248),.56],[-.005,chip(.248),.79],[-.001,chip(.244)]])
}

export function pavement(p: Palace, x0: number, x1: number, z0: number, z1: number,
  scheme: 'ivory'|'sea'|'red'|'flags'|'timber', y=0) {
  const w=x1-x0,d=z1-z0, stone=scheme==='flags', wood=scheme==='timber'
  const g=p.place(`Pavimento · ${scheme}`,[(x1+x0)/2,y,(z0+z1)/2])
  const n=ceil(w/(wood?1.33:stone?.71:.52)), l=ceil(d/(wood?.18:.5)), a=w/n,b=d/l
  const rng=random(n*11+l)
  const hue = scheme==='ivory'?0xffedd2:scheme==='sea'?0x93a3a1:0xd99a7a
  const mat=scan(wood?'timber':stone?'paving':'marble',wood?0xbf967a:stone?0xb4aea4:hue,1.21,stone?.87:.115)
  carve(g,m=>{
    m.block(ground(0x6b5845),[0,-.099,0],[w,.166,d])
    for(let j=0;j<l;j++) for(let i=0;i<n;i++) {
      const x=-w/2+i*a, z=-d/2+j*b, shade=.81+rng()*.19
      if(stone || wood) {
        const gap=wood?.002:.008
        m.block(tone(ground(),shade),[x+.5*a,-.013,z+.5*b],[a-gap,.024,b-gap],stone?.008:.002)
        if (wood) for(const k of signs) m.disc(bronze,[x+.5*a+k*(.5*a-.039),-.001,z+.5*b],.005,.003,7)
      } else {
        p.stamp(g, `Octagonal slabs · ${scheme}`, [x+.5*a,0,z+.5*b],origin,tile,[a*2,1,b*2],shade,mat)
        if(i && j) m.mould((i+j)%2?nero:rosso,[x,-.001,z],[
          [-.016,ring(.151*a,4,.151*b)],[-.004,ring(.151*a,4,.151*b)], [0,ring(.144*a,4,.144*b)]])
      }
    }
  },mat)
}

/** A compass rose in cut pietra dura. The halves of each point are
 * different stones; green filetti and a saw-tooth course bind it. */
export function compass(p:Palace, x:number,z:number,r:number) {
  const g=p.place('Pietra dura · rose of the eight winds',[x,0,z])
  carve(g,m=>{
    m.turn(nero,origin,[[-.009,r],[.002,r],[.006,r-.01]],128)
    for (const [f,l,mat] of [[.962,.882,alabastro],[.882,.838,verde],[.838,.792,alabastro]] as const) {
      m.face(mat,[0,.008,0],ring(f*r,128),false,undefined,[ring(l*r,128)])
    }
    radial(64,(a,i)=>m.at(origin,[0,a,0],()=>{
      m.face(i%2?nero:rosso,[0,.0096,0],[[0,r*.952],[r*.042,r*.888],[-r*.042,r*.888]])
      if (i%4) return
      const length = i%8 ? .542 : .779
      for (const k of signs) m.face(k<0?alabastro:i%8?verde:rosso,[0,.0108,0],
        [[0,r*.15],[k*r*.077,r*.207],[0,r*length]])
    }))
    for (const f of [.792,.837,.959,.151]) m.hoop(brass,[0,.009,0],r*f,.003,128)
    m.disc(rosso,[0,.012,0],.149*r,.003,64)
    m.at([0,.014,0],[-pi/2,0,0],()=>rosette(m,origin,.089,gilt))
  },scan('marble',0xfff5d8,.87,.17))
}

function corbel(m: Workshop) {
  m.block(alabastro,[0,0,.052],[.106,.125,.116],.008)
  m.block(alabastro,[0,.062,.072],[.133,.045,.16],.007)
  for(const k of signs) {
    m.tube(warmGold,[[.054*k,.041,.119],[.054*k,.027,.137],[.054*k,-.006,.141],
      [.054*k,-.044,.109],[.054*k,-.127,.059],[.054*k,-.158,.077],[.054*k,-.147,.097]],
    [.008,.012,.007,.012],7,13)
  }
  leaf(m,brass,[0,-.123,.119],.149,.042)
  m.bead(gilt,[0,.029,.136],[.022,.014,.017])
}

function coffer(m: Workshop) {
  m.block(rosewood,[0,0,0],[.95,.064,.95],.009,.035)
  for(const [s,r] of [[.409,.024],[.379,.017],[.345,.006]]) {
    m.outline(s<.38?warmGold:ebony,[0,-.034,0],oval(2*s,2*s,.071),r,7)
  }
  m.at([0,-.033,0],front,()=>{
    rosette(m,origin,.096,gilt)
    radial(4,a=>m.at(origin,[0,0,a+.785],()=>{
      leaf(m,brass,[0,.092,0],.277,.044,.021)
    }))
  })
}

/** The cove runs to a true mitre at every corner. Gold beads follow its
 * tangent. Beyond that lip the ceiling is either painted sky or coffers. */
export function ceiling(p: Palace, x0: number,x1: number,z0: number,z1: number,
  spring: number, r: number, style: 'fresco'|'coffers'|'crypt') {
  const w=x1-x0, d=z1-z0, y=spring+r, painted=style==='fresco', crypt=style==='crypt'
  const g=p.place(painted?'Volta · the painted lantern':crypt?'Burial ground · low cove':'Cassettoni · walnut and gilt',
    [(x0+x1)/2,0,(z0+z1)/2])
  const mat=scan(crypt?'granite':'plaster',crypt?0x98907b:0xfff3d2,2.1,crypt?.7:.016)
  carve(g,m=>{
    m.block(ground(),[0,y+.061,0],[w-2*r,.122,d-2*r])
    for(let i=0;i<4;i++) {
      const span=i%2?d:w, depth=i%2?w:d
      const side=group(g,0,0,0,-pi*i/2)
      m.at(origin,[0,-pi*i/2,0],()=>{
        m.patch(ground(),8,26,(u,v)=>{
          const a=v*pi/2,t=r*(1-cos(a))
          return [(u-.5)*(span-2*t),spring+r*sin(a),-depth/2+t,
            (.82+.13*v)*(.85+.15*sin(pi*u)),u*span,v*pi*r/2]
        })
        if(crypt) return
        for(const [t,h,b] of [[0,.057,.067],[.112,.031,.039],[.266,.02,.027],[.478,.011,.019],
          [.708,.027,.018],[.868,.031,.038],[.97,.036,.064]]) {
          const a=t*pi/2, z=r*(1-cos(a)), len=span-2*z
          m.at([0,spring+r*sin(a),-depth/2+z],[a,0,0],()=>{
            m.block(t<.1||t>.88?alabastro:warmGold,[0,0,b*.43],[len,h,b],.006)
          })
        }
        m.block(ground(0xd4c19f),[0,spring-.165,-depth/2+.013],[span,.279,.052])
        m.block(brass,[0,spring-.286,-depth/2+.033],[span,.014,.024],.003)
      })
      if (!crypt) {
        const count=max(2,Math.floor((span-.52)/.315))
        for(let k=0;k<count;k++) p.stamp(side,'Carved modillions · water leaf',
          [(span-.52)*((k+.5)/count-.5),spring-.112,-depth/2+.031],origin,corbel,undefined,1,
          scan('limestone',0xffe9c1,1.03))
      }
    }
    if(painted) {
      const a=(w/2-r)*.788,b=(d/2-r)*.776
      lanternSky(g,y-.006,a,b)
      for(const [t,h,size] of [[0,.025,.047],[.061,.043,.027],[.093,.03,.021],[.146,.018,.033]]) {
        m.outline(t===.093?alabastro:warmGold,[0,y-h,0],ring(a+t,152,b+t),size,10)
      }
      radial(72,(t,i)=>{
        const pos:P=[(a+.125)*sin(t),y-.044,(b+.125)*cos(t)]
        m.bead(i%2?brass:alabastro,pos,[.036,.041,.036],10)
        if(!(i%3)) p.stamp(g,'Ceiling · acanthus cartouche',pos,[pi/2,t,0],lunette)
      })
    } else if(!crypt) {
      const nx=ceil((w-2*r)/1.02), nz=ceil((d-2*r)/1.02), a=(w-2*r)/nx,b=(d-2*r)/nz
      for(let i=0;i<nx;i++) for(let j=0;j<nz;j++)
        p.stamp(g,'Lacunaria · rosewood panel',[(i+.5-nx/2)*a,y-.034,(j+.5-nz/2)*b],origin,coffer,[a,1,b])
    }
  },mat)
  return y
}
