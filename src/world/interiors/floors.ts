import * as T from 'three'
import { brass, gilt, mahogany, paint, rosewood, satinwood, tone } from '../../furniture/finishes'
import { oval, ring, signs, type Workshop, type XY } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { half, material, mesh, plane, random, surface, texture } from '../workshop'
import { castings, dressed, type Mount } from './relief'
import type { Scheme } from './schemes'
import { craft, darkWood, fabric, flat } from './studio'

const { abs, sin, cos, min } = Math
const width = 11.62, depth = 9.42, border = .723

// The playing floor stays at y=0. Recess the old substrate for the seams;
// mill the arrises down into it rather than lifting the room and furniture.
function parquet(s: Stage, q: Scheme, rug: XY) {
  const rng = random(6729)
  const oak = paint('veneer', q.style === 'office' ? 0xa47551 : q.dark ? 0x936043 : 0xb87e50)
  const mounts: Mount[] = []
  const w = width - 2*border, d = depth - 2*border
  const hidden = (x: number, z: number, a: number, b: number) =>
    abs(x)+a < rug[0]/2-.073 && abs(z+.1)+b < rug[1]/2-.073
  if (q.gilded || q.dark || q.style === 'moderne') {
    // Point de Hongrie: the grain runs down each individual, mitre-cut
    // stave, with a two-millimetre rolled edge and an open V between cuts.
    const a = w/26, b = d/73
    for (let i=-6; i<=6; i++) for (let j=-39; j<=39; j++) {
      const x = 2*a*i, z = b*j
      if (hidden(x,z,a,(a+b)/2)) continue
      mounts.push({ at: [x, -.00064*rng(), z], light: .77+.347*rng() })
    }
    castings(s.fixed,'Mitred oak parquet',mounts,m=>{
      for (const k of signs) {
        m.at([k*a/2,0,0],[0,0,0],()=>{
          const stave = oval(a-.0013,b-.0018,0).map<XY>(([x,z])=>[x,z-k*x])
          dressed(m,k>0 ? tone(oak,.897) : oak,stave,0,.006,.0024,(x,z) =>
            [(x-k*z)*.734, (z+k*x)*1.43])
        })
      }
    },false)
  } else {
    // Stagger each course, varying the length of the end board. End-grain
    // plugs are modelled into the sides of the wider cottage floorboards.
    const b = d / (q.style==='office' ? 64 : 49)
    for (let z=(-d+b)/2; z<d/2; z+=b) {
      let x = -w/2
      while (x < w/2-.001) {
        const remaining = w/2-x
        const a = remaining < 2.14 ? remaining : 1.066+rng()*.953
        if (!hidden(x+a/2,z,a/2,b/2)) mounts.push({
          at:[x+a/2,-.00087*rng(),z], yaw:rng()>.5 ? Math.PI : 0,
          scale:[a/1.54,1,1], light:.732+.376*rng(),
        })
        x += a
      }
    }
    castings(s.fixed,'Butted oak boards',mounts,m=>{
      dressed(m,oak,oval(1.538,b-.0018,0),0,.006,.0025)
      if (q.style==='cottage') for (const k of signs) for (const j of signs) {
        m.disc(darkWood,[.728*k,0,b*.289*j],.0044,.0008,10)
      }
    },false)
  }
}

function octagons(s: Stage, cellar: boolean) {
  const rng = random(762), mounts: Mount[] = []
  const l = .1715, a = l-.0017, b = l-.038, r = .0347
  const dark = s.id==='eastKitchen' ? 0x233a35 : cellar ? 0x793825 : 0x396d69
  const colors = [paint('alabaster',0xfff7e5),paint('alabaster',dark)]
  const tile: XY[] = [[a,b],[a,-b],[b,-a],[-b,-a],[-a,-b],[-a,b],[-b,a],[b,a]]
  // Four tiles in a repeat, with their own stone samples, matching relieved
  // diamonds in the clipped corners and a narrow, recessed bed of grout.
  for (let i=-8;i<=8;i++) for (let j=-7;j<=6;j++) {
    const x=(i*4-1)*l, z=(j*4+1)*l
    const shade = 1-.103*rng()-.118*((abs(x)/6)**4+(abs(z)/5)**4)
    mounts.push({at:[x,-.00072*rng(),z], light:shade})
  }
  castings(s.fixed,'Octagon and dot tesserae',mounts,m=>{
    for (let i=0;i<2;i++) for(let j=0;j<2;j++) {
      m.at([2*l*i,0,2*l*j],[0,0,0],()=>{
        dressed(m,colors[(i+j)%2],tile,.002,.008,.0047,
          (x,z)=>[i*.428+x*.71, j*.443-z*.71])
        m.at([l,0,l],[0,0,0],()=>{
          dressed(m,paint('alabaster',cellar ? 0x482923 : 0xb28e62),ring(r,4),.003,.009,.003)
        })
      })
    }
  }, false)
}

