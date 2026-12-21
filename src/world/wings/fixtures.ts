import { brass, bronze, ebony, gilt, ivory, marble, paint, rosewood, satinwood, silver, tone, walnut } from '../../furniture/finishes'
import { rosette, shell } from '../../furniture/ornament'
import { front, oval, pi, radial, ring, sequence, signs, tau, type P, type Workshop, type XY } from '../../furniture/workshop'
import { consoleTable, parcel } from '../interiors/collections/shop'
import { commode, envelope, paper, spray } from '../interiors/curios'
import { basket } from '../interiors/heirlooms/bench'
import { buttHinge, cabinetPull, panel } from '../interiors/joinery'
import { bottleGlass, lemon, plate, tumblerGlass } from '../interiors/service'
import { copper, darkWood, enamel, fabric, flat, iron, mirror, moulding, porcelain, print, velvet } from '../interiors/studio'
import { random } from '../workshop'

const { sin, cos } = Math
const glass = paint('glass',0xd2e1cc)

function tap(m: Workshop, x: number, y: number, z: number, hot: boolean) {
  m.turn(silver,[x,y,z],[[0,.039],[.014,.046],[.028,.033],[.061,.019],[.096,.022],[.113,.037],[.128,.027]],20)
  m.disc(porcelain,[x,y+.132,z],.025,.008,18)
  m.disc(hot ? enamel(0xa23722) : enamel(0x344999),[x,y+.137,z],.009,.003,12)
  radial(4,angle => {
    const a = angle+.19
    m.rod(silver,[x,y+.107,z],[x+.061*sin(a),y+.107,z+.061*cos(a)],.009)
    m.bead(porcelain,[x+.061*sin(a),y+.107,z+.061*cos(a)],.014)
  })
}

/** Hollow, double-sided porcelain with a genuinely rolled lip. Leave the
 * plumbing exposed at the foot and the head end noticeably higher. */
export function bath(m: Workshop, bridal: boolean, recessed: boolean) {
  const raised = recessed ? .208 : 0
  const bathColor = enamel(bridal ? 0xc68372 : 0x3c685e)
  if (recessed) {
    const edge = oval(2.47,1.47,.159)
    m.mould(marble,[0,0,0],[[0,edge],[raised-.034,edge],[raised,oval(2.399,1.39,.152)]])
    for (const k of signs) m.outline(k > 0 ? brass : darkWood,[0,raised+.001,0],oval(2.226+k*.03,1.286+k*.03,.15),.009)
  } else for (const k of signs) for (const j of signs) {
    m.at([k*.52,0,j*.256],[0,k*j*.773,0],() => {
      m.bead(brass,[0,.052,0],[.067,.053,.078],14,8)
      m.tube(bronze,[[0,.024,0],[0,.105,0],[0,.179,-.028*j],[0,.221,.019*j]],[.06,.037,.082,.091],12,16)
      for (let i = -1; i <= 1; i++) m.tube(gilt,[[.016*i,.11,0],[.034*i,.056,j*.046],[.032*i,.016,j*.068]],
        [.013,.016,.003],7,9)
    })
  }
  const contours = [
    [.158,.611,.277],[.167,.697,.303],[.208,.766,.334],[.275,.811,.364],
    [.438,.869,.392],[.571,.911,.423],[.584,.949,.455],[.601,.967,.468],
    [.619,.961,.462],[.629,.932,.445],[.621,.886,.414],[.593,.869,.397],
    [.541,.851,.38],[.321,.759,.333],[.253,.701,.284],[.23,.593,.231],
  ]
  for (const [begin,end,p] of [[0,6,recessed ? marble : bathColor],[6,15,porcelain]] as const) {
    m.patch(p,64,end-begin,(u,_v,_i,j) => {
      const [y,w,d] = contours[j+begin], a = u*tau
      const x = sin(a), z = cos(a)
      const r = (Math.abs(x)**3.9+Math.abs(z)**3.9)**(-1/3.9)
      return [r*x*w,y+.131*((1-r*x)/2)**4*(y/.63)**2,r*z*d,.62+.64*y,u*3,y]
    },true)
  }
  m.face(porcelain,[0,.236,0],oval(1.37,.55,.187))
  m.disc(silver,[.523,.246,0],.043,.013)
  radial(8,a=>m.disc(iron,[.523+.029*sin(a),.254,.029*cos(a)],.005,.002,8))
  if (bridal) {
    m.face(paint('prism',0x97c2c8),[0,.483,0],oval(1.65,.725,.268))
    for (const x of [-.27,.026]) {
      for (let j = 0; j < 4; j++)
        m.outline(paint('glass'),[x,.4835,0],ring(.111+j*.017,36,.066+j*.021),.0017)
    }
  }
  for (const k of signs) {
    m.rod(copper,[1.029,.02,.14*k],[1.029,.767,.14*k],.026)
    for (const y of [.029,.432,.683]) m.disc(brass,[1.029,y,.14*k],.041,.039)
    tap(m,1.029,.737,.14*k,k<0)
  }
  m.rod(silver,[1.029,.747,-.14],[1.029,.747,.14],.032)
  m.tube(silver,[[1.029,.746,0],[.971,.783,0],[.8,.782,0],[.763,.734,0]],.024,12,22)
  m.hoop(gilt,[.764,.735,0],.025,.005)
  m.tube(brass,sequence(21,j=>[1.036-.039*j,.741-.061*sin(pi*j/20)-.49*(j/20),.041*sin(j*.39)]),.0022,5)
  m.disc(ebony,[.256,.259,.043],.033,.022)
  m.block(rosewood,[-.326,.671,0],[.294,.034,.99],.009,.054)
  m.mould(porcelain,[-.328,.688,.099],[[0,oval(.153,.119,.041)],[.018,oval(.218,.149,.041)],[.027,oval(.212,.147,.054)]])
  if (bridal) {
    for (let i = 0; i < 5; i++) m.at([-.337,.742,.099],[i*.47,i*1.7,i*.64],
      ()=>paper(m,[0,0,0],print.letter,.033*i,.087,.074))
  } else m.block(enamel(0xf0b6aa),[-.327,.734,.091],[.122,.041,.076],.013,.026)
}

