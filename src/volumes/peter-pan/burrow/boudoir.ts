import { Group, Mesh, MeshStandardMaterial } from 'three'
import { paint, tone, type Paint } from '../../../furniture/finishes'
import { front, mix, oval, pi, radial, ring, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { rivet, rosette, scroll, surround } from '../../../world/boroughs/relief'
import { half, random } from '../../../world/workshop'
import { ash, brass, bronze, china, clamp, flax, glass, indigo, joint, oak, scarlet, zero, type Lodge } from './atelier'
import { pillow } from './textiles'

const { cos, sin } = Math
const room: P = [3.04,.81,-3.91]
const gilt = paint('metal',0xffda80)
const peacock = paint('prism',0x286669)
const ruby = paint('prism',0xb54350)
const velvet = paint('batiste',0x8f1e42)
const silk = paint('batiste',0xedc265)
const plum = paint('veneer',0xac4e45)

/** 560 × 440 mm clear. The upturned cornice and tiny chased brightwork
 * are the first hint of the room even when the curtains are shut. */
function cabinet(m: Detail) {
  m.block(oak,[0,-.013,-.179],[.635,.026,.43],.005)
  m.block(ash,[0,.452,-.189],[.60,.024,.42],.004)
  m.block(peacock,[0,.22,-.389],[.571,.45,.018],.004)
  for (const k of signs) {
    m.block(peacock,[k*.288,.218,-.188],[.016,.441,.386],.003)
    m.at([k*.276,.225,-.192],[0,-k*half,0],()=>{
      surround(m,brass,zero,.32,.375,.007)
      for (let i=-3;i<=3;i++) {
        const x = i*.045
        m.tube(tone(gilt,.58),sequence(27,j=>[x+.006*sin(j*.87),j*.014-.18,.0006]),.0009,6)
        for (let j=-2;j<=2;j++) rosette(m,brass,[x,j*.068,.0016],.009,5)
      }
    })
    // The face Peter and Nibs can knock on. Twisted gold runs all the
    // way to the toe, split by inset blue glass at the spring.
    m.block(plum,[k*.303,.22,.007],[.047,.477,.044],.006)
    m.block(china,[k*.30,.22,.026],[.023,.429,.008],.003)
    for (const side of signs) {
      m.tube(brass,sequence(149,j=>{
        const a = tau*14*j/148
        return [k*.317+.0024*cos(a)*side,.007+.43*j/148,.028+.0024*sin(a)*side]
      }),.002,7)
    }
    for (const y of [0,.44]) {
      rosette(m,gilt,[k*.301,y,.032],.023,11)
      m.bead(ruby,[k*.301,y,.039],[.007,.009,.005],12,7)
    }
    m.tube(gilt,[[0,.481,.023],[.055*k,.464,.025],[.185*k,.46,.027],
      [.246*k,.453,.028],[.299*k,.472,.033],[.339*k,.49,.037]],[.008,.006,.004],11,32)
    scroll(m,brass,[.327*k,.485,.033],.022,.53,k)
  }
  surround(m,bronze,[0,.22,-.005],.56,.44,.039)
  surround(m,gilt,[0,.22,-.374],.51,.386,.01)
  m.block(plum,[0,.455,.003],[.612,.026,.046],.004)
  for (let j=-14;j<=14;j++) {
    const x = .019*j
    m.bead(j%2?china:gilt,[x,.456,.031],[.006,.007,.005],10,7)
  }
  rosette(m,gilt,[0,.478,.027],.036,12)
  m.bead(ruby,[0,.478,.038],[.014,.014,.009],17,12)
  // A few very fine gilt stems between the mirror and the cabinet.
  for (let j=-5;j<=5;j++) {
    const x = j*.044
    m.tube(brass,sequence(24,i=>[x+.014*sin(i*.83),.03+i*.016,-.379]),.001,6)
    for (let i=0;i<4;i++) rosette(m,brass,[x,.075+i*.092,-.377],.009,7)
  }
}

// Early Margery and Robin: double key borders and a little red-breast,
// pile standing proud of the floor. The smaller bedside rugs overlap it.
function rug(m: Detail, at: P, w: number, d: number, p: Paint) {
  const big = w>.38, r = big?.004:.002
  m.at(at,zero,()=>{
    m.block(p,[0,-r/2,0],[w,r,d],r*.33)
    for (const h of [1,3,5]) m.outline(h===3?scarlet:silk,[0,0,0],oval(w-2*r*h,d-2*r*h,.001),r*.29)
    for (const k of signs) {
      const n = big?54:24
      for (let j=0;j<n;j++) {
        const z=d*((j+.5)/n-.5)
        m.tube(j%3?flax:silk,[[w*.49*k,0,z],[(w*.5+.002)*k,-.0003,z],
          [(w*.5+.006)*k,-.002,z+.002]],r*.25,5)
      }
      const count = big?19:9
      for (let j=0;j<count;j++) {
        const x=(w-16*r)*((j+.5)/count-.5), z=k*(d*.5-7*r)
        m.face(j%2?silk:flax,[x,.00025,z],[[0,r*1.92],[r*1.92,0],[0,-r*1.92],[-r*1.92,0]])
      }
    }
    m.at([0,.00053,0],[-half,0,0],()=>{
      m.bead(scarlet,zero,[r*5.3,r*3.8,.0013],14,7)
      m.bead(silk,[r*3.7,r*2.69,0],[r*2.38,r*2.41,.0014],16,7)
      m.bead(indigo,[r*4.6,r*3,.0015],r*.59)
      for (let i=0;i<4;i++) m.tube(flax,[[-r,.001*i,.001],[-r*4,r*.73*i,.0017],
        [-r*7,r*(2.13+.59*i),.001]],[r*.51,r*.7,.00041],6,13)
    })
  })
}

function blossom(m: Detail, p: Paint, at: P, r: number) {
  m.at(at,zero,()=>{
    radial(5,a=>m.at(zero,[0,a,0],()=>{
      m.patch(p,6,6,(u,v)=>{
        const f = u*2-1
        const width = r*(.035+.47*sin(pi*v)**.6)
        return [f*width,r*(.053+.23*v*v+.17*f*f),r*(.05+.93*v)-width*f*f*.192,
          .7+.27*v,r*u,v*r]
      },false,true)
    }))
    m.bead(silk,[0,r*.11,0],r*.229,9,5)
  })
}

/** One hand-length couch. The cabriole legs swell into a carved club
 * over a little pad foot; headboard and foot are open between the S's. */
function mab(m: Detail, chapter: number) {
  const flowers = chapter<9 ? 0xffc8ae : chapter===9 ? 0xe9b1e6 : 0xffe9d7
  const rand = random(705)
  const quilt = chapter<9 ? indigo : chapter===9 ? velvet : paint('batiste',0x719585)
  for (const i of signs) for (const k of signs) {
    const x = i*.118, z=k*.059
    m.at([x,0,z],zero,()=>{
      m.turn(plum,zero,[[0,.008],[.002,.01],[.005,.01],[.006,.007]],21)
      m.tube(plum,[[0,.006,0],[-.006*i,.013,-.006*k],[-.005*i,.026,0],
        [.004*i,.041,.005*k],[0,.059,0]],[.008,.005,.004,.009,.008],15,19)
      m.bead(plum,[.004*i,.008,.003*k],[.008,.005,.009],15,8)
      m.hoop(gilt,[0,.004,0],.0097,.0009)
      m.bead(brass,[.006*i,.042,.012*k],.0037)
    })
  }
  m.mould(plum,zero,[[.04,oval(.246,.12,.01)],[.046,oval(.265,.134,.014)],
    [.049,oval(.266,.135,.014)],[.051,oval(.254,.129,.011)],[.061,oval(.257,.131,.013)]])
  m.outline(gilt,[0,.049,0],oval(.266,.135,.014),.0011)
  m.block(flax,[0,.071,0],[.254,.022,.129],.008,.019)
  for (const k of signs) {
    m.at([k*.126,0,0],[0,k*half,0],()=>{
      const h = k===1?.108:.142
      for (const j of signs) {
        m.turn(plum,[.059*j,0,0],[[.052,.005],[h-.024,.004],[h-.018,.006],
          [h-.013,.004],[h-.008,.006],[h-.006,.005]],16)
        m.bead(gilt,[.059*j,h-.004,0],.006)
        m.tube(plum,[[0,h+.004,0],[j*.026,h-.007,0],[j*.051,h-.011,0],[j*.061,h-.004,0]],.0038,10,16)
        scroll(m,brass,[j*.032,h-.023,0],.015,-.46,j)
      }
      m.block(plum,[0,.067,0],[.119,.021,.007],.002)
      m.block(gilt,[0,(h+.069)/2,0],[.005,h-.06,.005],.001)
      rosette(m,gilt,[0,h,.002],.013)
    })
  }
  // A new seasonal spread over the same carved frame.
  m.block(quilt,[0,.085,0],[.255,.019,.13],.007,.009)
  m.patch(quilt,53,12,(u,v)=>{
    const fold = sin(41*u+cos(6*v))+.39*sin(103*u)
    return [u*.244-.122,.094-.039*v+.002*sin(pi*u*7)*v,.061+.006*sin(half*v)+.004*v*fold,
      .8+.15*fold,.244*u,.04*v]
  },false,true)
  for (let i=0;i<27;i++) {
    const x = -.08+.028*(i%8)+rand()*.004, z = -.046+.028*Math.floor(i/8)+.009*rand()
    blossom(m,paint('batiste',flowers),[x,.0947,z],.006+.007*rand())
  }
  for (const k of signs) m.rod(silk,[-.12,.094,.056*k],[.12,.094,.056*k],.001)
  pillow(m,flax,[-.099,.099,0],[.041,.015,.095],7,velvet)
}

/** Three unchipped mirrors in all of fairyland. Head and whiskers are
 * silvered metal, the great boots support the frame on the lower rail. */
function puss(m: Detail) {
  m.block(plum,[0,-.114,-.012],[.139,.009,.061],.002)
  m.outline(gilt,[0,-.114,-.012],oval(.138,.061,.003),.001)
  m.at(zero,front,()=>{
    m.turn(plum,zero,[[-.008,.056],[-.005,.063],[.003,.06],[.005,.056]],52,1.28)
    m.outline(gilt,[0,.006,0],ring(.054,52,.068),.0021,8)
    m.outline(brass,[0,.003,0],ring(.061,52,.078),.0024,8)
    radial(41,(a,i)=>m.bead(i%3?gilt:china,[.0574*sin(a),.005,.073*cos(a)],.0022))
  })
  for (const k of signs) {
    m.beam(brass,[.043*k,-.145,-.041],[.043*k,-.116,.011],.003,.003,.0007)
    m.block(plum,[.032*k,-.084,0],[.012,.041,.011],.0036)
    m.block(brass,[.032*k,-.073,.003],[.022,.011,.016],.002)
    m.bead(plum,[.039*k,-.104,.003],[.014,.006,.006],13,7)
    m.rod(gilt,[.012*k,.078,0],[.023*k,.103,0],.011,.0007,12)
    m.bead(peacock,[.009*k,.083,.012],[.0038,.0021,.0018],10,6)
    for (let j=-1;j<=1;j++) m.tube(gilt,[[0,.074,.011],[.013*k,.072+.002*j,.009],
      [.035*k,.069+.005*j,.006]],.00061,6,9)
  }
  m.bead(brass,[0,.081,.004],[.02,.013,.011],24,13)
  m.bead(ruby,[0,.075,.016],.0027)
  m.tube(gilt,[[.029,-.072,0],[.065,-.048,0],[.067,.036,0],[.084,.068,0],
    [.076,.083,0],[.07,.073,0]],.0029,9,24)
}

function drawers(m: Detail) {
  m.block(plum,[0,.066,0],[.103,.107,.079],.003)
  for (const j of signs) for (const k of signs) {
    m.bead(brass,[j*.042,.011,k*.03],[.008,.01,.008],14,8)
  }
  for (let i=0;i<4;i++) {
    m.at([0,.03+.025*i,i===2?.058:.04],zero,()=>{
      m.block(ash,[0,0,-.013],[.094,.024,.03],.002)
      m.block(plum,[0,0,.002],[.095,.022,.006],.001)
      surround(m,brass,[0,0,.005],.082,.013,.002)
      for (const k of signs) {
        rivet(m,gilt,[k*.033,0,.007],.0025)
        m.at([k*.033,-.003,.009],front,()=>m.hoop(brass,zero,.003,.0007,12))
      }
    })
  }
  m.block(plum,[0,.122,0],[.114,.007,.091],.002)
  m.outline(gilt,[0,.123,0],oval(.114,.091,.004),.00091)
  // A boxwood comb, a cherry-red scent flask and its ground stopper.
  m.at([.018,.127,.013],[0,.35,0],()=>{
    m.block(china,zero,[.04,.002,.005],.0006)
    for(let i=0;i<17;i++) m.rod(china,[.002*i-.017,0,0],[.002*i-.017,0,.015],.00076,.00037)
  })
  m.turn(ruby,[-.024,.126,-.013],[[0,.007],[.002,.011],[.019,.011],[.022,.005],[.026,.004]],25)
  m.bead(gilt,[-.024,.157,-.013],[.005,.007,.005],14,8)
}

function fixture(m: Detail) {
  m.turn(brass,zero,[[-.094,.005],[-.089,.008],[-.083,.004],[-.067,.012],
    [-.06,.009],[-.046,.004],[-.038,.009],[-.032,.003],[0,.003]],27)
  // Layer upon layer of Tiddlywinks counters. The unlit sockets are open.
  radial(7,a=>m.at(zero,[0,a,0],()=>{
    m.tube(gilt,[[0,-.073,0],[0,-.08,.02],[0,-.072,.039],[0,-.061,.046]],.0016,8,15)
    m.tube(brass,[[0,-.043,0],[0,-.05,.019],[0,-.035,.042]],.0011,7,13)
    for(let j=0;j<6;j++) {
      m.bead(glass,[0,-.041-.016*sin(j*pi/5),.007+j*.007],.0032,8,6)
    }
    m.turn(gilt,[0,-.061,.046],[[0,.003],[.004,.01],[.005,.01],[.0057,.004],
      [.013,.004],[.013,.0027],[.006,.0027]],18,1,false)
    for (let j=0;j<3;j++) m.disc([ruby,china,peacock][j],[0,-.068-.002*j,.042],.005,.0016)
    for (const z of [.022,.041]) {
      m.rod(brass,[0,-.071,z],[0,-.089,z],.0006)
      m.turn(glass,[0,-.087,z],[[-.018,.0005],[-.011,.005],[-.006,.0043],[0,.0013]],7)
    }
  }))
  m.bead(glass,[0,-.101,0],[.007,.011,.007],12,8)
}

function piecrust(lodge: Lodge) {
  const at: P = [2.847,.931,-4.012]
  lodge.piece('Pie-crust · trunnions',at,0,m=>{
    for (const i of signs) {
      const x=.051*i
      m.turn(plum,[x,0,0],[[-.111,.009],[-.103,.009],[-.095,.005],[-.072,.008],
        [-.061,.005],[-.021,.004],[-.008,.007],[.003,.005]],18)
      m.bead(gilt,[x,.006,0],.006)
      m.rod(bronze,[x,0,0],[.037*i,0,0],.003,.003,12)
    }
    m.rod(plum,[-.051,-.076,0],[.051,-.076,0],.004)
  })
  const bowl = lodge.draw(lodge.s.live,'Pie-crust · two-sided washstand',m=>{
    for (const k of signs) m.at(zero,[k===1?0:pi,0,0],()=>{
      const profile = [[0,.041],[.003,.045],[.007,.044],[.008,.039],[.006,.035],
        [.006,.028],[.016,.026],[.018,.029],[.018,.026],[.013,.023],[.005,.014],[.004,0]]
      m.patch(k===1?china:peacock,84,profile.length-1,(u,_v,_i,j)=>{
        const a=tau*u,[y,r]=profile[j],d=r*(j<5?1+.041*sin(14*a):1)
        return [sin(a)*d,y,d*cos(a),.92+.08*sin(14*a),u*.26,y+r]
      },true)
      m.hoop(gilt,[0,.018,0],.027,.0013,36,7)
      radial(13,a=>m.bead(brass,[.033*sin(a),.006,.033*cos(a)],.0017))
    })
  },at)
  return (turn: number) => { bowl.rotation.x = clamp(turn)*pi }
}

/** Two complete pleating patterns, with matching cutting and vertex order.
 * Morph the folds, eyelets, bullion and tassels together; scaling the
 * curtain would crush the rings and stretch the fabric grain. */
function panel(m: Detail, k: number, gathered: boolean) {
  const end = gathered?.216:-.005
  const point = (u: number,v: number): P=>{
    const x = mix(.273,end,u), phase = 12*pi*u+.21*cos(8*v)
    const fall = sin(half*v), sweep = gathered?.013:.002
    const wave = (gathered?.017:.009)*cos(phase)
    return [k*(x+sweep*sin(pi*v)*u),.421-.412*v+.0028*fall*sin(phase*.81),
      .007+.002*k+wave+.008*fall*sin(phase/3)]
  }
  m.patch(velvet,86,36,(u,v)=>{
    const [x,y,z] = point(u,v)
    return [x,y,z,.76+.25*cos(12*pi*u),u*.354,-v*.412]
  },false,k<0)
  for (const v of [.048,.067,.938,.956,1]) {
    m.tube(v===1?brass:silk,sequence(87,i=>point(i/86,v)),.0012,6)
  }
  for (const u of [.004,.979,.997]) m.tube(silk,sequence(37,j=>point(u,j/36)),.0013,7)
  for (let i=0;i<=6;i++) {
    const x = mix(.273,end,i/6)
    m.at([x,.427,.011],[0,0,half],()=>m.hoop(gilt,zero,.009,.0013,19,7))
    const [a,b,c] = point(i/6,.958)
    m.bead(gilt,[a,b,c+.001],.0032)
  }
  const [x,y,z] = point(.986,.61)
  m.tube(silk,[[x,y,z],[x-.007*k,y-.019,z+.014],[x-.011*k,y-.041,z+.016]],.0016,7,10)
  m.at([x-.011*k,y-.041,z+.016],zero,()=>{
    m.bead(gilt,zero,.005)
    radial(9,a=>m.tube(silk,[[0,-.003,0],[.001*sin(a),-.008,.001*cos(a)],
      [.005*sin(a),-.026,.005*cos(a)]],.0012,5,5))
  })
}

export function boudoir(lodge: Lodge, chapter: number) {
  lodge.piece('The upturned nose of the apartment',room,0,cabinet)
  lodge.piece('Margery and Robin · three carpets',room,0,m=>{
    rug(m,[0,.01,-.197],.518,.341,velvet)
    rug(m,[-.17,.013,-.097],.127,.098,indigo)
    rug(m,[.18,.013,-.084],.126,.096,scarlet)
  })
  lodge.piece('Queen Mab · couch and fruit blossom quilt',[3.04,.8105,-4.115],0,m=>mab(m,chapter))
  lodge.piece('Charming the Sixth · little chest',[3.238,.82,-4.199],-.1,drawers)
  const mirror: P = [2.84,1.083,-4.26]
  lodge.piece('Puss-in-Boots · silvered frame',mirror,.21,puss)
  const plate = lodge.piece('The unchipped glass',mirror,.21,m=>{
    m.bead(china,[0,0,.002],[.054,.069,.006],49,27)
  })
  const silver = plate.children[0] as Mesh
  silver.material = new MeshStandardMaterial({
    name:'Silvered looking glass',color:0xf9eedd,metalness:1,roughness:.048,envMapIntensity:2.6,
  })
  lodge.piece('Tiddlywinks · unlit chandelier',[3.106,1.25,-4.145],0,fixture)
  const basin = piecrust(lodge)
  lodge.piece('Curtain rod and finials',room,0,m=>{
    m.rod(brass,[-.273,.428,.011],[.273,.428,.011],.0026,.0026,12)
    for (const k of signs) m.bead(gilt,[.275*k,.428,.011],.006)
  })
  const frame = joint(lodge.s.live,'Tinker Bell · dressing curtain',room)
  const folds: Mesh[] = []
  for (const k of signs) {
    const side = lodge.draw(frame,k<0?'Portière · left':'Portière · right',m=>panel(m,k,false))
    const opened = lodge.draw(new Group(),'Gathered',m=>panel(m,k,true))
    side.children.forEach((part,i)=>{
      const pose = opened.children[i] as Mesh
      if (!(part instanceof Mesh)) return
      for (const key of ['position','normal']) {
        part.geometry.morphAttributes[key] = [pose.geometry.attributes[key]]
      }
      part.updateMorphTargets()
      folds.push(part)
    })
  }
  function curtains(open: number) {
    for (const part of folds) part.morphTargetInfluences![0]=clamp(open)
  }
  curtains(1)
  return { curtains, basin }
}
