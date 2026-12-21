import { PI } from '../workshop'
import { courses, mortar } from './coursing'
import { brass, buff, chalk, glass, iron, ivory, limestone, paint, wood, type Paint } from './finishes'
import { casement, handleset, louvres, muntin, saddle } from './hardware'
import { both, Mason, mix, oval, rect, seq, tau, type Section, type XY } from './mason'
import { cyma, flower, frieze, sconce, spiral } from './ornament'

/** A wall is a pierced skin, not a box with windows painted over it. Store
 * the openings until the end so the masonry courses stay in register. */
export class Wall {
  readonly frame: Mason
  readonly w: number
  readonly h: number
  readonly holes: XY[][] = []

  constructor(frame: Mason, width: number, height: number) {
    this.frame = frame
    this.w = width
    this.h = height
  }

  open(x: number, y: number, path: XY[]) {
    this.holes.push(path.map(([u,v]) => [x+u,y+v]))
    return this.frame.at(x,y)
  }

  close(p: Paint, contour = rect(this.w,this.h+.11,0,(this.h-.11)/2), light = 1) {
    const dressed=this.frame.carved && (p.skin==='ashlar' || p.skin==='brick')
    if (dressed) courses(this.frame,p,this.h,contour,this.holes)
    this.frame.face(dressed ? mortar(p) : p,contour,0,this.holes,(x,y) => {
      const shade = Math.max(.46,Math.min(1,.49+y*.64,.57+(this.h-y)*.88))
      return [shade*light,x,y]
    })
  }
}

function opening(w: number, h: number, rise: number, n: number): XY[] {
  if (!rise) return rect(w,h,0,h/2)
  return [[-w/2,0],[w/2,0],...seq<XY>(n+1,k =>
    [w*.5*Math.cos(k*PI/n),h-rise+rise*Math.sin(k*PI/n)])]
}

// The illustrations live *behind* the polished outer glass. Their changing
// occlusion by sash and jambs gives each of the painted interiors parallax.
function room(m: Mason, path: XY[], w: number, h: number, tile: number, light: number, z = -.317) {
  const bright = light > 0
  const surface = bright ? paint('night',0xfff4dd,1,light*3.64) : paint('room',0xd6e1ed,1,m.bright ? .57 : .92)
  m.face(surface,path,z,[],(x,y) => [
    1, (tile%6+.5+(tile%2 ? -1 : 1)*x*.97/w)/6, ((bright ? 1 : 0)+.025+.95*y/h)/2,
  ])
}

function casing(m: Mason, path: XY[], stone: Paint, frame: Paint, depth: number, grand = false) {
  m.rim(stone,path,[[0,depth,.24],[0,-.088,.42],[0,.014,.94]])
  const frameSection: Section = m.fine
    ? [[-.049,-.106,.45],[-.049,-.037,.74],[-.036,-.021],[-.018,-.021],[0,-.049,.46],[0,-.078,.41]]
    : [[-.059,-.106,.55],[-.04,-.031],[.003,-.03]]
  m.rim(frame,path,frameSection)
  const a = grand ? .167 : .103
  const moulding: Section = m.fine
    ? [[0,.014,.82],[.022,.039],[.04,.039],[.043,.024,.6],[a-.04,.07],[a-.033,.096],
        [a-.013,.099],[a,.08],[a,.012,.69],[a+.016,.003,.5]]
    : [[0,.014,.8],[a*.64,.076],[a,.074],[a,.004,.49]]
  m.rim(stone,path,moulding)
  if (m.carved) {
    m.rim(frame,path,[[-.038,-.025],[-.034,-.015],[-.031,-.012],[-.026,-.013],[-.021,-.022]])
    m.rim(stone,path,[[.008,.019],[.011,.044],[.016,.053],[.024,.054],[.032,.049],[.035,.037]])
  }
}

