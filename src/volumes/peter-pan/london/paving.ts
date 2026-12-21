import * as T from 'three'
import { brass, tone } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { pi, radial, signs, type Workshop } from '../../../furniture/workshop'
import type { Rect, Stage } from '../../../world/stage'
import { box, half, mesh, random, surface } from '../../../world/workshop'
import type { Visit } from '../story'
import { build, frame, iron, origin, station } from './atelier'
import { course } from './courses'

const { cos, sin, exp, abs } = Math

function gully(m:Workshop) {
  m.block(tone(iron,.067),[0,.002,0],[.598,.006,.208])
  for (const k of signs) {
    m.block(iron,[0,.005,.111*k],[.62,.018,.017],.002)
    m.block(iron,[.302*k,.005,0],[.019,.018,.211],.003)
    for (const i of signs) screw(m,[.302*k,.014,.089*i],.006)
  }
  for (let i=-8;i<=8;i++) {
    m.block(iron,[i*.033,.005,0],[.013,.017,.215],.003)
    m.rod(iron,[i*.033,.013,.097],[i*.033,.013,-.097],.002)
  }
}

function coalHole(m:Workshop) {
  // The order was lowered straight from the pavement into the cellar.
  m.disc(tone(iron,.69),origin,.251,.009,64)
  for (const r of [.047,.084,.192,.224,.246]) m.hoop(iron,[0,.003,0],r,.005,56)
  radial(18,a=>m.at(origin,[0,a,0],()=>{
    m.block(iron,[0,.006,.141],[.009,.005,.103],.0016)
    m.bead(iron,[.022,.006,.142],[.008,.004,.026])
    m.bead(brass,[0,.006,.207],[.008,.004,.008])
  }))
  m.block(iron,[0,.006,0],[.067,.008,.044],.003)
  m.block(tone(iron,.05),[0,.011,0],[.037,.002,.019])
}

/** A skim of undisturbed snow in the lee of the kerbs. Lower it below the
 * setts along the tracks of earlier wheels; the feathered margins really
 * intersect the rounded stone, rather than fading away in a decal. */
function dusting(parent:T.Group,[l,r,b,f]:Rect, path:boolean) {
  const nx=Math.ceil((r-l)/.093), nz=Math.ceil((f-b)/.057)
  const snow = new T.PlaneGeometry(r-l,f-b,nx,nz)
  snow.rotateX(-half).translate((l+r)*.5,0,(f+b)*.5)
  const {position,uv} = snow.attributes
  const rng=random((l*8893+f*1339)|0)
  for (let i=0;i<position.count;i++) {
    const x=position.getX(i), z=position.getZ(i)
    const gust=.53*sin(1.72*x-.56*z)+.28*sin(8.17*z+4.86*x)+.19*cos(13.26*z-3.13*x)
    const wheel=abs(abs(z)+.098*cos(x*.942)-1.4)
    const track=exp(-(((wheel-.664)/.099)**2))+.54*exp(-((wheel/.4)**2))
    const foot=abs(abs(z)-5.136+.138*sin(1.64*x))
    const pathWear=exp(-((foot/.49)**2))+.78*exp(-((x/.92)**2))
    const depth=path
      ? .012+.014*gust-.017*(track+pathWear)+.015*exp(-(((abs(z)-3.41)/.33)**2))
      : .009+.011*gust-.008*exp(-((x/.71)**2))
    // The late guests leave their prints at 6 mm. The swept strip through
    // the deeper powder should carry those prints, not bury them.
    const thin=path ? 1-T.MathUtils.smoothstep(abs(x),.88,1.38) : 0
    const rough=depth+.006*(rng()-.5)
    position.setY(i,T.MathUtils.lerp(rough,Math.min(rough,.0037+.0005*gust),thin))
    uv.setXY(i,x/3,z/3)
  }
  snow.computeVertexNormals()
  const veil = mesh(parent,snow,surface('snow',0xdae9fc,.91),0,0,0)
  veil.name='A slight fall · paired wheel ruts in powder'
  veil.castShadow=false
}

