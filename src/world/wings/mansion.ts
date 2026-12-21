import * as F from '../../furniture'
import { brass, bronze, ebony, gilt, ivory, mahogany, rosewood, satinwood, walnut } from '../../furniture/finishes'
import { front, pi, radial, signs, type Workshop } from '../../furniture/workshop'
import { alternate } from '../acting'
import { dancers } from '../gatsby/dance'
import { bar } from '../dressing'
import { camera } from '../interiors/bedchambers'
import { billiards, seltzer } from '../interiors/collections/dining'
import { specimens } from '../interiors/collections/keepsakes'
import { rack } from '../interiors/collections/leisure'
import { humidor } from '../interiors/collections/offices'
import { bentwoodRack, consoleTable, floor } from '../interiors/collections/shop'
import { harp, score } from '../interiors/collections/suites'
import { telescope } from '../interiors/collections/voyage'
import { book, commode, envelope, hat, paper, suitcase } from '../interiors/curios'
import { dial, shoes } from '../interiors/heirlooms/bench'
import { armillary, pieces } from '../interiors/heirlooms/collections'
import { bridge, mahjong } from '../interiors/heirlooms/games'
import { forgotten, wreath } from '../interiors/heirlooms/hall'
import { openTrunk, valet } from '../interiors/heirlooms/tailoring'
import { panel } from '../interiors/joinery'
import { ashtray } from '../interiors/service'
import { atlas, craft, darkWood, enamel, fabric, mirror, papers, print, velvet } from '../interiors/studio'
import type { Stage } from '../stage'
import { half, put } from '../workshop'
import { coffee, conservatory, pedestalFlowers, settee, sleepingRoom } from './appointments'
import { seated, supporting } from './company'
import { archive, drinksChest, post, press } from './fixtures'
import type { Wing } from './plan'
import { arrange, type Room } from './room'

/** The hall Nick waits in before leaving. The pegs, their numbered tickets,
 * the pigeonholes above them and the rails for the canes are all open. */
function cloakCheck(m: Workshop, occupied: boolean) {
  m.block(darkWood,[0,1.175,-.227],[2.419,2.347,.124],.008)
  for (let i = -3; i <= 3; i++) {
    const x = .338*i
    panel(m,walnut,rosewood,[x,1.124,-.158],.252,1.412,.027,brass)
    m.block(mahogany,[x+.161,2.146,0],[.023,.324,.481],.004)
    m.tube(brass,[[x,1.648,-.181],[x,1.623,-.052],[x,1.742,.051],[x,1.778,.159]],.017,9,16)
    m.bead(gilt,[x,1.778,.159],.028,10)
    m.block(ivory,[x,1.871,-.121],[.121,.066,.023])
    for (let j = 0; j < Math.abs(i)+1; j++)
      m.block(ebony,[x-.018+j*.014,1.867,-.106],[.006,.029,.012])
    if (occupied && i%2) hat(m,[x,2.008,0],false)
    if (!occupied || i%3 === 2 || !i) continue
    const cloth = velvet([0xe2bc96,0x33445d,0x441c23,0xc29569][(i+4)%4])
    for (const k of signs) m.patch(cloth,32,18,(u,v) => {
      const wave = Math.sin(24*u+v*2)
      return [x+.284*(u-.5)*(1-.56*v**3),.611+1.128*v+.027*wave*(1-v),.133+.038*wave+k*.008,
        .85+.124*wave,u,2*v]
    },false,k<0)
    for (let j = 0; j < 13; j++) m.rod(gilt,[x-.121+j*.02,.614,.14],[x-.121+j*.02,.544,.142],.003)
  }
  for (const k of signs) {
    m.block(walnut,[k*1.217,1.147,0],[.081,2.294,.571],.012)
    m.block(walnut,[k*.586,2.332,0],[1.306,.162,.671],.022)
    m.rod(brass,[k*1.149,.059,.218],[k*1.149,.437,.218],.019)
    for (const y of [.111,.418]) m.rod(brass,[k*1.149,y,-.218],[k*1.149,y,.218],.019)
  }
  for (const y of [.071,1.974]) {
    m.block(rosewood,[0,y+.004,0],[2.371,.058,.573],.008)
    m.block(gilt,[0,y,.286],[2.306,.016,.005])
  }
  m.rod(brass,[-1.149,.418,.218],[1.149,.418,.218],.016)
  if (occupied) for (const k of signs) shoes(m,[k*.46,.111,.009],false)
}