export function archStones(m: Mason, p: Paint, r: number, rise: number, section: number, z: number, n: number) {
  for (let i=0;i<n;i++) {
    const a = PI*(i+.017)/n, b = PI*(i+.983)/n
    const key = i === (n-1)/2
    function at(t: number, d: number): XY { return [(r+d)*Math.cos(t),(rise+d)*Math.sin(t)] }
    const out = key ? section*1.38 : section
    const q = key ? -section*.28 : 0
    const arch=seq(5,k=>at(mix(a,b,k/4),out))
    const bed=seq(5,k=>at(mix(b,a,k/4),q))
    const depth=z+(key ? .044 : .009*Math.cos(i*5))
    m.panel(!key && i%4===2 && p===limestone ? buff : p,[...arch,...bed],z-.111,depth,.009)
    if (m.carved && !key) {
      m.rim(p,arch,[[-.043,depth-.005,.86],[-.039,depth+.011],[-.027,depth+.019],
        [-.018,depth+.017],[-.012,depth-.003]],false)
    }
    if (key && section>.17) flower(m,p,0,rise+section*.59,z+.044,section*.44)
  }
}

function fanlight(m: Mason, p: Paint, r: number, rise: number, n = 8) {
  m.block(p,0,0,-.039,2*r,.067,.071,.009)
  for (let i=1;i<n;i++) {
    const t = i*PI/n
    const x=r*Math.cos(t), y=rise*Math.sin(t)
    muntin(m.at(x/2,y/2,-.046,0,Math.atan2(y,x)-PI/2),p,Math.hypot(x,y),.023,.045)
  }
  if (m.fine) {
    const path = seq<XY>(23,i => [r*.536*Math.cos(PI*i/22),rise*.536*Math.sin(PI*i/22)])
    m.rim(p,path,[[-.009,-.043],[-.012,-.011],[.011,-.011],[.009,-.043]],false)
    m.bead(brass,0,0,.003,.066,.066,.031)
  }
  if (m.carved && rise>.451) for (let i=0;i<n;i++) {
    const arc=seq<XY>(9,j=>{
      const a=PI*(i+j/8)/n, radial=.542+.311*Math.sin(j*PI/8)
      return [r*radial*Math.cos(a),rise*radial*Math.sin(a)]
    })
    m.rim(p,arc,[[-.009,-.056],[-.008,-.024],[.009,-.029],[.009,-.056]],false)
  }
}

export function shutter(m: Mason, p: Paint, w: number, h: number, side: number) {
  if (m.carved) return louvres(m,p,w,h,side)
  m.block(p,0,h/2,.05,w,h,.057,.01)
  for (const s of both) m.block(p,s*(w/2-.023),h/2,.087,.05,h,.046,.006)
  const count = Math.max(5,Math.floor(h/(m.fine ? .066 : .105)))
  const l=-(w-.091)/2, r=-l
  for (let i=1;i<count;i++) {
    const b=i*h/count, a=b-h/count
    m.quad(p,[l,a,.113,.88],[r,a,.113,.88],[r,b,.081,.42],[l,b,.081,.42])
    m.quad(p,[l,a,.081,.59],[r,a,.081,.59],[r,a,.113,.65],[l,a,.113,.65])
  }
  for (const t of [.03,.48,.97]) {
    m.block(p,0,t*h,.098,w-.005,.098,.041,.007)
    if (m.fine && t!==.48) {
      m.block(iron,-side*w*.24,t*h,.128,w*.46,.029,.012)
      m.bead(brass,-side*.09*w,t*h,.136,.012)
    }
  }
}

/** Cream voile spilling through an open pair of doors. The edge curls back,
 * while the hem and parting bow out together in the prevailing breeze. */
function curtains(m: Mason, width: number, height: number) {
  const muslin = paint('fabric',0xfff1db)
  for (const s of both) m.grid(muslin,m.fine ? 36 : 16,m.fine ? 15 : 8,(u,v) => {
    const turn = tau*u*(m.fine ? 3.18 : 2.21)+v*.7, hem = (1-v)**1.7
    const drift = .22*Math.sin((1-v)*PI*.87)
    const x = width*(.45*s-s*u*(.19+.23*v*v))+.31*drift+hem*.012*Math.cos(7*u)
    const y = height*(.047+.923*v)-.013*hem*Math.cos(turn)
    const z = -.213+drift*(1.24-.42*s)+.032*Math.sin(turn)+.084*hem*Math.sin(u*5)
    return [x,y,z,.67+.24*Math.cos(turn),u,v]
  })
}

