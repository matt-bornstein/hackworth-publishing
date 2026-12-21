import * as F from '../../furniture'
import { brass, ivory, satinwood, silver, walnut } from '../../furniture/finishes'
import { pi, signs, type Workshop } from '../../furniture/workshop'
import { fan } from '../dressing'
import { flowers, palm } from '../garden'
import { rack, songbird } from '../interiors/collections/leisure'
import { bentwoodRack, consoleTable, hatbox, pedestal } from '../interiors/collections/shop'
import { screen } from '../interiors/collections/suites'
import { fitting, vanityStool } from '../interiors/collections/wardrobe'
import { book, commode, cushions, envelope, hat, paper, spray, suitcase, trolley, umbrella } from '../interiors/curios'
import { dial, shoes } from '../interiors/heirlooms/bench'
import { cloche, dresser, urn } from '../interiors/heirlooms/pantry'
import { bottleGlass, citrus, cup, plate, setting, teaThings, tumblerGlass } from '../interiors/service'
import { craft, enamel, fabric, frame, mirror, print, velvet } from '../interiors/studio'
import { typewriter } from '../interiors/study'
import { half, put } from '../workshop'
import { basin, bath, cot, hamper, pottingStand, press, towelRail } from './fixtures'
import type { Room } from './room'

export function bathRoom(r: Room, style: 'bridal' | 'plaza' | 'flat' | 'west') {
  const bridal = style === 'bridal', marble = style === 'west'
  r.item(marble ? 'Sunken bath in a marble surround' : 'Roll-top bath and soap dish',
    1.211,.11,marble ? 2.55 : 2.247,marble ? 1.56 : 1.016,-half,m => bath(m,bridal,marble))
  r.item('Linen press',-2.472,-r.d+.583,1.941,.781,0,m => press(m,'linen'))
  r.item('Basin with separate hot and cold taps',r.a-.519,.156,.881,.723,-half,basin)
  r.item('Brass rail and striped towels',-.12,.14,1.015,.369,half,towelRail)
  r.item('Three-leaf screen',-1.631,-.24,1.711,.635,.434,m => screen(m,bridal))
  r.item('Laundry hamper',r.a-.887,-1.897,.712,.712,-.4,hamper)
  r.carpet(1.892,1.049,-.678,1.621)
  if (bridal || style === 'plaza') {
    r.item('Ice, ammonia and rosewater',-r.a+.862,-.498,.813,.632,half,m => {
      consoleTable(m,.772,.526,.801)
      for (let i = 0; i < 3; i++) {
        const x = i*.096-.324
        m.turn(enamel([0x384941,0x89863a,0xbf8347][i]),[x,.803,-.053],
          [[0,.038],[.121,.038],[.151,.017],[.182,.017]],16)
        m.disc(ivory,[x,.993,-.053],.019,.028,12)
      }
      m.turn(silver,[.14,.801,0],[[0,.108],[.018,.144],[.196,.168],[.198,.159],[.033,.133]],28)
      for (let i = 0; i < 9; i++) m.at([.14+.083*Math.sin(i*2.4),.976+.021*Math.cos(i),.083*Math.cos(i*2.4)],
        [i,.23*i,.411*i],()=>m.block(enamel(0xd9ede2),[0,0,0],[.067,.063,.071],.012))
    })
  }
}

export function sleepingRoom(r: Room, kind: 'garage' | 'summer' | 'rose' | 'town' | 'hotel') {
  const work = kind === 'garage' || kind === 'summer'
  const bright = kind === 'rose' || kind === 'hotel'
  r.carpet(4.273,3.432,-.037,.063)
  if (work) r.item('Iron bed and cotton counterpane',r.a-1.328,-.17,1.194,2.115,-half,m=>cot(m,kind === 'garage'))
  else r.model('Turned bed with an embroidered counterpane',r.a-1.568,-.021,2.122,2.344,-half,F.bed())
  for (const k of signs) {
    const z = k*(work ? 1.312 : 1.658)
    const table = r.model('Nightstand',r.a-.859,z,.688,.681,-half,F.table('side'))
    if (k === -1 && !work) {
      put(table,F.lamp(),0,.721,0)
      const [x,v] = r.at(r.a-.859,z)
      r.s.lightAt(x,1.135,v,0xffc37e,1.391,2.615)
    } else craft(table,'Bedside reading',m => {
      book(m,[-.091,.721,.037],work ? print.economics : print.peter,.2)
      tumblerGlass(m,[.15,.722,-.089])
      if (k === -1) cup(m,[.15,.723,.132],true)
    })
  }
  r.item('Washstand and shaving mirror',-2.316,-r.d+.649,1.951,.769,.047,m => {
    commode(m,1.814,bright)
    mirror(m,[0,1.659,-.279],.973,.994,bright)
    m.turn(enamel(bright ? 0xb6c7c3 : 0xe1dac2),[-.017,.879,.052],
      [[0,.157],[.026,.167],[.139,.236],[.151,.23],[.03,.154]],29)
    if (bright) spray(m,[-.57,.875,-.057],0xf5b89d,713)
    else hat(m,[-.573,.878,-.042])
    cup(m,[.344,.879,.041])
    envelope(m,[.589,.877,.109],-.254)
  })
  r.item('Cabin trunk and slippers',-2.549,r.d-.83,1.14,.893,-.114,m => {
    suitcase(m,[0,0,-.116],.034,!work)
    shoes(m,[.061,.01,.257],false)
    if (work) hat(m,[0,.267,-.084])
    else hatbox(m,[.139,.266,-.083],.217,fabric(0x759491))
  })
  if (bright) r.item('Gathered velvet stool',-2.118,-r.d+1.608,.628,.488,-.212,m=>vanityStool(m,velvet(0xd19886)))
}

