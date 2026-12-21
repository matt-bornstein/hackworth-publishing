import * as F from '../../furniture'
import { brass, bronze, ebony, gilt, ivory, rosewood, satinwood, silver, walnut } from '../../furniture/finishes'
import { pi, signs, type Workshop } from '../../furniture/workshop'
import { alternate } from '../acting'
import { camera, folded } from '../interiors/bedchambers'
import { corsage, stereoscope } from '../interiors/collections/keepsakes'
import { rack, tennis } from '../interiors/collections/leisure'
import { bentwoodRack, bow, consoleTable, floor, hatbox, parcel, plaque } from '../interiors/collections/shop'
import { bellhop, harp, reflector, score } from '../interiors/collections/suites'
import { postbox } from '../interiors/collections/voyage'
import { gown, treadle, vanityStool } from '../interiors/collections/wardrobe'
import { commode, envelope, hat, paper, spray, trolley } from '../interiors/curios'
import { dial } from '../interiors/heirlooms/bench'
import { openTrunk, valet } from '../interiors/heirlooms/tailoring'
import { sink } from '../interiors/kitchens'
import { bucket, cup, plate, tumblerGlass } from '../interiors/service'
import { darkWood, enamel, fabric, frame, iron, leaf, mirror, print, velvet } from '../interiors/studio'
import { drape } from '../interiors/windows'
import type { Stage } from '../stage'
import { half, put } from '../workshop'
import { bathRoom, coffee, dinner, dressingRoom, foyerConsole, pedestalFlowers, settee, sleepingRoom, writingRoom } from './appointments'
import { supporting } from './company'
import { drinksChest, post, press } from './fixtures'
import type { Wing } from './plan'
import { arrange, type Room } from './room'

function hallStand(r: Room) {
  r.carpet(4.713,1.361,-.636,1.583)
  r.item('Correspondence for the tenants',r.a-.558,-.234,1.147,.593,-half,postbox)
  r.item('Key table and porters’ bell',-2.378,-r.d+.641,2.087,.773,0,foyerConsole)
  r.item('Stoles and walking sticks',1.998,-1.839,.84,.864,-.429,m=>bentwoodRack(m,fabric(0xa5563f)))
  r.armchair(1.783,.49,-1.359,'#75624c')
  r.item('Evening newspapers',2.604,1.731,.872,.562,.29,m=>rack(m,[print.post,print.tattle,print.tribune]))
  r.wall('Bevelled glass for the hall',.142,m=>mirror(m,[0,1.933,0],.943,.834,false))
  r.item('A tenant’s delivery',-1.887,-.559,1.261,.724,.079,m=>{
    trolley(m)
    parcel(m,[.176,.726,0],.527,.21,.349)
    tumblerGlass(m,[-.209,.723,.129])
    const tin = enamel(0xb99c5a)
    m.disc(tin,[-.264,.912,-.063],.108,.376)
    m.hoop(silver,[-.264,1.098,-.063],.106,.009)
    m.disc(ivory,[-.264,1.092,-.063],.099,.004)
    for (const k of signs) plate(m,[k*.211,.295,0],.157)
  })
}

function laundry(m: Workshop) {
  for (const j of signs) {
    m.rod(bronze,[j*1.139,0,0],[j*1.139,1.857,0],.018)
    m.turn(darkWood,[j*1.139,0,0],[[0,.152],[.037,.171],[.079,.104],[.131,.046]],18)
  }
  for (let i = 0; i < 3; i++) {
    const y = 1.825-i*.467
    m.rod(brass,[-1.127,y,0],[1.127,y,0],.005)
    for (let j = -2; j <= 2; j++) {
      const x = j*.423
      m.at([x,y-.146,0],[0,0,.053*((i+j)%3)],()=>{
        m.block(ivory,[0,0,0],[.378,.29,.005])
        leaf(m,i===1 && j===0 ? print.mother : (i+j)%2 ? print.bridge : print.sound,[0,0,.003],.348,.265)
        m.block(walnut,[0,.132,.007],[.027,.071,.027],.003)
      })
    }
  }
}

