import * as T from 'three'
import * as F from '../../furniture'
import { brass, bronze, ebony, ivory, mahogany, satinwood, walnut } from '../../furniture/finishes'
import { front, pi, radial, signs, tau, type Workshop } from '../../furniture/workshop'
import { actor, alternate, pace } from '../acting'
import { flowers } from '../garden'
import { cellarStock } from '../interiors/collections/dining'
import { rack, wireless } from '../interiors/collections/leisure'
import { bentwoodRack, consoleTable, floor, parcel, wheel } from '../interiors/collections/shop'
import { stove, treadle, vanityStool, washday } from '../interiors/collections/wardrobe'
import { book, commode, hat, suitcase } from '../interiors/curios'
import { basket, dial, shoes } from '../interiors/heirlooms/bench'
import { racquets } from '../interiors/heirlooms/games'
import { cloche, dresser, urn } from '../interiors/heirlooms/pantry'
import { icebox, range, sink } from '../interiors/kitchens'
import { cup, lemon, plate, teaThings, tumblerGlass } from '../interiors/service'
import { craft, darkWood, enamel, fabric, flat, iron, mirror, print, velvet } from '../interiors/studio'
import type { Stage } from '../stage'
import { half, put } from '../workshop'
import { coffee, conservatory, dinner, foyerConsole, settee, sleepingRoom, writingRoom } from './appointments'
import { supporting } from './company'
import { drinksChest, hamper, press, towelRail } from './fixtures'
import type { Wing } from './plan'
import { arrange, type Room } from './room'

function pantry(r: Room, cakes: boolean) {
  r.item('Marmalade, preserves and white stoneware',r.a-.584,.916,1.964,.755,-half,m=>press(m,'preserves'))
  r.item('China dresser',r.a-.532,-1.211,1.811,.711,-half,dresser)
  r.item('Ice chest',-2.317,-r.d+.814,1.173,1.117,0,icebox)
  r.item(cakes ? 'Lemon cakes from the delicatessen' : 'Cold meat under silver covers',.463,-.478,2.043,.907,0,m=>{
    consoleTable(m,1.977,.89,.863,walnut)
    m.at([0,.864,-.056],[0,0,0],()=>{
      if (cakes) teaThings(m,false)
      else {
        for (const k of signs) cloche(m,[k*.436,0,.058])
        urn(m,0)
      }
    })
    for (const k of signs) {
      lemon(m,[k*.763,.917,.226])
      for (let i = 0; i < 5; i++) plate(m,[k*.736,.151+i*.018,0],.169,false)
    }
  })
  r.item('Carriers from the grocer',-2.092,r.d-.729,1.148,.691,.095,cellarStock)
  r.wall('Service bell',-.131,m=>{
    m.at([0,2.531,.041],front,() => m.turn(brass,[0,0,0],[[0,.069],[.024,.088],[.069,.071],[.083,.044],[.087,0]],18))
    m.rod(bronze,[.136,2.524,.074],[.088,2.498,.131],.007)
    m.bead(brass,[.061,2.483,.132],.021)
  })
}

function scullery(r: Room, cottage: boolean) {
  r.item('Sink and draining board',r.a-.588,.303,2.057,.919,-half,sink)
  if (cottage) r.item('Kitchen stove and kettle',r.a-.724,-1.733,1.356,1.004,-half,range)
  else r.item('Clean tea towels',r.a-.847,-1.741,1.072,.456,-half,towelRail)
  r.item('Straight-backed dresser',-2.346,-r.d+.597,1.84,.662,0,dresser)
  r.item('Zinc tub',-1.645,-.491,1.034,.768,.23,washday)
  r.item('Folding bench',1.149,-.668,1.473,.806,0,m=>{
    consoleTable(m,1.426,.766,.789,satinwood)
    for (let i = 0; i < 4; i++) {
      const color = i%3 ? fabric(0xe3d6b9) : fabric(0x8aa698)
      m.block(color,[-.287,.824+i*.062,.016],[.601,.063,.403],.021,.026)
    }
    basket(m,[.336,.79,.024],.245,.24)
  })
  r.item('Hamper',-3.227,-.42,.741,.721,.222,hamper)
}