export function dressingRoom(r: Room, bridal: boolean, golf = false) {
  r.carpet(4.582,2.743,.161,-.341)
  r.item('Triple glass and gold-mounted brush set',r.a-.641,.319,2.34,.789,-half,m => {
    commode(m,2.271)
    mirror(m,[0,1.616,-.291],.746,1.034)
    for (const k of signs) m.at([k*.703,1.562,-.132],[0,-k*.46,0],() => mirror(m,[0,0,0],.413,.919,false))
    for (let i = -2; i <= 2; i++) {
      const x = .173*i
      m.turn(enamel(i%2 ? 0xf2ddaf : 0x85a896),[x,.877,-.072],
        [[0,.048],[.024,.06],[.11,.061],[.134,.041],[.145,.034]],14)
      m.disc(brass,[x,1.04,-.072],.043,.038)
      m.bead(brass,[x,1.067,-.072],.021)
    }
    for (const k of signs) {
      m.bead(brass,[k*.529,.891,.167],[.138,.026,.058])
      m.rod(brass,[k*.524,.891,.161],[k*.846,.891,.189],.014,.024)
      for (let i = 0; i < 5; i++) for (let j = -4; j <= 4; j++)
        m.rod(ivory,[k*.529+i*.022,.899,.168+j*.009],[k*.529+i*.022,.939,.168+j*.009],.003)
    }
    hat(m,[.819,.877,-.014],true)
    if (!golf) spray(m,[-.836,.877,.018],0xf8d6b9,54)
  })
  r.item('Vanity stool',r.a-1.501,.401,.644,.506,-half-.244,m => vanityStool(m,r.q.silk))
  r.item('Silk and lace',-2.255,-r.d+.699,1.922,.718,0,m => press(m,'linen'))
  r.item('Cloche, shoes and a clasp purse',-2.763,-.851,.817,.767,.147,m => fitting(m,bridal))
  r.item('Hinged dressing screen',-.871,-.439,1.756,.606,-.579,m => screen(m,bridal))
  r.item('Evening wrap and gloves',1.917,-r.d+.673,.79,.797,-.211,m => bentwoodRack(m,golf ? velvet(0x3c7058) : r.q.silk))
}

export function writingRoom(r: Room, kind: 'bonds' | 'adam' | 'fay' | 'golf' | 'club') {
  const summer = kind === 'bonds', lady = kind === 'fay' || kind === 'golf'
  r.carpet(4.791,3.459,.238,-.063)
  const desk = r.model('Kneehole desk',1.411,-.161,1.797,.856,-half,F.desk())
  r.chair(.528,-.161,half)
  if (kind === 'adam' || kind === 'club') put(desk,F.telephone(),.607,.782,-.017,-.13)
  else put(desk,F.clock(),.562,.781,-.101)
  craft(desk,'Blotter and half-written letter',m=>{
    if (summer) m.at([0,.781,-.067],[0,-.049,0],()=>typewriter(m))
    else {
      m.block(enamel(0x31584e),[0,.786,0],[.598,.012,.441],.006)
      paper(m,[-.079,.794,.013],lady ? print.letter : print.bonds,.063)
      envelope(m,[.167,.794,.047],-.164)
      m.rod(brass,[.139,.799,-.144],[.171,.799,.011],.007)
    }
    for (let i = 0; i < 3; i++) book(m,[-.528,.781+.044*i,-.016],
      lady ? print.peter : i%2 ? print.economics : print.lectures,i*.131)
    if (kind === 'adam') frame(m,[-.257,1.022,-.291],.201,.262,print.cody)
  })
  for (const k of signs) r.shelves(r.a-.429,.851*k)
  r.armchair(-1.698,.364,1.832,lady ? '#ae6969' : '#5a4335')
  r.item('Newspaper rack',-2.394,-.879,.769,.511,.67,m=>rack(m,[print.post,print.tribune,print.bonds]))
  if (summer || lady) {
    r.item('Writing case and correspondence',-2.497,-r.d+.683,1.727,.714,.045,m => {
      consoleTable(m,1.691,.672,.819)
      for (let i = 0; i < 4; i++) paper(m,[.048,.82+i*.006,.073],lady ? print.letter : print.bonds,i*.227)
      if (lady) spray(m,[-.46,.819,-.036],0xf7dbba,486)
      else umbrella(m,[-.643,.155,-.227],-.16)
      hat(m,[.486,.82,.029],lady)
    })
  } else r.item('Decanters in a glazed cupboard',-2.42,-r.d+.602,1.937,.723,0,m=>press(m,'spirits'))
}

