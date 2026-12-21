import * as F from '../../furniture'
import { brass, bronze, ebony, gilt, ivory, mahogany, rosewood, satinwood, silver, walnut } from '../../furniture/finishes'
import { front, oval, pi, radial, signs, type Workshop } from '../../furniture/workshop'
import { alternate, pace } from '../acting'
import { levels } from '../botany/growth'
import { cellarStock, patisserie, register, seltzer, teaCaddies } from '../interiors/collections/dining'
import { rack, regatta } from '../interiors/collections/leisure'
import { bentwoodRack, consoleTable, floor, plaque } from '../interiors/collections/shop'
import { envelope, hat, paper, trolley } from '../interiors/curios'
import { dial } from '../interiors/heirlooms/bench'
import { cloche, urn } from '../interiors/heirlooms/pantry'
import { icebox, sink } from '../interiors/kitchens'
import { castings, type Mount } from '../interiors/relief'
import { bottleGlass, cup, plate, setting, teaThings, tumblerGlass } from '../interiors/service'
import { enamel, fabric, frame, iron, print } from '../interiors/studio'
import type { Stage } from '../stage'
import { half, put } from '../workshop'
import { conservatory, pedestalFlowers, writingRoom } from './appointments'
import { seated, supporting } from './company'
import { press } from './fixtures'
import type { Wing } from './plan'
import { arrange, type Room } from './room'

// Make one serving of each lunch, instanced in front of the diners. The
// outer tier keeps the glazed china rather than dropping the meals entirely.
function diningRoom(r: Room) {
  const tea = r.s.id === 'plazaTea', hash = r.s.id === 'cellar'
  const seats: Mount[] = []
  const guests = [
    ['#624837','#9b615a'],['#314353','#a37845'],['#d49e5a','#754764'],['#514638','#347467'],
  ]
  for (let i = 0; i < 4; i++) {
    const u = i%2 ? 1.564 : -1.689, v = i<2 ? -1.231 : 1.266
    r.model('Marble-topped table',u,v,.987,.987,0,F.table('cafe'))
    seats.push({at: [u*r.side,.764,v],yaw: i%2 ? pi : 0})
    for (const [j,k] of signs.entries()) {
      const at = v+k*.823, facing = k<0 ? 0 : pi
      r.chair(u,at,facing)
      if (!hash && (i===3 || !tea && i===0)) continue
      const lady = tea ? j===0 || i===2 : hash && (i===2 && j===0 || i===1 && j===1)
      r.person(lady ? 'lady':'guest',tea ? 'A guest at tea' : hash ? 'A lunchtime guest' : 'A Yale man',
        guests[i][j],u,at,facing,seated(i*1.419+j*6.61),{hat:lady && i!==2 ? 'cloche' : undefined})
    }
  }
  const [near,far] = levels(r.s.fixed,...r.at(0,0),9.2)
  castings(near,tea ? 'Tea under glass' : 'The lunch rush',seats,m=>{
    if (tea) teaThings(m,true)
    else {
      for (const k of signs) {
        m.at([0,0,k*.239],[0,k>0 ? 0 : pi,0],()=>setting(m,hash ? 'hash' : 'supper'))
        tumblerGlass(m,[.267*k,0,k*.193])
      }
      bottleGlass(m,[-.316,0,-.061],hash ? print.ale : print.sauterne)
    }
  })
  castings(far,'Opposite place settings',seats,m=>{
    for (const k of signs) {
      m.disc(ivory,[0,.013,k*.223],.139,.019,12)
      m.disc(enamel(tea ? 0xad7736 : 0xac7749),[0,.026,k*.223],.091,.013,11)
      m.disc(tea ? ivory : silver,[k*.216,.059,k*.148],.037,.111,10)
    }
    m.turn(enamel(0x45513c),[-.317,0,-.055],[[0,.042],[.172,.042],[.213,.023],[.302,.017]],10)
  })
  if (tea) {
    r.item('Peach-coloured peonies',r.a-.794,-1.888,.797,.81,-.539,pedestalFlowers)
    r.item('Three cloisonné tins',r.a-.731,.39,.736,.73,-.597,teaCaddies)
  } else {
    r.item('Fresh siphons',r.a-.761,-1.667,.683,.696,-.179,seltzer)
    r.item('An illustrated sporting page',r.a-.756,1.674,.852,.552,-half,m=>rack(m,[print.post,print.tribune,print.tattle]))
  }
  const start = r.at(-.022,-1.878), end = r.at(.147,1.782)
  supporting(r.s,'guest',tea ? 'A tea-room waiter' : 'A waiter between tables','#e5d6bc',start,r.at(1.567,1.288),
    pace(start,end,r.at(1.567,1.288),'listen',3.934,.58))
}