function cloakroom(r: Room) {
  const { s } = r
  const party = s.id === 'singing' || s.id === 'library'
  const mourning = s.id === 'father' || s.id === 'calls' || s.id === 'schedule'
  r.item('Numbered pegs and cloak tickets',r.a-.678,-.296,2.568,.761,-half,m=>cloakCheck(m,party))
  r.item('Hat check counter',1.616,-.265,2.247,.897,-half,m=>{
    commode(m,2.166)
    if (party) {
      hat(m,[-.624,.875,-.051])
      hat(m,[.653,.875,.066],true)
      for (let i=-1; i<=2; i++) envelope(m,[.017,.876+.007*i,.013],.127*i)
    } else {
      book(m,[-.382,.875,-.047],print.lectures,-.331)
      if (mourning) for (let j=0;j<4;j++) paper(m,[.241,.879+.004*j,.069],print.letter,.072*j)
      else ashtray(m,[.422,.875,.037])
    }
  })
  r.item('Valet’s traveling trunk',-2.539,-r.d+.88,1.279,.866,.107,openTrunk)
  if (s.id === 'riders') {
    r.item('Groom’s riding coat',-2.956,-.089,.856,.739,half,valet)
    r.item('Polished leather boots',-2.218,-.109,.491,.519,.118,m=>shoes(m,[0,0,0],true))
  } else if (mourning) {
    r.item('Quiet corner for callers',-1.874,-.391,.984,.986,.262,forgotten)
    r.item('Black-edged cards',-3.041,-.248,.807,.537,.309,m=>rack(m,[print.letter,print.tribune,print.post]))
  } else r.item('Bentwood hat tree',-2.634,-.492,.914,.964,.106,m=>bentwoodRack(m,velvet(0x403538)))
  r.wall('Hall regulator',1.537,m=>dial(m,[0,1.821,.032],.214,party ? 2 : 4,party ? 11 : 27))
  if (party) r.person('guest','Hat-check attendant','#3d3343',2.617,-.346,[1.479,-.292],alternate(1.247,'listen','talk'))
}

function restoration(r: Room, dust: boolean) {
  const { s } = r
  r.carpet(5.763,3.468,-.121,.011)
  settee(r,s.id === 'gallery' ? '#d1898f' : '#7e5751')
  coffee(r,1.631,-.237)
  if (dust) {
    r.item('Sheeted chair',-1.412,-.151,.978,.98,.479,forgotten)
    r.item('Dust covers and rolled rugs',-2.546,-1.681,1.36,1.037,.078,pieces)
  } else {
    r.armchair(-1.388,-1.116,.989,'#7b6655')
    r.armchair(-1.278,1.069,1.924,'#88563c')
    r.item('Peonies on a turned stand',-2.416,.161,.803,.781,.011,pedestalFlowers)
  }
  r.item('Silver-edged cigarette case',.328,-r.d+.715,.768,.724,.284,humidor)
  r.wall('Restoration mirror',0,m=>mirror(m,[0,2.097,0],1.748,1.264))
  if (s.id === 'riders') r.person('guest','The footman','#3f4439',.521,.586,[1.63,-.213],alternate(2,'listen','idle'))
}