function lounge(r: Room, tea: boolean) {
  r.carpet(4.932,3.521,.124,-.199)
  settee(r,tea ? '#9e9677' : '#bb8a6e')
  if (tea) {
    const t = r.model('Tea table',1.644,-.093,1.543,.814,-half,F.table('tea'))
    craft(t,'Tray and tea',m=>m.at([0,.482,0],[0,0,0],()=>teaThings(m,false)))
  } else coffee(r,1.54,0)
  r.armchair(-1.73,-.117,1.206,'#89674e')
  const stand = r.model('Side table',-1.986,-1.438,.713,.692,0,F.table('side'))
  flowers(stand,0,.725,0,0xf9e5b8)
  r.item('Copies of the Post',-2.588,.907,.842,.517,.295,m=>rack(m,[print.post,print.tribune,print.tattle]))
  r.wall('A mirror above the sofa',0,m=>mirror(m,[0,1.918,0],1.487,1.107,!tea))
}

/** A two-storey nursery dollhouse with an open back, railings made
 * of separate spindles and a real stair from the hall to the landing. */
function dollhouse(m: Workshop) {
  const coral = enamel(0xb06657), wood = enamel(0xffecd1), roof = enamel(0x336054)
  consoleTable(m,1.768,.747,.528)
  const deck = .529
  for (let j = 0; j < 3; j++) {
    const y = deck+j*.419
    m.block(coral,[0,y+.012,0],[1.562,.024,.562],.006)
    if (j === 2) continue
    m.block(enamel(j ? 0xd3cc98 : 0x87a69b),[0,y+.223,-.272],[1.509,.411,.022])
    for (const k of signs) {
      for (const x of [.279,.748]) m.block(wood,[k*x,y+.223,0],[.024,.419,.539])
      m.block(coral,[k*.503,y+.225,-.229],[.264,.236,.021])
      m.block(enamel(0x99c4bc),[k*.503,y+.228,-.216],[.219,.206,.017])
      for (const n of [0,1]) m.block(wood,[k*.503,y+.228,-.202],[n ? .228 : .015,n ? .013 : .219,.007])
      m.block(satinwood,[k*.503,y+.085,.039],[.271,.108,.171],.013)
      m.block(fabric(j ? 0xe9a5a0 : 0x9b826e),[k*.503,y+.154,.04],[.274,.039,.179],.011)
    }
  }
  for (let i = 0; i < 13; i++) {
    m.block(walnut,[-.216+i*.034,deck+.041+i*.032,.059],[.044,.031,.182])
    m.rod(wood,[-.217+i*.034,deck+.051+i*.032,.158],[-.217+i*.034,deck+.166+i*.032,.158],.005)
  }
  m.rod(coral,[-.231,deck+.154,.159],[.223,deck+.58,.159],.012)
  for (const k of signs) {
    m.at([0,deck+.989,k*.157],[k*.628,0,0],()=>{
      m.block(roof,[0,0,0],[1.667,.033,.401],.009)
      for (let i = -9; i <= 9; i++) m.block(darkWood,[i*.086,.021,0],[.008,.013,.389])
      for (let i = -2; i <= 2; i++) m.block(roof,[0,.027,i*.074],[1.653,.009,.022])
    })
    m.block(coral,[k*.614,deck+1.087,-.062],[.082,.303,.111],.006)
    m.block(ivory,[k*.614,deck+1.244,-.062],[.101,.028,.131],.003)
  }
}

