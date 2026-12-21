import { brass, bronze, gilt, ivory, lit, paint, tone } from '../../furniture/finishes'
import { front, oval, pi, ring, signs, type Workshop } from '../../furniture/workshop'
import { levels } from '../botany/growth'
import { hedge, tree } from '../garden'
import { castings, type Mount } from '../interiors/relief'
import type { Scheme } from '../interiors/schemes'
import { brocade, craft, darkWood, flat, iron, moulding } from '../interiors/studio'
import { blind, drape, leaded, pane, sash, swag } from '../interiors/windows'
import type { Stage } from '../stage'
import { box, group, half, plane, random, surface } from '../workshop'
import { lining } from './joinery'
import { crossband, rear, reveal, type Bay } from './plan'

/** The sash sits in a cut-out in the masonry, with a separate pane behind
 * each leaf. The transom above it is a ventilator on two brass quadrants. */
export function windows(b: Bay, courtyard: boolean) {
  const { s, q, width } = b
  const w = courtyard ? 2.56 : 2.074
  const bottom = q.style === 'cellar' ? 1.774 : q.plain ? 1.083 : .732
  const top = Math.min(3.466, q.height-.511)
  const fan = top-bottom > 1.86 ? .384 : 0
  const h = top-bottom-fan
  const sashes = courtyard ? [0] : [-width*.227, width*.227]
  const g = group(s.fixed,b.x,0,courtyard ? rear : -crossband,courtyard ? pi : 0)
  const bay = (x: number, w: number, low: number, high: number) =>
    box(g,q.wall,w,high-low,reveal,x,(low+high)/2,-reveal/2)
  let last = -width/2
  const pier = (end: number) => {
    const x = (last+end)/2
    bay(x,end-last,0,q.height)
    lining(group(g,x),q,end-last)
  }
  const lights: Mount[] = []
  for (const x of sashes) {
    pier(x-w/2)
    last = x+w/2
    bay(x,w,0,bottom)
    bay(x,w,top,q.height)
    lights.push({ at: [x,bottom,-.064] })
    if (fan) plane(g,leaded(),w,fan,x,top-fan/2,-.068)
    const glass = plane(g,pane(s.light === 'rain'),w,h,x,bottom+h/2,-.082)
    if (s.light === 'rain') {
      const uv = (glass.geometry = glass.geometry.clone()).getAttribute('uv')
      for (let i = 0; i < uv.count; i++) uv.setXY(i,uv.getX(i)*w,uv.getY(i)*h)
    }
  }
  pier(width/2)
  const [close, distant] = levels(g,0,0,11.84)
  for (const [i, tier] of [close,distant].entries()) {
    castings(tier,'Glazed casement leaves',lights,m => {
      for (const k of signs) m.at([k*w/4,0,0],[0,0,0],() => {
        if (i === 0) sash(m,q,w/2,.069,h,k)
        else {
          m.block(q.trim,[0,h/2,.016],[.029,h,.059])
          for (const j of signs) m.block(q.trim,[j*(w/4-.032),h/2,0],[.064,h,.087])
          const count = h < 1 ? 1 : h < 2.45 ? 3 : 5
          for (let t = 0; t <= count; t++) m.block(q.trim,[0,h*t/count,.006],[w/2,.051,.069])
        }
      })
    })
  }
  castings(g,'Lined window reveals and roller blinds',lights,m => {
    const corniceY = h+fan+.073
    m.block(q.trim,[0,-.049,.048],[w+.398,.106,.382],.014)
    m.block(q.trim,[0,-.147,.109],[w+.238,.087,.184],.012)
    m.block(q.trim,[0,corniceY,.038],[w+.4,.154,.289],.016)
    m.block(q.panel,[0,-bottom/2,.098],[w-.058,bottom-.28,.065])
    for (const k of signs) {
      m.block(q.trim,[k*(w/2+.049),(h+fan)/2,.039],[.129,h+fan,.254],.009)
      m.rod(q.metal,[k*(w/2+.092),0,.174],[k*(w/2+.092),h+fan,.174],.009)
      moulding(m,q.trim,[k*(w/4-.037),-bottom/2-.035,.129],w/2-.191,bottom-.47,.032,true)
      if (!fan) continue
      m.at([k*w*.456,h+.063,.054],front,()=>m.outline(brass,[0,0,0],oval(.068,.168,.029),.012))
      m.rod(bronze,[k*w*.456,h-.063,.056],[k*w*.456,h+.192,.088],.011)
    }
    if (fan) {
      m.block(q.trim,[0,h,.019],[w,.079,.185],.009)
      for (let j = -2; j <= 2; j++) m.at([j*w/5,h+fan/2,.003],front,() => {
        m.outline(q.metal,[0,0,0],ring(w/10,4,fan/2),.014)
        m.hoop(q.trim,[0,.005,0],fan*.214,.022)
        m.disc(gilt,[0,.003,0],.027,.019,12)
      })
    }
    const utility = q.style === 'office' || q.style === 'cellar' || q.style === 'worn' || q.style === 'kitchen'
    if (utility) blind(m,q.style === 'kitchen' ? ivory : q.trim,w,0,h,courtyard ? .28 : .39)
    else {
      m.rod(q.metal,[-w/2-.334,corniceY,.23],[w/2+.334,corniceY,.23],.022)
      if (q.gilded || q.dark) swag(m,q.silk,[0,corniceY-.016,.268],w+.133,.293,q.gilded)
      for (const k of signs) {
        m.bead(q.metal,[k*(w/2+.334),corniceY,.23],[.082,.048,.048])
        drape(m,q.plain ? brocade : q.silk,[k*(w/2+.016),-.082,.238],corniceY+.06,.481,k,true)
      }
    }
  })
}