function music(r: Room, dust: boolean) {
  r.carpet(4.01,2.52,-.144,.208)
  const piano = r.model('Rosewood grand',1.837,-.211,1.613,2.144,-half,F.piano())
  r.chair(.402,-.231,half)
  craft(piano,'An open score',m=>{
    for (const k of signs) m.at([k*.11,.946,.675],[-.241,.059*k,0],() => {
      m.block(ivory,[0,.149,0],[.226,.292,.006])
      m.patch(papers,8,7,(u,v)=>[(u-.5)*.213,.011+v*.267,.004+.006*Math.sin(pi*u),1,...atlas(print.music,u,v)])
    })
  })
  r.item('Carved gilt harp',-2.274,-.971,1.372,.814,.347,harp)
  r.item('Loose scores',-1.724,.134,.738,.684,.163,score)
  if (dust) {
    r.item('Chintz under dust cloths',-2.408,1.626,.969,1.04,.433,forgotten)
    r.item('Abandoned portfolio',r.a-.768,1.426,1.301,.976,-half,pieces)
  } else {
    r.armchair(-2.323,1.68,2.165,'#54665a')
    r.item('Flowers after the recital',r.a-.698,1.393,.776,.791,-.139,pedestalFlowers)
    const side = r.model('Gramophone table',r.a-.792,-1.498,.727,.689,-half,F.table('side'))
    put(side,F.gramophone(),0,.721,0)
  }
  r.wall('Music room · silk shaded pull switch',-.076,m=>{
    m.block(rosewood,[0,1.319,0],[.183,.265,.047],.011)
    m.at([0,1.319,.034],front,()=>m.turn(brass,[0,0,0],[[0,.077],[.029,.064],[.041,.038]],21))
    m.tube(bronze,[[0,1.306,.074],[0,1.282,.099],[0,.837,.103]],.003,6)
    m.bead(ivory,[0,.816,.103],[.022,.041,.022])
  })
}

function drinks(r: Room) {
  const { s } = r
  const [x,z] = r.at(1.721,-.011)
  const counter = bar(s.fixed,x,z,-r.side*half)
  counter.name = 'A crowded bar with fresh orange peel'
  s.block(x,z,1.225,3.941)
  for (const k of signs) r.item('Champagne cupboard',r.a-.592,k*1.057,1.966,.755,-half,m=>press(m,'spirits'))
  r.item('Soda siphons',-1.983,-r.d+.771,.663,.667,.072,seltzer)
  r.item('Cedar humidor',-2.257,1.948,.67,.708,-.613,humidor)
  r.person('guest','A barman','#eeead6',2.65,-.268,-half,alternate(4.53+5.7))
  r.person('guest','A guest ordering a highball','#66544b',.676,-.877,[2.653,-.321],alternate(4.53))
  r.person('lady','A guest in malachite silk','#398075',-.211,-.15,[.537,-.848],'drink')
  r.person('guest','A guest from the city','#38313e',.679,1.114,[-.518,1.273],alternate(2.86,'listen','talk'))
  r.person('lady','A visitor from East Egg','#bd836e',-.586,1.271,[.711,1.11],alternate(2.86))
  if (s.id === 'library') {
    r.person('guest','A late arrival','#545966',-2.073,-.353,[-2.447,.522],'drink')
    r.person('lady','A guest in a black cloche','#ba9c5d',-2.362,.677,[-2.11,-.379],alternate(.752),{hat:'cloche'})
    r.person('guest','A man in evening dress','#26212e',-.699,-1.671,[.644,-1.002],'listen')
  }
}

/** A rack of cues just beyond the short cushion. Give each ferrule, tip,
 * grip and its own turned collar a different finish. */
function cueRack(m: Workshop) {
  m.block(mahogany,[0,.046,0],[1.471,.092,.339],.016)
  for (const k of signs) m.block(rosewood,[k*.678,.813,-.116],[.073,1.612,.082],.008)
  for (const y of [.167,1.193,1.54]) m.block(walnut,[0,y,-.097],[1.436,.103,.081],.008)
  for (let j=-3; j<=3; j++) {
    const x = j*.171, h = 1.32+.033*(j+3)
    m.turn(satinwood,[x,.093,.017],[[0,.022],[.086,.029],[.478,.022],[h,.009]],14)
    m.turn(j%2 ? walnut : ebony,[x,.093,.017],[[.01,.026],[.033,.031],[.39,.026],[.47,.024]],12,1,false)
    for (const y of [.166,.173,.434]) m.hoop(brass,[x,y,.017],.031,.003,14)
    m.disc(ivory,[x,h+.097,.017],.009,.031,10)
    m.disc(enamel(0x446573),[x,h+.119,.017],.009,.014,10)
    m.tube(brass,[[x-.054,1.198,-.071],[x,1.205,.058],[x+.054,1.198,-.071]],.006,7,12)
  }
}

