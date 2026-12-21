import { half, type XYZ } from '../workshop'
import { pier, plinth } from './coursing'
import { ashlar, brick, buff, iron, ivory, limestone, paint, slate, verdigris, type Paint } from './finishes'
import { Wall, windowBay } from './joinery'
import { both, Mason, type Section, type XY } from './mason'
import { cyma, flower, pinnacle } from './ornament'
import { cover, eaves, flashing } from './slater'

// Plan corners are ordered clockwise, starting from the left end of the eave.
type Hip = [width: number, depth: number, y: number]
const corners = ([w,d]: Hip): XY[] => [[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]]
const lead = paint('bronze',0x617077,.52)

/** Slates follow the fall line rather than stretching a single map over
 * the roof. Re-entrant copper seams pick out the changes of pitch. */
export function hip(m: Mason, sections: Hip[], p = slate) {
  const [span,depth,spring]=sections[0]
  m.block(lead,0,spring-.033,0,span,.065,depth)
  for (let side=0;side<4;side++) {
    const seam: XYZ[] = []
    if (m.carved) {
      const r=(side%2 ? span : depth)/2
      eaves(m.at(0,spring-.018,0,side*half).at(0,0,r),side%2 ? depth : span)
    }
    let course = 0
    for (let i=1;i<sections.length;i++) {
      const base = sections[i-1], top = sections[i]
      const [x,z] = corners(base)[side], [a,b] = corners(base)[(side+1)%4]
      const [u,v] = corners(top)[side], [s,t] = corners(top)[(side+1)%4]
      const bottom = base[2], y = top[2]
      const next = course+Math.hypot(y-bottom,side%2 ? x-u : z-v)
      const width = base[side%2], cap = top[side%2]
      m.quad(p,[x,bottom,z,.83,-width/2,course],[a,bottom,b,.83,width/2,course],
        [s,y,t,1,cap/2,next],[u,y,v,1,-cap/2,next])
      cover(m,p,[x,bottom,z],[a,bottom,b],[s,y,t],[u,y,v])
      if (m.carved) flashing(m,[x,bottom,z],[u,y,v],.045)
      if (i===1) seam.push([x,bottom,z])
      seam.push([u,y,v])
      course = next
    }
    m.tube(lead,seam,.046,.039,8)
  }
  const [w,d,y] = sections[sections.length-1]
  m.block(lead,0,y,0,w+.063,.084,d+.064,.019)
  if (m.carved && w>1.5) {
    m.tube(lead,[[-w/2,y+.061,0],[w/2,y+.061,0]],.069,.069,15)
    flashing(m,[-w/2,y+.061,0],[w/2,y+.061,0],.069)
  }
}

export function facets(m: Mason, plan: XY[], levels: Section, p = slate) {
  const [scale,y]=levels[0]
  const [cap,top]=levels[levels.length-1]
  m.at(0,y,0,0,0,half).face(lead,plan.map(([x,z]) => [x*scale,z*scale]))
  m.at(0,top,0,0,0,-half).face(lead,plan.map(([x,z]) => [x*cap,-z*cap]))
  for (let i=0;i<plan.length;i++) {
    const [x,z]=plan[i], [a,b]=plan[(i+1)%plan.length]
    const width = Math.hypot(a-x,b-z)
    let course=0
    for (let j=1;j<levels.length;j++) {
      const [r,h]=levels[j-1], [s,y] = levels[j]
      const next = course+Math.hypot(y-h,(r-s)*Math.hypot(a,b))
      m.quad(p,[r*x,h,r*z,.8,-width*r/2,course],[r*a,h,r*b,.8,width*r/2,course],
        [s*a,y,s*b,1,width*s/2,next],[s*x,y,s*z,1,-width*s/2,next])
      cover(m,p,[r*x,h,r*z],[r*a,h,r*b],[s*a,y,s*b],[s*x,y,s*z])
      if (m.carved) flashing(m,[r*x,h,r*z],[s*x,y,s*z],.034)
      course=next
    }
    m.tube(lead,levels.map(([r,h]) => [r*x,h,r*z]),.035,.024,7)
  }
}

/** Sloping deck whose local origin is the front drip edge. */
export function pitch(m: Mason, w: number, run: number, rise: number, roof = slate, soffit = buff) {
  const g = m.at(0,0,0,0,0,Math.atan2(rise,run))
  const r = w/2, d = Math.hypot(run,rise)
  g.block(soffit,0,-.07,-d/2,w-.02,.129,d,.012)
  g.quad(roof,[-r,0,0,1,-r,0],[r,0,0,1,r,0],[r,0,-d,.94,r,d],[-r,0,-d,.94,-r,d])
  cover(m,roof,[-r,0,0],[r,0,0],[r,rise,-run],[-r,rise,-run])
  g.block(lead,0,-.022,0,w+.009,.053,.039,.006)
}

