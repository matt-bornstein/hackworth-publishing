import type { Mesh } from 'three'
import { brass, bronze, ebony, gilt, ivory, mahogany, paint, rosewood, silver, tone, walnut, type Paint } from '../../furniture/finishes'
import { garland, shell } from '../../furniture/ornament'
import { front, oval, pi, radial, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import { score } from '../gatsby/score'
import type { Stage } from '../stage'
import { group, half, random, spark } from '../workshop'
import { commode, drawer, envelope, hat, paper, place, spray, suitcase } from './curios'
import { buttHinge, cabinetPull, panel } from './joinery'
import { run } from './relief'
import { tumblerGlass } from './service'
import { brocade, craft, darkWood, fabric, flat, frame, leaf, mirror, print, velvet } from './studio'
import { drape, swag } from './windows'

const { cos, sin, abs }=Math
const silk=[0xf5ebd9,0x84b5c6,0xef8b76,0xc8aedb,0xb9ca89,0xeab07c,0xe8dee1,0x8dacc3]

/** Folded silk modelled on the bias, with a placket, turn-down collar,
 * French cuffs, mother-of-pearl buttons, piping and an Indian-blue JG. */
export function folded(m:Workshop,index:number,details:boolean) {
  const shirt=fabric(silk[index%silk.length])
  const band=fabric(index%3 ? 0xf7f1e7 : 0xb6988b)
  const seam=tone(shirt,.64)
  const blue=fabric(0x33527f)
  const top=(u:number,v:number):P=>{
    const x=.353*(u-.5), z=.457*(.5-v)
    const wrinkle=.0023*sin(51*u+.64*sin(7*v))+.0021*cos(27*v-8*u)
    return [x,.019+.006*sin(pi*u)*sin(pi*v)+wrinkle,z]
  }
  m.block(shirt,[0,-.002,0],[.363,.043,.467],.007,.021)
  if(!details) {
    m.block(seam,[0,-.008,.233],[.345,.003,.003])
    return
  }
  m.patch(shirt,24,17,(u,v)=>[...top(u,v),.83+.17*sin(pi*u),u,v])
  for(const k of signs) {
    m.at([k*.134,.022,.088],[0,-.137*k,0],()=>{
      m.block(band,[0,0,0],[.072,.012,.112],.003)
      m.bead(blue,[0,.008,-.026],[.006,.003,.006],6)
    })
  }
  m.block(band,[0,.029,0],[.029,.005,.443],.001)
  for(let i=0;i<4;i++) m.disc(seam,[0,.034,-.072+i*.079],.005,.005,8)
  m.patch(band,28,3,(u,v)=>{
    const a=.18+u*(tau-.36), r=.06+.006*v
    return [r*sin(a),.021+v*(.049-.007*cos(a)),.81*r*cos(a)-.148,1]
  })
  m.patch(band,28,3,(u,v)=>{
    const a=.22+u*(tau-.44), r=.066+.022*(1-v), point=abs(2*u-1)**8
    return [r*sin(a),.043+.025*v-.033*(1-v)*point,.88*r*cos(a)-.148+.018*point,.94]
  })
  for(const k of signs) {
    m.face(band,[0,.044,-.077],[[.006*k,-.041],[.063*k,-.063],[.038*k,.039]])
  }
  if(index%2===1) for(let i=1;i<16;i++) {
    const x=.0212*(i-8)
    m.rod(seam,[x,.024,-.221],[x,.024,.216],.0011,.0011,4)
  }
  m.at([.084,.03,-.026],[-half,0,0],()=>{
    m.tube(blue,[[-.014,.01,0],[-.005,.01,0],[-.005,-.007,0],[-.012,-.01,0],[-.016,-.006,0]],.0015,5)
    m.tube(blue,[[.016,.006,0],[.014,.01,0],[.004,.01,0],[0,.004,0],[0,-.006,0],[.006,-.009,0],
      [.016,-.008,0],[.016,0,0],[.011,0,0]],.0014,5)
  })
}

export function shirtFlight(s:Stage) {
  const r=score(s)
  for(const [i,start] of shirtThrows.entries()) {
    const shirt=craft(s.live,'English silk · monogrammed shirt',m=>folded(m,i,true))
    // All the tailoring uses the same batiste batch: the collar, monogram
    // and buttons move with the bias of the cloth, not as rigid accessories.
    const geo=(shirt.children[0] as Mesh).geometry
    const pos=geo.getAttribute('position')
    const flat=pos.clone()
    let previous=-1
    r.frame(p=>{
      const flight=r.progress(p,start,start+.067), air=sin(pi*flight)
      const level=Math.floor(i/2)
      const land=-.391+(i%2 ? -.218 : .218)+.029*cos(2*i)
      shirt.visible=p>=3190.014
      if(p<start-.021) {
        shirt.position.set(...r.point('Jay Gatsby','leftHand'))
        shirt.position.y+=.056*(3-i%4)
        shirt.visible=shirt.visible&&(i<4||p>=3190.423)
      } else if(p<start) shirt.position.set(...r.point('Jay Gatsby'))
      else shirt.position.set(.813+(land-.813)*flight,1.29+.705*air-(.521-.068*level)*flight,
        -.489+.061*flight*sin(i))
      shirt.rotation.set(tau*flight+.044*sin(i),.118*sin(i*2.4)+air*.687,.36*air)
      if(flight===previous) return
      previous=flight
      for(let j=0;j<pos.count;j++) {
        const x=flat.getX(j),y=flat.getY(j),z=flat.getZ(j)
        const bend=.044*sin(12*x-7*z+tau*flight)+.022*sin(18*z+2*i)
        pos.setXYZ(j,x+air*z*.095,y+air*bend,z+air*abs(x)*.134)
      }
      pos.needsUpdate=true
      geo.computeVertexNormals()
    })
  }
}
export const shirtThrows=[3190.102,3190.18,3190.263,3190.348,3190.49,3190.566,3190.643,3190.729]

function coat(m:Workshop,p:Paint) {
  m.tube(brass,[[0,1.202,0],[0,1.314,0],[0,1.381,.009],[.039,1.392,0],[.059,1.353,0]],.007,7,12)
  m.tube(walnut,[[-.232,1.054,0],[0,1.226,0],[.232,1.054,0]],.024,8)
  const outline=[[0,.213],[.146,.224],[.693,.181],[.956,.206],[1.071,.215],[1.17,.112],[1.192,.071]]
  m.patch(p,36,outline.length-1,(u,v,_i,j)=>{
    const [y,r]=outline[j],a=u*tau
    const fold=sin(9*a+2*v)+.47*sin(12*a-3*v)
    return [r*sin(a),y+.013*fold,.047*cos(a)+.012*fold,.77+.19*v+.044*fold,u*1.6,v*2.4]
  },true)
  for(const k of signs) {
    m.tube(p,[[k*.177,1.093,0],[k*.209,.993,.008],[k*.201,.641,.004],[k*.221,.267,.006]],
      [.046,.056,.047,.042],10,12)
    m.patch(tone(p,1.28),4,7,(u,v)=>[k*(.03+.094*v+.077*(u-.5)),.841+.32*v,.068+.013*sin(u*pi)])
  }
  for(let j=0;j<4;j++) m.bead(brass,[0,.467+j*.1,.052],.012,6,3)
}

function wardrobe(m:Workshop,open:boolean) {
  const height=2.722,wood=darkWood
  m.block(tone(wood,.43),[0,height/2,-.323],[3.226,height,.069])
  for(let j=-1;j<=2;j++) m.block(wood,[j*1.043-.521,1.36,0],[.098,2.721,.744],.009)
  for(const [y,h,d] of [[.087,.168,.817],[.551,.078,.76],[2.69,.097,.849],[2.78,.092,.907]]) {
    m.block(rosewood,[0,y,0],[3.37,h,d],.011)
    m.block(gilt,[0,y-h*.32,d/2],[3.314,.012,.008])
  }
  run(m,rosewood,[0,2.772,.442],3.355,[[-.062,-.046,.53],[-.047,.012,.89],
    [-.039,.019,1],[-.026,.017,.96],[-.015,.013,.63],[.014,.028,.89],
    [.026,.041,1],[.041,.038,.93],[.054,.013,.86]])
  garland(m,[0,2.749,.489],1.211,gilt)
  shell(m,[0,2.743,.489],.167)
  for(let j=-1;j<=1;j++) {
    const x=j*1.043
    for(let i=0;i<2;i++) drawer(m,[x,.253+i*.162,.372],.931,.156,walnut)
    if (!open) {
      m.block(wood,[x,1.631,.376],[.974,2.076,.074],.012)
      if(j) panel(m,mahogany,rosewood,[x,1.634,.414],.704,1.876,.061,gilt)
      else mirror(m,[0,1.614,.477],.746,1.709,false)
      cabinetPull(m,[x+.441,1.429,.412])
      for(const h of [.768,1.631,2.479]) buttHinge(m,brass,[x-.474,h,.414],1,.12)
    } else if (j===-1) {
      m.rod(brass,[x-.51,2.456,0],[x+.51,2.456,0],.023)
      for(let i=0;i<5;i++) {
        const p=fabric([0x6c4630,0x3f4c53,0xaa8e72,0x6d6d66,0x2c3746][i])
        m.at([x-.333+i*.169,1.097,0],[0,.987+i*.04,0],()=>coat(m,p))
      }
      m.block(wood,[x,.932,0],[.981,.068,.705])
      hat(m,[x,.964,0])
    } else {
      for(let i=0;i<3;i++) {
        const y=.593+.689*i
        m.block(wood,[x,y,0],[.986,.048,.719])
        for(const k of signs) {
          const n=((i+j)%2 && k>0) ? 7 : 12
          for(let t=0;t<n;t++) {
            const lay=2*i+7*j+t+(k+1)
            m.at([x+k*.218+.012*cos(lay),y+.046+.049*t,.094],[0,.047*sin(lay),0],
              ()=>folded(m,lay,t===n-1))
          }
        }
      }
    }
  }
}

function wardrobeDoors(s:Stage) {
  const r=score(s)
  for(const k of signs) {
    const door=group(s.live,3.27+k*1.581,0,-3.734)
    door.name=k<0?'Left cabinet doors':'Right cabinet doors'
    const second=group(door,-k*.783)
    for(const leaf of [door,second])craft(leaf,'Hinged mahogany and silvered glass',m=>{
      const x=-k*.386
      m.block(mahogany,[x,1.624,0],[.772,2.083,.081],.011)
      panel(m,rosewood,brass,[x,1.624,.043],.582,1.882,.055)
      mirror(m,[x,1.624,.132],.49,1.719,false)
      for(const h of [.791,1.626,2.457]) buttHinge(m,brass,[0,h,.038],-k,.156)
    })
    const bound=group(s.live)
    r.block(bound,.884,.194)
    r.before(p=>{
      const a=k<0?3183.067:3183.281
      const open=r.ease(p,a,a+.326)
      door.rotation.y=k*1.791*open
      second.rotation.y=k*pi*open
      bound.position.copy(door.position)
      bound.position.x-=k*.38*cos(door.rotation.y)
      bound.position.z+=k*.38*sin(door.rotation.y)
      bound.rotation.y=door.rotation.y
    })
  }
}

/** Powder box, atomizer, hand mirror, comb and a bristle brush with
 * recessed handles in the dull gold of Gatsby's own dressing set. */
function brush(m:Workshop,gold:Paint) {
  for(let j=0;j<7;j++) for(let i=0;i<6;i++) {
    const x=.082+.012*(j-3),z=.011*(i-2.5)
    m.rod(flat(0x463024),[x,0,z],[x,.024,z],.004,.004,5)
  }
  m.turn(gold,[.077,0,0],[[.021,.061],[.03,.069],[.043,.063],[.054,.03]],24,.751)
  m.tube(gold,[[-.123,.014,0],[-.072,.019,0],[-.004,.038,0],[.034,.038,0]],[.016,.01,.016,.024],8,11)
}
function toilette(m:Workshop,gold:Paint) {
  m.at([0,.877,.007],[0,-.049,0],()=>{
    m.block(gold,[0,.011,0],[.632,.016,.337],.006,.082)
    m.outline(brass,[0,.022,0],oval(.614,.326,.073),.005)
    m.turn(gold,[-.189,.021,-.042],[[0,.079],[.012,.086],[.064,.083],[.067,.086],[.081,.086],[.103,.034]],24)
    m.bead(gold,[-.189,.133,-.042],[.024,.018,.024],10)
    m.turn(gold,[.081,.025,-.078],[[0,.036],[.017,.049],[.052,.076],[.112,.057],[.14,.022],[.17,.022]],20)
    m.bead(gilt,[.081,.204,-.078],.017)
    m.tube(brass,[[.079,.202,-.078],[.194,.23,-.071],[.233,.148,-.068]],.005,6,12)
    m.bead(velvet(0x7b3a30),[.233,.12,-.068],[.031,.056,.029])
    if(gold!==gilt)m.at([.156,.026,.061],[0,.044,0],()=>brush(m,gold))
    m.turn(gold,[-.131,.024,.091],[[0,.069],[.013,.074],[.022,.069]],24,.781)
    m.turn(silver,[-.131,.046,.091],[[0,.061],[.002,.059]],24,.78)
    m.rod(gold,[-.151,.039,.082],[-.26,.042,.033],.012)
    for(let j=0;j<23;j++) m.rod(gold,[-.026+j*.005,.026,-.073],[-.026+j*.005,.026,-.026],.0019,.001,4)
    m.rod(gold,[-.03,.026,-.073],[.092,.026,-.073],.0045)
  })
}

function canopy(m:Workshop,bridal:boolean) {
  const silk=velvet(bridal ? 0xd694a9 : 0x966365)
  m.at([-2.26,0,-2.29],[0,0,0],()=>{
    for(const k of signs) {
      for (const j of signs) {
        const x=k*.964,z=j*1.059
        m.turn(mahogany,[x,0,z],[[.67,.042],[.781,.037],[.921,.042],[1.017,.055],[1.097,.043],
          [1.879,.028],[2.21,.027],[2.33,.052],[2.49,.052],[2.601,.044],[2.71,.049]],18)
        m.turn(brass,[x,2.702,z],[[0,.067],[.033,.063],[.05,.033],[.099,.062],[.191,0]],14)
      }
      m.at([k*.982,0,0],[0,k*half,0],()=>{
        m.block(mahogany,[0,2.54,0],[2.248,.159,.117],.012)
        for(const d of signs) swag(m,silk,[d*.526,2.579,.071],1.201,.33,true)
        drape(m,silk,[k*.69,.123,.041],2.486,.491,k,true)
      })
      drape(m,brocade,[k*.731,.207,-1.074],2.371,.621,k,true)
      swag(m,silk,[k*.487,2.586,1.126],1.162,.318,true)
    }
    m.block(mahogany,[0,2.512,1.051],[2.011,.157,.117],.013)
    m.block(gilt,[0,2.597,0],[2.072,.073,2.201],.012)
    m.block(brocade,[0,2.623,0],[2.028,.035,2.139],.009)
    swag(m,velvet(0xf3dcae),[0,2.617,1.21],.957,.393)
    shell(m,[0,2.56,1.22],.202)
  })
}

export function camera(m:Workshop) {
  radial(3,a=>m.at([0,a*.012,0],[0,a,0],()=>{
    for(const k of signs) {
      m.rod(walnut,[k*.059,1.297,.082],[k*.033,.323,.336],.016,.014)
      m.rod(brass,[k*.059,1.072,.132],[k*.059,1.248,.093],.019)
    }
    m.rod(mahogany,[0,0,.452],[0,.68,.26],.026)
    m.rod(brass,[-.051,.386,.327],[.051,.386,.327],.027)
  }))
  m.disc(bronze,[0,1.304,0],.149,.071)
  m.block(mahogany,[0,1.367,0],[.362,.068,.577],.009)
  for(const k of signs) {
    m.block(rosewood,[0,1.616,.218*k],[.457,.423,.062],.009)
    for(const d of signs) m.block(brass,[d*.214,1.615,.221*k],[.027,.403,.079],.007)
  }
  m.at([0,1.63,-.19],front,()=>{
    for(let j=0;j<12;j++) {
      const w=.386-.013*j
      m.mould(ebony,[0,.032*j,0],[[0,oval(w-.029,w-.036,.014)],[.016,oval(w,w-.007,.014)],
        [.032,oval(w-.03,w-.037,.014)]],false)
    }
    m.turn(brass,[0,.422,0],[[0,.133],[.026,.123],[.043,.101],[.107,.089],[.131,.108],[.143,.105]],27)
    m.turn(ebony,[0,.558,0],[[0,.096],[.029,.099],[.034,.081]],24)
    m.bead(paint('metal',0x314747),[0,.591,0],[.08,.022,.08],18,8)
  })
  m.tube(ebony,[[.214,1.597,.219],[.349,1.404,.243],[.312,1.131,.133],[.263,1.083,.009]],.005,6,21)
  m.bead(ebony,[.253,1.045,.004],[.031,.057,.026])
}

function negatives(s:Stage) {
  craft(place(s,2.473,-1.779,1.164,.943,-.57),'Mahogany bellows camera',camera)
  craft(s.fixed,'Brook’n Bridge · hanging contact prints',m=>{
    for (let i=-1;i<=1;i++) {
      m.at([i*3.83,0,-4.184],[0,0,0],()=>{
        m.tube(darkWood,[[-1.468,2.329,-.422],[0,2.062,0],[1.468,2.329,-.422]],.003,5,19)
        for (let j=-2;j<=2;j++) {
          const x=.463*j, h=2.062+.123*x*x,z=-.192*x*x
          m.at([x,h,z],[0,.332*x,.158*x],()=>{
            m.block(ivory,[0,-.148,0],[.384,.301,.006])
            leaf(m,[print.sound,print.bridge,print.cody,print.mother][(j+6+i)%4],[0,-.143,.004],.344,.253)
            m.block(walnut,[0,-.011,.006],[.019,.072,.027])
          })
        }
      })
    }
    m.block(darkWood,[-2.78,.663,-1.944],[.644,.048,.491],.013)
    for (let j=0;j<3;j++) paper(m,[-2.734,.691+j*.009,-1.935],j%2 ? print.bridge : print.sound,j*.152,.288,.222)
  })
}

function bridalJewels(m:Workshop) {
  const p=velvet(0x363452)
  m.block(p,[-2.301,.661,-2.071],[.354,.053,.23],.009,.024)
  m.at([-2.301,.674,-2.18],[-.169,0,0],()=>{
    m.block(p,[0,.101,0],[.354,.202,.037],.01)
    m.block(fabric(0xffeedb),[0,.11,.019],[.301,.147,.013],.006)
  })
  m.block(gilt,[-2.301,.671,-1.946],[.047,.019,.013])
  // The pearls, Sauterne and opened letter travel with Daisy.
  envelope(m,[-2.552,.659,-1.896],.203)
}

function autumnFire(s:Stage) {
  for(let k=0;k<3;k++) {
    const flame=group(s.live,.227*(k-1),.313,-4.153)
    craft(flame,'Coal glow',m=>{
      for(let j=0;j<5;j++) {
        const x=j*.047-.096
        m.tube(paint('filament',0xfe6b1b),[[x,0,0],[x-.017,.073,.005],[x+.023,.179,.013],
          [x+.064*sin(j),.304+.099*sin(2.4*j),.003]],[.041,.029,.024,.001],6,12)
      }
    })
    s.ticks.push(t=>{ flame.scale.y=.851+.142*sin(t*11+k)+.118*cos(t*6.3+k*2.1) })
  }
  spark(s.fixed,0,.558,-4.083,0xff7827,1.92,.664)
  const fire = s.lightAt(0,.538,-4.055,0xff832f,1.65,3.86)
  fire.name = 'Coal fire'
  s.ticks.push(t => { fire.intensity = 1.65 + .19*sin(11*t) + .14*cos(6.3*t) })
}

export function chamber(s:Stage) {
  const suite=s.id==='shirts',bridal=s.id==='bridal'
  const outside=suite ? place(s,3.27,-4.14,3.67,1.051) : place(s,5.244,-.52,3.414,.961,-half)
  craft(outside,'Patent wardrobe',m=>wardrobe(m,suite))
  if(suite) {
    wardrobeDoors(s)
    craft(s.live,'Daisy’s gold brush',m=>brush(m,gilt))
  }
  const vanity=place(s,suite ? 5.273 : 2.473,suite ? -.358 : -3.509,1.972,.717,suite ? -half : -.157)
  craft(vanity,'Dressing table and perfume',m=>{
    commode(m,1.911)
    mirror(m,[0,1.624,-.211],.836,1.156)
    toilette(m,suite ? gilt : silver)
    if(s.id==='mckee') paper(m,[.592,.88,.016],print.bridge,.185,.312,.244)
    else spray(m,[.658,.875,-.029],bridal ? 0xffe4e3 : 0xb792c3,297)
    frame(m,[-.641,1.024,-.113],.194,.226,print.sound)
  })
  if(suite) {
    craft(place(s,-5.291,.43,1.87,.67,half),'Dan Cody and clippings',m=>{
      commode(m,1.8,false)
      frame(m,[0,2.081,-.324],.987,1.259,print.cody,true)
      const rng=random(681)
      for(let j=0;j<7;j++) paper(m,[rng()*.442-.218,.877+j*.006,rng()*.136-.064],
        j%2 ? print.tribune : print.post,rng()-.5)
      hat(m,[-.564,.875,.017])
      tumblerGlass(m,[.61,.876,-.021])
    })
    shirtFlight(s)
  } else if(s.id==='mckee') negatives(s)
  else {
    craft(s.fixed,'Rose silk bed hangings',m=>{
      canopy(m,bridal)
      if(bridal) bridalJewels(m)
    })
    if (!bridal) autumnFire(s)
    craft(place(s,-3.956,.827,.977,.731,.41),'Brass-bound luggage',m=>{
      suitcase(m,[0,0,0],.015,bridal)
      if(bridal) hat(m,[0,.259,0],true)
      else suitcase(m,[.046,.261,-.038],-.113,true)
    })
  }
}
