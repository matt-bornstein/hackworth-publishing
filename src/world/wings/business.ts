import * as F from '../../furniture'
import { brass, bronze, ebony, gilt, ivory, rosewood, silver, walnut } from '../../furniture/finishes'
import { front, oval, pi, sequence, signs, type Workshop } from '../../furniture/workshop'
import { alternate, pace } from '../acting'
import { ballCase, tickerWaste } from '../interiors/collections/keepsakes'
import { rack } from '../interiors/collections/leisure'
import { comptometer, cooler, exchange } from '../interiors/collections/offices'
import { bentwoodRack, consoleTable, floor, plaque } from '../interiors/collections/shop'
import { postbox } from '../interiors/collections/voyage'
import { book, envelope, paper } from '../interiors/curios'
import { dial } from '../interiors/heirlooms/bench'
import { panel } from '../interiors/joinery'
import { ashtray, cup } from '../interiors/service'
import { craft, darkWood, enamel, fabric, frame, iron, print } from '../interiors/studio'
import { ticker, typewriter } from '../interiors/study'
import type { Stage } from '../stage'
import { half, put } from '../workshop'
import { coffee, settee, writingRoom } from './appointments'
import { supporting } from './company'
import { archive, post, press } from './fixtures'
import type { Wing } from './plan'
import { arrange, type Room } from './room'

// The three clocks are set to the same instant. Brass at the edge of each
// dial, individual minute marks and lettering recessed into the rail below.
function clocks(r: Room) {
  const local = r.s.id === 'phone' ? [11,57] : [9,17]
  const g = r.wall('Exchange clocks',0,m=>{
    m.block(rosewood,[0,2.129,.012],[2.819,1.063,.094],.024)
    for (let i=-1; i<=1; i++) {
      dial(m,[i*.889,2.201,.122],.31,local[0]+[-1,0,5][i+1],local[1])
      m.block(bronze,[i*.889,1.774,.063],[.601,.151,.039],.008)
    }
  })
  for (const [j,city] of ['CHICAGO','NEW YORK','LONDON'].entries()) plaque(g,city,.549,[(j-1)*.889,1.774,.084])
}

/** A cashier’s grille with two working openings. Both the tellers’ and
 * customers’ faces are finished; paper can pass under the arched screens. */
function grille(m: Workshop) {
  m.block(darkWood,[0,.512,0],[2.791,1.017,.634])
  for (const k of signs) {
    m.at([0,0,k*.318],[0,k>0 ? 0 : pi,0],()=>{
      for (let j=-1; j<=1; j++) panel(m,walnut,rosewood,[j*.913,.497,.001],.733,.754,.047,brass)
    })
  }
  m.block(walnut,[0,1.036,0],[2.906,.084,.816],.011,.037)
  for (const z of signs) m.rod(brass,[-1.444,1.044,z*.408],[1.444,1.044,z*.408],.008)
  for (let j = -1; j<=1; j++) {
    m.turn(bronze,[1.362*j,1.075,0],[[0,.079],[.036,.084],[.074,.049],[1.091,.049],[1.114,.076],[1.187,.081]],22)
    m.bead(gilt,[1.362*j,2.263,0],.069)
  }
  for (const k of signs) {
    const x = .68*k
    const arch = sequence<[number,number,number]>(33,i=>{
      const a = i*pi/32
      return [x+.269*Math.cos(a),1.261+.152*Math.sin(a),0]
    })
    m.tube(brass,[[x+.269,1.078,0],...arch,[x-.269,1.078,0]],.021,9)
    m.rod(bronze,[x-.638,2.17,0],[x+.638,2.17,0],.034,.034,16)
    for (let j=-9; j<=9; j++) {
      const u = j*.0618
      const bottom = Math.abs(u)<.269 ? 1.261+.152*Math.sqrt(1-(u/.269)**2) : 1.073
      m.rod(brass,[x+u,bottom,0],[x+u,2.164,0],.01,.01,9)
      m.bead(gilt,[x+u,2.076,0],.022)
    }
    for (const y of [1.49,1.931,2.079]) m.rod(bronze,[x-.613,y,0],[x+.613,y,0],.012)
    for (let i = -3; i<=3; i++) {
      const u = x+.157*i
      m.at([u,1.7,.026],front,() => {
        m.outline(bronze,[0,0,0],oval(.138,.418,.068),.007)
        m.hoop(gilt,[0,.004,0],.068,.006)
        m.disc(brass,[0,.008,0],.021,.019,12)
      })
    }
    m.block(iron,[x,1.999,.023],[.536,.136,.033],.004)
    m.at([x,1.082,0],[0,0,0],()=>{
      m.block(enamel(0x385147),[0,0,0],[.504,.008,.629],.004)
      paper(m,[.034,.005,.048],print.bonds,k*.097,.271,.216)
    })
  }
}

