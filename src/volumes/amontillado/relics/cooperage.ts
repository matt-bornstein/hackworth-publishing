import { Color, Group, Matrix4 } from 'three'
import { paint, tone, type Paint } from '../../../furniture/finishes'
import { front, mix, pi, sequence, signs, tau, Workshop, type P } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { cast, clamp, distances, impress, master, type Detail } from './carving'
import { weathered } from './stone'

const oak = paint('veneer',0xffe3bb), heart = paint('veneer',0xdca273)
const iron = paint('enamel',0xc1aaa0), rust = paint('enamel',0xad7355)
const scorched = paint('veneer',0x603d30), stain = paint('veneer',0xa65851)
const axis = .568
const radius = (z: number)=>.444-.072*(z/.6)**2-.005*(z/.6)**4
const polar = (a: number,r: number,z: number): P=>[r*Math.sin(a),r*Math.cos(a),z]

// A small rosette, dished washer and peened head, up in the drawing frame.
function clinch(m: Workshop, r: number, detail: Detail) {
  if (!detail) {
    m.turn(tone(rust,.86),[0,0,0],[[-.18*r,1.22*r,.52],[.13*r,1.37*r,.77],
      [.32*r,1.24*r],[.27*r,.87*r,.72]],12,1,false)
  }
  m.turn(iron,[0,0,0],[[-.2*r,.81*r,.58],[.37*r,r,.79],[.74*r,.8*r],[.88*r,.46*r]],
    detail ? 6 : 9,.94)
}

/** Thirty-one split, jointed staves. Both ends change radius in the same
 * bending jig. The bung stave is bored all the way through the top. */
function staves(m: Workshop, detail: Detail) {
  const rng = random(1790), count = 31
  const angles = sequence(count+1,i=>(i-.5)*tau/count+(i>1 && i<count ? .027*(rng()-.5) : 0))
  const cuts = [
    [0,-.026,.33],[0,-.007,.49],[.015,-.003,.78],[.04,-.00086,.96],
    [.18,0,1],[.38,.00035,1],[.61,.00042,1],[.82,0,.99],[.956,-.00071,.96],
    [.985,-.002,.77],[1,-.006,.56],[1,-.026,.37],
  ]
  const bevel = detail===2 ? [0,4,7,11] : detail===1 ? [0,2,4,7,9,11] : cuts.map((_,i)=>i)
  const steps = [18,9,4][detail]
  for (let k=0;k<count;k++) {
    const wood = tone(oak,.76+.24*rng())
    const a = angles[k]+.00056, b = angles[k+1]-.00056
    const path = bevel.map(i=>cuts[i])
    if (!k && detail<2) {
      for (let j=0;j<=16;j++) {
        const x = .0245*Math.cos(pi*j/16)
        path.push([(Math.asin(x/.444)-a)/(b-a),.00027,1])
      }
      path.sort((v,w)=>v[0]-w[0])
    }
    const warp = rng()*tau, trim = .5973-.0017*rng()
    for (const s of signs) {
      m.patch(wood,path.length-1,steps,(_u,v,i)=>{
        const [fraction,lip,shade] = path[i]
        const angle = mix(a,b,fraction)
        const bore = k || detail===2 ? 0 : Math.sqrt(Math.max(0,.0245**2-(.444*Math.sin(angle))**2))
        const z = s*mix(bore,trim,v)
        const crown = .0006*Math.sin(10*z+warp)+.00037*Math.cos(26*z+angle*13)
        const scallop = .39*Math.max(Math.cos(26*z+warp),0)**5
        const r = radius(z)+lip+crown
        const light = shade*(.97-.17*v**6-.13*scallop)
        return [...polar(angle,r,z),light,z+warp,angle*.408+.064*k+lip]
      },false,s>0)
      // End grain, the eased chime, the internal chamfer and the croze.
      const roll = [[trim,0,.9],[.5996,-.0028,1],[.6,-.012,.94],[.598,-.017,.84],
        [.58,-.026,.82],[.557,-.029,.52],[.549,-.031,.37],[.545,-.034,.31]]
      const profile = detail===2 ? [roll[0],roll[3],roll[7]] : roll
      m.patch(wood,[8,5,3][detail],profile.length-1,(u,_v,_i,j)=>{
        const [z,r,light] = profile[j], angle = mix(a,b,u)
        return [...polar(angle,radius(trim)+r,s*z),light,u*.086+warp,r*2+z]
      },false,s>0)
      if (rng()<.27) continue
      const crack = mix(a,b,.15+.7*rng()), length = .014+.122*rng()
      if (detail) continue
      m.patch(scorched,2,7,(u,v)=>{
        const z = s*(trim-v*length), wavering = .0027*Math.sin(14*v+crack)
        return [...polar(crack+wavering+.0053*(u-.5)*(1-v*.94),radius(z)+.0011,z),1,z,u*.003]
      },false,s<0)
    }
    // Oakum forced into the joint behind the knifed edges.
    m.patch(tone(wood,.36),1,steps,(u,v)=>{
      const z = (2*v-1)*.596
      return [...polar(b+(u-.5)*.008,radius(z)-.011,z),.78,z,u*.004]
    },false,true)
  }
}