function glazing(m: Mason, p: Paint, w: number, h: number, divided: boolean, open: boolean) {
  if (divided) {
    for (const s of both) {
      const leaf = m.at(s*(w/2-.031),0,-.056,open ? s*(s<0 ? .79 : .53) : 0).at(-s*(w-.062)/4)
      const a = (w-.062)/2
      leaf.rim(p,rect(a,h,0,h/2),[[-.057,-.025],[-.057,.024,.73],[-.047,.037],[0,.037],[0,-.024,.57]])
      if (open) leaf.face(glass,rect(a,h,0,h/2))
      muntin(leaf.at(0,h/2,.013),p,h-.065,.022,.028)
      for (let i=1;i<5;i++) muntin(leaf.at(0,h*i/5,.012),p,a-.066,i===2 ? .058 : .027,.035,true)
      if (m.carved) casement(leaf,a,h,s)
      else leaf.block(brass,-s*(a/2-.028),.94,.041,.021,.095,.012)
    }
    if (open) curtains(m,w,h)
  } else {
    const n = 2*Math.max(1,Math.round(h/.96))
    const bars = w>1.12 ? 3 : 2
    for (let i=1;i<bars;i++) muntin(m.at(w*(i/bars-.5),h/2,-.048),p,h-.043,.03,.04)
    for (let j=1;j<n;j++) muntin(m.at(0,h*j/n,-.047),p,w-.045,j*2===n ? .069 : .028,.054,true)
    if (m.carved && w>.72) {
      const catchPlate=m.at(0,h/2,-.008)
      catchPlate.block(brass,0,0,0,.079,.034,.02,.004)
      catchPlate.tube(brass,[[0,0,.01],[0,.008,.03],[.041,.015,.041]],.009,.007)
    }
  }
}

type Opening = {
  arch?: number
  stone?: boolean
  french?: boolean
  open?: boolean
  trim?: Paint
  sash?: Paint
  shutters?: Paint
  light?: number
  view?: number
  small?: boolean
}

/** Sill (not centre) coordinates. Keep transoms and casement leaves inside
 * the same aperture to make room for drapes, a deep reveal and returning trim. */
export function windowBay(wall: Wall, x: number, y: number, w: number, h: number, options: Opening = {}) {
  const { arch = 0, stone, french, open, small, shutters } = options
  const head = h-arch, r = w/2, p = options.trim ?? (stone ? limestone : ivory)
  const frame = options.sash ?? (stone ? iron : p)
  const path = opening(w,h,arch,wall.frame.carved ? 32 : 18)
  const m = wall.open(x,y,path)
  const key = Math.round(Math.abs(x*137+y*81+w*53))
  const lit = options.light ?? (m.bright ? .5+.097*(key%8) : 0)
  const depth = small ? -.174 : -.317
  room(m,path,w,h,options.view ?? key%6,lit,depth)
  casing(m,path,p,frame,depth,stone)
  if (!open) m.face(glass,path,-.087)
  glazing(m,frame,w,head,!!french,!!open)
  if (arch) {
    const top = m.at(0,head)
    fanlight(top,frame,r-.015,arch-.008)
    if (stone && !small) archStones(top,p,r+.07,arch+.07,.187,.149,13)
  } else if (!small) {
    if (stone) {
      m.block(p,0,h+.132,.081,w+.385,.16,.202,.014)
      frieze(m,0,h+.145,.185,w+.326,.122,1)
      cyma(m,p,w+.5,h+.339,.201)
    } else {
      const b=r+.125
      m.panel(p,[[-b,h+.066],[b,h+.066],[b+.067,h+.227],[-b-.067,h+.227]],.015,.125,.014)
      m.panel(p,[[-.078,h+.023],[.078,h+.023],[.107,h+.267],[-.107,h+.267]],.068,.164,.008)
    }
  }
  m.block(p,0,-.069,.038,w+(small ? .264 : .394),.12,.344,.021)
  m.block(p,0,-.142,.065,w+.22,.041,.238)
  if (stone && !small) for (const s of both) {
    m.block(p,s*(r+.08),head-.03,.072,.268,.155,.203,.015)
    m.block(p,s*(r+.028),-.168,.047,.182,.125,.216,.015)
    if (m.fine) {
      m.beam(buff,[s*(r+.021),-.35],[s*(r+.021),-.212],.061,.127,.155,.019)
      for (let i=1;i<5;i++) m.block(p,s*(r+.14),i*head/5,.034,.143,.083,.112,.02)
    }
  }
  if (shutters) for (const s of both) {
    const size = Math.min(.39,w*.31)
    shutter(m.at(s*(r+.115+size/2),0,.016,s*.075),shutters,size,head,s)
  }
  return m
}