function flatFront(m: Workshop, night: boolean) {
  const stone = flat(0xceb594)
  const ironGlaze = paint('metal',0x526166)
  m.block(iron,[0,0,.071],[1.304,2.127,.118])
  for (const x of signs) for (const y of signs) {
    m.block(night ? lit : ironGlaze,[x*.298,y*.497,.133],[.552,.922,.027])
    m.block(iron,[x*.298,y*.497,.146],[.021,.971,.031])
    m.block(iron,[x*.298,y*.497,.146],[.584,.022,.031])
  }
  for (const k of signs) {
    m.block(stone,[0,k*1.146,.163],[1.607,.178,.49],.026)
    m.block(stone,[k*.709,0,.076],[.129,2.113,.207])
    m.block(darkWood,[k*.621,0,.156],[.076,2.104,.087])
  }
  m.block(stone,[0,1.241,.117],[.179,.357,.341],.019)
}

// Windows behind the observer need their own middle distance. These are
// service courts seen OVER the alley, not the park or Sound across the room.
function tenements(s: Stage, q: Scheme) {
  const rng = random(128)
  const g = group(s.fixed,0,-7.22,rear,pi)
  const park = q.style === 'hotel' || q.style === 'palms'
  plane(g,surface(q.style === 'worn' ? 'ashes' : 'street'),142,90,0,0,-42,true)
  const dark: Mount[] = [], light: Mount[] = []
  for (let block = -2; block <= 2; block++) {
    const x = block*15.8, z = -13.8 - rng()*7
    const rows = q.style === 'worn' ? 2 : park ? 7 : 4+Math.round(3*rng())
    const mass = group(g,x,0,z)
    box(mass,surface(park ? 'stone' : 'brick',park ? 0xf8e4cf : 0xb88867),15.671,rows*3.11,9,0,rows*1.555,-4.5)
    craft(mass,'Roof cornices and clothes galleries',m => {
      for (let j = 0; j < rows; j++) {
        const y = j*3.11
        m.block(flat(0xb2a189),[0,y+.083,.106],[15.81,.167,.234])
        for (let i = -3; i <= 3; i++) {
          const mount: Mount = {at:[x+i*2.109,y+1.618,z]}
          ;(s.late && rng() < .34 ? light : dark).push(mount)
        }
        if (!j || park) continue
        for (const k of signs) m.block(iron,[0,y+.631+k*.379,1.317],[6.75,.052,.057])
        m.block(iron,[0,y+.232,.72],[6.776,.127,1.271])
        for (let i = -18; i <= 18; i++) m.rod(iron,[i*.184,y+.268,1.317],[i*.184,y+1.009,1.317],.016)
        for (const k of signs) {
          m.rod(iron,[k*3.32,y+1.01,.017],[k*3.32,y+1.01,1.32],.031)
          m.rod(iron,[k*3.077,y+.176,1.29],[k*3.077,y-.639,.018],.061)
        }
      }
      const roof = rows*3.11
      for (let i = 0; i < 4; i++)
        m.block(flat(0xb5997d),[0,roof+i*.14-.18,.046],[15.78+i*.052,.15,.31+i*.162])
      for (const k of signs) {
        m.block(darkWood,[k*5,roof+1,-3.1],[.816,2,.758])
        m.block(iron,[k*5,roof+2,-3.1],[1,.21,.881])
      }
    })
  }
  castings(g,'Light well · paired six-over-sixes',dark,m => flatFront(m,false))
  castings(g,'Light well · illuminated flats',light,m => flatFront(m,true))
  if (q.style === 'worn') {
    craft(g,'Boiler house · stack rings and smoke flues',m => {
      for (const k of signs) {
        const h = k < 0 ? 14 : 18
        m.turn(tone(roseBrick,.86),[k*8,0,-20],[[0,1.1],[h,.519]],20)
        for (let j = 0; j < 9; j++) m.hoop(iron,[k*8,h*j/9,-20],1.137-.581*j/9,.051)
      }
    })
  }
}