/** Floor slabs sample the existing scan at their installed scale. The joint
 * network is geometry, including the narrow catchlights along each arris. */
export function stoneFloor(parent: T.Group, lift: boolean, extension = 0) {
  const w = lift ? 3.8 : 11.74, d = lift ? 3.32+extension : 9.56
  const cols = lift ? 5 : 9, rows = lift ? 5 : 8
  const a = w/cols, b = d/rows
  const stone = surface(lift ? 'marble' : 'garage', lift ? 0xffffff : 0xd5c4a5, .414)
  plane(parent,0x45392c,w,d,0,-.007,0,true)
  const rng = random(729)
  const group = craft(parent,'Relief · cut stone floor',m=>{
    for(let i=0;i<cols;i++) for(let j=0;j<rows;j++) {
      const x = a*(i+.5-cols/2), z = b*(j+.5-rows/2)
      const tone = .88+rng()*.179
      const r = lift ? .0036 : .005+.003*rng()
      m.at([x,0,z],[0,0,0],()=>{
        const slab=oval(a-.003,b-.003,r*1.94,2)
        const block = flat(0xffffff)
        block.color.multiplyScalar(tone)
        // Keep the cab's joints within individual veined areas of the map.
        const u0 = rng()*.071, v0 = rng()*.073
        dressed(m,block,slab,-.0012*rng(),.008,r,(u,v)=>lift
          ? [.136+u0+u*.21,.107+v0-v*.243]
          : [(x+u)/2.8,(z+v)/2.8])
      })
    }
  })
  const slab = group.children[0] as T.Mesh
  const polished = stone.clone()
  polished.vertexColors = true
  slab.material = polished
  slab.castShadow = false
}

// The crossband is laid above the sawn ends, mitred at the corners. Each
// stripe turns over a fine eased edge instead of terminating in a box.
function borderBands(m: Workshop, tiled: boolean) {
  const base = tiled ? paint('alabaster',0xead9b7) : mahogany
  const key = tiled ? paint('alabaster',0x34483f) : darkWood
  const detail = tiled ? brass : satinwood
  const boards = [
    [0,.211,base],[.211,.301,key],[.301,.414,base],
    [.414,.427,detail],[.427,.452,key],[.452,.465,detail],
    [.465,.57,base],[.57,.703,key],[.703,.733,detail],
  ] as const
  for(let i=0;i<4;i++) {
    const angle=i*half, d=(i%2 ? width : depth)/2, span=i%2 ? depth : width
    m.at([-d*sin(angle),tiled ? .0028 : 0,-d*cos(angle)],[0,angle,0],()=>{
      for(const [l,r,p] of boards) {
        const profile=[[l,.0008,.617],[l+.002,.002,.93],[l+.003,.0025,1],
          [r-.003,.0025,1],[r-.002,.002,.93],[r,.0008,.617]]
        m.patch(p,1,profile.length-1,(u,_v,_i,j)=>{
          const [z,h,t]=profile[j],x=(u-.5)*(span-2*z)
          return [x,h,z,t,x*.78,z*1.26]
        },false,true)
      }
      const count = Math.floor((span-1.45)/.21)
      for (let j=0; j<count; j++) {
        const x=(j+.5-count/2)*(span-1.45)/count
        m.at([x,0,.637],[0,0,0],()=>{
          dressed(m,j%3 ? base : detail,ring(.083,4,.047),.0042,.0023,.001)
          m.face(j%3 ? detail : key,[0,.0048,0],ring(.047,4,.024))
        })
      }
    })
  }
}