export function basin(m: Workshop) {
  const ceramic = enamel(0xf4f3dd)
  m.turn(ceramic,[0,0,0],[[0,.172],[.024,.184],[.051,.177],[.072,.132],[.192,.094],
    [.514,.103],[.603,.137],[.658,.211],[.671,.212]],27,.812)
  m.turn(ceramic,[0,.612,.017],[[0,.172],[.083,.29],[.176,.378],[.199,.392],[.209,.385],
    [.215,.365],[.204,.342],[.131,.296],[.081,.219],[.069,.091]],46,.742)
  m.disc(silver,[0,.687,.034],.044,.008)
  m.hoop(brass,[0,.694,.034],.04,.003)
  m.block(ceramic,[0,.806,-.237],[.72,.089,.145],.018,.044)
  m.block(ceramic,[0,.91,-.269],[.72,.184,.058],.017)
  for (const k of signs) {
    tap(m,k*.178,.844,-.226,k===1)
    m.tube(silver,[[k*.178,.898,-.192],[k*.178,.931,-.147],[k*.178,.911,-.087]],.014,9,11)
    m.rod(copper,[k*.083,.038,-.148],[k*.083,.762,-.148],.009)
  }
  mirror(m,[0,1.49,-.287],.594,.786,false)
}

function towel(m: Workshop, x: number, y: number, z: number, tint: number) {
  m.at([x,y,z],[0,0,0],() => {
    const cloth = fabric(tint)
    const fold = (u: number,v: number): P => {
      const t = pi*v
      return [(u-.5)*.406,.073*cos(t),.157*sin(t)]
    }
    m.patch(cloth,22,34,(u,v) => {
      const [x,y,z] = fold(u,v)
      return [x,y*.56,z+.019*cos(u*17)*sin(pi*v),.921+.062*sin(u*18),u,v]
    })
    m.block(cloth,[0,0,-.023],[.406,.071,.311],.022,.031)
    for (const k of signs) m.block(velvet(0x5d867f),[k*.157,0,.134],[.013,.058,.009])
  })
}

export type Stores = 'linen' | 'spirits' | 'preserves' | 'print'

/** An open-front press, with solid backs, beveled shelf edges and a
 * shallow glazed upper cupboard. Each room supplies its own stock. */
