import { Float32BufferAttribute, Mesh } from 'three'
import { tone } from '../../../furniture/finishes'
import { seat } from '../../../furniture/seamwork'
import { cushion } from '../../../furniture/upholstery'
import { front, mix, oval, pi, sequence, signs, Workshop, type P, type Sample } from '../../../furniture/workshop'
import { contact } from '../../../world/workshop'
import { birch, cane, carve, cornflower, cream, daisy, gold, half, knot, oak, origin,
  poppy, rose, sage, teal, working, type Home } from './bench'

const { abs, cos, exp, max, min, sin } = Math
const bedX=12.526, bedZ=-1.162

/** The little green bed of the frontispiece. The narrow diagonal red ticks
 * make the same return as the cloth at the foot and around both sides. */
function bedstead(m: Workshop) {
  for(const k of signs) {
    for(const j of signs) {
      const x=k*.507,z=j*.844, y=j>0?.37:1.123
      m.turn(sage,[x,0,z],[[0,.044],[.024,.051],[.041,.048],[.059,.039],[.105,.034],
        [.166,.043],[.273,.043],[y-.064,.038],[y-.044,.049],[y-.023,.047],[y,.041]],23)
      m.bead(sage,[x,y+.012,z],[.056,.032,.056],26,12)
      for(const y0 of [.026,.242,y-.041]) m.hoop(teal,[x,y0,z],.047,.0026,22)
    }
    m.block(sage,[.481*k,.272,0],[.044,.121,1.682],.008)
    m.rod(knot,[.504*k,.277,-.831],[.504*k,.277,.831],.006)
  }
  m.block(sage,[0,.655,-.853],[1.022,.787,.061],.018)
  m.block(sage,[0,.272,.846],[1.022,.133,.049],.007)
  for(const k of signs) {
    m.at([0,.73,-.853+k*.033],front,()=>{
      m.mould(tone(sage,1.14),origin,[[-.012,oval(.869,.462,.021)],[.003,oval(.855,.451,.016)],
        [.016,oval(.806,.404,.019)],[.018,oval(.74,.344,.018)]])
      for(const [w,d,y] of [[.865,.46,.003],[.809,.409,.015]]) {
        m.outline(teal,[0,y*k,0],oval(w,d,.019),.0067,7)
      }
    })
  }
  for(const k of signs) daisy(m,[k*.432,1.01,-.816],.032)
  m.rod(teal,[-.51,1.033,-.823],[.51,1.033,-.823],.004)
  for(let j=-5;j<=5;++j) m.block(oak,[0,.297,.143*j],[.951,.038,.121],.004)
  seat(m,cream,[0,.384,0],[1.052,.144,1.686])
  for(const k of signs) m.at([0,.013,0],[0,k<0?pi:0,0],()=>valance(m,1.077,.882))
  for(const k of signs) m.at([0,.013,0],[0,k*half,0],()=>valance(m,1.751,.549))
  m.at([0,.512,-.536],[.17,0,-.011],()=>cushion(m,tone(cream,.91),origin,[.811,.171,.499],true))
  m.at([0,.645,-.623],[.849,0,.031],()=>cushion(m,cream,origin,[.866,.227,.491],true))
}

function valance(m: Workshop,w: number, d: number) {
  const n=Math.round(w/.031)
  function point(t: number,v:number): P {
    const p=t*n*pi*.75
    const q=cos(p+v*.91)+.46*sin(p*1.6+2*v)
    return [(t-.5)*w,.018+.307*v+.012*q*(1-v),
      d+.019*(1-v)+.009*q-.031*v**9]
  }
  m.patch(cream,n*6,18,(u,v)=>[...point(u,v),.88+.1*cos(n*u*pi*.75),u*w,v*.32])
  for(let i=0;i<n;++i) {
    const t=(i+.53)/n
    const stripe=(v:number):P=>{
      const [x,y,z]=point(t+.017*(v-.5),v)
      return [x,y,z+.0011]
    }
    m.tube(i%2===0 ? rose : poppy,sequence(21,j=>stripe(j/20)),i%2===0?.004:.002,6)
  }
  for(const v of [.033,.15,.9]) m.tube(v===.15?rose:cream,sequence(n*6+1,i=>point(i/(n*6),v)),.0047,6)
}

// Registered cuts of the same cloth. The shoulder grows a little higher
// while Peter sits up for the spoonful; it does not pierce the linen.
type Cut = 'made'|'open'|'tucked'|'raised'
function cloth(cut: Cut,u:number,v:number,offset=0): Sample {
  const w=2*u-1, edge=max(0,(abs(w)-.72)/.28), foot=max(0,1-v/.145)
  const right=Math.sign(w), rolled=cut==='open', full=cut==='tucked' || cut==='raised'
  const q=sin(47*v+3*w)+.46*cos(67*v-5*w)+.3*sin(25*w)
  const crease=cos(31*w+13*v)+.31*sin(61*w-3*v)
  const x=edge ? right*(.493+.086*(1-exp(-4*edge))+.014*edge*q) : .493*w/.72
  const z=mix(.887,rolled?.379:full?-.239:-.369,v)+.044*foot+.009*crease
  const puff=(abs(sin(pi*(4*w+6*v))*sin(pi*(4*w-6*v))))**.44
  const shoulder=min(1,max(0,(v-.22)/.577))
  const lift=shoulder*shoulder*(3-2*shoulder)
  const rise=full ? (.018+lift*(cut==='raised'?.449:.385))*exp(-(((x+.143)/.262)**4)) : 0
  const gather = rolled ? .112*(.38+.14*q+.24*cos(4*pi*v)) : .0038*q
  const drop=.274*edge**1.46+.255*foot**1.6*(1-.95*edge)
  const y=.537+rise+gather+.012*puff+.004*crease-drop+.015*edge*q-.024*foot*crease
  return [x+right*offset*edge,y+offset*(1-edge),z+foot*offset,
    .90+.1*puff-.17*edge-.09*foot+.031*q,u*1.45,v*1.433]
}