/** Horizontal bottles in individual hardwood bins, set in short of the
 * uprights so that the projecting foil and corks can be seen in profile. */
function cellar(r: Room) {
  const cabinet = r.item('Numbered bins',r.a-.563,-.037,3.842,.808,-half,m=>{
    m.block(rosewood,[0,1.26,-.228],[3.694,2.394,.101],.011)
    for (let i = -4; i <= 4; i++) {
      m.block(walnut,[.442*i,1.183,.016],[.031,2.327,.482],.006)
      if (i===4) break
      for (let j=0; j<6; j++) {
        const x = .442*(i+.5), y = .129+j*.368
        m.rod(mahogany,[x-.209,y+.031,.077],[x+.207,y+.35,.077],.016)
        m.rod(mahogany,[x+.209,y+.031,.077],[x-.207,y+.35,.077],.016)
        m.block(brass,[x,y+.012,.258],[.126,.051,.021])
        m.block(ivory,[x,y+.012,.269],[.093,.028,.004])
        for (let t = 0; t < 3; t++) m.block(iron,[x+(t-1)*.013,y+.013,.272],[.006,.013,.001])
      }
    }
    for (let j=0; j<7; j++) m.block(walnut,[0,.129+j*.368,.02],[3.612,.034,.47],.006)
    for (const y of [.04,2.426]) m.block(rosewood,[0,y,0],[3.795,.099,.673],.013)
    m.block(brass,[0,2.389,.341],[3.744,.014,.014])
  })
  const rack: Mount[][] = [[],[]]
  for (let i=-4; i<4; i++) for (let j=0; j<6; j++) {
    for (const [n,[dx,dy]] of [[-.067,.072],[.067,.072],[-.067,.302],[.067,.302]].entries()) {
      if ((j*7+n+i)%6 === 0) continue
      rack[(i+j+4)%2].push({at:[.442*(i+.5)+dx,.129+j*.368+dy,-.021+.031*Math.sin(i+j+n)]})
    }
  }
  const [near,far] = levels(cabinet,0,0,8.1)
  for (const [i,items] of rack.entries()) {
    castings(near,'Wine bottles laid down',items,m=>m.at([0,0,0],front,()=>bottleGlass(m,[0,0,0],i ? print.champagne : print.sauterne)))
    castings(far,'Dark glass under the racks',items,m=>m.at([0,0,0],front,()=>{
      m.turn(enamel(i ? 0x203f39 : 0x647439),[0,0,0],[[0,.041],[.19,.041],[.231,.016],[.298,.016]],8)
      m.disc(gilt,[0,.303,0],.019,.026,8)
    }))
  }
  r.item('Orange crates and oak barrels',1.522,-1.593,1.207,.776,-.379,cellarStock)
  r.item('Open delivery cases',1.193,1.169,1.758,.814,half,m=>{
    for (const k of signs) m.at([.421*k,0,0],[0,0,0],()=>{
      m.block(walnut,[0,.059,0],[.771,.097,.564],.009)
      for (const j of signs) {
        m.block(satinwood,[j*.371,.17,0],[.049,.334,.611])
        m.block(satinwood,[0,.144,j*.286],[.773,.243,.037])
      }
      for (let i=-2;i<=2;i++) for (let j=-1;j<=1;j++)
        bottleGlass(m,[.132*i,.108,.149*j],j%2 ? print.rye : print.ale,true)
    })
  })
  r.item('The cellarman’s order book',-1.921,-.091,1.921,.763,-.186,m=>{
    consoleTable(m,1.86,.726,.842)
    paper(m,[.041,.843,-.078],print.certificate,.096,.412,.327)
    bottleGlass(m,[.661,.844,-.159],print.rye)
    tumblerGlass(m,[.592,.844,.097])
    for (const k of signs) envelope(m,[-.644,.85+k*.005,.097],k*.188)
  })
  r.person('guest','The cellar steward','#665046',-.936,.925,[-1.872,-.094],'idle',{prop:'letter'})
  r.hide(-2.41,r.d-.886,half)
}