export function roundel(m: Mason, r: number, ry: number, p: Paint, lit: boolean, rays = 8) {
  const shape = oval(r,ry,m.fine ? 44 : 22)
  const backing = m.at(0,-ry)
  room(backing,shape.map(([x,y]) => [x,y+ry]),2*r,2*ry,2,lit ? .86 : 0,.009)
  m.face(glass,shape,.027)
  m.rim(p,shape,[[0,0,.46],[0,.083],[.019,.112],[.047,.117],[.071,.077,.62],[.102,.106],[.123,.101],[.126,0]])
  m.rim(p,oval(.5*r,.5*ry),[[-.013,.041],[-.013,.078],[.014,.078],[.013,.041]])
  for (let i=0;i<rays;i++) {
    const t=tau*i/rays
    m.beam(p,[0,0],[r*Math.cos(t),ry*Math.sin(t)],.062,.027,.036)
  }
  m.bead(brass,0,0,.106,.085,.085,.055)
}

export function panelled(m: Mason, p: Paint, x: number, y: number, w: number, h: number, z: number) {
  const r = rect(w,h,x,y)
  m.rim(p,r,[[-.057,z+.02],[-.032,z+.02],[-.017,z+.005,.45],[0,z+.027],
    [.014,z+.027],[.024,z+.016],[.026,z-.004,.55]])
  if (m.carved) {
    m.panel(p,rect(w-.108,h-.108,x,y),z,z+.025,.012)
    m.rim(p,r,[[-.058,z+.02],[-.051,z+.028],[-.046,z+.036],[-.041,z+.035],[-.034,z+.02]])
  } else m.face(p,rect(w-.105,h-.105,x,y),z+.02)
}

function knocker(m: Mason, x: number, y: number, z: number) {
  const g = m.at(x,y,z)
  g.panel(brass,oval(.073,.143,20),-.024,.009,.007)
  g.rim(iron,oval(.065,.129,30),[[-.003,.008],[0,.014],[.003,.008]])
  flower(g,brass,0,.039,.022,.092,8)
  g.tube(brass,seq(41,i => {
    const a=tau*i/40
    return [.07*Math.sin(a),-.045+.095*Math.cos(a),.064-.013*Math.cos(a)]
  }),.012,.012,12)
  for (const s of both) {
    const pivot=g.at(.046*s,.026,.052)
    pivot.tube(iron,[[0,0,-.042],[0,0,.016]],.018)
    pivot.bead(brass,0,0,.018,.017,.017,.012)
  }
  g.at(0,-.136,.077,0,PI/2).turn(brass,0,0,0,[[.012,-.036],[.017,-.03],[.015,-.023],
    [.022,-.011],[.022,.011],[.015,.023],[.017,.03],[.012,.036]],16)
  g.bead(brass,0,-.143,.021,.019,.023,.049)
}

/** The height of the stone steps and the floor of the entry are shared by
 * the three large houses. Nick's much smaller door opens on a timber deck. */
