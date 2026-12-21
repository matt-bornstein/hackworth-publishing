import { brass, bronze, gilt, ivory, rosewood, tone } from '../../furniture/finishes'
import { garland, leaf, rosette, shell } from '../../furniture/ornament'
import { mix, pi, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { box, half, plane, surface } from '../workshop'
import { rear } from '../wings/plan'
import { panel } from './joinery'
import { castings, run, type Mount } from './relief'
import { craft, darkWood, flat, iron, moulding, parget } from './studio'
import type { Scheme } from './schemes'
import { leaded } from './windows'

const { sin, cos, sqrt, abs } = Math

/** Coving and the frieze below it are modelled in section, with darker
 * valleys on the undercuts and individual dentils set back under the lip. */
export function cornice(m: Workshop, q: Scheme, width: number) {
  const h = q.height
  const base = q.plain ? .174 : .398
  const profile = [
    [0,0,.34],[.032,.062,.62],[.072,.093,.84],[.118,.096,1],[.144,.072,.68],
    [.21,.071,.54],[.288,.094,.97],[.478,.099,1],[.50,.144,.72],[.567,.152,1.15],
    [.64,.145,.62],[.688,.153,.65],[.744,.176,.75],[.82,.227,.98],
    [.856,.275,.77],[.93,.298,1],[.961,.342,.85],[1,.361,.61],
  ]
  const d = q.plain ? .44 : 1
  m.patch(q.trim,1,profile.length-1,(u,_v,_i,j)=>{
    const [v,z,t] = profile[j]
    return [(u-.5)*(width-2*z*d),h-base*(1-v),d*z,t,u*width,j*.068]
  })
  if (q.plain) return
  for(const [y,z] of [[.055,.094],[.191,.142],[.07,.277]])
    m.block(q.metal,[0,h-y,z],[width-2*z,.014,.024])
  const n = Math.floor((width-.46)/.127)
  for (let i=0; i<n; i++) m.block(q.trim,[(i-(n-1)/2)*.127,h-.164,.174],[.073,.074,.087],.006)
  if (q.gilded) {
    m.patch(parget,1,1,(u,v) => [width*(u-.5),h-.284+.072*v,.103,.97,u*width/.87,.006+.059*v])
  }
}

/** Reeding is in the shaft itself. A pair of carved volutes curls over a
 * flaring leaf capital; the gilt highlights follow the tight inner scroll. */
export function pilaster(m: Workshop, q: Scheme, x: number, z: number, h: number) {
  m.at([x,0,z],[0,0,0],()=>{
    const trim=q.trim
    m.block(q.shadow,[0,h/2,-.081],[.324,h,.193],.009)
    m.block(trim,[0,.155,0],[.397,.31,.344],.014)
    panel(m,trim,trim,[0,.154,.173],.301,.194,.022)
    m.turn(trim,[0,0,0],[[.28,.208],[.329,.21],[.354,.18],[.385,.175,.64],[.399,.196],[.43,.192],[.454,.155]],24)
    // Narrow fillets between the channels and spoon-shaped ends at both
    // collars. The shaft swells slightly below centre (entasis).
    m.patch(trim,160,9,(u,_v,_i,j)=>{
      const a=u*tau, t=16*u
      const arc = Math.max(0, sin(pi*(t-Math.floor(t)-.065)/.87))
      const reed = arc**.66*[0,.14,.51,.938,1,1,.94,.51,.14,0][j]
      const v=[0,.009,.016,.021,.36,.94,.969,.979,.986,1][j]
      const r=.158-.017*reed-.024*v+.009*sin(v*pi)
      return [sin(a)*r,.431+(h-.901)*v,cos(a)*r,(1-.32*reed)*(.77+.23*sin(v*pi)),v*h,u]
    },true)
    m.turn(trim,[0,h,0],[[-.49,.14],[-.47,.158],[-.442,.155],[-.414,.134,.65],[-.232,.193],
      [-.206,.219],[-.154,.205],[-.11,.232],[-.085,.244]],28)
    for(const [y,r] of [[.411,.195],[h-.451,.154],[h-.177,.215]]) m.hoop(q.metal,[0,y,0],r,.008,24)
    for (let j=-3;j<=3;j++) {
      const a=j*.41
      m.at([0,h-.423,0],[0,a,0],()=>{
        m.tube(trim,[[0,0,.14],[0,.059,.156],[0,.156,.218],[0,.14,.236]],
          [.015,.031,.019,.009],6,8)
        for(const k of signs) m.at([0,.058,.164],[.471,0,k*.269],
          ()=>leaf(m,trim,[0,0,0],.149,.025,.029*k))
        m.tube(q.metal,[[0,.024,.167],[0,.091,.204],[0,.16,.219],[0,.143,.243]],.0037,5,10)
      })
    }
    for (const k of signs) {
      const volute = sequence<P>(22,i=>{
        const a=i*.395-pi, r=.108-i*.0041
        return [k*(.166+r*cos(a)),h-.185+r*sin(a),.167]
      })
      m.tube(trim,volute,.028,7)
      m.tube(q.metal,volute.map(([x,y,z])=>[x,y,z+.026]),.005,5)
    }
    m.hoop(trim,[0,h-.308,0],.187,.014,40,9)
    shell(m,[0,h-.274,.222],.125,q.metal)
    m.block(trim,[0,h-.044,0],[.545,.089,.441],.009)
  })
}

function roseCeiling(m: Workshop, q: Scheme) {
  const h=q.height
  const plaster=flat(0xfff3df)
  const size=q.style==='grand' ? 1.16 : 1
  // The centre is built up like a plaster wedding cake. Only the shallow
  // incisions between the projecting ribs are baked into the rosette tile.
  m.at([0,h,0],[half,0,0],()=>{
    for(const [w,d,r,z] of [[10.88,8.68,.087,.012],[10.55,8.35,.041,.025],[10.24,8.04,.033,.024]]) {
      moulding(m,r<.04 ? q.metal : plaster,[0,0,z],w,d,r,true)
    }
    for (const k of signs) for (const l of signs) {
      m.at([4.241*k,3.073*l,.006],[0,0,-k*l*.18],()=>{
        m.patch(parget,1,1,(u,v)=>[(u-.5)*1.42,(v-.5)*1.42,0,1,u,v])
        moulding(m,plaster,[0,0,0],1.42,1.42,.057,true)
      })
    }
  })
  for (const r of [3.371,3.52,3.73,3.871]) {
    const p=r===3.52 || r===3.871 ? q.metal : plaster
    m.outline(p,[0,h-.033,0],ring(r*size,96,r*.807*size),p===plaster ? .057 : .016,9)
  }
  const base = q.style==='hotel' ? 0xc7d4be : q.style==='grand' ? 0xffe2ae : 0xffe7de
  m.turn(flat(base),[0,h,0],[[-.066,3.31*size],[-.04,3.39*size],[-.001,3.4*size]],84,.807)
  // The furniture lathe shades down-facing caps; a separate disk allows
  // us to paint the casting without stretching the woodgrain UVs.
  m.face(tone(parget,1.49),[0,h-.073,0],ring(1.58*size,80,1.28*size),true,(x,z)=>
    [.5+.27*x/size,.5+.335*z/size])
  for (const [r,thickness] of [[.27,.058],[.42,.041],[.445,.016],[1.58,.047],[1.65,.022],[1.77,.032]]) {
    m.outline(thickness<.03 ? q.metal : plaster,[0,h-.082,0],ring(r*size,64,r*.807*size),thickness,7)
  }
  radial(24,(a,j)=>{
    const place=(r:number,y:number,t=0):P=>[sin(a+t)*r*size,h-y,cos(a+t)*r*.807*size]
    const len=j%2 ? 2.83 : 3.185
    m.tube(plaster,sequence(17,i=>{
      const t=i/16
      return place(mix(1.76,len,t),.074+.076*sin(pi*t))
    }),[.017,.044,.061,.016],7)
    for(const side of signs) {
      m.tube(j%2 ? plaster : q.metal,sequence(28,i=>{
        const t=i/27
        const angle=.137*sin(pi*t)**.6+.047*t*sin(3*pi*t)
        return place(mix(1.85,len,t),.082+.044*sin(pi*t),angle*side)
      }),[.009,.023,.014,.026,.012],5)
    }
    m.at(place(len-.061,.117),[half,0,-a],()=>shell(m,[0,0,0],j%2 ? .142 : .174,plaster))
    m.at(place(3.62,.069),[half,0,-a],()=>rosette(m,[0,0,0],.085,q.metal))
  })
}

function coffers(m: Workshop,q: Scheme) {
  const n=q.style==='office' ? 4 : 5, rows=n-1
  const w=11.08/n, d=8.88/rows
  const steel=q.style==='office', pressed=q.style==='flat'
  const p = steel || pressed ? flat(0xeedfc4) : q.trim
  m.at([0,q.height-.008,0],[half,0,0],()=>{
    for(let i=0;i<n;i++) for(let j=0;j<rows;j++) {
      const x=w*(i-(n-1)/2), y=d*(j-(rows-1)/2)
      const span=w-.255, depth=d-.255
      if (!steel) m.patch(tone(parget,q.dark ? .39 : .97),1,1,(u,v)=>
        [x+(u-.5)*span,y+(v-.5)*depth,.004,1,u,v])
      moulding(m,p,[x,y,0],span,depth,.123,true)
      if (q.gilded || q.dark || q.style==='moderne') {
        moulding(m,q.metal,[x,y,.062],span+.151,depth+.151,.026)
      }
    }
    for (let i=1;i<n;i++) m.block(p,[w*(i-n/2),0,.063],[.144,9.18,.147],.016)
    for (let j=1;j<rows;j++) m.block(p,[0,d*(j-rows/2),.069],[11.26,.147,.153],.014)
  })
}

/** Bring the middle wreath of the existing plaster print out into full
 * relief. The two scale factors are the inverse UV radii of the print on
 * each ceiling, so the high ribs line up with the cast leaves below them. */
function stucco(s: Stage, q: Scheme) {
  const h=q.height, stamps: Mount[]=[]
  if(q.gilded) {
    const scale=q.style==='grand' ? 1.16 : 1
    stamps.push({at:[0,h-.073,0],scale:[scale/.54,1,scale/.67]})
    for(const k of signs) for(const j of signs) stamps.push({
      at:[4.241*k,h-.006,3.073*j], yaw:k*j*.18, scale:[.71,.6,.71],
    })
  } else {
    const w=11.08/5, d=8.88/4
    for(let i=-2;i<=2;i++) for(let j=0;j<4;j++) {
      stamps.push({at:[w*i,h-.012,d*(j-1.5)],scale:[(w-.255)/2,.7,(d-.255)/2]})
    }
  }
  const p=q.dark ? tone(rosewood,.719) : flat(0xfff2da)
  castings(s.fixed,'Cast acanthus and astragal',stamps,m=>{
    radial(24,a=>m.at([0,0,0],[0,a,0],()=>{
      m.patch(p,8,12,(u,v)=>{
        const t=2*u-1, shape=v===1 ? 0 : sin(pi*v)**.613
        const rib=.5+.5*cos((v-.239*abs(t))*tau*5)
        const roll=(1-t*t)*(.015+.016*rib+.009*(1-abs(t))**11)
        return [.048*t*shape,-roll*shape,.409+.238*v,.743+.21*rib+.146*v]
      })
    }))
    for(const r of [.383,.672]) m.hoop(p,[0,-.004,0],r,.011,76,6)
    radial(54,a=>m.bead(p,[.36*sin(a),-.004,.36*cos(a)],[.014,.018,.014],8,4))
  },false)
}

/** Intersecting rib vaults. The four quarters meet exactly at the diagonal;
 * each bay has transverse, diagonal and lierne ribs with pendent bosses. */
function gothicVault(m: Workshop,q: Scheme) {
  const w=11.62/3,d=9.42/2,h=q.height
  const oak=tone(rosewood,.62)
  for(let i=-1;i<=1;i++) for(const side of signs) {
    const center = (a:number,b:number):P=>[
      (i+a*.5)*w,h-.016-1.36*(1-sqrt(Math.max(0,1-.5*(a*a+b*b)))),(side+b)*d*.5,
    ]
    m.patch(flat(0x9a775b),20,20,(u,v)=>{
      const a=2*u-1,b=2*v-1
      return [...center(a,b),.58+.26*abs(a-b)*abs(a+b)]
    })
    for(const k of signs) {
      for (const [x,z] of [[k,1],[k,0],[0,k]]) {
        const diagonal=x*z!==0
        const path=sequence<P>(29,j=>{
          const t=diagonal ? (j-14)/14 : j/28
          return center(x*t,z*t)
        })
        m.tube(oak,path,diagonal ? .094 : .071,8)
        m.tube(brass,path.map(([x,y,z])=>[x,y-(diagonal ? .089 : .066),z]),.014,6)
      }
      const cross=sequence<P>(25,j=>center((j-12)/12,k))
      m.tube(oak,cross,.107,8)
    }
    const [x,y,z]=center(0,0)
    m.turn(bronze,[x,y,z],[[-.37,.026],[-.33,.093],[-.26,.076],[-.23,.152],[-.2,.142],[-.13,.22],[0,.253]],16)
    m.hoop(gilt,[x,y-.229,z],.151,.012)
  }
}

function cottageTrusses(m: Workshop,q: Scheme) {
  const h=q.height
  const p=q.style==='worn' ? darkWood : q.trim
  for (let i=-3;i<=3;i++) {
    const x=i*1.73
    m.block(p,[x,h-.145,0],[.147,.238,9.43],.007)
    for(const k of signs) {
      m.block(darkWood,[x,h-.155,k*4.29],[.167,.256,.123])
      const knee:P[]=[[x,h-.91,k*4.68],[x,h-.596,k*4.507],[x,h-.254,k*3.832]]
      m.tube(p,knee,[.095,.08,.068],8,12)
      for(const side of signs) {
        m.tube(tone(p,.586),knee.map(([u,v,z],i)=>[u+side*(.078-.012*i),v,z]),.011,6,12)
        for (const z of [4.24,4.327]) m.at([x+.078*side,h-.182,k*z],[0,0,-side*half],()=>{
          m.disc(iron,[0,.009,0],.027,.009,18)
          m.disc(bronze,[0,.018,0],.017,.017,6)
        })
      }
      m.block(iron,[x,h-.273,k*4.29],[.179,.016,.131],.004)
      for(const d of signs) m.block(iron,[x+.08*d,h-.152,k*4.29],[.016,.254,.129],.004)
    }
  }
  for(const side of signs) m.block(p,[0,h-.176,side*2.89],[11.68,.17,.168],.006)
}

function conservatory(s: Stage,q: Scheme) {
  const h=q.height-.32
  // Above the plaster perimeter, a raised, leaded barrel skylight.
  const pane=plane(s.fixed,leaded(),9.84,8.06,0,h,0)
  pane.rotation.x=half
  const geo=pane.geometry=pane.geometry.clone()
  const uv=geo.getAttribute('uv')
  for(let i=0;i<4;i++) uv.setXY(i,uv.getX(i)*4,uv.getY(i)*3)
  craft(s.fixed,'Palm Court ironwork',m=>{
    for(let i=-7;i<=7;i++) {
      const x=i*.703
      m.rod(q.metal,[x,h-.024,-4.08],[x,h-.024,4.08],.026)
      if(i%2) m.tube(bronze,sequence(33,j=>[x,h-.746*(1-sin(j*pi/32)),-4.07*cos(j*pi/32)]),.038,7)
    }
    for(let j=-6;j<=6;j++) {
      m.block(q.trim,[0,h-.035,j*.673],[10,.077,.079],.006)
    }
    m.at([0,h-.029,0],[half,0,0],()=>moulding(m,q.trim,[0,0,0],9.73,7.94,.141,true))
  })
}

export function ceiling(s: Stage,q: Scheme) {
  const h=q.height
  const base=q.style==='gothic' ? surface('panel') : q.style==='worn' ? surface('weathered') :
    q.style==='cellar' ? surface('brick',0xccb5a1) : surface('plaster',q.dark ? 0x9a684c : 0xfff6ed)
  box(s.fixed,base,12,.13,9.64,0,h+.065,0)
  if((q.gilded && q.style!=='palms') || ['flat','moderne','club','boudoir'].includes(q.style)) stucco(s,q)
  craft(s.fixed,'Ceiling and cornices',m=>{
    for(let i=0;i<4;i++) {
      const a=i*half,span=i%2 ? 5.81 : 4.71
      m.at([-span*sin(a),0,-span*cos(a)],[0,a,0],()=>cornice(m,q,i%2 ? 9.42 : 11.62))
    }
    if (q.style==='gothic') gothicVault(m,q)
    else if(q.plain) cottageTrusses(m,q)
    else if(q.style==='palms') conservatory(s,q)
    else if(q.gilded) roseCeiling(m,q)
    else if(q.style==='cellar') {
      for (let i=-4; i<=4; i++) for(let k=-1;k<=1;k++) {
        const x=k*3.88,z=i*1.093
        const curve=sequence<P>(27,j=>[x-1.934*cos(j*pi/26),h-.92+.831*sin(j*pi/26),z])
        m.tube(darkWood,curve,.116,8)
        m.tube(brass,curve.map(([x,y,z])=>[x,y-.107,z]),.017,6)
      }
      for (const k of signs) {
        m.block(darkWood,[k*1.94,h-.52,0],[.224,.96,9.49])
        m.block(brass,[k*1.94,h-1.019,0],[.253,.04,9.49])
      }
    } else coffers(m,q)
  })
}

/** The projecting gallery fascia and the continuous moulded handrail.
 * The turned parts shared between the galleries are cast by galleryRail. */
export function balcony(m: Workshop,q: Scheme,width: number) {
  const library=q.style==='gothic', rail=library ? darkWood : ivory
  const level = library ? 2.72 : 3.06, depth = library ? .745 : .894
  m.block(rail,[0,level,depth/2],[width,.181,depth])
  run(m,rail,[0,level,depth],width,[[-.188,-.21,.41],[-.172,-.057,.69],[-.15,.004,.74],
    [-.127,.037,.96],[-.118,.041,1],[-.106,.027,.74],[-.098,.01,.48],[-.082,.011,.68],
    [-.076,.046,1],[-.057,.049,.79],[-.048,.035,.67],[.063,.035,.94],
    [.075,.021,.83],[.094,.033,.99],[.109,.062,.92],[.126,.073,.86],[.149,.069,1],
    [.16,.041,1],[.16,-.196,.83]])
  m.block(rail,[0,level+.112,depth-.071],[width,.087,.206],.014)
  for (const [y,d] of [[-.126,.037],[.119,.068]]) m.rod(q.metal,[-width/2,level+y,depth+d],
    [width/2,level+y,depth+d],.008,.008,10)
  m.block(rail,[0,level+.806,depth-.058],[width,.112,.18],.011)
  run(m,rail,[0,level+.788,depth-.032],width,[[-.062,-.114,.63],[-.058,.065,.77],
    [-.037,.078,1],[-.019,.073,.83],[-.004,.06,.59],[.014,.061,.78],
    [.035,.084,.91],[.047,.094,1],[.093,.089,.98],[.129,.061,1],[.146,.027,1],
    [.149,-.085,.86],[.119,-.124,.67],[.092,-.143,.71],[.038,-.136,.71],[-.026,-.111,.54]])
  m.block(q.metal,[0,level+.772,depth+.04],[width,.012,.018],.004)
  if (library) return
  for (let i=-1;i<=1;i++) {
    const x=i*width*.318
    panel(m,flat(0x64462f),q.metal,[x,level+1.071,.038],width*.245,1.582,.055)
    shell(m,[x,level+1.858,.116],.207)
    garland(m,[x,level+1.854,.115],1.77,gilt)
    for(const k of signs) {
      const u=x+k*width*.123
      m.turn(q.trim,[u,level,.178],[[.13,.163],[.24,.162],[.287,.118],[.31,.117]],24)
      m.flutes(q.trim,[u,level,.178],14,[[.31,.117,0],[.356,.117,.011],[.717,.119,.013],
        [1.611,.102,.01],[1.656,.101,0]])
      m.turn(q.trim,[u,level,.178],[[1.656,.101],[1.686,.127],[1.746,.129],[1.824,.164],[1.938,.184]],24)
      m.block(q.metal,[u,level+1.879,.154],[.4,.068,.418],.016)
    }
  }
}

export function galleryRail(s: Stage, q: Scheme) {
  const library=q.style==='gothic'
  const y=library ? 2.72 : 3.06, wood=library ? darkWood : ivory
  const projection=(library ? .745 : .894)-.058
  const x=5.81-projection, back=rear+.004-projection
  const spindles: Mount[] = [], posts: Mount[] = []
  function span(length:number, start:P, angle:number, returns=false) {
    const n=Math.round(length/.289), bays=Math.ceil(n/6)
    for(let i=returns ? 1 : 0;i<=(returns ? n-1 : n);i++) {
      const distance=length*i/n
      const pier=i===Math.round(Math.round(i*bays/n)*n/bays)
      const at:P=[start[0]+distance*cos(angle), y, start[2]-distance*sin(angle)]
      const mould = pier ? posts : spindles
      mould.push({at,yaw:angle})
    }
  }
  const end=library ? rear-.158 : back
  span(end+4.552,[-x,y,end],half)
  span(end+4.552,[x,y,-4.552],-half)
  if(!library) span(2*x,[x,y,back],pi,true)

  castings(s.fixed,'Turned gallery balusters',spindles,m=>{
    m.block(wood,[0,.184,0],[.187,.055,.176],.006)
    m.turn(wood,[0,0,0],[[.206,.084],[.223,.086],[.232,.071],[.236,.067,.61],
      [.249,.054],[.261,.062],[.269,.071]],20)
    m.flutes(wood,[0,0,0],10,[[.269,.071,0],[.293,.085,.009],[.331,.091,.013],
      [.365,.089,.013],[.394,.076,.008],[.437,.052,0]],library ? 0 : .413)
    m.turn(wood,[0,0,0],[[.436,.052],[.447,.061],[.462,.059],[.476,.046],[.541,.032],
      [.583,.029],[.627,.034],[.654,.051],[.667,.052],[.673,.039,.56],
      [.684,.048],[.701,.076],[.721,.082],[.74,.086]],20)
    for (const [height,r] of [[.232,.072],[.453,.061],[.659,.052]]) m.hoop(q.metal,[0,height,0],r,.005,18)
  })
  castings(s.fixed,'Carved gallery blocks and scroll brackets',posts,m=>{
    m.block(wood,[0,.463,0],[.206,.621,.205],.011)
    for(const h of [.203,.696,.892]) m.block(wood,[0,h,0],[.247,.077,.242],.012)
    for(const h of [.237,.664,.91]) m.block(q.metal,[0,h,0],[.242,.019,.237],.005)
    panel(m,wood,wood,[0,.451,.104],.126,.321,.021,q.metal)
    m.turn(wood,[0,.913,0],[[0,.091],[.026,.103],[.051,.082],[.063,.048],[.09,.038],[.103,.056]],24)
    m.bead(q.metal,[0,1.066,0],[.064,.078,.064],18,11)
    // The console returns towards the wall in a swept S, not a square peg.
    const profile:P[]=[[0,-.092,-.55],[0,-.272,-.47],[0,-.347,-.34],[0,-.289,-.184],
      [0,-.198,-.124],[0,-.225,-.034],[0,-.289,-.072],[0,-.27,-.108]]
    m.tube(wood,profile,[.119,.097,.068,.071,.084,.061,.039,.017],12,26)
    for(const k of signs) m.tube(q.metal,profile.map(([_,y,z],j)=>
      [k*(.099-j*.011),y-.019,z]),.007,6,25)
    shell(m,[0,-.105,.119],.135,q.metal)
  })
}