function nursery(r: Room) {
  r.carpet(5.446,3.282,.114,.037)
  r.item('Miniature of the red house',1.982,-.366,1.816,.794,-half,dollhouse)
  r.item('Nursery dresser',-2.427,-r.d+.577,1.94,.717,0,m=>{
    commode(m,1.814,false)
    for (let j = 0; j < 4; j++) {
      book(m,[.451,.876+j*.044,-.059],print.cassidy,.118*j)
      for (let i = 0; i < 4-j; i++) {
        const p = enamel([0xc4684b,0x3c7367,0xedc166][(j+i)%3])
        m.block(p,[-.72+i*.142+j*.072,.947+j*.14,.03],[.138,.138,.138],.006)
        m.disc(ivory,[-.717+i*.142+j*.072,1.016+j*.14,.03],.049,.003)
      }
    }
  })
  r.item('Doll’s pram',-.907,-.573,.838,.651,.25,m=>{
    basket(m,[0,.262,0],.304,.296,false)
    for (const k of signs) {
      for (const j of signs) m.at([k*.193,.138,j*.226],front,()=>{
        m.hoop(darkWood,[0,0,0],.126,.012)
        for (let i = 0; i < 10; i++) m.rod(brass,[0,0,0],[.124*Math.cos(i*pi/5),0,.124*Math.sin(i*pi/5)],.004)
        m.disc(brass,[0,0,0],.017,.043)
      })
      m.rod(brass,[.171,.164,.231*k],[.381,.717,.231*k],.012)
      m.rod(brass,[-.217,.17,.186*k],[.199,.311,.186*k],.011)
    }
    m.rod(mahogany,[.381,.717,-.248],[.381,.717,.248],.02)
    m.bead(fabric(0xe1d7b3),[0,.552,.031],[.236,.041,.191],22,11)
  })
  r.armchair(r.a-1.058,1.674,-2.541,'#99aa91')
  r.item('Nurse’s stool',-.932,.695,.628,.467,-.22,m=>vanityStool(m,fabric(0xe5c092)))
  r.wall('Nursery clock',-.762,m=>dial(m,[0,1.767,0],.204,11,37))
}

function bootRoom(r: Room, summer: boolean) {
  r.item('Switchboard bells and message tray',r.a-.598,.31,2.027,.756,-half,foyerConsole)
  r.item('Crooked handles and wet wraps',-2.961,-r.d+.837,.918,.928,.222,m=>bentwoodRack(m,fabric(0x485449)))
  r.item('Tennis racquets',-1.899,-r.d+.788,.878,.494,.179,racquets)
  r.item('Boot bench',1.159,-.253,1.778,.712,-half,m=>{
    consoleTable(m,1.739,.651,.583)
    m.block(velvet(summer ? 0xa8754b : 0x76312b),[0,.637,0],[1.673,.127,.603],.042,.083)
    for (const k of signs) shoes(m,[k*.49,.152,.027],false)
    hat(m,[-.458,.713,-.038])
  })
  r.item('Tailored riding boots',.509,-.384,.442,.391,-.226,m=>shoes(m,[0,.006,0],true))
  r.wall('Hall mirror',.102,m=>mirror(m,[0,1.769,.03],1.029,1.381))
}

function hallTelephone(s: Stage, table: T.Group) {
  // The early exchange is spoken into a fixed transmitter, with only the
  // bell-shaped earpiece lifted. One receiver serves both grip and hook.
  const stand = craft(table,'Buchanan hall · extension telephone',m=>{
    m.block(mahogany,[0,.309,0],[.204,.618,.194],.014)
    m.block(walnut,[0,.029,0],[.244,.058,.236],.008)
    for (const y of [.066,.569]) m.block(bronze,[0,y,0],[.217,.026,.206],.005)
    for (const k of signs) {
      const x = .043*k
      m.at([x,.461,.102],front,()=>m.turn(brass,[0,0,0],[[0,.039],[.018,.042],[.037,.031],[.044,.01]],21))
      m.rod(brass,[.081,.536,.018*k],[.221,.536,.018*k],.006)
      m.bead(brass,[.218,.54,.018*k],.011)
    }
    m.turn(brass,[0,.617,0],[[0,.076],[.032,.059],[.047,.024],[.119,.024],[.138,.042]],22)
    m.at([0,.746,.012],front,()=>{
      m.turn(ebony,[0,0,0],[[0,.046],[.043,.059],[.074,.031],[.153,.049],[.186,.081],
        [.201,.086],[.204,.078],[.147,.032],[.105,.017]],32)
      m.hoop(brass,[0,.201,0],.081,.004,32)
    })
  })
  stand.position.set(.282,.824,.131)
  const receiver = craft(s.live,'Black vulcanite receiver',m=>{
    m.turn(ebony,[0,0,0],[[-.102,.009],[-.086,.019],[-.019,.014],[.047,.017],[.072,.027]],20)
    m.at([0,.058,0],[0,0,-half],()=>{
      m.turn(ebony,[0,0,0],[[-.013,.022],[.012,.043],[.039,.048],[.045,.044],[.043,.031]],24)
      m.hoop(brass,[0,.031,0],.046,.003)
      radial(9,a=>m.disc(iron,[.021*Math.sin(a),.044,.021*Math.cos(a)],.003,.002,8))
    })
  })
  const line = new T.BufferGeometry()
  const points = new T.BufferAttribute(new Float32Array(33*3),3).setUsage(T.DynamicDrawUsage)
  line.setAttribute('position',points)
  const cord = new T.Line(line,new T.LineBasicMaterial({color:0x2a2115}))
  cord.frustumCulled = false
  s.live.add(cord)
  const hook = stand.localToWorld(new T.Vector3(.191,.49,0))
  const jack = stand.localToWorld(new T.Vector3(.11,.16,.045))
  s.company.push(() => {
    actor(s,'guest',-3.748,6.478,[-3.793,7.124],'phone',{
        name:'The Buchanan butler',color:'#353737',
        fit: person => {
          s.script?.details.push((_,line)=>{
            const p = receiver.position
            if (line < 3963.234) person.rightHand.getWorldPosition(p)
            else if (line>=3981&&line<4001)
              s.live.getObjectByName('Tom Buchanan')!.getObjectByName('rightHand')!.getWorldPosition(p)
            else p.copy(hook)
            for (let i=0; i<=32; i++) {
              const t = i/32, sag = 4*t*(1-t)
              points.setXYZ(i,p.x+(jack.x-p.x)*t-.103*sag,p.y-.097+(jack.y-p.y+.097)*t-.284*sag,
                p.z+(jack.z-p.z)*t-.022*sag)
            }
            points.needsUpdate = true
          })
        },
      })
  })
}