function quilt(m: Workshop,cut:Cut,trim=rose) {
  m.patch(cream,122,97,(u,v)=>cloth(cut,u,v))
  const top=(u:number,v:number) => {
    const q=.834+.166*v
    return cloth(cut,u,q,.013+.017*exp(-38*(v-.08)**2)+.006*sin(pi*v)*cos(47*u))
  }
  m.patch(cream,122,21,top)
  for(const j of [0,.21,.24,1]) {
    m.tube(j===.21 ? trim : cream,sequence<P>(123,i=>{
      const [x,y,z]=top(i/122,j)
      return [x,y,z]
    }),j===1?.011:.0035,7)
  }
  for(const u of [.007,.033,.967,.993]) {
    m.tube(trim,sequence<P>(85,i=>{
      const [x,y,z]=cloth(cut,u,i/84,.002)
      return [x,y,z]
    }),.004,8)
  }
  for(let j=0;j<28;++j) {
    m.tube(j%2 ? tone(cream,.87) : trim,sequence<P>(12,i=>{
      const [x,y,z]=top((j+i/11)/28,.3+.32*sin(i*pi/11))
      return [x,y+.001,z]
    }),.0022,6)
  }
  // A welt rolls back under the counterpane, so the advancing edge has
  // thickness when seen end-on. The underside is a separate, darker cut.
  m.patch(tone(cream,.69),122,4,(u,v)=>{
    const [x,y,z]=top(u,1)
    return [x,y-.046*v,z+.039*v-.01*sin(v*pi),1-.34*v,u,.08*v]
  },false,false)
}

const hold=(cut:Cut)=>{
  const [x,y,z]=cloth(cut,14/122,1,.014)
  return [x+bedX,y,z+bedZ]
}
const ready=hold('made'), down=hold('open'), up=hold('tucked')

// Land the two paws on the same stitched strip as the quilt is lifted.
export function restPaw(k: number, sip: number): P {
  const u=(k>0 ? 62 : 34)/122
  const [x,y,z]=cloth('tucked',u,.957,.014)
  const raised=cloth('raised',u,.957,.014)
  return [bedX+x,mix(y,raised[1],sip)+.027,bedZ+z]
}

export function bed(h: Home) {
  const g=h.place('Peter’s green bed · striped valance',[bedX,0,bedZ],0,1.156,1.885)
  contact(g,0,0,0,1.83,2.54)
  h.stamp(g,'Painted bed · the fir and feather ticking',origin,origin,bedstead)
  const cover=working(h,'The rising white counterpane',m=>quilt(m,'made'),[bedX,0,bedZ])
  const sheet=cover.children[0] as Mesh
  const geometry=sheet.geometry
  geometry.morphAttributes.position=[]
  geometry.morphAttributes.normal=[]
  for(const cut of ['open','tucked','raised'] as const) {
    const m=new Workshop()
    quilt(m,cut)
    const b=m.batches.get('batiste')!
    geometry.morphAttributes.position.push(new Float32BufferAttribute(b.xyz,3))
    geometry.morphAttributes.normal.push(new Float32BufferAttribute(b.normal,3))
  }
  sheet.updateMorphTargets()
  return (open:number,tuck:number,sip:number):P=>{
    sheet.morphTargetInfluences![0]=open
    sheet.morphTargetInfluences![1]=tuck*(1-sip)
    sheet.morphTargetInfluences![2]=tuck*sip
    return ready.map((f,i)=>f+open*(down[i]-f)+tuck*(up[i]-f)) as P
  }
}

/** Three lower sister beds fan out under the far root. Each has its own
 * sewn edging and matching teething toy on the foot rail. */
export function truckles(h:Home) {
  for(const [i,trim] of [poppy,cornflower,rose].entries()) {
    const k=i-1, yaw=-.45*k
    const g=h.place(['Flopsy’s','Mopsy’s','Cotton-tail’s'][i]+' truckle',[22.8+1.54*k,0,-2.253+.432*k*k],
      yaw,1.06,1.631)
    const size:P=[.905,.862,.859]
    contact(g,0,0,0,1.456,1.932)
    h.stamp(g,'Painted bed · the fir and feather ticking',origin,origin,bedstead,size,.96+.055*i)
    carve(g,m=>m.at([.261,.502,.203],[.021,half+.301,-.17],()=>{
      m.bead(cane,origin,[.059,.049,.132],19,9)
      m.bead(birch,[0,.042,.096],[.058,.062,.071],18,9)
      m.bead(gold,[0,.031,.175],[.013,.009,.026],13,5)
      for(const k of signs) {
        m.bead(knot,[k*.047,.051,.127],.008)
        m.bead(trim,[k*.055,.014,-.032],[.013,.031,.078],14,8)
      }
    }))
    h.stamp(g,'Turned quilt · '+i,origin,origin,m=>quilt(m,'made',trim),size)
  }
}