const roseBrick = flat(0x936454)

export function courtyard(s: Stage, q: Scheme) {
  // A continuous apron under the extended windows on all three elevations.
  const city = q.city
  const boards = q.plain ? 'weathered' : 'pavers'
  for (const k of signs) {
    box(s.fixed,surface(city ? 'stone' : boards,0xcab197),35,.166,1.45,0,-.134,
      k > 0 ? rear+.705 : -crossband-.705)
  }
  if (city) return tenements(s,q)
  const upstairs = s.id === 'shirts'
  const g = group(s.fixed,0,upstairs ? -3.1 : 0,rear)
  plane(g,surface('turf'),133,61,0,-.158,30.4,true)
  plane(g,surface(q.plain ? 'drive' : 'pavers',0xb9a697),42,3.39,0,-.124,5.76,true)
  hedge(g,0,3.75,34,.78)
  for (const k of signs) {
    tree(g,k*7.45,11.3,7.94,s.id === 'parting')
    tree(g,k*18,13.84,10.67)
    hedge(g,k*14.52,10.79,11.7,1.34)
  }
  // A picketed side garden at the cottage; trellised brick piers at
  // the larger houses. Break the boundary for a gravel carriage entrance.
  const pales: Mount[] = []
  for (const k of signs) for (let i = 0; i < 91; i++)
    pales.push({at:[k*(2.06+i*.21),0,9.27]})
  castings(g,'Garden paling',pales,m => {
    const p = q.plain ? flat(0xe9dcbe) : iron
    m.block(p,[0,.683,0],[q.plain ? .128 : .033,1.43,.039])
    if (!q.plain) {
      m.turn(bronze,[0,1.37,0],[[0,.021],[.044,.047],[.138,0]],8)
      m.at([0,1.135,0],[half,0,0],()=>m.hoop(iron,[0,0,0],.09,.012,16))
    }
  })
  craft(g,'A carriage drive under the limes',m => {
    for (const k of signs) {
      for (const y of [.209,.904]) m.block(q.plain ? ivory : iron,[11.5*k,y,9.31],[19.2,.069,.066])
      for (let j = 0; j < 6; j++) {
        const x = k*(2.06+j*4.41)
        m.block(q.plain ? ivory : roseBrick,[x,.75,9.27],[.307,1.75,.341])
        m.block(ivory,[x,1.67,9.27],[.411,.128,.417],.013)
        m.bead(q.plain ? ivory : flat(0xb4a188),[x,1.853,9.27],.131)
      }
    }
  })
}