export function eastEgg(s: Stage, west: Wing, east: Wing) {
  const heat = s.id === 'lunch' || s.id === 'salon'
  const breakfast = arrange(west.north,s.id === 'lunch' ? 'Rose salon' : 'Breakfast room')
  const hall = arrange(west.south,'Riding entrance')
  const plants = arrange(east.north,'Glazed garden room')
  const playroom = arrange(east.south,'Pammy’s nursery')
  if (s.id === 'lunch') lounge(breakfast,false)
  else dinner(breakfast,s.id === 'crimson' ? 'closed' : heat ? 'morning' : 'supper')
  bootRoom(hall,heat)
  conservatory(plants,heat)
  nursery(playroom)
  const table = floor(s,'Hall telephone and visiting cards',-3.473,7.118,2.013,.689,pi,foyerConsole)
  if (s.id === 'salon') hallTelephone(s,table)
  else put(table,F.telephone(),.336,.824,.006,.223)
  if (s.id === 'salon') {
    playroom.hide(3.239,-1.786,0)
  } else if (s.id === 'lunch') {
    floor(s,'Chilled rickeys waiting to go in',3.436,7.158,2.148,.723,pi,m=>drinksChest(m,true))
    supporting(s,'guest','A footman with the cold ale','#453534',[3.021,6.394],[3.452,7.155],alternate(1.08,'reach','listen'))
    hall.person('lady','Housemaid','#565d6a',2.559,.129,[3.831,.151],alternate(3.21,'idle','reach'),{hat:'linen'})
    breakfast.hide(.214,-breakfast.d+.887,0)
  } else {
    breakfast.person('guest','The butler','#282b31',-2.719,.308,[-2.605,1.59],alternate(1.73,'listen','idle'))
    if (s.id === 'crimson') plants.hide(-2.283,-plants.d+.743,0)
    else hall.hide(2.269,hall.d-.828,-half)
  }
}

function serviceBay(s: Stage) {
  floor(s,'Service passage · leaded delivery scales',-3.411,7.423,1.974,.766,pi,m=>{
    consoleTable(m,1.913,.704,.797)
    basket(m,[-.478,.802,.019],.259,.194)
    for (let i = 0; i < 5; i++) lemon(m,[-.474+.138*Math.cos(i*1.257),.972,.016+.136*Math.sin(i*1.257)])
    m.turn(enamel(0x4b6c5b),[.354,.799,-.017],[[0,.173],[.031,.198],[.057,.173],[.231,.047],[.306,.043],[.337,.11]],25)
    m.turn(brass,[.354,1.135,-.017],[[0,.161],[.06,.211],[.067,.211],[.011,.146]],25)
    dial(m,[.351,1.022,.098],.103,9,13)
  })
}