function coffeeBattery(m: Workshop) {
  consoleTable(m,2.469,.802,.854)
  m.block(bronze,[0,.871,0],[2.411,.034,.783],.008)
  for (const k of signs) {
    const x = k*.676
    m.at([x,.886,-.129],[0,0,0],()=>urn(m,0))
    m.turn(ebony,[x,.888,.25],[[0,.146],[.031,.146],[.049,.129]],24,.49)
    for (let i=-5;i<=5;i++) m.rod(silver,[x+.022*i,.939,.212],[x+.022*i,.939,.289],.004)
    for (let j = 0; j < 3; j++) cup(m,[k*1.069,.887,-.261+.239*j],true)
    for (let i = 0; i < 6; i++) plate(m,[k*.857,.152+.018*i,.038],.149,false)
  }
  m.rod(brass,[-.681,1.306,-.298],[.681,1.306,-.298],.014)
  m.at([0,1.313,-.237],front,()=>{
    m.disc(iron,[0,0,0],.147,.093,24)
    m.hoop(brass,[0,.051,0],.136,.017,28)
    m.disc(ivory,[0,.053,0],.117,.012)
    radial(16,a=>m.rod(iron,[.101*Math.sin(a),.063,.101*Math.cos(a)],[.08*Math.sin(a),.063,.08*Math.cos(a)],.003))
    m.rod(bronze,[0,.064,0],[-.064,.065,-.047],.004)
  })
  m.turn(brass,[0,.888,.043],[[0,.131],[.042,.134],[.136,.105],[.16,.116],[.179,.113],[.212,.031]],23)
}

function pantry(r: Room) {
  const tea = r.s.id === 'plazaTea'
  r.item('Twin urns, steam gauge and coffee cups',1.403,.016,2.573,.899,-half,coffeeBattery)
  r.item('Plates by the sink',r.a-.594,-1.161,2.111,.914,-half,sink)
  r.item('Oak ice chest',r.a-.705,1.079,1.232,1.112,-half,icebox)
  if (tea) r.item('Two shelves of petits fours',-2.119,-.789,1.314,.774,-.239,patisserie)
  else r.item('Plate covers and trolley',-2.176,-.484,1.281,.772,.268,m=>{
    trolley(m)
    for (const k of signs) cloche(m,[k*.251,.731,.012])
  })
  r.item(tea ? 'Jars of preserves' : 'A lockable liquor cabinet',-2.317,-r.d+.614,1.968,.769,0,m=>press(m,tea ? 'preserves' : 'spirits'))
  r.person('lady',tea ? 'An attendant in the tea pantry' : 'The kitchen attendant','#728072',
    2.611,.121,[1.412,.227],alternate(1.704,'reach','idle'),{hat:'linen'})
}

function anteroom(r: Room) {
  const club = r.s.id === 'club', tea = r.s.id === 'plazaTea'
  r.carpet(5.39,1.219,-.213,1.791)
  if (!club) {
    const till = r.item('The cashier’s brass register',1.176,-.308,1.361,.799,-half,register)
    plaque(till,'CASH',.318,[0,1.239,.008])
    r.person('guest','The cashier','#514343',2.153,-.339,[.699,-.306],alternate(2.791,'listen','idle'),{hat:'visor'})
  } else {
    r.item('An eight-oared crew',1.433,-1.353,1.598,.688,-.327,regatta)
    r.item('Championship photographs',r.a-.627,-.233,1.827,.764,-half,m=>{
      consoleTable(m,1.768,.702,.851)
      for (const k of signs) frame(m,[k*.381,1.132,-.161],.513,.421,print.sound)
      hat(m,[.121,.854,.154])
    })
  }
  r.item('Coat rack',-2.871,-r.d+.902,.904,.899,.284,m=>bentwoodRack(m,fabric(tea ? 0xe0ac89 : 0x2e4354)))
  r.armchair(-1.943,-.193,1.477,tea ? '#687a65' : '#6a4534')
  r.item('Papers for the wait',-3.127,-.861,.859,.561,.268,m=>rack(m,[print.tribune,print.post,print.tattle]))
  r.wall('Eight-day clock',-.094,m=>dial(m,[0,1.992,.018],.244,tea ? 4 : club ? 8 : 12,tea ? 6 : 24))
  r.person(club ? 'guest' : 'lady',club ? 'A club member' : 'A guest waiting for a table',club ? '#34455e' : '#8a7f59',
    -1.943,-.193,1.477,'read')
  if (!club) r.person('guest','A guest settling his check','#666154',.22,-.428,[2.151,-.336],alternate(1.381),{prop:'letter'})
}