export function press(m: Workshop, contents: Stores) {
  const p = contents === 'preserves' ? enamel(0x71846c) : contents === 'linen' ? ivory : rosewood
  const metal = contents === 'preserves' ? iron : brass
  const rng = random(114)
  commode(m,1.796,contents === 'spirits')
  m.block(darkWood,[0,1.565,-.253],[1.754,1.42,.048],.009)
  for (const k of signs) {
    m.block(p,[k*.866,1.577,-.041],[.066,1.423,.504],.011)
    m.rod(metal,[k*.86,.932,.213],[k*.86,2.206,.213],.012)
    m.turn(metal,[k*.86,2.31,-.099],[[0,.042],[.033,.041],[.082,.024],[.119,.049],[.161,.011]],15)
  }
  for (let j = 0; j < 3; j++) {
    const y = .877 + .432*j
    if (j) {
      m.block(p,[0,y-.026,-.045],[1.729,.052,.462],.006)
      m.block(metal,[0,y-.021,.191],[1.747,.014,.017])
    }
    if (contents === 'linen') {
      for (let i = 0; i < 3; i++) {
        const x = .538*(i-1)
        for (let k = 0; k < 2+(i+j)%3; k++) towel(m,x+.023*sin(k),y+.037+.072*k,-.023,
          [0xeee5cf,0xdfcfaf,0xbdccbf][(i+j)%3])
      }
    } else if (contents === 'spirits') {
      for (let i = -4; i <= 4; i++) {
        const x = .174*i
        if (i%3 === 1) tumblerGlass(m,[x,y,.064])
        else bottleGlass(m,[x,y,.044-rng()*.173],print.rye+Math.floor(4*rng()),j===1)
      }
    } else if (contents === 'preserves') {
      for (let i = -3; i <= 3; i++) {
        const x = .223*i, h = .179+.159*rng()
        const jam = enamel([0x764031,0xc48637,0x7a8062,0x8c3f42][(i+j+4)%4])
        m.turn(glass,[x,y,0],[[0,.074],[.022,.097],[h-.034,.097],[h,.083]],16)
        m.turn(jam,[x,y+.006,0],[[0,.087],[h-.05,.086]],16)
        m.disc(copper,[x,y+h,0],.09,.026,20)
        m.block(ivory,[x,y+.089,.096],[.106,.059,.009])
        for (let n = 0; n < 3; n++) m.block(bronze,[x,y+.077+n*.011,.101],[.081-.009*n,.004,.001])
      }
    } else {
      for (let i = 0; i < 4; i++) {
        const x = .403*(i-1.5)
        parcel(m,[x,y,0],.371,.17,.33,fabric((i+j)%2 ? 0x718077 : 0xb58560))
        for (let n = 0; n < 3; n++) paper(m,[x,y+.177+n*.01,0],n%2 ? print.bridge : print.sound,.071*(n-1),.269,.202)
      }
    }
  }
  for (const k of signs) m.at([k*.421,0,.235],[0,0,0],() => {
    m.block(glass,[0,1.567,0],[.789,1.277,.017])
    moulding(m,p,[0,1.57,.003],.736,1.223,.057,true)
    for (const i of signs) m.rod(metal,[i*.321,.992,.029],[i*.321,2.151,.029],.008)
    for (const y of [1.082,2.066]) buttHinge(m,metal,[k*.411,y,.041],-k,.146)
    cabinetPull(m,[-k*.387,1.337,.042],metal)
  })
  m.block(p,[0,2.286,-.011],[1.912,.142,.642],.018)
  for (const y of [2.242,2.301]) m.block(metal,[0,y,.319],[1.876,.009,.018])
  if (contents === 'spirits') shell(m,[0,2.318,.311],.142,gilt)
}

export function towelRail(m: Workshop) {
  for (const k of signs) {
    m.rod(brass,[k*.451,.045,0],[k*.451,1.181,0],.017)
    m.turn(brass,[k*.451,0,0],[[0,.128],[.021,.132],[.061,.092],[.09,.029]],18)
    m.bead(brass,[k*.451,1.143,0],.042,12,6)
  }
  for (let j = 0; j < 2; j++) {
    const y = .766+j*.329
    m.rod(brass,[-.466,y,0],[.466,y,0],.014)
    const x = j ? -.194 : .194
    for (const k of signs) m.patch(fabric(j ? 0xeedcca : 0x729a97),28,14,(u,v)=>{
      const wave = sin(27*u+v*2)*(.004+.019*v)
      return [x+.352*(u-.5),y+.016-v*(.558+.053*k),wave+k*.024,1+wave*4,u,v]
    },false,k>0)
    m.rod(fabric(j ? 0xeedcca : 0x729a97),[x-.176,y,0],[x+.176,y,0],.027)
    for (const k of signs) m.block(brass,[x,y-.48+.022*k,.037],[.351,.009,.008])
  }
}

