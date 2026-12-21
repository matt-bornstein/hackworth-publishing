import { BufferAttribute, Mesh, type Group, type Matrix4 } from 'three'
import { bronze, tone } from '../../../furniture/finishes'
import { mix, pi, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group } from '../../../world/workshop'
import { beam } from './hull'
import { fore, main, masthead, type Mast } from './rig'
import { block } from './tackle'
import { carve, clamp, dye, frame, heart, hemp, iron, joint, linen, oak, sailcloth, shroud,
  station, zero } from './yard'

const { sin, cos, abs, floor }=Math
type Cut = (u:number,v:number) => P

/** A travelling pressure wave across the cuts, boltrope, reef points and
 * patches. All parts of one sail shear by the SAME z=f(x,y), and therefore
 * share the inverse-transpose correction (-fx*nz,-fy*nz,0). Native morphs
 * give the shadow and the mirror exactly the same moving silhouette. */
function breathe(s: Stage, cloth: Group, strength: (x:number,y:number)=>number, offset: number) {
  const weights:number[][]=[]
  cloth.traverse(mesh=>{
    if(!(mesh instanceof Mesh)) return
    const g=mesh.geometry
    const {position:p,normal:n}=g.attributes
    const strides=sequence(4,()=>new Float32Array(3*p.count))
    const bends=sequence(4,()=>new Float32Array(3*p.count))
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i), nz=n.getZ(i)
      const a=strength(x,y), ax=(strength(x+.002,y)-a)*500, ay=(strength(x,y+.002)-a)*500
      // Short cross-wind ripples ride a much slower, deeper belly.
      for(let j=0;j<4;j++){
        const kx=j<2?.877:-2.47,ky=j<2?-.611:3.153
        const q=kx*x+ky*y+offset+(j%2)*pi/2, gain=j<2?.83:.17
        const wave=sin(q)*gain, slope=cos(q)*gain*a
        strides[j][3*i+2]=a*wave
        bends[j][3*i]=-nz*(ax*wave+kx*slope)
        bends[j][3*i+1]=-nz*(ay*wave+ky*slope)
      }
    }
    g.morphTargetsRelative=true
    g.morphAttributes.position=strides.map(v=>new BufferAttribute(v,3))
    g.morphAttributes.normal=bends.map(v=>new BufferAttribute(v,3))
    mesh.updateMorphTargets()
    weights.push(mesh.morphTargetInfluences!)
  })
  s.ticks.push(t=>{
    const a=t*(s.late?1.04:1.86)+.36*sin(t*.62+offset), b=t*(s.late?3.07:6.92)
    for (const w of weights) {
      w[0]=cos(a);w[1]=-sin(a);w[2]=cos(b);w[3]=-sin(b)
    }
  })
}

/** Individual vertical breadths, a doubled edge to each leech and a
 * continuous cord on three sides. 'cut' is the same loft used for the
 * seams and the main surface so none of the fittings float off the fold. */
function sew(m: Workshop, cut: Cut, panels: number, rows: number, width: number, drop: number) {
  m.patch(sailcloth,panels*7,rows,(u,v)=>{
    const warp=u*panels, panel=floor(warp), crease=cos(2*pi*warp)
    const shade=.953+.061*sin(13.47*panel)-.16*crease**18-.21*v**8
    return [...cut(u,v),shade,u*width,v*drop]
  })
  for (let j=1;j<panels;j++) {
    m.patch(tone(linen,.636),1,rows,(u,v)=>{
      const [x,y,z]=cut((j+.033*(u-.5))/panels,v)
      return [x,y,z+.003,.93,u*.019,v*drop]
    })
  }
  for (const u of [0,1]) m.tube(hemp,sequence(rows+1,i=>cut(u,i/rows)),.022,8)
  m.tube(hemp,sequence(panels*7+1,i=>cut(i/(panels*7),1)),.024,8)
}