function games(r: Room, party: boolean, dust: boolean) {
  r.item('Pocket billiards',1.446,-.041,2.271,1.416,half,billiards)
  r.item('Seven cues in a walnut stand',r.a-.427,-.378,1.54,.391,-half,cueRack)
  r.item('Card table',-2.089,-.682,.986,.857,0,party ? bridge : mahjong)
  for (const k of signs) {
    const u = -2.089+k*.82
    r.chair(u,-.682,-k*half)
    if (party) r.person(k<0?'guest':'lady',k<0?'A card player':'The dealer',k<0?'#443834':'#486382',
      u,-.682,-k*half,seated(k<0 ? 6.68 : .117))
  }
  if (party) {
    r.chair(-2.089,-1.486,0)
    r.person('guest','A bridge partner','#63575b',-2.089,-1.486,0,'sit')
    r.person('guest','A billiards player','#7e6c5e',2.751,.411,[1.379,-.162],'drink')
  }
  if (dust) r.item('Crated pictures',2.523,1.979,1.279,.973,-.188,pieces)
  else r.item('Cards and soda water',r.a-.62,1.834,.674,.673,.054,seltzer)
  r.wall('Eight-ball score board',1.087,m=>{
    m.block(rosewood,[0,1.836,0],[1.468,.582,.066],.011)
    for (const k of signs) {
      m.rod(brass,[-.691,1.817+k*.104,.059],[.691,1.817+k*.104,.059],.008)
      for(let j=0;j<20;j++) m.bead(k===1 ? ivory : ebony,[.056*j-.593+(j>(k===1?3:7) ? .221 : 0),1.817+k*.104,.059],[.021,.061,.047])
    }
  })
}

function lastGuests(s: Stage) {
  const man: [number,number] = [-3.766,.927]
  supporting(s,'guest','A husband from East Egg','#37313c',man,[-4.67,1.501],alternate(1.76,'talk','listen'))
  supporting(s,'lady','The young actress','#dcaa81',[-4.637,1.653],man,alternate(6.84))
  supporting(s,'lady','The indignant wife','#83a5b0',[-4.718,.252],man,'listen')
  supporting(s,'guest','Gatsby’s butler','#342f32',[3.724,3.05],[3.32,2.28],alternate(2.73))
  supporting(s,'guest','A guest taking leave','#3a4349',[2.17,3.453],[3.32,2.28],alternate(5.39))
  supporting(s,'lady','A last glass of champagne','#b16973',[2.821,4.518],[2.17,3.453],'drink')
  const college: [number,number] = [-2.628,5.129]
  supporting(s,'guest','Jordan’s undergraduate','#50617b',college,[-1.532,5.67],alternate(1.15))
  supporting(s,'lady','A chorus girl in gold','#dea745',[-1.536,5.71],college,alternate(6.95))
  supporting(s,'lady','Another chorus girl','#dfa389',[-3.24,6.246],college,'drink')
}