function regulars(s: Stage, tea: boolean, club: boolean) {
  // Complete the three occupied pairs in the original dining room; leave
  // Nick's place opposite him empty on his solitary visits to the club.
  const opposite = [[4.563,-2.51],[4.093,2.37],[-1.527,-2.87]]
  for (const [i,[x,z]] of opposite.entries()) {
    const woman = tea && i!==1
    supporting(s,woman?'lady':'guest',club ? 'A club regular' : tea ? 'A guest taking tea' : 'A diner',
      (tea ? ['#8e5a7c','#456059','#bc8060'] : ['#6f6756','#3e474e','#796556'])[i],
      [x,z],-half,seated(2.728*i+.431),woman ? {hat:'cloche'} : {})
  }
  supporting(s,'guest',tea ? 'The tea steward' : 'A bartender',tea ? '#577463' : '#dfd4c4',
    [-4.937,-.121],half,alternate(.741,'talk','idle'))
  if (tea) {
    furnishHarpist(s)
  } else if (!club) {
    supporting(s,'guest','The head waiter','#f0dfc1',[-1.663,-.651],[-.169,-.17],alternate(1.38))
  }
  const begin: [number,number] = [-3.342,5.921], end: [number,number] = [1.845,5.81]
  supporting(s,'guest',tea ? 'The head waiter' : 'A dining-room waiter','#efdfc9',begin,[-.341,.571],
    pace(begin,end,[0,.143],'listen',4.2,1.177))
  if (club) {
    supporting(s,'guest','An old Yale man','#4b3f3b',[-2.111,4.097],[-3.493,4.173],'drink')
    supporting(s,'guest','A classmate','#293c57',[-3.349,4.267],[-2.121,4.092],alternate(2.77),{hat:'boater'})
  }
}

function furnishHarpist(s: Stage) {
  const stool = floor(s,'The harpist’s low stool',.181,-2.129,.567,.518,0,m=>{
    for (const k of signs) m.turn(rosewood,[k*.193,0,0],[[0,.044],[.061,.028],[.317,.046],[.389,.034]],16)
    m.block(fabric(0xe1bd8f),[0,.421,0],[.558,.092,.486],.031,.059)
    m.outline(gilt,[0,.413,0],oval(.559,.487,.058),.004)
  })
  supporting(s,'lady','The Palm Court harpist','#bd7b62',[stool.position.x,stool.position.z],pi,alternate(2.4,'piano','sit'))
}

export function cafes(s: Stage, left: Wing, right: Wing) {
  const tea = s.id === 'plazaTea', club = s.id === 'club'
  const west = arrange(left.north,tea ? 'The fernery' : club ? 'The Yale library' : 'Wine cellar')
  const kitchen = arrange(left.south,'Serving pantry')
  const east = arrange(right.north,tea ? 'Palm Court' : 'The window tables')
  regulars(s,tea,club)
  diningRoom(east)
  pantry(kitchen)
  anteroom(arrange(right.south,club ? 'The boat club' : 'Anteroom'))
  if (club) {
    writingRoom(west,'club')
    west.hide(2.386,west.d-1.026,-half)
  } else if (tea) {
    conservatory(west,false)
    for (const k of signs) west.person('lady','A guest beneath the palms',k<0 ? '#786589' : '#c49169',
      1.724,k*1.145,k>0 ? -2.864 : -.312,seated(k>0 ? 6.11 : 0))
    west.hide(-2.326,-west.d+.884,0)
  } else cellar(west)
  const stand = floor(s,tea ? 'Glazed ferns and flowers' : 'Reservation ledger and ebony pen',
    -1.976,7.334,tea ? .828 : 1.824,.794,pi,tea ? pedestalFlowers : m=>{
      consoleTable(m,1.742,.734,.891)
      for (const k of signs) paper(m,[k*.194,.893,.038],print.certificate,k*.052,.357,.419)
      m.rod(ebony,[.426,.897,.146],[.46,.897,-.091],.009)
    })
  if (!tea) put(stand,F.telephone(),-.656,.898,-.042,.158)
}