function hoops(m: Workshop, detail: Detail) {
  for (const s of signs) for (const [k,[z,width]] of [[.106,.04],[.306,.047],[.549,.052]].entries()) {
    const joint = 1.48+k*1.57+s*.51
    function band(p: Paint, start: number, arc: number, count: number, lap: number) {
      const edge = width/2
      const rows = [[-edge,-.0006,.43],[-edge,.0049,.79],[-edge+.0018,.0068,.97],
        [-edge+.004,.0075,1],[edge-.003,.0074,.97],[edge-.001,.0068,1],[edge,.005,.81],[edge,-.001,.46]]
      const profile = detail ? [rows[0],rows[2],rows[5],rows[7]] : rows
      m.patch(p,count,profile.length-1,(u,_v,_i,j)=>{
        const [offset,r,l] = profile[j], a = start+u*arc
        const burr = Math.sin(a*37+z*74)*.00037+.00036*Math.cos(19*a)
        const axial = s*z+offset+burr
        return [...polar(a,radius(axial)+r+lap+burr*.46,axial),l,a*radius(z),z+offset]
      },arc===tau,true)
    }
    // Close the UV seam inside the riveted lap, as on the actual strap.
    band(k===1 ? tone(iron,.81) : iron,joint,tau,[164,76,42][detail],0)
    if (detail===2) continue
    band(rust,joint-.123,.246,detail ? 4 : 12,.0036)
    for (const offset of [-.082,.003,.079]) {
      const a = joint+offset
      m.at(polar(a,radius(z)+.0104,s*z),[0,0,-a],()=>clinch(m,.0069,detail))
    }
    if (!detail) for (let i=0;i<9;i++) {
      const a = joint+(i+.5)*tau/9, zz = s*z+Math.sin(i*11)*.0031
      m.at(polar(a,radius(zz)+.0066,zz),[0,0,-a],()=>clinch(m,.0047,detail))
    }
  }
}

function bung(m: Workshop, detail: Detail) {
  // A turned oak plug, the dark mouth of the bore and a compressed twist
  // of tow emerging between the plug and the bilge stave.
  m.turn(scorched,[0,.444,0],[[-.034,.0231,.37],[.001,.025],[.0028,.0246],[.002,.0206,.6]],32)
  m.turn(oak,[0,.444,0],[[-.022,.018,.55],[.005,.0228,.73],[.012,.0227],[.015,.0208]],detail ? 16 : 40)
  if (detail===2) return
  m.hoop(tone(oak,.83),[0,.448,0],.0234,.00145,36,6)
  if (detail) return
  for (let i=0;i<5;i++) {
    const a = i*.74
    m.tube(heart,sequence<P>(16,j=>{
      const r = .0233+.012*(j/15)**2
      return [r*Math.sin(a+j*.063),.447-.006*(j/15)**2+.00036*Math.sin(j),r*Math.cos(a+j*.063)]
    }),.00084,5,0,false,.004)
  }
  m.tube(scorched,[[-.013,.459,.004],[-.007,.4592,.003],[.002,.459,.002],[.005,.459,-.001]],.00078)
}

