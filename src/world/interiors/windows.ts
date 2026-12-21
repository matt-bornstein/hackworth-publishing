import * as T from 'three'
import { brass, bronze, gilt, ivory, tone, type Paint } from '../../furniture/finishes'
import { leaf, screw, shell } from '../../furniture/ornament'
import { front, mix, oval, pi, ring, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { box, group, half, material, mesh, plane, texture } from '../workshop'
import { crossband, extension } from '../wings/plan'
import { buttHinge, panel } from './joinery'
import { bond } from './masonry'
import { castings, run, type Mount } from './relief'
import { brocade, craft, darkWood, fabric, iron, moulding } from './studio'
import type { Scheme } from './schemes'

const { abs, sin, cos, exp } = Math

function fringe(m: Workshop, [x,y,z]: P, r: number) {
  m.turn(gilt,[x,y,z],[[0,.85*r], [.36*r,r], [2.24*r,.43*r,.57], [2.5*r,.59*r],
    [2.72*r,.47*r], [3.24*r,.63*r], [3.6*r,.34*r], [3.73*r,0]], 10)
}

/** Bias-cut fabric scallop with a twisted cord following its lower selvage. */
export function swag(m: Workshop, p: Paint, [x,y,z]: P, w: number, h: number, tassels = false) {
  const at = (u: number, v: number): P => {
    const d = 4 * u * (1-u)
    const wave = tau * (3.22*v + .11 * sin(7*u) + .068 * sin(11*u))
    return [x + w * (u-.5), y - h * ((.28+.72*d)*(1-v) + .14*d*v) + .014*sin(wave),
      z + (.035 * sin(wave) + .092 * d + .025 * cos(37*u)) * (.75 + .25*d)]
  }
  m.patch(p, 32, 19, (u,v) => [...at(u,v), .68 + .28*v + .08*sin(20*v), u*w, v*h])
  m.tube(gilt, sequence(33, i => at(i/32,0)), .011, 5)
  m.tube(brass, sequence(33, i => at(i/32, .091)), .005, 4)
  if (tassels) {
    for (let i = 0; i < 13; i++) {
      const [u,v,t] = at((i+.5)/13,0)
      fringe(m,[u,v-.055,t],.015)
    }
  }
}

/** Full-length folded panels: gathers above, pulled waist, flaring hem. */
export function drape(
  m: Workshop, p: Paint, [x,y,z]: P, h: number, width: number, side: number, tie: boolean,
) {
  const get = (u: number, v: number): P => {
    const draw = tie ? exp(-(((v-.35)*5)**2)) : 0
    const fullness = .84 + .29*(1-v) - .52*draw
    const phase = tau * (6.27*u + .126*sin(10*u) + .146*cos(v*6+4*u))
    const fall = .5 * sin(pi*v) - .16 * sin(2*pi*v)
    const roll = sin(phase) + .37*sin(phase*2.09+.26*v)
    return [x + width*((u-.5)*fullness+side*(.23*draw+.18*fall)) + .014*cos(13*v+phase),
      y + h*v + .024*(1-v)*roll + .015*sin(u*20),
      z + .071*roll*fullness + .07*fall + .063*(1-v)**6]
  }
  m.patch(p, 48, 19, (u,v) => [...get(u,v),.85-.22*(1-v)**7+.09*sin(39*u+v),1.34*u,1.4*h*v])
  for (const t of [side > 0 ? 0 : 1, side > 0 ? .049 : .951]) {
    m.tube(gilt,sequence(21,i => get(t,i/20)), t === 0 || t === 1 ? .008 : .004,5)
  }
  m.tube(brass,sequence(49,i=>get(i/48,.042)), .008, 4)
  if (tie) {
    const tx = x + side * width * .293, ty = y + .35*h
    for (const k of signs) m.outline(gilt,[tx,ty+.013*k,z+.055],ring(width*.335,18,.118),.014)
    for (const k of signs) {
      const a = tx - side * (.087 + .018*k), b = ty - .36 - .065*k
      m.tube(gilt,[[tx,ty,z+.17],[a,ty-.12,z+.21],[a-.023,b+.207,z+.166]],.012,6,8)
      fringe(m,[a-.023,b,z+.166],.057)
    }
  }
}

type Sheer = { x: number; y: number; h: number; w: number; side: number; rear: boolean }

/** A single moving cloth batch for both ends of the Buchanan parlour.
 * Phase is attached to the weave (not world position), so the embroidered
 * border travels with the fabric. The opposite bank flies out, not in. */
function sheers(s: Stage, panels: Sheer[]) {
  if (!panels.length) return
  const cols = 38, rows = 24, count = (cols+1)*(rows+1)
  const geo = new T.BufferGeometry()
  const coords = new T.BufferAttribute(new Float32Array(count * panels.length * 3),3).setUsage(T.DynamicDrawUsage)
  const colors = [], uv = [], indices = []
  for (let k = 0; k < panels.length; k++) {
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
      const u = i/cols, v = j/rows
      const hem = j === rows-1 || j === rows-3 || i === 1 || i === cols-1
      const shadow = (.88 + .12*sin(u*34)) * (hem ? .76 : 1)
      colors.push(shadow, shadow*(hem ? .74 : 1), shadow*(hem ? .48 : .995))
      uv.push(1.34*u,1-3.4*v)
      if (j < rows && i < cols) {
        const a = k*count+j*(cols+1)+i, b = a+cols+1
        indices.push(a,b,a+1,b,b+1,a+1)
      }
    }
  }
  geo.setIndex(indices)
  geo.setAttribute('position',coords)
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const cloth = new T.MeshStandardMaterial({
    name: 'Buchanan · flying embroidered voile', color: 0xfff9ec, vertexColors: true, side: T.DoubleSide,
    alphaMap: texture('room-voile',true), transparent: true, opacity: .92, depthWrite: false,
    roughness: .92, emissive: 0xffddaa, emissiveIntensity: s.late ? .036 : .18, forceSinglePass: true,
  })
  mesh(s.live,geo,cloth,0,0,0).frustumCulled = false
  const breeze = (t:number,line:number) => {
    const amplitude = s.id==='parlor' ? 1-.98*T.MathUtils.smoothstep(line,285.81,285.993) : .16
    let index = 0
    for (const {x,y,h,w,side,rear} of panels) {
      const phase = t*1.7 + x*.62 + .57*side
      const gust = amplitude*(.6+.25*sin(phase)+.15*sin(phase*.69+1.36))
      for (let j = 0; j <= rows; j++) {
        const fall = j/rows
        const pulse = sin(phase*1.4 - fall*4.4)
        const force = gust * fall ** 1.2
        for (let i = 0; i <= cols; i++) {
          const u = i/cols - .5
          const wave = force * sin(u*5 - fall*4 + phase*.83)
          const a = 35*u + 2*fall + 2.1*wave + .52*pulse*fall
          const fold = sin(a) + .29*sin(2.03*a+.26*fall)
          const lift = force*(.86 + .42*pulse + .31*u*side) + .22*wave
          coords.setXYZ(index++,
            x+side*w*.317+u*(.78+fall*.2) + side*(.14*sin(fall*pi)-.29*force) + .19*wave,
            y+h*(1-fall)+.018*fold+.41*lift*lift + .066*force*cos(u*12),
            (rear ? 4.31+extension : -4.31) + (rear ? -.08 : .11)*fall + .062*fold + lift)
        }
      }
    }
    coords.needsUpdate = true
    geo.computeVertexNormals()
  }
  if (s.id==='parlor' && s.script) s.script.details.push(breeze)
  else s.ticks.push(breeze)
}