function accounting(r: Room, staff: boolean, privateFirm: boolean) {
  const counter = r.item('Brass grille and remittance slips',1.43,-.042,2.965,.856,-half,grille)
  plaque(counter,privateFirm ? 'ACCOUNTS' : 'PAYING',.491,[-.68,1.998,.042])
  plaque(counter,privateFirm ? 'CLAIMS' : 'RECEIVING',.491,[.68,1.998,.042])
  r.item('Card index, open to C',r.a-.738,.99,2.083,1.13,-half,archive)
  r.item('Adding machine',r.a-.632,-1.326,1.093,.72,-half,comptometer)
  r.item('Deposits and transfers',-2.426,-r.d+.647,1.982,.817,0,post)
  r.item('Transmittal forms',-2.953,-.406,.873,.523,.334,m=>rack(m,[print.certificate,print.bonds,print.letter]))
  if (staff) {
    r.person('lady','The girl from Accounting','#927267',2.357,-.68,[.671,-.678],
      alternate(2.333,'talk','listen'),{prop:'letter'})
    r.person('guest','A bond salesman','#604138',.53,-.681,[2.335,-.682],alternate(8.021))
  }
}

/** Deliberately give a typing clerk a keyboard-height hand loop, not a
 * standing talk pose. A second machine has a partly ejected receipt. */
function workroom(r: Room, morning: boolean) {
  const desks = [
    [-1.773,-1.241,'#756254'],[1.677,-1.241,'#594743'],
    [-1.773,1.021,'#4c636f'],[1.677,1.021,'#475149'],
  ] as const
  for (const [i,[u,v,tint]] of desks.entries()) {
    const desk = r.model('Typist’s double pedestal',u,v,1.799,.894,0,F.desk())
    r.chair(u,v+.752,pi)
    craft(desk,'Carriage, ribbon and outgoing mail',m=>{
      m.at([0,.786,.137],[0,0,0],()=>typewriter(m))
      for (let j = 0; j < 4; j++) envelope(m,[-.557,.783+.007*j,.133],j*.122)
      if (i%2) book(m,[.438,.786,.014],print.economics,.387)
      else cup(m,[.459,.782,.189],true)
      m.block(ebony,[-.433,.806,-.204],[.386,.046,.091],.006)
      for (let j = -1; j<=1; j++) m.rod(brass,[-.543,.834,j*.023-.201],[-.302,.834,j*.023-.201],.004)
    })
    if (i===1 || i===2) put(desk,F.telephone(),.602,.784,-.181,.319)
    if (morning || i%2===0) r.person(i%2 ? 'guest' : 'lady',
      i%2 ? 'A junior bond clerk' : 'A stenographer',tint,u,v+.752,pi,
      alternate(2.918*i,'piano','sit'),i===1 ? {hat:'visor'} : {})
  }
  r.item('Crockery and glass water cooler',r.a-.594,-1.71,.592,.752,-half,cooler)
  r.item('Torn quotations',r.a-.787,1.397,.564,.699,-.187,tickerWaste)
  clocks(r)
  const start = r.at(.031,1.798), end = r.at(.031,-2.169)
  if (morning) supporting(r.s,'guest','The morning messenger','#363d59',start,r.at(-1.773,-1.421),
    pace(start,end,r.at(-1.773,-1.421),'talk',3.278,.441),{hat:'page',prop:'letter'})
}

function tickerRoom(r: Room) {
  r.item('Ticker, telegrams and spools',1.539,.117,2.347,.956,-half,m=>{
    consoleTable(m,2.286,.906,.881)
    for (const k of signs) {
      ticker(m,[k*.718,.883,-.117])
      paper(m,[k*.219,.885,.039],print.bonds,k*.133)
    }
    for (let j = -1; j <= 1; j++) {
      m.turn(ivory,[.111*j,.152,0],[[0,.046],[.213,.046],[.213,.031],[.012,.031]],18)
      m.hoop(brass,[.111*j,.152,0],.046,.004)
    }
  })
  const station = r.item('Long-distance exchange',r.a-.624,.046,1.162,.746,-half,exchange)
  plaque(station,'CENTRAL',.322,[0,1.627,-.008])
  r.chair(r.a-1.289,.064,half)
  r.item('Wire waste-paper basket',.713,-1.226,.563,.724,.018,tickerWaste)
  r.item('Messenger pigeonholes',-2.412,-r.d+.637,.944,.604,.04,postbox)
  const g = r.item('The mail ready for collection',-2.294,-.237,1.982,.83,.168,post)
  plaque(g,'OUTGOING',.591,[0,.884,.368])
  r.person('lady','A telephone operator','#547066',r.a-1.289,.064,half,'sit')
  r.person('guest','The quotation clerk','#3d4442',.696,.396,half,alternate(3.277,'listen','idle'),{hat:'visor'})
}