/** The iron spring bed upstairs at Wilson's and in the back of Nick's
 * cottage. Spindles, ferrules and the loose return of the counterpane
 * are quite distinct from the upholstered and canopied beds. */
export function cot(m: Workshop, worn: boolean) {
  const metal = worn ? iron : enamel(0xdde0cf)
  const stripe = worn ? 0xac6046 : 0x456d68
  for (const k of signs) {
    const h = k===1 ? .893 : 1.192
    m.rod(metal,[k*.569,.373,-.998],[k*.569,.373,.998],.038)
    for (const j of signs) {
      const x = j*.546
      m.rod(metal,[x,0,k],[x,h,k],.029)
      for (const y of [.122,.329,h-.051]) m.disc(brass,[x,y,k],.039,.024,14)
      m.bead(brass,[x,h+.029,k],.047,12,6)
    }
    for (const y of [.427,h]) m.rod(metal,[-.544,y,k],[.544,y,k],.031)
    for (let j = -4; j <= 4; j++) {
      m.rod(metal,[j*.108,.434,k],[j*.108,h,k],.009)
      m.bead(bronze,[j*.108,h-.099,k],.019)
    }
    m.at([0,h-.109,k+.028],front,() => m.outline(brass,[0,0,0],ring(.263,36,.094),.009))
  }
  m.block(fabric(0xdfd5ba),[0,.464,0],[1.087,.173,1.926],.072,.089)
  m.block(fabric(0xf0ecd9),[0,.61,-.714],[.821,.141,.397],.061,.083)
  m.patch(fabric(worn ? 0xb49d79 : 0xb7bda8),62,43,(u,v) => {
    const k = 2*u-1, lip = Math.max(0,Math.abs(k)-.78)
    const wrinkle = .012*sin(u*43+v*5)*sin(pi*v) + .006*cos(v*30+u*11)
    return [.727*k-Math.sign(k)*.139*(lip/.22)**1.4,.561+wrinkle-4.8*lip**2,-.504+v*1.432,.91+wrinkle*4,u,v]
  },false,true)
  for (let j = -6; j <= 6; j++) {
    const u = .5+j*.062, x = .727*(u*2-1)
    m.tube(fabric(stripe),sequence(39,i=>{
      const v = i/38
      return [x,.567+.012*sin(u*43+v*5)*sin(pi*v)+.006*cos(v*30+u*11),-.504+v*1.432]
    }),.0038,5)
  }
}

export function pottingStand(m: Workshop, rain: boolean) {
  const rng = random(671)
  consoleTable(m,2.291,.733,.795,walnut)
  m.block(iron,[0,.805,0],[2.234,.021,.672],.009,.021)
  for (const k of signs) spray(m,[k*.774,.817,-.019],k<0 ? 0xf8dfba : rain ? 0xeb9ebb : 0xeb9739,k*64+197)
  for (let j = 0; j < 3; j++) {
    const x = (j-1)*.256
    m.turn(tone(copper,.78),[x,.816,.178],[[0,.064],[.131,.102],[.137,.111],[.171,.111],[.171,.094]],20)
    m.disc(darkWood,[x,.963,.178],.096,.007,16)
    for (let i = 0; i < 14; i++) m.at([x,.963,.178],[0,rng()*tau,0],()=>{
      const h = .126+rng()*.213
      m.patch(flat(i%2 ? 0x69804a : 0x48552c),7,11,(u,v) => {
        const r = sin(pi*v)
        return [r*(u-.5)*.066,h*v,.124*v*v+r*.053+.023*(u-.5)**2,.62+.323*v]
      })
      m.tube(flat(0xa1a563),sequence(10,n=>[0,h*n/9,.124*(n/9)**2+.053*sin(pi*n/9)]),.0018,4)
    })
  }
}