/** Parked just inside Nick's door on the wet morning. The ribbed roller,
 * rain-darkened wooden grips and the clippings in the basket face the hall. */
function mower(m: Workshop) {
  const green = enamel(0x345b4a)
  for (const k of signs) {
    m.at([k*.319,.188,-.322],[0,k*half,0],()=>wheel(m,[0,0,0],.18,green,14))
    m.rod(green,[k*.268,.181,-.362],[k*.268,.124,.093],.019)
    m.rod(green,[k*.27,.194,-.326],[k*.054,.627,.251],.017)
    m.rod(iron,[k*.055,.599,.212],[k*.054,.963,.581],.014)
    m.rod(walnut,[k*.097,.964,.581],[k*.302,.964,.581],.026,.034,19)
    m.rod(brass,[k*.288,.964,.581],[k*.312,.964,.581],.035,.035,19)
  }
  m.rod(green,[-.303,.963,.581],[.303,.963,.581],.015)
  m.rod(bronze,[-.347,.188,-.322],[.347,.188,-.322],.028)
  m.rod(walnut,[-.273,.069,.073],[.273,.069,.073],.069,.069,21)
  for (let i=-5;i<=5;i++) m.at([i*.046,.069,.073],[0,0,half],()=>m.hoop(darkWood,[0,0,0],.07,.004))
  radial(6,a=>m.patch(green,24,4,(u,v)=>{
    const t = a + u*1.12, r = .103+.044*v
    return [.48*(u-.5),.175+r*Math.sin(t),-.321+r*Math.cos(t)]
  }))
  for (const k of signs) m.rod(green,[k*.259,.241,-.371],[k*.259,.131,-.544],.014)
  m.block(fabric(0x746b49),[0,.092,-.513],[.521,.133,.229],.018,.052)
  for (let i=0;i<91;i++) {
    const a = i*2.391
    m.rod(flat(i%2 ? 0x4e6431 : 0x77804a),[.23*Math.cos(a),.151,-.516+.079*Math.sin(a)],
      [.24*Math.cos(a+.08),.199+.034*Math.sin(a*tau),-.501+.084*Math.sin(a)],.003,.001,4)
  }
}

export function westEgg(s: Stage, west: Wing, east: Wing) {
  const kitchen = s.id === 'kitchen', eastKitchen = s.id === 'eastKitchen'
  const larder = arrange(west.north,'Butler’s pantry')
  const work = arrange(west.south,'Scullery')
  const front = arrange(east.north,eastKitchen ? 'Family dining room' : kitchen ? 'Nick’s living room' : 'Sleeping porch')
  const back = arrange(east.south,eastKitchen ? 'Laundry' : 'Nick’s writing room')
  pantry(larder,!eastKitchen)
  scullery(work,!eastKitchen && !kitchen)
  if (kitchen || eastKitchen) serviceBay(s)
  if (eastKitchen) {
    dinner(front,'closed')
    back.item('Maid’s treadle machine',1.917,-.246,1.396,.911,-half,treadle)
    back.chair(.957,-.261,half)
    back.item('Linen press',back.a-.641,.07,1.977,.726,-half,m=>press(m,'linen'))
    back.item('Laundry baskets',-2.487,-back.d+.681,.814,.728,0,hamper)
    back.item('Towels on the airer',-1.81,-.628,1.076,.421,0,towelRail)
    back.item('Starch and soap',-1.706,-back.d+.682,.393,.338,.061,m=>parcel(m,[0,0,0],.371,.156,.316))
    back.hide(2.386,back.d-.867,-half)
    return
  }
  writingRoom(back,'bonds')
  if (kitchen) {
    lounge(front,true)
    front.person('daisy','Daisy Buchanan','#fdf5e4',front.a-.744,.307,-half,'sit')
    work.hide(1.93,work.d-.841,-half)
  } else {
    sleepingRoom(front,'summer')
    if (s.id === 'preparations') {
      supporting(s,'guest','Gatsby’s groundsman','#937a4e',[-2.804,6.021],[.619,-1.1],alternate(2.18,'talk','listen'),{hat:'boater'})
      floor(s,'The groundsman’s lawn-mower',-2.167,7.048,.798,1.347,-.117,mower)
      floor(s,'Canvas tool bag and grass clippings',-3.457,7.278,1.067,.647,pi,m=>{
        suitcase(m,[0,0,0],.016,true)
        for (let i=0; i<51; i++) m.rod(flat(0x67823e),[.3*Math.cos(i*3.18),.004,.263],[.297*Math.cos(i*3.17),.034,.311],.003)
      })
      larder.hide(1.896,larder.d-.761,-half)
    } else if (s.id === 'tea') front.hide(-.076,-front.d+.831,0)
    else back.hide(2.283,back.d-.779,-half)
    if (s.id !== 'reunion') {
      const from = larder.at(.49,.63), to = larder.at(.563,2.129)
      supporting(s,'lady','Nick’s Finnish housekeeper','#576459',from,larder.at(.5,-.47),
        pace(from,to,larder.at(.52,-.43),'listen',5.34,5.3),{hat:'linen'})
    }
  }
}