function parquetRose(m:Workshop) {
  for(const r of [2.666,2.724,2.88,2.934]) {
    m.outline(r===2.88 ? brass : darkWood,[0,.001,0],ring(r,192),.004,7)
  }
  for(let i=0;i<72;i++) {
    m.at([0,0,0],[0,i*Math.PI/36,0],()=>{
      m.at([0,0,2.8],[0,0,0],()=>{
        dressed(m,rosewood,ring(.107,4,.066),.0038,.005,.002)
        dressed(m,satinwood,ring(.073,4,.041),.0054,.002,.0013)
      })
      if(i%3) return
      const reach = i%2 ? .88 : 1.273
      for (const k of signs) {
        const tip: XY = [0,reach], center: XY = [0,.093]
        const wing: XY = [.051*k,.406]
        dressed(m,k>0 ? rosewood : satinwood,k>0 ? [center,tip,wing] : [center,wing,tip],
          .0037,.005,.002)
      }
    })
  }
  m.hoop(gilt,[0,.002,0],.402,.004,64)
}

/** Make both the nap and the bound edges catch a grazing light. The extra
 * loops are concentrated at the tucked hem and on the carpet border. */
function carpet(s:Stage,w:number,d:number,luxury:boolean,tint:number) {
  const mat=material('interior carpet',()=>{
    const map=texture(luxury ? 'room-axminster' : 'rug')
    return new T.MeshStandardMaterial({color:tint,map,bumpMap:map,bumpScale:.0013,roughness:.94,vertexColors:true})
  })
  const hem=[0,.004,.008,.013,.021,.027,.034,.049,.063,.072,.078,.087,.103,.117,.144]
  const coords=(span:number,n:number)=>{
    const a=hem.map(edge=>edge-span/2)
    for(let j=1;j<n;j++) a.push((j/n-.5)*(span-.288))
    return a.concat(hem.map(edge=>span/2-edge).reverse())
  }
  const xs=coords(d,35), ys=coords(w,49)
  const geometry=new T.PlaneGeometry(d,w,xs.length-1,ys.length-1)
  const {position,uv}=geometry.attributes,colors=[]
  for(let i=0;i<position.count;i++) {
    const x=xs[i%xs.length], y=-ys[Math.floor(i/xs.length)]
    const edge=min(d/2-abs(x),w/2-abs(y))
    const fold=cos(13*y+4*x)*sin(8*x-5*y)
    const welt = edge < .008 ? .006*(edge/.008-1) : edge < .117 ? .0019*sin(edge*168) : 0
    const v=.92+.047*fold+.049*sin(6*x+y*7)+welt*49
    colors.push(v,v,v)
    position.setXYZ(i,x,y,.009+.0028*fold+welt)
    uv.setXY(i,.5+x/d,.5+y/w)
  }
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geometry.computeVertexNormals()
  const rug=mesh(s.fixed,geometry,mat,0,0,-.1)
  rug.rotation.set(-half,0,half)
  rug.castShadow=false
  const rng=random(451)
  craft(s.fixed,'Tied pile fringe',m=>{
    for(const k of signs) {
      m.rod(fabric(0xb77851),[k*w/2,.008,-d/2-.1],[k*w/2,.008,d/2-.1],.008)
      for (let z=-d/2-.1; z<d/2-.1;z+=.021) {
        m.tube(fabric(rng()<.24 ? 0xae9068 : 0xd6bd96),
          [[k*w/2,.008,z],[k*(w/2+.026),.009,z+.006],[k*(w/2+.057+.028*rng()),.004,z+.026*rng()]],
          [.007,.006,.004],4)
      }
    }
  })
}

export function floor(s:Stage, q:Scheme) {
  if (q.style==='worn') return stoneFloor(s.fixed,false)
  const tile=['kitchen','cellar','palms'].includes(q.style)
  const long=q.style==='gothic'||q.style==='club'
  const large=q.style==='hotel'||q.style==='rose'
  const grand=q.style==='grand'
  const bare=tile||grand||q.style==='office'
  const rug:XY = bare ? [0,0] : large ? [8.04,5.41] : long ? [6.69,5.63] : [6.14,4.08]
  plane(s.fixed,surface(tile ? 'tile' : 'oak',tile ? 0x685d51 : 0x6d5342),11.92,9.67,0,-.0057,0,true)
  if(tile) octagons(s,q.style==='cellar')
  else parquet(s,q,rug)
  craft(s.fixed,'Floor border and intarsia',m=>{
    borderBands(m,tile)
    if(grand) parquetRose(m)
  })
  if(!bare) carpet(s,rug[0],rug[1],q.gilded||long||s.id==='apartment',
    q.plain ? 0xe0c3a2 : q.style==='rose' ? 0xffbcc3 : 0xf3dfcc)
}