export function entrance(wall: Wall, style: 'gatsby' | 'buchanan' | 'fay' | 'nick') {
  const grand=style==='gatsby', modest=style==='nick'
  const foot=modest ? .125 : .36, w=modest ? 1.16 : grand ? 2.12 : 1.94
  const h=modest ? 2.39 : 3.24, rise=modest ? 0 : grand ? .856 : .704
  const path=opening(w,h,rise,wall.frame.fine ? 30 : 14)
  const m=wall.open(0,foot,path)
  const stone=grand ? limestone : modest ? chalk : ivory
  const p=grand ? wood : style==='fay' ? paint('timber',0x7d4528,1.63)
    : paint(modest ? 'chalk' : 'cut',modest ? 0x486f6c : 0x1b3934,1.88)
  const height=h-(rise || .36)
  casing(m,path,stone,p,-.31,grand)
  room(m,path,w,h,grand ? 0 : 3,m.bright ? 1.41 : 0,-.31)
  m.face(glass,path,-.098)
  m.block(p,0,height/2,-.06,w-.028,height,.134,.014)
  if (modest) {
    for (let i=-2;i<=2;i++) muntin(m.at(i*w/6,height+.18,-.039),chalk,.333,.03,.042)
    m.block(chalk,0,height,.014,w,.102,.134,.016)
    cyma(m,chalk,w+.356,h+.178,.218)
  } else {
    const top=m.at(0,height)
    fanlight(top,grand ? brass : ivory,w/2,rise,12)
    archStones(top,stone,w/2+.081,rise+.081,.224,.172,17)
    m.block(brass,0,height-.015,.037,w,.078,.081,.014)
    m.block(p,0,height/2,.023,.058,height,.068,.01)
  }
  for (const s of both) {
    const x=s*w/4, b=w*.5-(modest ? .156 : .236)
    for (const [fraction,size] of [[.167,.209],[.54,.393],[.862,.142]]) {
      panelled(m,p,x,height*fraction,b,height*size,.008)
      if (!modest) {
        m.rim(brass,rect(b-.106,height*size-.106,x,height*fraction),
          [[-.004,.032],[0,.041],[.007,.042],[.009,.039]])
        if (fraction===.862) frieze(m,x,height*fraction,.037,b-.13,height*size-.129,0,0xb58247)
      }
    }
    if (!modest) {
      knocker(m,x,height*.602,.042)
      m.block(brass,x,.051,.033,w*.447,.055,.037,.01)
      for (let i=-3;i<=3;i++) m.bead(iron,x+i*w*.058,.062,.054,.006,.006,.003,8)
      if (grand) {
        for (const t of [.304,.77]) {
          m.block(iron,s*w*.38,height*t,.043,.461,.041,.024,.009)
          for (let i=-2;i<=2;i++) m.bead(brass,s*w*.38+.092*i,height*t,.056,.008,.008,.005,7)
          for (const j of both) spiral(m.at(s*w*.288,height*t+j*.091,.067,0,j>0 ? PI : 0),iron,0,0,0,.094,s)
        }
        m.turn(stone,s*(w/2+.184),0,.094,[[.14,0],[.14,.159],[.093,.222],[.078,.3],
          [.076,height-.302],[.126,height-.13],[.138,height]],16)
      }
    }
    if (!modest || s>0) {
      const dx=s*(modest ? .438 : .102)
      handleset(m.at(dx,1.016,.031),modest)
    }
    const offset = modest ? .914 : grand ? 1.596 : 1.839
    sconce(m,s*offset,modest ? 1.72 : 1.88,.354,modest ? .84 : 1.04)
  }
  if (modest) {
    m.block(brass,0,.668,.043,.324,.075,.038,.011)
    m.block(iron,0,.668,.063,.26,.018,.013)
    m.tube(brass,[[-.14,.686,.068],[.14,.686,.068]],.006)
    m.at(0,.68,.067,0,0,-.288).block(brass,0,-.012,0,.269,.024,.005,.002)
    for (const x of [-.143,.143]) m.bead(iron,x,.668,.065,.007)
  }
  m.block(stone,0,.012,.003,w+.29,.063,.39,.012)
  saddle(m,w+.062)
}