function photographer(s: Stage, west: Wing, east: Wing) {
  const studio = arrange(west.north,'Portrait studio')
  studio.item('Velvet ground and posing platform',studio.a-.849,0,3.33,1.239,-half,m => {
    m.block(rosewood,[0,.076,0],[3.251,.152,1.187],.023)
    m.block(velvet(0x524b41),[0,1.223,-.421],[3.213,2.182,.056],.008)
    for (const k of signs) {
      drape(m,velvet(0x68363f),[k*1.196,.183,-.269],2.183,.808,k,true)
      m.rod(brass,[k*1.591,.155,-.403],[k*1.591,2.439,-.403],.022)
    }
    m.rod(brass,[-1.623,2.371,-.367],[1.623,2.371,-.367],.031)
    m.at([.037,.152,.147],[0,-.16,0],()=>vanityStool(m,velvet(0x724e51)))
  })
  studio.item('Plate camera and pneumatic release',-1.866,.017,1.048,.958,half,camera)
  studio.item('Umbrella reflector',1.063,-1.554,1.121,.854,.847,reflector)
  studio.item('Painted accessory table',-1.944,-studio.d+.629,1.537,.708,0,m=>{
    consoleTable(m,1.491,.698,.827)
    hat(m,[.431,.831,.026],true)
    spray(m,[-.389,.827,-.024],0xdac79a,53)
  })
  const lab = arrange(west.south,'McKee’s print room')
  lab.item('Glass plates and wrapped enlargements',lab.a-.556,.059,1.981,.744,-half,m=>press(m,'print'))
  lab.item('Rinsing trough',-2.345,-lab.d+.643,2.064,.932,0,sink)
  lab.item('Drying contact prints',1.273,-.246,2.472,.431,-half,laundry)
  lab.item('Parcel bench',-1.928,.139,1.967,.773,.169,post)
  lab.wall('Darkroom timer',1.471,m=>dial(m,[0,1.541,.027],.21,10,34))
  lab.hide(2.726,lab.d-.867,-half)
  const lounge = arrange(east.north,'Sitter’s waiting room')
  settee(lounge,'#704f40')
  coffee(lounge,1.472,-.107)
  lounge.item('Folding stereoscope',-2.021,-.095,.788,.738,1.23,stereoscope)
  lounge.armchair(-1.419,-1.568,.467,'#947652')
  lounge.wall('The bridge, three proof sizes',0,m=>{
    for (let i = -1; i <= 1; i++) frame(m,[i*.944,1.81,.014],.681,.438,print.bridge)
  })
  hallStand(arrange(east.south,'Shared landing'))
  floor(s,'Brown paper folders for the studio',3.419,7.337,1.923,.84,pi,post)
}

function tournament(m: Workshop) {
  commode(m,2.376)
  for (let i = -2; i <= 2; i++) {
    const h = 1.478 - .097*Math.abs(i)
    const p = i%2 ? silver : gilt
    const x = .457*i
    m.turn(ebony,[x,.876,0],[[0,.124],[.021,.146],[.043,.128],[.096,.121],[.112,.131]],21)
    m.rod(p,[x,.97,0],[x,h-.206,0],.026)
    m.turn(p,[x,h,0],[[-.219,.031],[-.191,.091],[-.143,.128],[-.039,.149],[0,.171],[.014,.164],[0,.152],[-.179,.073]],24)
    for (const k of signs) m.tube(p,[[x+k*.131,h-.131,0],[x+k*.191,h-.103,0],
      [x+k*.183,h-.012,0],[x+k*.157,h-.017,0]],.012,7,16)
    m.block(brass,[x,.942,.121],[.111,.057,.009],.004)
  }
}

function golfRoom(r: Room) {
  r.item('Silver cups and gilt salvers',r.a-.594,.24,2.491,.731,-half,tournament)
  r.item('Putting strip and practice balls',.324,-.327,3.614,.954,-.062,m=>{
    m.block(fabric(0x4d6549),[0,.007,0],[3.589,.014,.881],.004)
    m.disc(ebony,[1.425,.012,0],.079,.009,28)
    m.hoop(brass,[1.425,.017,0],.076,.006,28)
    for (const k of signs) {
      m.rod(ivory,[-1.776,.018,k*.387],[1.776,.018,k*.387],.003)
      m.rod(satinwood,[-1.459,.027,k*.277],[-.539,.027,k*.207],.012,.006)
      m.block(iron,[-.513,.031,k*.207],[.046,.042,.106],.006)
    }
    for (let i = 0; i < 5; i++) m.bead(ivory,[-1.366+i*.179,.04,.036*Math.sin(i*2.71)],.023)
  })
  r.item('Tennis bag and rackets',-2.601,r.d-.766,.864,.587,.316,tennis)
  r.armchair(-2.015,-1.791,.48,'#6d6646')
  r.wall('Club certificate',-.238,m=>frame(m,[0,2.146,0],1.085,.611,print.certificate))
}