export function drinksChest(m: Workshop, mint = false) {
  commode(m,2.02)
  bottleGlass(m,[-.788,.876,-.092],print.rye)
  bottleGlass(m,[-.552,.876,-.073],print.ale)
  for (let i = 0; i < 4; i++) {
    const x = -.407+.206*i
    tumblerGlass(m,[x,.877,.154])
    if (mint) {
      for (let j = 0; j < 5; j++) m.at([x,.967+.009*j,.154],[j,j*.83,.212*j],()=>
        m.block(paint('prism',0xd1e4e2),[0,0,0],[.045,.041,.036],.007))
      for (const k of signs) {
        m.rod(flat(0x3f6842),[x,.939,.151],[x+k*.032,1.059,.173],.002)
        m.bead(flat(0x77a652),[x+k*.032,1.048,.175],[.021,.035,.007],9,5)
      }
    }
  }
  plate(m,[.61,.875,.026],.183,false)
  for (const k of signs) lemon(m,[.608+k*.078,.934,.012],k>0)
  envelope(m,[.06,.876,-.121],-.161)
}

export function hamper(m: Workshop) {
  basket(m,[0,0,0],.316,.401)
  for (const k of signs) m.bead(fabric(k<0 ? 0xdbc3a6 : 0xf8e4d8),[k*.094,.371,.026],[.186,.109,.211],19,9)
  radial(6,angle => m.bead(satinwood,[.151*sin(angle),.44,.166*cos(angle)],.017))
}

/** Hand-pressed panels and card catalogue. Each turn has an actual recess
 * for an ivory ticket, a keyhole and a brass finger grip. */
export function archive(m: Workshop) {
  const rng = random(829)
  m.block(darkWood,[0,1.006,-.041],[1.886,1.956,.522],.012)
  for (const h of [.074,1.982]) m.block(rosewood,[0,h,-.026],[1.963,.129,.594],.015)
  for (let i = 0; i < 6; i++) for (let j = 0; j < 9; j++) {
    const x = (i-2.5)*.301,y = .239+j*.196
    const delta = i===2 && j===5 ? .276 : 0
    m.at([x,y,.233+delta],[0,0,0],()=>{
      m.block(tone(walnut,.781+.339*rng()),[0,0,0],[.294,.187,.041],.005)
      m.block(brass,[0,.022,.027],[.159,.074,.016],.003)
      m.block(ivory,[0,.026,.036],[.129,.052,.004])
      for (let n = 0; n < 2; n++) m.block(iron,[0,.019+n*.014,.039],[.048+rng()*.05,.005,.002])
      m.tube(brass,[[-.063,-.033,.012],[-.056,-.047,.055],[.056,-.047,.055],[.063,-.033,.012]],.008,7,9)
      if (delta) {
        m.block(darkWood,[0,-.037,-.145],[.269,.119,.281])
        for (let n = 0; n < 26; n++) m.block(n%3 ? ivory : satinwood, [0,.021,-.027-n*.01],[.248,.123+rng()*.026,.009])
      }
    })
  }
  for (const k of signs) panel(m,walnut,rosewood,[k*.392,2.069,-.22],.632,.076,.018,brass)
}

function wireBasket(m: Workshop, p: P) {
  for (const y of [0,.024,.1]) m.outline(brass,[p[0],p[1]+y,p[2]],oval(.386,.289,.029),.004)
  for (let j = -6; j <= 6; j++) {
    const x = p[0]+.027*j
    m.tube(bronze,[[x,p[1]+.1,p[2]-.144],[x,p[1],p[2]-.144],[x,p[1],p[2]+.144],[x,p[1]+.1,p[2]+.144]],.003,5)
  }
}

export function post(m: Workshop) {
  consoleTable(m,1.892,.721,.915)
  for (const k of signs) {
    const x = k*.694
    wireBasket(m,[x,.924,-.112])
    for (let j = 0; j < 6; j++) envelope(m,[x,.934+j*.009,-.106],j*.046)
    parcel(m,[x,.918,.177],.339,.148,.211,fabric(k===1 ? 0x8e998e : 0xae8665))
  }
  paper(m,[.085,.92,.137],print.certificate,.162,.261,.196)
  const base: XY[] = oval(.326,.226,.047)
  m.mould(iron,[-.181,.915,-.056],[[0,base],[.022,base],[.036,oval(.302,.204,.033)]])
  m.turn(ebony,[-.183,.949,-.055],[[0,.092],[.058,.086],[.091,.045],[.109,.041],[.171,.074],[.214,.041],[.224,0]],23)
  m.hoop(gilt,[-.183,1.023,-.055],.069,.004)
  m.disc(bronze,[.313,.928,-.117],.051,.028)
  m.at([.313,.943,-.117],[-pi/2,0,0],() => rosette(m,[0,0,0],.027,brass))
}