function reception(r: Room, privateFirm: boolean) {
  settee(r,privateFirm ? '#79513a' : '#3a5952')
  coffee(r,1.842,.062)
  r.armchair(-1.766,-.135,1.365,'#585042')
  r.item('Tall coat tree',-2.937,-r.d+.747,.951,.951,.054,m=>bentwoodRack(m,fabric(0x6a604d)))
  r.item('Visitors’ copies of the Tribune',-2.794,.171,.767,.513,.809,m=>rack(m,[print.tribune,print.world,print.bonds]))
  r.wall('Framed company certificates',0,m=>{
    for (const k of signs) frame(m,[k*.59,1.87,.006],.907,.627,k<0 ? print.certificate : print.bonds)
  })
  if (!privateFirm) {
    r.person('guest','A client reading the market page','#8a7864',r.a-.74,.579,-half,'read')
    if (r.s.id === 'bonds') {
      r.person('guest','A waiting salesman','#43465d',-1.766,-.135,1.365,'sit')
      r.person('guest','A broker from the Street','#67543d',-.718,.598,[-1.766,-.135],alternate(1.064),{hat:'boater'})
    }
  }
}

function privateOffice(r: Room) {
  r.item('Incoming files and typed covering letter',-2.37,-r.d+.66,1.93,.786,0,post)
  r.item('Unclaimed packages',r.a-.627,-1.453,1.973,.76,-half,m=>press(m,'print'))
  r.item('Card catalogue',r.a-.741,1.233,2.071,1.106,-half,archive)
  r.item('Baseball under glass',.827,-1.362,.771,.76,.179,ballCase)
  r.item('Mahogany directors’ table',.186,.833,2.389,.847,.037,m=>{
    consoleTable(m,2.36,.822,.771)
    for (const k of signs) {
      paper(m,[.614*k,.773,.11],print.certificate,k*.137)
      envelope(m,[.916*k,.773,-.122],k*.189)
    }
    ashtray(m,[.125,.775,.034])
  })
  for(const k of signs) r.chair(.186+k*.581,1.569,pi+.037)
}

export function business(s: Stage, left: Wing, right: Wing) {
  const morning = s.id === 'bonds', privateFirm = s.id === 'office'
  const north = arrange(left.north,privateFirm ? 'The company files' : 'The typing pool')
  const service = arrange(left.south,privateFirm ? 'Confidential interviews' : 'Cables and quotations')
  const waiting = arrange(right.south,'Office reception')
  const accounts = arrange(right.north,'Accounts')
  accounting(accounts,morning,privateFirm)
  reception(waiting,privateFirm)
  if (privateFirm) {
    privateOffice(north)
    writingRoom(service,'club')
    service.hide(2.616,service.d-.934,-half)
  } else {
    workroom(north,morning)
    tickerRoom(service)
    if (morning) {
      supporting(s,'guest','A young bond salesman','#595c75',[-3.247,-1.691],[-3.116,-2.896],alternate(2,'talk','idle'),{prop:'letter'})
      supporting(s,'guest','A clerk with the new prices','#706257',[2.62,-1.93],[.119,-4.358],alternate(1.294,'listen','idle'))
      accounts.hide(-2.26,accounts.d-.849,half)
    } else {
      supporting(s,'guest','A clerk checking the files','#7b684f',[4.381,.039],[5.391,-.043],alternate(3.287,'reach','idle'))
      waiting.hide(2.409,waiting.d-.949,-half)
    }
  }
  const table = floor(s,privateFirm ? 'An empty reception desk' : 'Probity Trust · clearing slips and visitor’s bell',
    -3.643,7.32,2.088,.869,pi,m=>{
      consoleTable(m,2.049,.802,.856)
      for (let j = 0; j < 3; j++) paper(m,[-.336,.858+j*.006,-.042],print.bonds,.128*j)
      m.turn(brass,[.66,.856,.136],[[0,.079],[.009,.096],[.026,.071],[.071,.059],[.084,.013]],21)
      m.disc(ebony,[.66,.949,.136],.019,.023)
      m.outline(gilt,[.038,.859,.014],oval(.208,.036,.008),.003)
      for (const k of signs) m.rod(silver,[k*.797,.151,.321],[k*.797,.806,.321],.008)
    })
  plaque(table,privateFirm ? 'PRIVATE' : 'PROBITY  TRUST',.661,[0,.808,.412])
}