export function city(s: Stage, west: Wing, east: Wing) {
  if (s.id === 'mckee') return photographer(s,west,east)
  if (s.id === 'jordan') {
    golfRoom(arrange(west.north,'The trophy room'))
    dressingRoom(arrange(west.south,'Golf wardrobe'),false,true)
    const bed = arrange(east.north,'Jordan’s bedroom')
    sleepingRoom(bed,'town')
    bed.hide(.043,-bed.d+.794,0)
    writingRoom(arrange(east.south,'Secretarial desk and tournament files'),'golf')
    const g = floor(s,'Telephone where Jordan left her gloves',-3.511,7.361,2.061,.78,pi,foyerConsole)
    put(g,F.telephone(),.334,.831,.061)
    return
  }
  dinner(arrange(west.north,'The small dining room'),'tea')
  const bath = arrange(west.south,'The bathroom on the top floor')
  bathRoom(bath,'flat')
  bath.hide(2.599,bath.d-1.156,-half)
  sleepingRoom(arrange(east.north,'Myrtle’s bedroom'),'town')
  const hall = arrange(east.south,'The landing on 158th Street')
  hallStand(hall)
  // The operator who fetched the dog’s milk remains on the service landing.
  hall.person('guest','The elevator boy','#713f45',-1.674,.158,[-1.946,-.593],alternate(2.41,'listen','idle'),{hat:'page'})
  const phone = floor(s,'Myrtle’s telephone',3.27,7.369,1.322,.701,pi,m=>{
    consoleTable(m,1.282,.684,.748)
    paper(m,[-.314,.749,.013],print.tattle,.091,.241,.331)
  })
  put(phone,F.telephone(),.219,.75,.009)
}

function trousseau(m: Workshop) {
  const ribbons = [velvet(0xcc8469),velvet(0x876f85),fabric(0xffe6b4)]
  consoleTable(m,2.286,.843,.818)
  for (let i = -2; i <= 2; i++) {
    const x = .446*i
    const c = ribbons[(i+3)%3]
    for (let j = 0; j < 1+(i+2)%3; j++) {
      const h = .82+j*.241
      parcel(m,[x,h,.027],.407,.229,.418,j%2 ? ivory : c,.061*j)
      bow(m,[x,h+.231,.031],.092,c)
    }
    envelope(m,[x,.819,.303],i*.117)
  }
}

export function louisville(s: Stage, west: Wing, east: Wing) {
  const bridal = s.id === 'bridal'
  const day = arrange(west.north,bridal ? 'Bridesmaids’ breakfast' : 'Daisy Fay’s morning room')
  if (bridal) dinner(day,'morning')
  else writingRoom(day,'fay')
  const bath = arrange(west.south,'The cold bath')
  bathRoom(bath,bridal ? 'bridal' : 'flat')
  const front = arrange(east.north,bridal ? 'Wedding presents' : 'Louisville music room')
  front.carpet(4.721,3.277,.261,-.051)
  if (bridal) {
    front.item('Wedding parcels and calling cards',.823,-.264,2.381,.916,-.118,trousseau)
    front.item('The flower girl’s basket',-.817,-1.563,.764,.793,.106,m=>corsage(m,true))
    front.item('Gowns on the dress form',front.a-.971,-.77,1.086,1.291,-half,m=>gown(m,true))
    front.item('A nest of bandboxes',1.621,1.619,.981,.741,.261,m=>{
      for (let i = 0; i < 3; i++) hatbox(m,[-.091,.262*i,0],.304,fabric([0xe8b5ac,0xe7d9b8,0xc48573][i]))
    })
    front.hide(-2.989,-.458,0)
    bath.person('lady','Mrs. Fay’s maid','#647982',1.834,1.769,[1.205,.468],alternate(2.244,'talk','listen'),{hat:'linen'})
  } else {
    front.model('Baby grand',1.673,0,1.642,2.118,-half,F.piano())
    front.chair(.213,-.004,half)
    front.item('Evening sheet music',-.683,-1.716,.796,.692,.147,score)
    front.armchair(-1.874,.988,1.836,'#92665c')
    front.item('Taffeta wrap',-2.667,-1.533,.913,.943,.417,m=>bentwoodRack(m,velvet(0xc2827c)))
    front.item('Fading orchids',front.a-.711,1.954,.791,.74,-.428,pedestalFlowers)
    front.hide(3.644,-1.594,0)
  }
  front.item('An illustrated weekly',-2.578,1.994,.759,.51,.177,m=>rack(m,[print.post,print.tattle,print.music]))
  front.wall('Watercolour of a river',0,m=>frame(m,[0,1.931,0],1.294,.867,print.sound,true))
  dressingRoom(arrange(east.south,bridal ? 'Trousseau fitting room' : 'Winter wardrobe'),bridal)
  floor(s,bridal ? 'Bridesmaids’ posies' : 'Frosted flowers',-3.627,7.292,1.996,.723,pi,m=>{
    consoleTable(m,1.93,.654,.843)
    for (const k of signs) spray(m,[k*.591,.843,0],bridal ? 0xffead6 : 0xb07168,7+k*2)
    paper(m,[.011,.846,.058],print.letter,.226)
  })
}

/** A separate workroom contains the less theatrical end of the shirts
 * story: pattern cards, starched collars and a partly finished alteration. */
