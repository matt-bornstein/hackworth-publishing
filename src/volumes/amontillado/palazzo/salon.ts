import { brass, ebony, gilt, paint, rosewood, satinwood, silver, tone } from '../../../furniture/finishes'
import { leaf, rosette, screw } from '../../../furniture/ornament'
import { oval, pi, radial, ring, sequence, signs, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { at, peak } from '../phrasing'
import { balances, crockery, flask, glass, lemon, pitcher, silkPanel, writings } from './effects'
import { taper } from './fixtures'
import { bureau, chair, easel, table, veduta } from './joinery'
import { carve, claret, iron, lampBlack, origin, petrol, vellum, type Palace } from './shop'

const { cos,sin } = Math
const wine=paint('lacquer',0x642420), flesh=paint('satin',0x912d36)

function salver(m:Workshop) {
  m.turn(silver,origin,[[0,.082],[.01,.097],[.014,.119],[.033,.15],[.034,.164],[.04,.17],[.044,.17],
    [.042,.148],[.039,.136],[.019,.111],[.017,.099],[.017,0]],66)
  for(const r of [.147,.165]) m.hoop(gilt,[0,.042,0],r,.002,64)
  radial(36,a=>m.at(origin,[0,a,0],()=>{
    m.bead(brass,[0,.044,.156],[.007,.002,.004])
  }))
  const rng=random(17), amber=paint('satin',0x99a053)
  for(let tier=0;tier<4;tier++) {
    const r=.081-.019*tier
    radial(16-3*tier,(a,i)=>{
      const b=a+rng()*.1, shade=.625+.36*rng()
      m.bead(tone(i<5?amber:flesh,shade),[r*sin(b),.037+tier*.028,r*cos(b)],[.016,.019,.016],12,7)
    })
  }
  m.tube(walnutStem,[[0,.115,0],[-.014,.159,.002],[-.041,.174,-.019]],.004,7,9)
  m.at([0,.143,0],[-1.277,0,.817],()=>{
    for(const k of signs) leaf(m,paint('satin',0x617138),origin,.089,.024,k*.02)
  })
}
const walnutStem=paint('veneer',0x7d5b2d)

function knife(m:Workshop) {
  m.at([0,.008,0],[0,.321,0],()=>{
    m.turn(brass,origin,[[0,.007],[.006,.008]],12)
    m.rod(ebony,[-.088,0,0],[0,0,0],.011,.008,12)
    m.rod(silver,[-.099,0,0],[-.086,0,0],.011)
    for(const x of [-.073,-.031,-.009]) m.bead(gilt,[x,.009,0],.0024)
    const shape: [number,number][]=[[0,.011],[.071,.012],[.094,.01],[.121,-.008],[0,-.011]]
    m.mould(silver,origin,[[-.001,shape],[.001,shape]])
    m.rod(iron,[.004,.0015,-.008],[.114,.0014,-.007],.00058)
  })
}

function silverTray(m:Workshop) {
  m.mould(silver,origin,[[0,oval(.551,.25,.067)],[.005,oval(.564,.265,.078)],
    [.013,oval(.608,.29,.089)],[.017,oval(.615,.296,.092)]])
  m.outline(gilt,[0,.019,0],oval(.595,.284,.08),.003)
  for(const k of signs) {
    m.tube(brass,[[.284*k,.012,-.088],[.318*k,.026,-.065],[.319*k,.03,.064],[.284*k,.012,.088]],.006,8,18)
    m.at([k*.262,.017,0],[-pi/2,0,0],()=>rosette(m,origin,.029))
  }
}

function tasting(p:Palace) {
  table(p,'The tasting table · cypress and lemonwood',0,-1,0,3,1,.82,true)
  // The front half, including the two places for the glass feet and the
  // velvet pad between them, belongs entirely to the action.
  const tray=p.place('Capped fiaschi · Tuscan straw work',[-.821,.82,-1.236])
  carve(tray,silverTray)
  for(const k of signs) p.stamp(tray,'Wine flask · rush cradle',[k*.116,.017,0],[0,k*1.081,0],flask)
  const fruit=p.place('In the window light · fruit and a knife',[.841,.82,-1.244])
  carve(fruit,m=>{
    salver(m)
    m.at([.271,0,.064],origin,()=>knife(m))
    m.tube(wine,sequence(19,i=>[.24+.044*cos(.421+i*.268),.001,-.09+.044*sin(.421+i*.268)]),.00067,6)
    for(const [x,z,r] of [[.269,-.079,.0038],[.306,-.058,.0019],[.29,-.084,.0021]])
      m.bead(wine,[x,.001,z],[r,.001,r])
  })
  const rinse=p.place('Chased silver · rinsing ewer',[1.305,.82,-.87],-.271)
  carve(rinse,pitcher)
  const corks=p.place('A cut plug and a little worm',[-1.301,.82,-.796],-1.061)
  carve(corks,m=>{
    m.at([0,.014,0],[0,0,pi/2],()=>{
      m.turn(satinwood,origin,[[0,.012],[.054,.014]],22)
      m.turn(wine,origin,[[.051,.0145],[.055,.014]],18)
    })
    m.at([.036,.01,0],[pi/2,0,0],()=>{
      m.tube(silver,sequence(71,i=>[.003*cos(.612*i),i*.00069,.003*sin(.612*i)]),.00096,6)
      m.rod(ebony,[0,.049,0],[0,.106,0],.007)
      m.rod(rosewood,[-.043,.107,0],[.043,.107,0],.009,.012)
    })
  })
  // Fortunato's eye line at "painting" intersects the high canvas here.
  easel(p,[-3.128,0,-1.454],1.154,1.57,2.49,false)
  const tie=p.live('At the easel · the dealer’s loose tie',[-2.69,1.891,-1.838],1.154)
  carve(tie,m=>{
    m.patch(claret,7,23,(u,v)=>[(u-.5)*.024+.011*cos(11*v),-.361*v,.013*sin(18*v)],false,true)
    m.tube(gilt,sequence(23,i=>[.011*cos(i*.5),-.361*i/22,.013*sin(i*18/22)]),.001)
  })
  const breeze=at(3,'prided'), portrait=at(3,'painting'), swallow=at(3,'sincere')
  p.s.script!.details.push((_t,line)=>{
    const p=line-10000
    tie.rotation.x=.113+.018*sin(p*51)+.162*peak(p,breeze,portrait,swallow)
    tie.rotation.z=.056*cos(64*p)
  })
}

function jewels(m:Workshop) {
  m.block(ebony,[0,.011,0],[.459,.022,.287],.008,.021)
  m.block(petrol,[0,.024,0],[.441,.013,.271],.006,.016)
  m.outline(brass,[0,.03,0],oval(.424,.254,.017),.0028)
  for(let j=-1;j<=1;j++) for(let i=-2;i<=2;i++) {
    if(i===1&&j!==0) continue
    const x=i*.077,z=j*.071
    const faceted=paint('prism',[0x436470,0x9b3140,0x846c57,0x415649,0xc98b3c][i+2])
    m.turn(gilt,[x,.03,z],[[0,.021],[.006,.022],[.008,.018]],18)
    m.turn(faceted,[x,.038,z],[[0,.018],[.003,.022],[.009,.019],[.013,.011]],9,1+.07*j)
    radial(6,a=>m.bead(gilt,[x+.02*sin(a),.04,z+.02*cos(a)],[.0018,.004,.0018]))
  }
  for(const k of signs) m.rod(brass,[k*.184,.025,-.144],[k*.121,.025,-.144],.006)
  m.at([0,.025,-.144],[1.188,0,0],()=>{
    m.block(ebony,[0,0,-.142],[.459,.018,.282],.005,.014)
    m.block(petrol,[0,.011,-.142],[.43,.006,.266],.003,.012)
    m.outline(brass,[0,.014,-.142],oval(.406,.234,.018),.0021)
    m.at([0,.014,-.142],[-pi/2,0,0],()=>rosette(m,origin,.042))
  })
}

function lapidary(p: Palace) {
  // Small movable bench immediately below the good north light.
  table(p,'Lapidary · bench under the casement',-7.94,-3.294,0,2.16,.83,.797)
  const g=p.place('The measuring beam and its weights',[-7.94,.797,-3.29])
  carve(g,m=>{
    m.at([-.55,0,-.109],origin,()=>balances(m))
    m.at([.397,0,.043],[0,-.125,0],()=>jewels(m))
    for (let i=0;i<6;i++) {
      const r=.011+i*.002
      m.turn(brass,[-.81+i*.061,0,.208],[[0,r],[r*1.42,r],[r*1.67,r*.63],[r*1.99,r*.4]],13)
    }
    m.hoop(brass,[-.056,.009,.171],.049,.005,29)
    m.disc(paint('glass',0xe4eee9),[-.056,.01,.171],.047,.006)
    m.rod(brass,[-.102,.009,.18],[-.139,.009,.194],.005)
    m.rod(rosewood,[-.139,.009,.194],[-.231,.011,.224],.011,.008)
  })
  chair(p,-8.28,-2.327,pi-.218,false)
  const stores=bureau(p,-6.014,-1.366,-pi/2,false)
  carve(stores,m=>{
    m.at([-.431,.952,0],origin,()=>jewels(m))
    m.at([.372,.952,.046],origin,()=>balances(m))
  })
  silkPanel(p,-6.139,.475,pi,.918,1.934)
  glass(p,-10.312,2.186,-3.046,pi/2)
  bureau(p,-9.968,-.366,pi/2,true)
}

function study(p:Palace) {
  const counter=table(p,'Counting house · walnut partners’ desk',-8.017,3.957,pi,2.217,.896,.824)
  writings(p.place('Libro dei conti · the vintage accounts',[-8.017,.824,3.957],pi+.075))
  carve(counter,m=>{
    for (const k of signs) {
      m.turn(brass,[k*.864,.824,-.206],[[0,.063],[.014,.077],[.026,.046],[.041,.036],[.051,.024],
        [.211,.011],[.236,.018],[.246,.023]],22)
      m.flutes(brass,[k*.864,.824,-.206],9,[[.047,.024,0],[.08,.021,.004],[.184,.014,.004],[.212,.013,0]])
      taper(m,[k*.864,1.09,-.206],k>0?.154:.201,false)
    }
    m.at([-.746,.824,.146],[0,.151,0],()=>{
      m.block(vellum,[0,.005,0],[.293,.009,.169])
      m.outline(claret,[0,.011,0],oval(.237,.128,.014),.005)
      m.at(origin,[0,0,pi/2],()=>m.turn(brass,[.026,0,0],[[-.061,.01],[.065,.014]],12))
    })
  })
  chair(p,-8.026,4.972,.31)
  bureau(p,-9.987,3.31,pi/2,true)
  bureau(p,-6.018,4.437,-pi/2,true)
  silkPanel(p,-9.591,.905,0,1.131,2.283,true)
  silkPanel(p,-6.256,.905,0,1.054,2.283,true)
  chair(p,-9.367,1.574,.31,false)
}

function pigments(m:Workshop) {
  const colors=[0x2f3449,0xb88a21,0x762e24,0x335046,0xe3d3b2,0x161315]
  const wood=ring(.177,44,.111)
  m.mould(rosewood,origin,[[0,wood],[.008,wood]])
  colors.forEach((dye,i)=>{
    const a=(i+.5)*pi/6
    m.bead(paint('lacquer',dye),[.119*cos(a),.011,-.067*sin(a)],[.021,.007,.017],14,6)
    m.turn(paint('lacquer',dye),[(i-2.5)*.079,0,-.191],[[0,.029],[.026,.031],[.037,.027],
      [.046,.034],[.047,.024],[.039,.023]],18)
  })
  for (const k of signs) m.rod(lampBlack,[-.189,.014,k*.046],[.19,.014,k*.049],.003)
  m.disc(lampBlack,[-.109,.009,.038],.016,.002)
  m.at([.33,0,-.014],origin,()=>{
    m.turn(verdigrisPot,origin,[[0,.051],[.014,.046],[.133,.046],[.14,.053],[.141,.041],[.113,.04]],22)
    radial(9,(a,j)=>m.at(origin,[0,a,.008],()=>{
      const top=.209+.043*sin(7*j),d=(top-.026)*(.227+.022*cos(13*j))
      m.rod(j%2?rosewood:satinwood,[0,.026,0],[0,top,d],.004,.006)
      m.rod(brass,[0,top,d],[0,top+.019,d+.008],.007)
      m.rod(paint('satin',colors[j%6]),[0,top+.019,d+.008],[0,top+.059,d+.025],.007,.001)
    }))
  })
}
const verdigrisPot=paint('lacquer',0x366363)

function studio(p:Palace) {
  easel(p,[8.551,0,-2.582],-.441,1.421,1.53,true)
  const board=table(p,'Colour grinder’s stand',6.641,-3.073,.23,1.397,.743,.779)
  carve(board,m=>{
    m.at([-.143,.779,.013],origin,()=>pigments(m))
    m.block(groundStone,[.463,.802,-.078],[.294,.041,.282],.012)
    m.turn(groundStone,[.436,.822,-.051],[[0,.061],[.008,.063],[.028,.043],[.067,.026],
      [.084,.035],[.101,.03]],17)
    for(const k of signs) m.rod(iron,[.284,.784,.176],[.603,.784,.176+.026*k],.004)
  })
  chair(p,8.692,-1.46,pi-.14,false)
  const bench=bureau(p,9.968,-2.962,-pi/2,false)
  carve(bench,m=>{
    for(let i=0;i<4;i++) {
      m.at([.175+.112*i,.996,.013],[0,0,pi/2],()=>{
        m.turn(vellum,origin,[[-.021,.037],[.026,.039]],14)
        m.hoop(claret,origin,.038,.004)
      })
    }
    m.at([-.384,.953,.036],origin,()=>pitcher(m))
  })
  silkPanel(p,6.326,.475,pi,1.144,1.931,false)
}
const groundStone=paint('alabaster',0xc3b398)

function pantry(p:Palace) {
  table(p,'Bottlery · rinsing and packing',7.318,5.045,pi,2.243,.753,.858)
  const service=p.place('The clean service · plates in piles',[7.318,.858,5.045],pi)
  for (const x of [-.854,-.16,.166]) p.stamp(service,'Stack of five chargers',[x,0,-.089],origin,crockery)
  carve(service,m=>{
    m.at([.699,0,.064],origin,()=>pitcher(m))
    m.at([-.49,0,.028],origin,()=>pitcher(m))
    for(let i=0;i<4;i++) m.rod(silver,[-.251,.004,.183+i*.034],[.173,.004,.183+i*.034],.004)
  })
  const counter=bureau(p,9.94,2.145,-pi/2,false)
  for(let i=-3;i<=3;i++) p.stamp(counter,'Wine flask · rush cradle',[i*.204,.951,-.043],origin,flask)
  const hamper=p.place('Shavings and rush mat · returned bottles',[6.191,1e-3,1.578],.212,1.032,.679)
  const rng=random(242)
  carve(hamper,m=>{
    m.block(rosewood,[0,.029,0],[.947,.052,.618],.009)
    for(let i=0;i<4;i++) for(const k of signs) {
      const y=.091+i*.074
      m.block(walnutStem,[0,y,k*.297],[.946,.066,.021],.003)
      m.block(walnutStem,[k*.46,y,0],[.021,.067,.57],.004)
      for (const j of signs) m.at([k*.432,y,j*.31],[j*pi/2,0,0],()=>screw(m,origin,.006))
    }
    for(let j=0;j<141;j++) {
      const x=.76*(rng()-.5),z=.445*(rng()-.5)
      m.tube(tone(vellum,.731+rng()*.26),[[x-.051,.207,z],[x,.244+rng()*.076,z+.027],
        [x+.069,.235,z-.031]],.0035,5,8)
    }
  })
  for(let j=-1;j<=1;j++) for(let i=-1;i<=1;i++) p.stamp(hamper,'Wine flask · rush cradle',
    [.221*i,.054,.18*j],[.014*i,i*2.331+j,.021*j],flask)
  silkPanel(p,9.469,.905,0,1.114,1.827)
}

export function tastingRooms(p: Palace) {
  tasting(p)
  lapidary(p)
  study(p)
  studio(p)
  pantry(p)
  for(const k of signs) {
    lemon(p,4.188*k,-3.501,k>0?1:.92)
    chair(p,1.877*k,-2.019,-k*1.04,k>0)
    chair(p,3.065*k,4.722,-k*2.811)
    silkPanel(p,3.019*k,5.661,pi,2.114,2.775,true)
  }
  glass(p,5.121,2.266,.484,-pi/2)
  veduta(p,[-5.129,2.348,.551],pi/2,2.084,true)
  const cabinet=bureau(p,-4.761,.538,pi/2,false)
  carve(cabinet,m=>{
    m.at([.531,.952,0],origin,()=>pitcher(m))
    m.at([-.421,.952,0],origin,()=>crockery(m))
  })
}