function heading(m: Workshop, detail: Detail) {
  const rng = random(1414), boards = 9, r = .349
  for (const s of signs) m.at([0,0,0],[0,s<0 ? pi : 0,0],()=>{
    // True chord cuts. The planks slide behind the projecting chime.
    for (let i=0;i<boards;i++) {
      const l = -r+2*r*i/boards+.00063, h = l+2*r/boards-.00126
      const count = [12,7,4][detail]
      const pitch = .5526-.00057*rng()
      const offsets = sequence(count+1,j=>j/count)
      if (!detail) offsets.splice(1,0,.024)
      if (!detail) offsets.splice(-1,0,.976)
      m.patch(tone(oak,.76+.24*rng()),offsets.length-1,detail ? 3 : 7,(_u,v,j)=>{
        const u = offsets[j], x = mix(l,h,u), y = Math.sqrt(r*r-x*x)*(2*v-1)
        const bevel = clamp(Math.abs(u-.5)*44-21)
        return [x,y,pitch-.0029*bevel,(1-.32*bevel)*(.98-.24*(2*v-1)**6),y+i*.16,x]
      })
    }
    m.at([0,0,.545],front,()=>{
      m.disc(tone(heart,.54),[0,0,0],r,.006,detail ? 36 : 96)
      if (detail<2) m.hoop(heart,[0,.009,0],r-.011,.0035,detail ? 48 : 120,6)
    })
    m.at([0,-.205,.552],front,()=>{
      m.turn(scorched,[0,0,0],[[-.003,.031,.4],[.003,.028],[.004,.022]],24)
      m.turn(heart,[0,0,0],[[.002,.021,.57],[.023,.023],[.029,.019]],18)
      if (!detail) m.hoop(rust,[0,.017,0],.0225,.00264,24)
    })
    if (detail===2) return
    for (let i=0;i<12;i++) {
      const a = tau*i/12+.13
      m.at(polar(a,.316,.552),front,()=>clinch(m,.0058,detail))
    }
    if (detail) return
    // Old seepage under the spile, a cooper's hot brand and tally. No
    // vintage or wine name: the promised pipe is never on this stage.
    for (let i=0;i<5;i++) m.patch(tone(stain,.7+.16*i),1,13,(u,v)=>{
      const w = (.017-.0028*i)*(1-.93*v)
      return [(.007*i-.016)+w*(.5-u)+.0023*Math.sin(8*v+i),-.223-v*(.108-.009*i),
        .5527+i*.000084,1,u*w,v*.116]
    })
    m.at([.031,.064,.5523],[0,0,.138],()=>{
      for (let j=0;j<2;j++) m.tube(scorched,sequence<P>(96,i=>{
        const r = .119-.011*j+.00084*Math.sin(7*i)
        return [r*Math.sin(tau*i/96),r*Math.cos(tau*i/96),0]
      }),.00184,6,0,true)
      for (const side of signs) {
        const x = .052*side
        m.tube(scorched,[[x,-.059,0],[x,.052,0],[x*.86,.06,0],[0,-.034,0]],.0041,8)
        for (const y of [-.059,.056]) m.rod(scorched,[x-.016,y,0],[x+.016,y,0],.0037)
      }
      for (let k=0;k<4;k++) m.rod(scorched,[-.028+.016*k,-.19,0],[-.023+.016*k,-.151,0],.0028)
      m.rod(scorched,[-.038,-.179,0],[.047,-.164,0],.0024)
    })
  })
}

/** A saddle is sawn to the changing bilge radius through its thickness.
 * The feet, not a hidden block under the barrel, carry the weight. */