function yardarm(m: Workshop, span: number, r: number, panels: number) {
  for (const k of signs) {
    m.at(zero,[0,0,-k*pi/2],()=>{
      m.turn(oak,zero,[[0,r],[span*.22,r],[span*.44,r*.93],[span*.84,r*.706],
        [span-.344,r*.554],[span-.261,r*.592],[span-.093,r*.557],[span,r*.36]],31)
      for(const f of [.056,.251,.483,.879,.958]) {
        const radius=r*(1-.41*f**2)
        m.disc(iron,[0,f*span,0],radius+.007,.067,26)
        m.hoop(bronze,[0,f*span+.039,0],radius,.008,24,6)
      }
    })
    for (let j=0;j<4;j++) {
      const a=(span-.48)*j*.25+.176
      m.rod(shroud,[k*a,0,.021],[k*a,-.598,.216],.017)
      m.tube(shroud,sequence(15,i=>{
        const v=i/14
        return [k*(a+v*(span-.48)*.25),-.598-.26*sin(pi*v),.216+.093*sin(pi*v)]
      }),.017,8)
    }
    m.rod(shroud,[k*(span-.304),-.598,.216],[k*(span-.304),0,.032],.018)
  }
  for(let j=0;j<=panels;j++) {
    const f=2*j/panels-1, x=f*(span-.442)
    const d=r*(1-.38*f**2)
    m.at([x,0,0],[0,0,pi/2],()=>m.hoop(hemp,zero,d+.009,.012,17,6))
    m.rod(hemp,[x,-d,0],[x,-r-.096,0],.011)
  }
  // Sling and parrel clasp the mast behind the yard.
  for(const k of signs) m.tube(iron,[[k*.471,0,-r*.59],[k*.451,.166,.172],
    [k*.331,.171,.546],[k*.148,.033,.727],[0,0,.755]],.027,10,22)
}

function square(s: Stage, mast: Mast, index: number, blocks: Matrix4[]) {
  const [y,span,drop]=mast.yards[index],z=masthead(mast,y)-.492
  const label=`${mast.name} ${['course','topsail','topgallant'][index]}`
  const yaw=(s.late?-.039:.154)+.011*index
  const yard=group(s.fixed,0,y,z,yaw), cloth=joint(s,label,0,y,z,yaw)
  const r=.144-.024*index, width=span-.442, panels=Math.ceil(2*width/.627)
  const rows=s.late?29:41
  const world=([a,b,c]:P):P=>[a*cos(yaw)+c*sin(yaw),y+b,z-a*sin(yaw)+c*cos(yaw)]
  carve(yard,`${label} · yard, parrels, robands and horses`,m=>yardarm(m,span,r,panels))

  // At anchor gather the courses in deep, irregular scallops. On the run
  // home the lee clew pulls away and the reefing pennants trail loose.
  const gather=Math.ceil(width*.88)
  const cut: Cut = (u,v)=>{
    const t=2*u-1, h=sin(v*pi), bight=sin(pi*u*gather)**2
    const x=width*t*(1+v*(s.late?-.026:index===0?-.092:.091))
    const seams=.028*sin(panels*t*pi+.36*v)
    if (s.late) {
      const depth=.49+.34*bight+(1.01-.31*index)*sin(pi*u)**2
      const wrinkle=.052*sin(8*v*pi+2*t)+.023*sin(34*v-7*x)
      return [x,-r-.061-v*depth,-(.16+bight*.19)*h-.112*v+h*(wrinkle+seams)]
    }
    const belly=(.211*drop+.18)*(1-.851*t**4)
    const fold=.127*sin(19*t+1.81*v)*t**6+.024*cos(x*7+v*23)
    return [x,-r-.062-v*(drop-.192)+(1-t*t)*v**3*.316,
      -.092*v-h*(belly+fold+seams)-.227*v*(1-t*t)]
  }
  carve(cloth,`${label} · ${s.late?'brailed canvas':'drawing canvas'}`,m=>{
    sew(m,cut,panels,rows,2*width,drop)
    if(s.late) {
      for(let i=1;i<gather;i++){
        m.tube(shroud,sequence(23,j=>{
          const [x,y,z]=cut(i/gather,j/22)
          return [x,y,z-.021]
        }),.018,7)
      }
    } else {
      for(const h of [.31,.531]) {
        m.tube(tone(linen,.67),sequence(panels*7+1,i=>cut(i/(panels*7),h)),.024,8)
        for(let i=0;i<panels;i++) {
          const [x,y,z]=cut((i+.5)/panels,h)
          m.tube(hemp,[[x,y,z],[x+.019,y-.057,z+.041],[x-.017,y-.213,z+.153],
            [x+.084*sin(i),y-.337,z+.256]],.009,6,9)
        }
      }
    }
  })
  const breadth=abs(cut(0,1)[0])
  breathe(s,cloth,(x,y)=>{
    const depth=clamp((-y-r-.067)/(s.late?.82:drop))
    const clew=clamp(1.14-abs(x)/breadth)
    return (s.late?.129:.561)*depth**.89*clamp(clew*1.24)*clamp((breadth-abs(x))*.87)
  },index+z*.64)
  carve(s.fixed,`${label} · sheets, lifts and braces`,m=>{
    for (const k of signs) {
      const tip=world([k*(span-.315),0,0])
      const clew=world(cut(k<0?0:1,1))
      const purchase=world([k*(span-.315),-.249,.03])
      blocks.push(frame(...purchase,yaw))
      m.rod(iron,tip,[purchase[0],purchase[1]+.16,purchase[2]],.023)
      const peak=mast.yards[index+1]?.[0]??mast.truck
      m.rod(hemp,tip,[k*.097,peak-.077,masthead(mast,peak)],.016,.013,8)
      m.rod(hemp,purchase,clew,.013)
      // Braces take the after pull to the next mast or, on the main,
      // to the after channels outboard of the quarter galleries.
      const lead:P=mast===fore?[k*.316,main.top-.94,masthead(main,main.top)]:
        [k*(beam(12.69)+.11),1.01,12.69]
      m.tube(hemp,sequence(36,j=>{
        const v=j/35
        return [mix(tip[0],lead[0],v),mix(tip[1],lead[1],v)-.238*sin(pi*v),mix(tip[2],lead[2],v)]
      }),.019,8)
      const under=mast.yards[index-1]
      const sheet:P=under?[k*(under[1]-.688),under[0],masthead(mast,under[0])-.492-k*under[1]*sin(yaw)]:
        [k*(beam(mast.z)-.366),1.132,mast.z+.49]
      m.rod(hemp,clew,sheet,.021,.022,8)
      const pin:P=[k*(beam(mast.z)-.366),1.141,mast.z-.48+.225*index]
      m.tube(hemp,sequence(63,j=>{
        const v=j/62
        return [mix(pin[0],k*.39,v),mix(pin[1],y,v),mix(pin[2],z,v)]
      }),.014,8)
    }
  })
}