export function stateRooms(s: Stage, west: Wing, east: Wing) {
  const party = s.id === 'singing', dusty = s.id === 'sleepless' || s.id === 'dawn'
  const hall = arrange(west.south,'The cloakroom')
  const off = arrange(west.north,s.id === 'gallery' ? 'The rose bedroom' : 'Marie Antoinette music room')
  const right = arrange(east.north,party ? 'The terrace bar' : 'Restoration salon')
  const poolroom = arrange(east.south,'The poolroom')
  cloakroom(hall)
  games(poolroom,party,dusty)
  if (party) {
    drinks(right)
    lastGuests(s)
  } else restoration(right,dusty)
  if (s.id === 'gallery') {
    sleepingRoom(off,'rose')
    off.person('guest','Klipspringer doing his exercises','#ddd8c5',-.487,.516,[1.534,-.065],(t,_line,p)=>{
      p.rotation.z=.117*Math.sin(t*1.57)
      p.rotation.x=.134+.112*Math.sin(t*1.57+.26)
      return 'kneel'
    })
  } else if (s.id === 'piano' || party) {
    conservatory(off,false)
    if (party) s.company.push(()=>dancers(s,...off.at(-1.327,.186),'#607992'))
  } else if (s.id === 'riders') {
    off.item('Spirits requested for the riders',.723,.051,2.203,.817,0,m=>drinksChest(m,true))
    off.item('Seltzer station',-1.871,1.031,.702,.711,.287,seltzer)
    off.item('Tall case of spirits',off.a-.596,.012,1.986,.826,-half,m=>press(m,'spirits'))
    off.item('Outerwear',-2.218,-off.d+.857,.811,.903,.462,m=>bentwoodRack(m,fabric(0x5e483a)))
    off.person('guest','A servant answering the bell','#343239',.318,1.003,[.713,.071],alternate(1.495,'listen','idle'))
  } else music(off,dusty)
  if (s.id === 'father') {
    floor(s,'In the hall · white laurel',-3.341,7.191,1.418,.829,pi,wreath)
    hall.person('guest','A servant on duty','#342d35',2.672,.454,[1.614,.137],'listen')
  }
  switch (s.id) {
    case 'singing': return hall.hide(2.394,hall.d-.813,-half)
    case 'gallery': return off.hide(-.136,-off.d+.873,0)
    case 'piano': return off.hide(-2.341,-off.d+.826,0)
    case 'riders': return right.hide(2.642,-right.d+.853,-half)
    case 'sleepless': return off.hide(.121,-off.d+.792,0)
    case 'dawn': return hall.hide(2.707,-hall.d+.856,0)
    case 'father': return poolroom.hide(-2.476,poolroom.d-.923,-half)
  }
}

// A vertically hung chart with a projecting wind rose, index arm and a
// rack of polished chart tubes. The map uses the room's illustrated atlas.
function chart(m: Workshop) {
  m.block(rosewood,[0,1.911,-.031],[1.791,1.292,.084],.013)
  m.patch(papers,2,2,(u,v)=>[(u-.5)*1.698,1.341+v*1.129,.017,1,...atlas(print.world,u,v)])
  for (const k of signs) m.rod(brass,[-.876,1.903+.59*k,.046],[.876,1.903+.59*k,.046],.011)
  m.at([.541,1.654,.059],front,()=>{
    for (const r of [.201,.216]) m.hoop(gilt,[0,0,0],r,.005,32)
    radial(16,(a,i)=>{
      m.at([0,.008,0],[0,a,0],()=>m.face(i%2 ? bronze : ivory,[0,0,0],[[0,0],[-.017,.067],[0,i%2 ? .131 : .19],[.016,.074]]))
    })
    m.bead(brass,[0,0,0],.013)
  })
  m.tube(brass,[[.734,2.436,.039],[.479,1.972,.077],[.316,1.441,.092]],.008)
}

function studyRoom(r: Room) {
  r.carpet(5.481,3.027)
  for (const k of signs) {
    r.shelves(r.a-.448,k*1.68)
    r.item('Rolled charts',r.a-.691,k*.524,.582,.568,-.169,m=>{
      m.turn(mahogany,[0,0,0],[[0,.211],[.051,.222],[.171,.154],[.672,.189],[.709,.219],[.731,.176]],24)
      for (let i=0;i<7;i++) {
        const a=i*.871, h=.813+i*.053
        m.at([.118*Math.sin(a),0,.118*Math.cos(a)],[.074*Math.cos(a),0,-.074*Math.sin(a)],()=>{
          m.turn(i%2 ? ivory : satinwood,[0,0,0],[[.37,.039],[h,.039],[h,.031],[h-.106,.031]],14,1,false)
          m.hoop(brass,[0,.774,0],.04,.006,14)
        })
      }
    })
  }
  r.wall('Annotated wall chart',0,chart)
  r.item('The portable observatory',1.778,-.951,1.433,1.031,.941,telescope)
  r.item('An armillary sphere',1.353,.966,1.247,1.206,-.385,armillary)
  r.item('Butterflies in a folding case',-2.202,.673,1.094,.674,.268,specimens)
  r.item('A surveyor’s maps and measuring sticks',-1.868,-r.d+.684,1.793,.817,.042,m=>{
    consoleTable(m,1.719,.761,.812)
    for (let j = 0; j < 3; j++) paper(m,[-.362,.818+j*.008,.027],print.world,.199*j,.64,.463)
    book(m,[.331,.818,.006],print.lectures,-.174)
    for (const k of signs) m.rod(satinwood,[.677,.834,.184*k],[.509,.837,.234*k],.007)
  })
}