export function leaded() {
  return material('stained light', () => {
    const map = texture('room-leaded')
    return new T.MeshStandardMaterial({
      map, side: T.DoubleSide, emissiveMap: map, emissive: 0xffddb3, emissiveIntensity: .65, roughness: .28,
    })
  })
}

export function pane(rain: boolean) {
  return material('casement' + rain, () => new T.MeshStandardMaterial({
    color: rain ? 0xadc0be : 0xdfecef, opacity: rain ? .34 : .106, transparent: true, depthWrite: false,
    normalMap: rain ? texture('room-rain',true) : null, normalScale: new T.Vector2(1.3,1.3),
    metalness: .66, roughness: rain ? .16 : .093, envMapIntensity: 1.8,
    side: T.DoubleSide, forceSinglePass: true,
  }))
}

/** Elliptical radial fanlight or a pointed oak lancet with rose tracery.
 * The spandrels fill just the corners of a genuine opening. */
function arch(g: T.Object3D, q: Scheme, w: number, y: number, rise: number) {
  const gothic = q.style === 'gothic'
  const stained = gothic || q.style === 'palms' || q.style === 'club'
  const span = w/2
  const path = (u: number, off = 0): P => {
    const a = u*pi, x = -cos(a)
    return [x*(span+off), y+(rise+off)*sin(a)*(gothic ? 1-.52*abs(x) : 1),.052]
  }
  const pos = [], uv = [], idx = []
  for (let i = 0; i <= 40; i++) {
    const [x,h] = path(i/40)
    pos.push(x,y,-.035,x,h,-.035)
    uv.push(x/w+.5,0,x/w+.5,(h-y)/w)
    if (i) idx.push(2*i-2,2*i,2*i+1,2*i-2,2*i+1,2*i-1)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  mesh(g,geo,stained ? leaded() : pane(false),0,0,0).castShadow = false
  craft(g, gothic ? 'Oak rose and paired lancets' : 'Sunburst and keystone', m => {
    m.patch(q.panel,40,1,(u,v) => {
      const [x,h] = path(u)
      return [x,mix(h,y+rise,v),0,v ? 1 : .51,x,h]
    })
    const profile = [[0,-.12,.51],[0,.036,.67],[.009,.055,.81],[.019,.059,.93],
      [.024,.055,.57],[.027,.064,1.08],[.038,.085,1.08],[.05,.09,1],
      [.066,.088,.92],[.073,.069,.58],[.083,.061,.53],[.096,.063,.81],
      [.105,.072,.88],[.112,.091,1],[.124,.093,1],[.129,.084,.78],
      [.132,.061,.63],[.144,.068,.95],[.15,.055,.72],[.15,0,.5]]
    m.patch(q.trim,64,profile.length-1,(u,_v,_i,j)=>{
      const [r,z,shade] = profile[j]
      const [x,h] = path(u,r)
      return [x,h,z,shade,x,h]
    })
    for (const r of [.034,.115]) m.tube(q.metal,
      sequence(65,i=>{ const [x,h] = path(i/64,r); return [x,h,.093] }),.008,8)
    if (gothic) {
      for (const side of signs) {
        const center=side*span/2
        m.rod(q.trim,[center,y,.041],[center,y+.443*rise,.041],.026,.016,9)
        for(const k of signs) {
          // Paired cusped lancets around the mullion.
          m.tube(q.trim,sequence(25,i=>{
            const a=pi*i/24
            return [center+span*k*(.212+.21*cos(a)),y+.31*rise*(1-.31*abs(cos(a)))*sin(a),.017]
          }),.018,8)
          m.tube(brass,[[center,y+.31*rise,.016],[center+k*.115,y+.401*rise,.024],
            [center+k*.156,y+.479*rise,.018],[side*.088,y+.917*rise,.029]],.011,6,16)
        }
        for (const size of [1,.84]) {
          m.tube(size === 1 ? q.trim : brass,sequence(23,i=>{
            const a = pi*i/22
            return [side*span/2+size*span*.48*cos(a),y+size*rise*.49*sin(a)*(1-.39*abs(cos(a))),.024]
          }),size === 1 ? .047 : .012,7)
        }
      }
      const r = rise*.179
      m.at([0,y+rise*.656,.029],front,()=>{
        m.hoop(darkWood,[0,0,0],r,.038,32,8)
        m.hoop(gilt,[0,.024,0],r,.011,32)
        for (let j=0;j<6;j++) {
          const a = tau*j/6
          m.hoop(brass,[.59*r*cos(a),0,.59*r*sin(a)],.34*r,.017,24)
          m.bead(gilt,[.957*r*cos(a),.013,.957*r*sin(a)],.025,10,6)
        }
        m.hoop(q.trim,[0,0,0],.211*r,.018,24)
      })
    } else {
      for (let j=1;j<12;j++) {
        const [x,h] = path(j/12)
        const a:P=[x*.19,y+(h-y)*.19,.005], b:P=[x,h,.005]
        m.rod(q.trim,a,b,.014,.019,10)
        m.rod(q.metal,[a[0],a[1],.019],[x,h,.024],.0045,.005,7)
        m.bead(q.metal,[x*.77,y+(h-y)*.77,.048],[.025,.025,.019],10,6)
        // Lobed heads to the outer ring of the sunburst.
        for(const side of signs) m.tube(q.trim,sequence(12,i=>{
          const f=i/11, r=.772+.217*sin(f*half)
          const [u,v]=path((j+side*.439*(1-cos(f*half)))/12)
          return [u*r,y+(v-y)*r,.017]
        }),.009,6)
      }
      for (const size of [.19,.77]) m.tube(q.trim,sequence(25,i=>{
        const [x,h] = path(i/24)
        return [x*size,y+(h-y)*size,.029]
      }),.021,7)
      shell(m,[0,y+.017,.063],.183,q.metal)
    }
    m.block(q.trim,[0,y,.012],[w+.22,.093,.216],.013)
    run(m,q.trim,[0,y,.104],w+.286,[[-.053,0,.52],[-.046,.014,.96],[-.031,.023,1],
      [-.014,.018,.79],[.016,.018,1],[.021,.012,.72],[.04,.029,.97],[.054,.028,.91],[.059,0,.59]])
    m.at([0,y+rise+.037,.078],front,()=>{
      const key = [[.064,.121],[.131,-.136],[-.131,-.136],[-.064,.121]] as [number,number][]
      m.mould(q.trim,[0,0,0],[[-.073,key],[.048,key],[.068,key.map(([x,z])=>[x*.904,z*.891])]])
    })
    for (let j=-2;j<=2;j++) m.at([0,y+rise-.028,.148],[0,0,j*.251],
      ()=>leaf(m,q.metal,[0,0,0],.153,.016))
  })
}

export function blind(m: Workshop, p: Paint, w: number, base: number, h: number, lowered: number) {
  const top = base+h
  const length = lowered*h
  m.block(darkWood,[0,top,.092],[w+.17,.112,.138],.012)
  const rows = Math.ceil(length/.061)
  for (let j=0; j<rows;j++) {
    m.at([0,top-.047-j*.061,.088],[.39+.032*sin(j*2),0,0],()=>{
      const slat=tone(p,.89+.08*cos(j*1.9))
      for (const side of signs) {
        m.patch(slat,1,7,(u,v)=>[(u-.5)*(w-.008),.009*sin(v*pi)+side*.0018,(v-.5)*.092],
          false,side>0)
        m.rod(slat,[-w/2+.004,0,.046*side],[w/2-.004,0,.046*side],.002,.002,6)
        const x=side*w*.37
        m.rod(bronze,[x,-.003,-.046],[x,-.003,.046],.002)
      }
    })
  }
  for (const side of signs) {
    for(const d of signs) m.block(p,[side*w*.37,top-length/2,.088+d*.048],[.037,length,.007])
    m.tube(bronze,[[side*w*.47,top,.134],[side*w*.467,top-.75,.164],[side*w*.477,base+.58,.145]],.003,5)
    fringe(m,[side*w*.477,base+.45,.145],.036)
  }
}

export function sash(m: Workshop, q: Scheme, span: number, foot: number, h: number, k: number) {
  const tint = ['office','kitchen','worn'].includes(q.style) ? q.shadow : q.trim
  const french = foot > .1
  const panes = h < 1 ? 1 : h < 2.45 ? 3 : 5
  const light = (h-foot-.057)/panes
  for (const d of signs) {
    m.block(tint,[d*(span-.065)/2,h/2,0],[.065,h,.096],.006)
    m.rod(q.trim,[d*(span-.12)/2,foot,.045],[d*(span-.12)/2,h,.045],.009,.009,9)
  }
  m.block(tint,[0,foot/2,0],[span,foot,.09],.005)
  if (french) panel(m,q.trim,q.trim,[0,.124,.046],span-.23,.082,.022,q.gilded ? q.metal : undefined)
  for (let i=0;i<=panes;i++) {
    const y=foot+i*light
    m.block(tint,[0,y,0],[span-.044,i===panes ? .102 : .032,i===panes ? .087 : .053],.005)
    if(i===panes) break
    const opening=light-(i===panes-1 ? .067 : .032)
    for(const side of panes===1 ? [0] : signs) {
      const w=side ? span*.5-.079 : span-.129
      const x=side*(span*.25-.025), mid=y+.016+opening*.5
      // Each lite has its own putty bevel followed by a profiled stop.
      moulding(m,q.shadow,[x,mid,.003],w-.038,opening-.038,.019)
      moulding(m,tint,[x,mid,.012],w-.026,opening-.026,.019,true)
    }
  }
  if (panes>1) m.block(tint,[0,(h+foot)/2,.003],[.027,h-foot,.058],.005)
  const latch=french ? 1.16 : Math.min(.74,h*.38)
  const x=k*(.034-span/2)
  const metal=q.style==='worn' ? iron : q.metal
  m.rod(bronze,[x,.023,.069],[x,h-.024,.069],.007,.007,10)
  for (const y of h>1 ? [.094,latch+.246,h-.089] : [.067,h-.076]) {
    m.block(metal,[x,y,.059],[.046,.054,.023],.004)
    m.turn(metal,[x,y,.069],[[-.023,.012],[-.017,.016],[.017,.016],[.023,.012]],14)
  }
  m.at([x,latch,.048],front,()=>{
    m.block(bronze,[0,.007,0],[.057,.015,.244],.004,.027)
    m.outline(metal,[0,.016,0],oval(.049,.232,.022),.0028)
    for(const j of signs) screw(m,[0,.015,j*.092],.006,metal)
    m.turn(metal,[0,0,0],[[.014,.029],[.022,.03],[.028,.022],[.032,.019],[.05,.013],[.069,.021]],21)
  })
  m.tube(metal,[[x,latch,.111],[x+.032*k,latch+.014,.126],[x+.086*k,latch+.008,.134],
    [x+.127*k,latch-.011,.128],[x+.136*k,latch-.007,.113]],[.018,.009,.013,.02,.012],11,18)
  for(const y of h>2 ? [.18,h*.51,h-.22] : [.13,h-.121]) buttHinge(m,metal,[k*(span/2-.006),y,.048],-k,.143)
}

export function windowWall(s: Stage, q: Scheme, rear = false) {
  const {style, height} = q
  const parlor = style === 'rose', gothic = style === 'gothic', hall = style === 'grand'
  const shutters = style === 'office' || style === 'kitchen' || style === 'worn'
  const fireplace = gothic || style === 'hotel' || style === 'cottage' || s.id === 'parting'
  const aperture = rear || fireplace || s.id === 'apartment' || s.id==='phone' || s.id==='bonds'
  const bays = style === 'worn' ? [0] : style==='boudoir' ? [-1,0] : aperture ? [-1,1] : [-1,0,1]
  const gap = aperture ? rear ? 3.43 : style === 'cottage' ? 3.27 : 3.49 : 3.83
  const base = style === 'cellar' ? 2.03 : style === 'kitchen' ? 1.11 : shutters ? .89 :
    style === 'flat' || style === 'moderne' || style === 'cottage' ? .76 : gothic ? .56 : .037
  const rise = gothic ? 1.54 : hall ? 1.15 : q.gilded || style === 'club' ? .68 : 0
  const top = height - (style === 'cellar' ? .62 : q.gilded || gothic ? .69 : .53)
  const width = style === 'worn' ? 2.1 : style === 'palms' ? 2.98 : aperture ? 2.58 : 2.42
  const h = top - base - rise
  const wall = group(s.fixed,0,0,rear ? crossband+extension : -crossband,rear ? pi : 0)
  const panels: Sheer[] = []
  const leaves: Mount[][] = [[],[]]
  const foot = base < .15 ? .23 : .074
  let edge = -5.9
  function pier(end: number) {
    const w = end-edge, x = (end+edge)*.5
    box(wall,q.wall,w,height,.18,x,height/2,-.09)
    if(style==='cellar') bond(wall,'cellar',[x,.934,0],w,height-.967)
    if(style==='worn') bond(wall,'limewash',[x,0,0],w,height)
    if (style !== 'worn') craft(wall,'Window returns',m=>{
      m.block(q.trim,[x,.083,.044],[w,.166,.088],.009)
      if (w>.35 && w<2) panel(m,q.panel,q.trim,[x,.563,.004],w-.22,.61,.036)
    })
  }
  for (const bay of bays) {
    const x = bay*gap
    pier(x-width/2)
    edge = x+width/2
    const g = group(wall,x)
    box(g,q.wall,width,height-top,.18,0,(height+top)/2,-.09)
    box(g,q.wall,width,base,.18,0,base/2,-.09)
    const open = s.light === 'rain' || q.city && style!=='hotel' || base>.1 ? 0 :
      parlor ? rear ? 1.15 : .68+.118*bay : style === 'hotel' ? .37-.22*bay : .24
    // The glass and its woodwork use the same transformed centre after
    // swinging each leaf about its outer stile, not the middle of the sash.
    const span=width/2
    for (const [i,k] of signs.entries()) {
      const u=k*span*(1-.5*cos(open)), z=-.057-.5*span*sin(open)
      if (bay===-1&&(s.id==='parlor'&&rear||!rear&&['plaza','sleepless','dawn'].includes(s.id))) {
        // The glass, latch and divisions swing as one about the stile.
        const hinge=rear?group(s.live,-x-k*span,base,crossband+extension+.057,pi-k*open)
          :group(s.live,x+k*span,base,-crossband-.057,0)
        hinge.name=k<0?'Right French window':'Left French window'
        const frame=group(hinge,-k*span/2)
        craft(frame,'Casement and espagnolette',m=>sash(m,q,span,foot,h,k))
        plane(frame,pane(false),span-.046,h-foot-.032,0,(h+foot)/2,0)
        continue
      }
      leaves[i].push({at:[x+u,base,z],yaw:-k*open})
      const glass=plane(g,pane(s.light==='rain'),span-.046,h-foot-.032,u,base+(h+foot)/2,z)
      glass.rotation.y=-k*open
      if(s.light==='rain') {
        const uv=(glass.geometry=glass.geometry.clone()).getAttribute('uv')
        for(let j=0;j<uv.count;j++) uv.setXY(j,uv.getX(j)*span,uv.getY(j)*h)
      }
    }
    if (rise) arch(g,q,width,base+h,rise)
    craft(g,'Lined curtains, pelmet and jambs',m=>{
      const r=width/2
      for (const k of signs) {
        m.block(q.trim,[k*(r+.046),(base+top-rise)/2,-.017],[.129,h+.026,.235],.013)
        m.block(q.trim,[k*(r+.061),base+h/2,.118],[.145,h,.041],.012)
        m.block(q.trim,[k*(r+.16),base+h/2,.05],[.044,h,.123],.007)
        m.at([k*(r+.062),base+h/2,.134],[0,0,half],()=>{
          run(m,q.trim,[0,0,0],h,[[-.081,0,.51],[-.062,.011,.76],[-.05,.027,.99],
            [-.034,.026,1],[-.019,.011,.74],[0,.02,.92],[.019,.011,.74],
            [.034,.026,1],[.05,.027,.99],[.062,.011,.76],[.081,0,.51]])
        })
      }
      if (!rise) m.block(q.trim,[0,top+.023,0],[width+.386,.157,.231],.009)
      m.block(q.trim,[0,base-.032,.028],[width+.33,.076,.288],.009)
      if (base>.5 && style !== 'worn') {
        m.block(q.trim,[0,base-.083,.018],[width+.45,.054,.36],.011)
        const nb = style === 'cellar' ? 3 : 2
        for(let j=0;j<nb;j++) panel(m,q.panel,q.trim,[(j+.5)*width/nb-r,base/2,.003],width/nb-.17,base-.33,.045)
        run(m,q.trim,[0,base-.112,.153],width+.439,[[0,0,.62],[.021,.031,.94],
          [.032,.036,1],[.049,.028,.71],[.061,.041,.93],[.08,.037,.97],[.088,0,.54]])
      }
      if (style === 'office' || style === 'cellar' || s.id === 'eastKitchen') {
        blind(m,s.id === 'eastKitchen' ? ivory : q.trim,width,base,h,
          s.id === 'eastKitchen' ? .89 : style === 'cellar' ? .41 : .47+.14*bay)
        return
      }
      if (gothic || style === 'palms') return
      const y=top+.18
      m.rod(shutters ? iron : q.metal,[-r-.43,y,.235],[r+.43,y,.235],.026,.026,12)
      const drapeFabric = style==='cottage' || s.id==='kitchen' ? brocade : style==='worn' ? fabric(0xb3a28b) : q.silk
      for (const k of signs) {
        const center = r + (parlor ? .078 : -.072)
        const low = base>.3 ? base-.079 : .073
        m.bead(q.metal,[k*(r+.41),y,.235],[.106,.058,.058],12,6)
        for (let j=-3;j<=3;j++) m.at([k*center+.08*j,y-.029,.235],[0,0,half],
          ()=>m.hoop(brass,[0,0,0],.046,.008,12,5))
        drape(m,drapeFabric,[k*center,low,.25], y-low-.059,
          parlor ? .43 : hall ? .82 : .62,k,!shutters)
        if (parlor) panels.push({ x: rear ? -x : x, y:.112, h:y-.169,w:width,side:rear ? -k : k,rear })
      }
      if (!shutters && style !== 'cottage') {
        for (const k of signs) swag(m,drapeFabric,[k*r*.53,y-.046,.387],width*.597,hall ? .53 : .372,q.gilded)
        swag(m,parlor ? fabric(0xffecd8) : drapeFabric,[0,y+.005,.494],width*.536,hall ? .69 : .465)
      }
    })
  }
  pier(5.9)
  for(const [i,k] of signs.entries()) castings(wall,'Casement and espagnolette',leaves[i],
    m=>sash(m,q,width/2,foot,h,k))
  sheers(s,panels)
  return wall
}