function crib(m: Workshop, detail: Detail) {
  const bed = (x: number,z: number)=>axis-Math.sqrt(radius(z)**2-Math.min(.341,Math.abs(x))**2)
  const foot = (x: number)=>.049*clamp(1-(x/.255)**8)
  for (const s of signs) {
    const z = .412*s
    const count = [66,34,18][detail]
    const bevel = (v: number)=>v===0 || v===1 ? .0038 : 0
    const height = (x: number,d: number,v: number)=>{
      const low = foot(x), high = bed(x,d)
      return [low,low+.004,high-.004,high][Math.round(3*v)]
    }
    for (const edge of signs) {
      const top = edge===1
      m.patch(heart,count,detail ? 1 : 4,(u,v)=>{
        const x = (2*u-1)*.429, d = z+.0984*(v-.5)
        return [x,top ? bed(x,d) : foot(x),d,top ? .84 : .62,x,d]
      },false,top)
      m.patch(oak,count,3,(u,v)=>{
        const x = (2*u-1)*.429, d = z+(.053-bevel(v))*edge
        const y = height(x,d,v)
        return [x,y,d,v===0 ? .64 : .94,x,y]
      },false,edge<0)
      m.patch(heart,detail ? 1 : 4,3,(u,v)=>{
        const x = .429*edge, d = z+(.053-bevel(v))*(2*u-1), y = height(x,d,v)
        return [x,y,d,.81,d,y]
      },false,edge>0)
    }
    for (const side of signs) {
      const x = side*.311
      m.at([x,.093,z+s*.057],[0,s<0 ? pi : 0,0],()=>{
        m.block(scorched,[0,0,-.005],[.103,.096,.009],.003)
        m.block(heart,[0,0,.013],[.088,.074,.037],.0038)
        m.at([0,.004,.021],[.111,0,-.068],()=>m.block(oak,[0,0,0],[.023,.119,.036],.003))
        if (detail<2) {
          m.block(rust,[.066,.034,-.001],[.014,.123,.009],.002)
          for (const y of [-.012,.075]) m.at([.066,y,.002],front,()=>clinch(m,.0048,detail))
          m.at([0,.11,0],front,()=>m.turn(heart,[0,0,0],[[-.011,.013],[.003,.012],[.004,.009]],14))
        }
      })
    }
    m.at([s*.311,.093,0],[0,pi/2,0],()=>m.block(oak,[0,0,0],[.926,.081,.092],.0045))
    if (!detail) {
      for (const k of signs) {
        const x = .377*k
        m.block(tone(iron,.77),[x,.018,z],[.095,.023,.114],.003)
        m.at([x,.018,z+s*.056],front,()=>clinch(m,.005,0))
      }
      for (let i=0;i<33;i++) {
        const x = .364*Math.sin(i*83.34), y = .082+.037*Math.sin(i*31.48)
        m.at([x,y,z+s*.0528],[pi*.5*s,0,0],()=>m.turn(scorched,[0,0,0],
          [[-.0018,.0017],[.0004,.0012],[.0007,.0006]],7,.84))
      }
    }
  }
}

export function cooperage(parent: Group, seed: number) {
  const rng = random(seed)
  const wood = weathered('timber',1.26,.36), metal = weathered('iron',.62,.34)
  const roll = new Matrix4().makeRotationZ((rng()-.5)*.403)
  const feet = new Matrix4().makeTranslation(0,-axis,0)
  const tint = [new Color(.86+.18*rng(),.84+.16*rng(),.78+.21*rng())]
  distances(parent,0,axis,0,4.12,10.5).forEach((target,d)=>{
    const detail = d as Detail
    const parts = master(wood,`cooperage:${d}`,()=>{
      const shell = new Workshop(), base = new Workshop()
      staves(shell,detail)
      hoops(shell,detail)
      heading(shell,detail)
      bung(shell,detail)
      crib(base,detail)
      const castings = [
        { geometry:cast(shell,oak,'Cooperage · staves, rush seal and heading'),material:wood },
        { geometry:cast(shell,iron,'Cooperage · wrought hoops and clinches'),material:metal },
        { geometry:cast(base,oak,'Cooperage · sawn saddles and wedged tenons'),material:wood },
      ]
      if (detail<2) castings.push({ geometry:cast(base,iron,'Cooperage · dogs and nail heads'),material:metal })
      return castings
    })
    parts.forEach((part,i)=>impress(target,part,[i<2 ? roll : feet],tint))
  })
}