function mourners(s: Stage, west: Room, dining: Room) {
  if (s.id === 'schedule') {
    supporting(s,'guest','The minister from Flushing','#2f2a35',west.at(-1.743,.433),0,'listen')
    west.person('guest','The butler','#28252b',2.679,.027,[1.473,-.051],alternate(2.349,'idle','listen'))
    west.person('lady','A maid waiting for the cars','#414550',-.61,1.274,[-1.842,.988],'listen',{hat:'linen'})
    dining.person('guest','A second servant','#443e3d',-2.996,1.507,[-.276,1.461],'idle')
  } else {
    supporting(s,'guest','The butler with Wolfshiem’s letter','#302f34',[-2.451,3.167],[.084,-1.816],'listen')
    dining.person('guest','A reporter with a cable form','#725e49',-2.198,1.374,[-.821,1.807],alternate(.972),{prop:'letter'})
    dining.person('guest','An official','#393f4c',-.852,1.827,[-2.192,1.39],alternate(6.419))
    dining.person('lady','A newspaper correspondent','#657372',2.721,.367,[.875,.064],alternate(3.876,'idle','talk'),{hat:'cloche'})
    west.person('guest','A photographer','#584637',.429,-1.067,[.449,.021],alternate(1.63,'listen','reach'))
  }
}

export function library(s: Stage, left: Wing, right: Wing) {
  const party = s.id === 'library'
  const west = arrange(left.north,party ? 'Bar above the terrace' : 'Archive room')
  const hall = arrange(left.south,'The waiting hall')
  const east = arrange(right.north,'The chart room')
  const cards = arrange(right.south,party ? 'Private card room' : 'The drawing room')
  studyRoom(east)
  cloakroom(hall)
  if (party) {
    drinks(west)
    games(cards,true,false)
    hall.person('lady','A guest asking for her coat','#678c94',.621,.526,[2.631,-.282],alternate(1.49),{hat:'cloche'})
    hall.person('guest','A guest looking for Gatsby','#63564c',-.319,1.376,[.676,.412],alternate(6.663))
    east.hide(-1.537,east.d-.757,half)
    return
  }
  west.item('Card index of the collection',west.a-.687,.484,2.064,1.199,-half,archive)
  west.item('Cable office · pending post',-1.619,-.469,1.984,.808,0,post)
  west.item('Portfolios put away',1.419,-.689,1.352,1.029,-.261,pieces)
  west.shelves(-2.897,-west.d+.563,0)
  west.armchair(1.639,1.509,-2.721,'#604445')
  settee(cards,'#967856')
  coffee(cards,1.536,-.168)
  cards.item('Wreath from the florist',-2.487,-cards.d+.966,1.445,.855,.14,wreath)
  cards.item('Unanswered post',-1.593,-.183,1.816,.721,-.314,m=>{
    commode(m,1.753)
    for (let i=0;i<4;i++) envelope(m,[.219,.878+i*.006,.038],.069*i)
    paper(m,[-.364,.879,-.053],print.tribune,.148)
  })
  mourners(s,hall,cards)
  if (s.id === 'calls') {
    hall.item('Press camera',.391,.058,1.108,.991,0,camera)
    cards.hide(2.712,cards.d-.837,-half)
  } else {
    hall.item('The visitor’s umbrella and travelling bag',2.731,-hall.d+.841,1.06,.684,-.239,m=>suitcase(m,[0,0,0],0,true))
    west.hide(-2.469,west.d-.878,half)
  }
}