/** Gaff mainsail on the after face of the mainmast. The fixed boom
 * carries the real pendant lighting the action in the waist. */
function spanker(s: Stage) {
  const y=5.124,z=-3.126
  const g=group(s.fixed,0,y,z,-pi/2)
  const head:P=[8.5,8.121,0], tack:P=[.16,5.182,0]
  carve(g,'Spanker boom · gooseneck and peak halyard',m=>{
    m.rod(heart,[-.229,0,0],[12.111,.341,0],.146,.077,20)
    m.rod(heart,tack,head,.104,.071,20)
    m.rod(hemp,[8.41,8.093,0],[0,13.74,0],.021)
    for(const k of signs) {
      m.tube(iron,[[.201,.053,0],[.028,.083,k*.307],[-.26,0,k*.34],[-.417,.031,k*.074]],.029,10,19)
      m.rod(shroud,[12.044,.316,0],[0,9.806,k*.144],.022)
    }
    for(let i=0;i<11;i++) m.at([1.103*i+.397,i*.031+.015,0],[0,0,pi/2],
      ()=>m.hoop(iron,zero,.159-.006*i,.016,24,6))
    m.rod(iron,[.16,5.19,0],[-.397,5.19,0],.102,.102,12)
  })
  const cloth=joint(s,'Spanker · loose-footed sail',0,y,z,-pi/2)
  const cut:Cut=(u,v)=>{
    const f=s.late?.153:.998
    const rise=v*(f*(4.946+u*2.637)+.03)
    const bundle=s.late?.293*sin(pi*u*7)**2:0
    return [.16+u*(11.491-3.29*v*f),.117+.325*u+rise+bundle*v,
      sin(pi*u)*sin(pi*v)*(.763*f+.117)+.037*v*sin(u*143)]
  }
  carve(cloth,'Spanker · roped foot',m=>sew(m,cut,19,29,11.4,6.6))
  breathe(s,cloth,(x,y)=>.31*clamp((x-.16)/2)*clamp((11.63-x)*.71)*clamp((y-.12-.029*x)*.82),1.2)
}