export function dinner(r: Room, meal: 'tea' | 'supper' | 'morning' | 'closed') {
  const tea = meal === 'tea', closed = meal === 'closed'
  const table = r.model('Mahogany dining table',.161,-.023,3.166,1.218,0,F.table('dining'))
  craft(table,'Cut linen and silver place settings',m=>{
    if (tea) m.at([0,.773,0],[0,0,0],()=>teaThings(m,false))
    else if (meal === 'morning') {
      m.at([0,.773,-.012],[0,0,0],()=>urn(m,0))
      citrus(m,[-.943,.773,.076])
      cloche(m,[.986,.773,-.079])
    }
    if (!closed) for (const k of signs) for (const j of signs) {
      const x = k*(tea ? 1.091 : .719), z = j*.39
      m.at([x,.773,z],[0,j>0?0:pi,0],()=>{
        if (meal === 'supper') setting(m,k*j===1 ? 'supper' : 'greens')
        else {
          cup(m,[.152,0,0],!tea)
          plate(m,[-.119,0,0],.107)
        }
      })
    }
    if (meal === 'supper') bottleGlass(m,[.353,.774,-.028],print.sauterne)
  })
  if (closed || meal === 'supper') flowers(table,0,.774,-.033,closed ? 0xe8e5d4 : 0xf3aa8e)
  for (const k of signs) {
    for (const j of signs) r.chair(.161+k*(tea ? 1.091 : .719),j*.943-.023,j>0 ? pi : 0)
    if (closed || meal === 'supper') r.chair(.161+k*1.897,-.023,-k*half)
  }
  r.item('Fitted china cupboard',r.a-.567,.013,1.854,.712,-half,dresser)
  r.item('Serving cart',-2.584,1.507,1.237,.661,.152,m=>{
    trolley(m)
    cloche(m,[-.19,.727,.021])
    for (let j = 0; j < 5; j++) plate(m,[.22,.725+j*.018,-.007],.14,j===4)
    for (const k of signs) tumblerGlass(m,[k*.076,.291,.033])
  })
}

export function conservatory(r: Room, awnings: boolean) {
  const { s } = r
  r.item('Propagating table and blood-red geraniums',.149,-r.d+.769,2.378,.811,0,m => pottingStand(m,s.light==='rain'))
  for (const k of signs) {
    const [x,z] = r.at(r.a-.812,k*1.788)
    palm(s.fixed,x,z)
    // The mature fronds bow into the room at eye height, beyond the pot.
    s.block(x-r.side*.154,z+.036,1.516,1.444)
    r.armchair(1.724,k*1.145,k > 0 ? -2.864 : -.312,k>0 ? '#49786c' : '#426f66')
  }
  const table = r.model('A table between the palms',1.332,.043,.703,.669,0,F.table('side'))
  if (awnings) {
    const [x,z] = r.at(1.332,.043)
    fan(s,x,.723,z)
  } else craft(table,'Newspaper, teacup and saucer',m => {
    paper(m,[.074,.723,-.042],print.post,-.233,.252,.322)
    cup(m,[-.148,.723,.102])
  })
  r.item('Painted wire aviary',-2.237,r.d-.747,.572,.574,.116,songbird)
  r.wall('Dial in a sunburst frame',0,m=>dial(m,[0,1.97,.018],.229,3,32))
}

export function settee(r: Room, color: string) {
  const sofa = r.model('Silk damask sofa',r.a-.811,-.068,3.17,1.147,-half,F.sofa(color))
  cushions(sofa,0xe2bb90,1)
  return sofa
}

export function coffee(r: Room, u: number, v: number) {
  const g = r.model('Low table and calling cards',u,v,1.514,.814,-half,F.table('tea'))
  craft(g,'Afternoon paper',m => {
    paper(m,[-.097,.484,.068],print.tattle,.192,.301,.376)
    cup(m,[.329,.484,.141])
    envelope(m,[.468,.484,-.16],.103)
    book(m,[-.51,.484,.013],print.lectures,-.279)
  })
}

export function foyerConsole(m: Workshop) {
  consoleTable(m,1.982,.641,.823,walnut)
  m.rod(satinwood,[-.815,.197,-.197],[.875,.197,-.197],.014)
  hat(m,[.631,.827,-.011])
  for (let i = 0; i < 4; i++) envelope(m,[-.066,.823+i*.006,.054],.117*i)
  m.at([-.524,.822,.007],[0,.161,0],()=>{
    m.turn(silver,[0,0,0],[[0,.091],[.013,.111],[.033,.095],[.154,.056],[.179,.073],[.193,.051]],24)
    m.rod(brass,[0,.159,0],[0,.269,0],.009)
    m.bead(brass,[0,.274,0],.017)
  })
}

export function pedestalFlowers(m: Workshop) {
  pedestal(m,.871,.284)
  spray(m,[0,.872,0],0xf3d4a7,139)
}