export function shirts(s: Stage, west: Wing, east: Wing) {
  const study = arrange(west.north,'The Adam study')
  writingRoom(study,'adam')
  study.item('Three glasses of Chartreuse',1.781,-2.182,1.41,.774,-.166,m=>{
    consoleTable(m,1.329,.73,.726)
    m.turn(enamel(0x47613b),[-.437,.726,-.132],[[0,.054],[.171,.063],[.228,.022],[.301,.021]],24)
    m.block(ivory,[-.437,.847,-.072],[.081,.093,.006])
    for (let j = 0; j < 3; j++) {
      const x = j*.194-.069
      m.turn(silver,[x,.726,.064],[[0,.043],[.008,.041],[.018,.006],[.08,.006],[.093,.029],[.153,.051]],21)
      m.disc(enamel(0x899343),[x,.876,.064],.046,.006,22)
    }
  })
  bathRoom(arrange(west.south,'The marble bathroom'),'west')
  const tailor = arrange(east.north,'Linen room')
  tailor.item('The European consignment',1.182,-.098,2.321,.891,half,m=>{
    consoleTable(m,2.28,.871,.864)
    for (let i = 0; i < 5; i++) for (let j = 0; j <= (i+2)%4; j++) {
      m.at([.417*(i-2),.891+.045*j,.021],[0,.031*j,0],()=>folded(m,5*j+i,j===(i+2)%4))
    }
  })
  tailor.item('Starched collars',-2.151,-tailor.d+.886,1.213,.911,.139,openTrunk)
  tailor.item('The tailor’s white thread',tailor.a-.651,-.911,1.39,.931,-half,treadle)
  tailor.chair(tailor.a-1.483,-.909,half)
  tailor.item('An evening coat',tailor.a-.889,1.304,.791,.791,-.946,valet)
  tailor.hide(-2.187,.951,half)
  const lounge = arrange(east.south,'Lavender sitting room')
  settee(lounge,'#968196')
  coffee(lounge,1.841,-.012)
  lounge.item('A harp and gilt floral foot',-2.083,-lounge.d+.784,1.343,.794,.253,harp)
  lounge.item('The music stand',-2.499,-.337,.831,.739,.037,score)
  lounge.wall('Yachting on the Sound',0,m=>frame(m,[0,1.896,0],1.411,.893,print.sound,true))
  lounge.person('guest','Ewing Klipspringer','#d4c7a7',-.721,.532,[-3.771,1.184],'listen')
  floor(s,'Suit hangers and spare collars',3.468,7.362,1.282,.884,pi,openTrunk)
}

export function plaza(s: Stage, west: Wing, east: Wing) {
  dinner(arrange(west.north,'Private dining room'),'closed')
  const service = arrange(west.south,'Suite pantry')
  service.item('Bottled spirits and cut glass',service.a-.611,.437,1.948,.817,-half,m=>press(m,'spirits'))
  service.item('A spare ice bucket',-2.413,-service.d+.671,1.277,.731,.118,m=>{
    trolley(m)
    bucket(m,[.104,.734,.012])
    cup(m,[-.226,.724,-.067])
  })
  service.item('Juleps and crushed mint',1.512,.137,2.186,.753,-half,m=>drinksChest(m,true))
  service.item('The hotel trunks',-1.341,-.519,1.216,.775,.187,bellhop)
  service.wall('Hotel service clock',-1.52,m=>dial(m,[0,1.845,.021],.237,4,11))
  supporting(s,'guest','The waiter with ice and mint','#e9e1cb',service.at(.687,1.482),service.at(1.547,.264),'idle')
  sleepingRoom(arrange(east.north,'Bedroom overlooking the park'),'hotel')
  const bath = arrange(east.south,'Hotel bath')
  bathRoom(bath,'plaza')
  bath.hide(2.635,-1.83,0)
  const desk = floor(s,'Telephone alcove · fallen directory',-3.776,7.344,1.955,.744,pi,m=>{
    consoleTable(m,1.906,.705,.816)
    m.block(darkWood,[.643,1.032,-.181],[.223,.429,.038],.011)
    m.rod(brass,[.647,1.177,-.18],[.647,1.188,-.08],.006)
  })
  floor(s,'Fallen directory',-2.465,6.974,.367,.348,-.217,m=>{
    m.block(ivory,[0,.026,0],[.276,.049,.325],.004)
    m.block(fabric(0xa88041),[0,.051,0],[.28,.005,.328],.002)
    for (let j = 0; j < 5; j++) m.block(iron,[0,.054,-.119+j*.011],[.18-j*.027,.001,.004])
  })
  put(desk,F.telephone(),-.49,.817,-.056)
  plaque(desk,'THE  PLAZA',.378,[0,.752,.361])
}
