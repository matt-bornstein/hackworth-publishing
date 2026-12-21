import { brass, bronze, ebony, gilt, ivory, mahogany, paint, rosewood, satinwood, tone, walnut } from '../../../furniture/finishes'
import { leaf } from '../../../furniture/ornament'
import { cushion } from '../../../furniture/upholstery'
import { front, oval, pi, radial, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { random } from '../../workshop'
import { brocade, darkWood, flat, moulding, velvet } from '../studio'
import { cord, exhibit, jade, oxblood, stand } from './bench'
import { bridge, chess, mahjong, racquets } from './games'

const { sin, cos } = Math

function canary(m: Workshop, center: P, yaw: number) {
  const lemon = flat(0xe4a52e)
  m.at(center, [-.231,yaw,0], () => {
    m.bead(lemon, [0,0,0], [.04,.051,.071], 20, 10)
    m.bead(tone(lemon,1.22), [0,.036,.049], .034, 14, 9)
    m.rod(oxblood, [0,.039,.074], [0,.039,.102], .011,.001)
    for (const k of signs) {
      m.bead(ebony,[.023*k,.046,.067],.005)
      m.rod(bronze,[k*.016,-.003,0],[k*.014,-.073,-.018],.003)
      m.bead(flat(0xd98a21),[k*.033,.002,-.012],[.013,.027,.056],12,6)
      for (let j=0; j<3; j++) {
        m.tube(satinwood,[[k*.033,.003*j,.005],[k*.044,j*.008-.011,-.022],
          [.022*k,.008*j,-.071]],[.004,.003,.001],6,7)
      }
    }
    m.tube(lemon,[[0,0,-.031],[0,-.016,-.071],[0,.003,-.126]],[.019,.013,.006])
  })
}

/** A portable Louis XVI aviary: bent wires, scalloped splash tray, feeding
 * cups, swivel ring and perches. Leave open space between the ornamental ribs. */
function aviary(m: Workshop) {
  m.turn(rosewood, [0,0,0], [[0,.29],[.029,.309],[.051,.271],[.064,.198],
    [.091,.139],[.176,.092],[.206,.112],[.262,.089],[.323,.065],[.362,.057]], 32)
  m.flutes(rosewood,[0,0,0],13,[[.337,.064,0],[.419,.055,.009],[.767,.043,.008],[.864,.074,0]],.283)
  m.turn(brass,[0,0,0],[[.839,.071],[.876,.097],[.896,.096],[.906,.067],[.959,.079],[1.033,.224]],28)
  for (const [h,r] of [[.053,.263],[.232,.103],[.31,.069],[.857,.078],[.927,.069]]) m.hoop(gilt,[0,h,0],r,.007)
  m.turn(jade,[0,0,0],[[1,.251],[1.041,.298],[1.067,.312],[1.09,.308],[1.112,.282]],48)
  for(const y of [1.047,1.111,1.196,1.497,1.638]) m.hoop(gilt,[0,y,0],y<1.1 ? .306 : .277,.011,54,8)
  radial(36,(a,j)=>{
    const wire=(r:number,y:number):P=>[sin(a)*r,y,cos(a)*r]
    m.tube(j%3 ? brass : gilt,[wire(.277,1.089),wire(.277,1.638),wire(.256,1.738),
      wire(.17,1.838),wire(.063,1.897)],j%3 ? .0037 : .0065,6,17)
    if(j%3===0) {
      m.bead(gilt,wire(.277,1.649),.016)
      m.at(wire(.279,1.11),[0,a,0],()=>leaf(m,gilt,[0,0,0],.084,.031))
    }
  })
  m.turn(brass,[0,1.863,0],[[0,.102],[.024,.109],[.049,.073],[.071,.031],[.089,.047],[.106,.015]],28)
  m.at([0,2.019,0],front,()=>m.hoop(gilt,[0,0,0],.066,.01,24,8))
  m.rod(walnut,[-.275,1.313,0],[.275,1.313,0],.012)
  for(const k of signs) {
    m.turn(ivory,[k*.174,1.113,.108],[[0,.034],[.043,.06],[.064,.061],[.059,.055],[.044,.05]],20)
    m.hoop(gilt,[k*.174,1.172,.108],.06,.003)
  }
  canary(m,[-.091,1.384,0],1.21)
  canary(m,[.114,1.387,0],-.935)
}

/** Black lacquer, gilded bamboo and crane inlays on a hinged screen. */
export function screen(m: Workshop) {
  const rice = flat(0xd9bc7e), blossom = flat(0xf6c9b9), rng = random(298)
  for(let panel=-1;panel<=1;panel++) {
    const yaw = -panel*.461
    m.at([panel*.482,0,Math.abs(panel)*.113],[0,yaw,0],()=>{
      const h=panel ? 1.678 : 1.811
      m.block(ebony,[0,h/2+.071,0],[.503,h-.097,.043],.01,.016)
      m.block(jade,[0,h*.53,.024],[.416,h-.247,.018],.003)
      moulding(m,gilt,[0,h*.53,.033],.402,h-.294,.012)
      for(const k of signs) {
        m.rod(brass,[.221*k,.006,0],[.221*k,h+.047,0],.021)
        m.bead(gilt,[.221*k,h+.046,0],.027)
      }
      const y=h*.516
      m.at([.063,y+.385,.041],front,()=>m.disc(rice,[0,0,0],.106,.003,32))
      for (const k of signs) {
        m.tube(gilt,[[k*.089,.24,.04],[k*.127,.615,.04],[k*.151,1.141,.04],[k*.103,h-.209,.04]],
          [.014,.009,.007,.003],6,16)
        for(let j=0;j<13;j++) {
          const x=k*(.133+rng()*.021), v=.31+rng()*(h-.591)
          m.at([x,v,.046],[0,0,k*(.42+rng())],()=>leaf(m,rice,[0,0,0],.131,.019,-.021))
          if(j%3===0) radial(5,a=>m.bead(blossom,[x+.015*sin(a),v+.015*cos(a),.052],[.014,.013,.006],7,4))
        }
      }
      m.at([0,y-.143,.061],[0,0,panel*.148],()=>{
        for(const k of signs) m.tube(brass,[[0,.006,0],[.011*k,-.102,0],[.023*k,-.224,0]],.004)
        m.bead(ivory,[0,0,0],[.106,.059,.012],24,9)
        m.tube(ivory,[[.05,.005,0],[.099,.083,0],[.054,.177,0],[.089,.24,0]],
          [.032,.024,.012,.016],8,18)
        m.bead(oxblood,[.089,.245,0],[.022,.014,.011])
        m.rod(gilt,[.099,.237,0],[.164,.211,0],.007,.001)
        for (let j=0;j<7;j++) m.tube(j>4?ivory:ebony,[[.031,.029,.007],
          [-.06,.055-.011*j,.014],[-.142,.041-j*.019,.008]],[.018,.012,.002],6,9)
      })
    })
  }
}

function radio(m: Workshop) {
  stand(m,1.134,.532,.751)
  m.block(darkWood,[.169,.896,0],[.687,.284,.331],.016)
  m.block(ebony,[.169,.895,.172],[.614,.221,.021],.008)
  for(let j=-1;j<=1;j++) {
    const x=.168+j*.194
    m.at([x,.912,.188],front,()=>{
      m.disc(brass,[0,0,0],.069,.017,30)
      m.disc(ebony,[0,.014,0],.062,.017,28)
      radial(20,a=>m.rod(ivory,[.047*sin(a),.024,.047*cos(a)],[.057*sin(a),.024,.057*cos(a)],.0012))
      m.flutes(ebony,[0,0,0],14,[[.019,.035,0],[.025,.034,.004],[.054,.034,0]])
      m.disc(brass,[0,.057,0],.031,.006,18)
    })
    m.turn(brass,[x,1.038,0],[[0,.042],[.031,.049],[.043,.041],[.048,.028]],20)
    m.turn(paint('glass',0xe8c884),[x,1.08,0],[[0,.034],[.024,.041],[.091,.036],[.117,.021],[.128,0]],16)
    m.rod(bronze,[x,1.067,0],[x,1.167,0],.007)
  }
  // A square loop aerial behind the exposed valves.
  m.rod(walnut,[.137,.755,-.176],[.137,1.485,-.176],.018)
  m.at([.137,1.485,-.176],[0,0,.767],()=>{
    m.rod(walnut,[.366,0,0],[-.366,0,0],.011)
    m.rod(walnut,[0,-.37,0],[0,.379,0],.011)
    for(let i=0;i<7;i++) {
      const span=.418+.016*i
      m.at([0,0,0],[0,0,pi/4],()=>m.at([0,0,0],front,
        ()=>m.outline(brass,[0,0,0],oval(span,span,.013),.0026)))
    }
  })
  m.turn(jade,[-.341,.751,0],[[0,.148],[.03,.155],[.05,.119],[.088,.081],[.126,.062]],24)
  m.tube(jade,[[-.341,.855,0],[-.389,1.068,.021],[-.413,1.287,-.083],[-.321,1.429,-.063]],
    [.047,.027,.052,.071],12,21)
  m.at([-.334,1.42,-.087],[1.146,.214,-.142],()=>{
    m.turn(jade,[0,0,0],[[0,.061],[.093,.071],[.133,.09],[.199,.156],
      [.241,.227],[.262,.25],[.26,.237],[.234,.211],[.163,.122],[.072,.052],[0,.036,.05]],44)
    m.hoop(gilt,[0,.257,0],.246,.009,48)
  })
  m.tube(cord,[[-.314,.762,.022],[-.271,.76,.179],[-.202,.76,.221],[-.124,.803,.196]],.006,6,21)
}

function rockingHorse(m: Workshop) {
  for(const k of signs) {
    const curve=sequence<P>(31,i=>{
      const x=i/15-1
      return [x*.584,.041+.126*x*x,k*.202]
    })
    m.tube(mahogany,curve,.029,10)
    m.tube(gilt,curve.map(([x,y,z])=>[x,y+.021,z+k*.017]),.006)
    for(const d of signs) {
      m.tube(ivory,[[d*.204,.559,k*.064],[d*.264,.32,k*.139],[d*.365,.089,k*.197]],
        [.063,.046,.024],14,14)
      m.bead(ebony,[d*.357,.129,k*.19],[.053,.049,.039],14,7)
    }
  }
  for(const d of signs) m.rod(rosewood,[d*.36,.093,-.219],[d*.36,.093,.219],.029)
  m.bead(ivory,[0,.538,0],[.348,.152,.123],26,16)
  m.tube(ivory,[[.173,.501,0],[.268,.683,0],[.296,.883,0]],[.13,.111,.068],20,16)
  m.tube(ivory,[[.265,.853,0],[.36,.894,0],[.471,.773,0]],[.068,.093,.054],16,14)
  m.bead(ivory,[.472,.778,0],[.071,.063,.073],20,9)
  for(const k of signs) {
    m.bead(ebony,[.361,.906,k*.085],.012,10)
    m.bead(oxblood,[.498,.798,k*.049],.009)
    m.rod(ivory,[.312,.933,.044*k],[.256,1.04,.041*k],.037,.005,12)
    m.tube(oxblood,[[.257,.939,.062*k],[.357,.852,.091*k],[.449,.828,.061*k],
      [.387,.621,.121*k],[.079,.588,.126*k]],.009,6,26)
    m.bead(oxblood,[-.011,.606,k*.114],[.131,.119,.03],16,8)
    m.bead(gilt,[-.013,.629,k*.144],.014)
  }
  m.rod(walnut,[.289,.791,-.239],[.289,.791,.239],.02)
  m.tube(oxblood,[[-.188,.723,0],[-.12,.671,0],[.084,.658,0],[.129,.718,0]],.068,13,16)
  for (let i=0;i<16;i++) {
    const z=.059*sin(i*2.4)
    m.tube(satinwood,[[-.293,.578,0],[-.432,.524,z],[-.466,.234,.073*sin(i)]],[.017,.021,.005],7,12)
    m.tube(mahogany,[[.229,.922-i*.017,0],[.156,.877-i*.012,z],[.137,.832-i*.011,z]],.011,6,9)
  }
}

function pouffe(m: Workshop) {
  const silk=velvet(0x40867b)
  m.turn(silk,[0,0,0],[[.039,.297],[.072,.332],[.103,.323],[.274,.326],[.311,.343]],40)
  m.flutes(silk,[0,0,0],32,[[.074,.346,.017],[.262,.338,.014],[.309,.35,.011]])
  for(const h of [.072,.283]) m.hoop(gilt,[0,h,0],.341,.006,44)
  radial(44,a=>m.turn(satinwood,[.34*sin(a),.014,.34*cos(a)],[[0,.014],[.042,.009],[.059,.012]],7))
  cushion(m,brocade,[0,.354,0],[.67,.119,.67])
  // Compact with a tilted lid and a matching beaded evening purse.
  m.at([-.136,.417,.123],[0,.189,0],()=>{
    m.disc(gilt,[0,.009,0],.06,.018,24)
    m.disc(flat(0xf3bfac),[0,.019,0],.054,.003,20)
    m.at([0,.068,-.074],[1.251,0,0],()=>{
      m.disc(brass,[0,0,0],.059,.007)
      m.disc(paint('metal',0xcfd8d2),[0,.005,0],.053,.002)
    })
  })
  m.at([.066,.416,-.051],[0,.363,0],()=>{
    m.block(velvet(0x78313c),[0,.043,0],[.237,.071,.159],.017,.05)
    m.outline(gilt,[0,.06,0],oval(.236,.161,.045),.004)
    for(let i=-5;i<=5;i++) for(let j=-3;j<=3;j++) {
      if(Math.abs(i*j)<14) m.bead(i%2?gilt:ivory,[i*.017,.079,j*.017],.005,6)
    }
    m.tube(gilt,[[-.097,.04,-.067],[-.177,.02,-.108],[-.096,.011,-.192],[.165,.022,-.112],[.098,.051,-.052]],.0035,7,33)
  })
}

export function drawing(s: Stage) {
  // A continuous house, at three quite different hours. The green-baize
  // table is reset; the daughter's toy has come down in the July heat.
  const day = s.id==='salon', night = s.id==='crimson'
  exhibit(s, night ? 'The bridge rubber' : day ? 'Bamboo and ivory tiles' : 'An unfinished gambit',
    [-.954,1.579,.198], .944,.779, night ? bridge : day ? mahjong : chess)
  exhibit(s, 'Daisy’s compact and beaded purse', [1.209,1.423,-.279], .715,.715, pouffe)
  exhibit(s, 'Singing canaries in gilt wire', [day ? 2.816 : 1.674,-2.943,-.327], .639,.621, aviary)
  exhibit(s, night ? 'Crystal wireless' : day ? 'Nursery rocking horse' : 'Cranes and flowering bamboo',
    [-1.867,-2.692,.121], night ? 1.16 : day ? 1.24 : 1.501, day ? .519 : .584,
    night ? radio : day ? rockingHorse : screen)
  exhibit(s,'Gut-strung rackets and balls',[-4.344,2.962,.746],.803,.346,racquets)
}