function jib(s: Stage) {
  const z=-28.6, y=3.518
  const w=masthead(fore,fore.truck-.22)-z,h=fore.truck-.22-y
  const g=joint(s,'Outer jib',0,y,z,-pi/2)
  if(s.late) {
    carve(g,'Flying jib · harbour furl',m=>{
      // The sail lies against the stay between the seizings.
      m.tube(linen,sequence(57,i=>{
        const u=i/56
        return [w*u,h*u-.105-.073*sin(10*pi*u)**2,.037*sin(11*u)]
      }),[.059,.171,.181,.11,.026],11)
      for(let j=1;j<10;j++) {
        m.at([w*j/10,h*j/10-.084,0],[0,0,-Math.atan(w/h)],
          ()=>m.hoop(hemp,zero,.161,.021,18,7))
      }
    })
    breathe(s,g,x=>.051*sin(x*pi*10/w)**2,1.7)
    return
  }
  // Trim the head to a narrow reinforced web so its tip retains a tangent.
  const cut:Cut=(u,v)=>{
    const a=.012+.961*v
    return [w*a+u*(1-a)*12.573,h*a+u*(1-a)*1.927,
      sin(pi*u)*sin(pi*v)*1.06+.381*u*(1-a)+.033*u*sin(v*89)]
  }
  carve(g,'Flying jib · twenty-one seams',m=>{
    sew(m,cut,21,49,12.57,18.9)
    m.tube(hemp,sequence(43,i=>cut(i/42,0)),.019,9)
    for(let j=1;j<24;j++) {
      const [x,y,z]=cut(0,j/24)
      m.at([x,y,z],[0,0,-Math.atan(w/h)],()=>m.hoop(bronze,zero,.048,.01,17,6))
    }
  })
  breathe(s,g,(x,y)=>.326*clamp(x-y*w/h)*clamp(y-1.99),.85)
  const [a,b,c]=cut(1,0)
  carve(s.fixed,'Jib sheets',m=>{
    for(const k of signs) m.rod(hemp,[-c,y+b,z+a],[k*4.36,1.13,-13.496],.021)
  })
}

function colours(s: Stage) {
  // A mended swallow-tail with an old sand-glass. Subdivide the embroidery
  // along each stroke so the stitching follows the bending cloth.
  const h=main.truck-.29,z=masthead(main,h)
  const g=joint(s,'Hours running out · the black colours',0,h,z,pi/2)
  const edge=(v:number)=>3.172-1.113*(1-abs(v*2-1))+.101*sin(89*v)+.044*sin(136*v)
  carve(g,'Black bunting · a salt-bleached hourglass',m=>{
    m.patch(dye(sailcloth,0x262122),63,54,(u,v)=>[
      .099+u*edge(v),-v*1.778-.106*sin(u*pi),0,.804+.14*sin(61*u),u*3.17,v*1.78,
    ])
    for(const k of signs) {
      m.tube(linen,sequence(26,i=>[.737+.922*i/25,-.937+.572*k,0]),.047,8)
      m.tube(linen,sequence(26,i=>[1.214+.379*k*(1-2*i/25),-1.507+1.136*i/25,0]),.041,8)
      m.tube(hemp,sequence(26,i=>[1.214+.399*k,-1.507+1.136*i/25,0]),.024,8)
      m.patch(linen,10,10,(u,v)=>[1.214+(u-.5)*(.613-.341*v),-1.458+.27*v,.007*k])
    }
    m.rod(hemp,[1.214,-1.261,0],[1.214,-.968,0],.014)
    for(let j=0;j<19;j++) {
      const v=j/18,x=edge(v)+.091
      m.tube(shroud,[[x,-1.778*v,0],[x+.157,-1.778*v-.023,0],
        [x+.267+.098*cos(j),-1.778*v-.013,.02]],.008,6)
    }
    m.rod(hemp,[.116,-1.797,0],[.116,.061,0],.024)
    for(const y of [-1.76,0]) m.rod(hemp,[-.081,y,0],[.121,y,0],.022)
  })
  breathe(s,g,x=>clamp((x-.123)/3)*.604,1.61)
}

export function sails(s: Stage) {
  const blocks:Matrix4[]=[]
  for(const mast of [main,fore]) mast.yards.forEach((_,i)=>square(s,mast,i,blocks))
  carve(station(s,'Running rigging · purchase blocks'),'Iron-bound yard tackles',m=>block(m,zero),blocks)
  spanker(s)
  jib(s)
  colours(s)
}