/** A return gable has its peak above the origin, ridge running towards -Z. */
export function gable(m: Mason, width: number, depth: number, rise: number, p: Paint, roof = slate) {
  for (const s of both) {
    const a: XY=[s*width/2,0], b: XY=[0,rise]
    pitch(m.at(a[0],0,-depth/2,s*half),depth,width/2,rise,roof,p)
    m.beam(p,a,b,.014,.159,.155,.013)
    m.beam(lead,[a[0],.059],[0,rise+.059],.025,.049,.17)
  }
  m.tube(lead,[[0,rise,-depth-.022],[0,rise,.07]],.069,.069,10)
  if (m.carved) flashing(m,[0,rise,-depth],[0,rise,0],.069)
}

export function dormer(m: Mason, ornate = false, width = 1.57, rise = .61, roof = slate) {
  const h=1.424, p=ornate ? limestone : ivory
  const wall = new Wall(m,width,h)
  windowBay(wall,0,.162,width-.59,1.062,{small:true,arch:ornate ? .322 : 0,trim:p,sash:ornate ? iron : p})
  const x=width/2
  wall.close(ornate ? ashlar : p,[[-x,-.12],[x,-.12],[x,h],[0,h+rise],[-x,h]])
  for (const s of both) {
    m.block(roof,s*(x-.029),.65,-1.22,.058,h+.24,2.44)
    m.block(p,s*(x-.059),.666,0,.151,1.49,.204,.014)
    if (ornate) {
      const g=m.at(s*(x-.035),h)
      g.block(p,0,0,0,.244,.121,.247,.017)
      pinnacle(g,0,.062,0,.568,p)
    }
  }
  m.block(p,0,h-.063,.076,width+.134,.137,.18,.016)
  gable(m.at(0,h,.17),width+.229,2.67,rise,p,roof)
  if (ornate) {
    flower(m,p,0,h+rise*.246,.117,rise*.187)
    pinnacle(m,0,h+rise+.025,.126,.681)
  }
}

/** Grouped flues with lead skirts, a corbelled cap and open clay pots. */
export function chimney(m: Mason, w: number, h: number, count: number, p = brick) {
  const cap = p===brick ? brick : buff, d=.677
  if (m.carved) pier(m,p,w,d,h)
  else m.block(p,0,h/2,0,w,h,d)
  m.block(lead,0,.21,0,w+.079,.479,d+.072,.024)
  for (const [y,b,t] of [[.059,.259,.124],[.207,.148,.087],[.646,.065,.07],[.752,.065,.065]]) {
    m.block(cap,0,h-y,0,w+b,t,d+b,.014)
  }
  m.block(iron,0,h-.133,0,w+.208,.022,d+.22)
  const clay = paint('cut',p===brick ? 0xa75f3e : 0x685146)
  for (let i=0;i<count;i++) {
    const x=w*((i+.5)/count-.5), top=.425+.092*(i%2)
    m.turn(clay,x,h,0,[[.166,0,.61],[.165,.061],[.137,.099],[.122,top-.149],[.15,top-.112],
      [.158,top-.03],[.144,top],[.106,top,.46],[.097,top-.23,.074],[0,top-.25,.036]],16)
  }
}

/** Octagonal rainhead, swan neck and pipe clips. */
export function drain(m: Mason, x: number, h: number, z = .14) {
  const g = m.at(x,0,z)
  g.turn(verdigris,0,h,0,[[.064,-.46],[.107,-.411],[.164,-.366],[.17,-.152],
    [.193,-.146],[.196,-.086],[.133,-.067],[.134,0]],8,.81)
  g.tube(verdigris,[[0,h-.424,0],[0,h-.56,.026],[0,h-.7,.035],[0,.297,.035],
    [0,.196,.049],[0,.122,.187]],.052,.052,10)
  g.tube(verdigris,[[0,.279,.034],[0,.207,.041],[0,.151,.099],[0,.104,.223]],.063,.061,17,12)
  g.tube(iron,[[0,.107,.213],[0,.099,.237]],.068,.068,18)
  for (let j=0;j<8;j++) {
    const x=Math.sin(j*half/2), z=.81*Math.cos(j*half/2)
    g.tube(iron,[[.088*x,h-.426,.088*z],[.162*x,h-.36,.162*z],[.179*x,h-.143,.179*z]],.008)
  }
  g.tube(verdigris,[[.015,.263,.082],[.015,h-.631,.082]],.005)
  for (let y=.58;y<h-.51;y+=1.47) {
    g.turn(iron,0,y,.029,[[.046,0],[.068,.01],[.071,.019],[.067,.028],[.067,.052],
      [.073,.063],[.07,.074],[.046,.079]],16)
    g.block(iron,0,y+.039,-.074,.042,.057,.22)
    for (const s of both) {
      g.block(iron,s*.076,y+.038,.031,.061,.042,.025,.004)
      g.bead(verdigris,s*.087,y+.039,.049,.013,.013,.009)
    }
  }
}

export function basement(m: Mason, w: number, skin: Paint, cap: Paint, h = .53) {
  m.block(skin,0,h/2-.069,.011,w+.12,h+.114,.197)
  if (m.carved && h>.182) plinth(m,skin,w+.12,h-.092)
  cyma(m,cap,w+.207,h,.184)
}