export function wilsons(s: Stage, west: Wing, east: Wing) {
  const bedroom = arrange(west.north,'Upstairs bedroom')
  const kitchen = arrange(west.south,'Kitchenette')
  const mending = arrange(east.north,'Mending room')
  const stock = arrange(east.south,'Back store')
  sleepingRoom(bedroom,'garage')
  kitchen.item('Old sink',kitchen.a-.652,0,2.076,.917,-half,sink)
  kitchen.item('Preserving jars',-2.523,-kitchen.d+.573,1.951,.718,0,m=>press(m,'preserves'))
  kitchen.item('Parlor stove',kitchen.a-.433,-2.159,.742,.872,-half,stove)
  kitchen.item('A meal left cold',.891,-.02,1.917,.876,.116,m=>{
    consoleTable(m,1.884,.832,.73,satinwood)
    cup(m,[-.481,.731,.15],true)
    for (const k of signs) plate(m,[.497*k,.731,-.071],.159)
    tumblerGlass(m,[.176,.733,-.18])
  })
  kitchen.chair(1.357,.831,pi+.164)
  kitchen.chair(.328,-.873,.104)
  mending.item('Scrub tub',-1.219,.937,1.088,.811,.167,washday)
  mending.item('Folded cotton',mending.a-.633,.081,1.968,.74,-half,m=>press(m,'linen'))
  mending.item('The pressing table',1.273,.183,1.796,.731,half,m=>{
    consoleTable(m,1.743,.694,.774)
    m.block(fabric(0xd0b798),[0,.802,0],[1.701,.051,.68],.018,.069)
    for (const k of signs) {
      m.disc(mahogany,[k*.406,.884,0],.089,.113)
      m.disc(brass,[k*.406,.941,0],.093,.013)
    }
  })
  mending.item('Dry goods from the city',-1.717,-mending.d+.716,1.328,.816,-.14,m=>{
    parcel(m,[0,0,0],1.224,.43,.681)
    parcel(m,[.137,.43,.021],.833,.341,.425,fabric(0x927159),.131)
  })
  mending.item('Clothes horse',-2.866,1.531,1.03,.431,.22,towelRail)
  stock.item('Merchandise and papered boxes',stock.a-.529,-.371,1.952,.732,-half,m=>press(m,'print'))
  stock.item('Hand-me-down clothes rack',-2.948,-stock.d+.764,.917,.938,.08,m=>bentwoodRack(m,fabric(0x966441)))
  for (const k of signs) stock.item('Empty shipping crates',1.517,k*1.08,1.549,.961,k*.146,m=>{
    for (const j of signs) {
      m.block(satinwood,[j*.722,.356,0],[.047,.711,.918])
      for (let i = 0; i < 5; i++) m.block(walnut,[0,.081+i*.141,j*.436],[1.419,.11,.043])
    }
    m.block(walnut,[0,.037,0],[1.451,.069,.857])
  })
  stock.item('Travelling bag',-1.745,-.674,1.069,.749,-.151,m=>suitcase(m,[0,0,0],0))
  floor(s,'A rubbed black wireless',3.712,7.327,1.14,.674,pi,wireless)
  stock.hide(-3.143,-.068,0)
}