function lay(g:T.Group, rect:Rect, kind:'paving'|'granite'|'limestone', width:number, depth:number,
  name:string, wet:number, offset=0) {
  const [l,r,b,f] = rect
  const columns=Math.max(1,Math.round((r-l)/width)), rows=Math.max(1,Math.round((f-b)/depth))
  const dx=(r-l)/columns, dz=(f-b)/rows
  const rng=random((l*3872+b*7919)|0), places:T.Matrix4[] = [], colors:T.Color[] = []
  const gap=width>.5?.0055:.007
  for (let j=0;j<rows;j++) {
    for (let i=0;i<columns+j%2;i++) {
      const start=Math.max(0,i-.5*(j%2)), end=Math.min(columns,i+1-.5*(j%2))
      const x=l+dx*(end+start)*.5, z=b+dz*(j+.5)
      const patina=sin(.843*x+z*.59)+.74*sin(.41*z-1.83*x)+.36*cos(4.71*x+6.14*z)
      const m=frame(x,offset+.002*(rng()-.5),z,pi*(rng()>.5?1:0),-half+.007*(rng()-.5))
      places.push(m.scale(new T.Vector3(((end-start)*dx-gap)/(width-gap),(dz-gap)/(depth-gap),1)))
      const hue=kind==='granite' ? (i%3===0 ? 0xd3d3de : 0xf3e9dd)
        : kind==='limestone' ? 0xc1baa9 : (j%3 ? 0xd8ccbe : 0xded6cf)
      colors.push(new T.Color(hue).multiplyScalar(.79+.29*rng()+patina*.081))
    }
  }
  course(g,name,kind,width-gap,depth-gap,wet,places,colors,(l*9423+b*55)|0)
}

export function paving(s:Stage,v:Visit) {
  s.bounds=[-32,32,-20,24]
  // Only the waiting room is below street level. The side cheeks keep
  // an observer from stepping laterally across the full height change.
  s.heightAt=(x,z)=>{
    if (x<13.82 || x>18.35 || z>=-7 || z< -13.733) return 0
    if (z<=-9) return -.9
    if (x<15.05 || x>16.95) return 0
    return -.15*Math.ceil((-z-7)*3)
  }
  const g=station(s.fixed,'The square · York flags, granite setts, the mews')
  const wet=s.late ? .84 : v.light==='morning' ? .521 : .197
  const bed=surface('drive',0x756452)
  const bedding=([l,r,b,f]:Rect)=>box(g,bed,r-l,.097,f-b,(l+r)*.5,-.073,(b+f)*.5)
  bedding([-40,27,-7,7])
  for (const [l,r] of [[-40,-28],[-28,-17],[-17,-6],[-6,5],[5,16],[16,27]]) {
    lay(g,[l,r,-3.05,3.05],'granite',.284,.157,'Granite setts · wheel-polished arrises',wet)
    for (const k of signs) {
      const edge=(a:number,b:number):Rect=>k<0?[l,r,-b,-a]:[l,r,a,b]
      lay(g,edge(3.05,3.316),'paving',.446,.266,'Gutter stones',.87,-.012)
      lay(g,edge(3.316,3.55),'limestone',.964,.234,'Bullnose kerb',wet,.013)
      lay(g,edge(3.55,7),'paving',.932,.588,'York flags · staggered joints',wet)
    }
    if (s.late) dusting(g,[l,r,-6.991,6.991],true)
  }
  const outlets = [], covers = []
  for (const k of signs) {
    for (let i=-4;i<4;i++) outlets.push(frame(i*7.1+2.381,-.004,k*3.183))
    for (const x of [-28,-19,-10,-3.37,7,19,25]) covers.push(frame(x,.006,k*5.951))
  }
  build(g,'Coal delivery plates · raised treads',coalHole,covers)
  build(g,'Trapped gully · seventeen cast ribs',gully,outlets)
  const yards:Rect[]=[[-6,4.8,-20.2,-12.7],[2.8,4.8,-12.7,-7],
    [2.8,4.8,7,14.86],[-6,4.8,14.86,22.2],[4.8,19,15,22.2]]
  for (const yard of yards) {
    bedding(yard)
    lay(g,yard,'paving',.381,.264,'Weathered yard stones',wet)
    if (s.late) dusting(g,yard,false)
  }
  const platform:Rect=[27,32.157,-20.5,24.75]
  bedding(platform)
  lay(g,platform,'limestone',.913,.633,'Platform · jointed limestone',.29)
  // The city street runs on past the last playable gate.
  box(g,surface('street'),33,.26,14,-56.5,-.145,0)
}
