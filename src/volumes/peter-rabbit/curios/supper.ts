import {
  O, bark, blue, blush, brass, bronze, china, cos, cream, disc, gilt, hold, honey, indigo, moss,
  oval, paper, peak, pi, pin, pine, plate, radial, ring, rose, sage, sequence, signs, sin, sky, tau, tin,
  toast, top, wheat, type Drawer, type P, type Paint, type Workshop,
} from './press'
import { eye } from './animals'
import { blackberry, daisy, leaf } from './botany'

const hinge: P = [176,214,0]

function bed(m: Workshop) {
  m.block(sage,[0,119,0],[488,39,225],5,15)
  m.block(paper,[0,146,0],[478,36,224],13,22)
  m.outline(rose,[0,145,0],oval(478,226,23,9),2.7,7)
  m.bead(cream,[-133,168,0],[101,21,89],32,14)
  m.outline(sky,[-133,168,0],ring(101,40,89),3)
  for (const k of signs) {
    const x = 242*k, h = k===1 ? 164 : 232
    for (const j of signs) {
      m.turn(pine,[x,top,j*110],[[0,16],[6,19],[11,15],[31,11],[51,14],[h-12,12],[h,16]],24)
      m.bead(brass,[x,top+h+12,j*110],18,17,9)
      m.hoop(gilt,[x,top+h-9,j*110],14,2.4)
    }
    for (let i=-4; i<=4; i++) m.turn(sage,[x,0,i*22],[[118,7],[160,6],[h+24,4],[h+49,7]],14)
    m.rod(pine,[x,top+h-13,-112],[x,top+h-13,112],11)
    m.rod(brass,[-243,115,111*k],[243,115,111*k],5)
  }
  disc(m,brass,[hinge[0],hinge[1],-42],6,99)
  m.block(bark,[176,188,-87],[32,64,21],4)
  m.at([-318,top,0],O,()=>{
    m.turn(china,O,[[0,41],[6,65],[11,72],[16,74],[14,57],[8,35]],36)
    m.turn(china,[0,8,0],[[0,32],[9,32],[31,45],[65,46],[72,52],[73,46],[57,41],[9,26]],32)
    m.disc(honey,[0,69,0],42,4,34)
    m.hoop(rose,[0,79,0],49,3,31)
    m.tube(china,[[-44,29,0],[-68,37,0],[-71,63,0],[-45,67,0]],6,8,17)
    daisy(m,[0,47,44],18,blue,7)
  })
  m.at([319,top,-44],O,()=>{
    m.turn(blue,O,[[0,39],[7,42],[66,51],[92,36],[126,27],[132,33],[136,27],[106,20]],31)
    m.hoop(gilt,[0,130,0],33,2.5)
    for (let i=-1; i<=1; i++) {
      const head: P = [i*48,252-i*i*46,i*20]
      m.tube(moss,[[i*6,110,0],[i*18,165,i*12],head],3,7,14)
      m.at([i*12,151,7*i],[0,.104,i*1.37],()=>leaf(m,sage,77,14,-6,2))
      daisy(m,head,i ? 29 : 42)
    }
  })
}

function spoon(m: Workshop) {
  m.turn(tin,O,[[-9,0],[0,15],[18,23],[41,17],[69,11],[181,8],[216,11],[240,18]],25,.61)
  for (const y of [15,29,62,214]) m.outline(gilt,[0,y,0],ring(y<40 ? 21 : 12,27,y<40 ? 14 : 8),2)
  for (const k of signs) m.tube(gilt,[[k*5,23,13],[k*4,62,7],[k*4,183,5],[k*7,222,7]],1.67,6,19)
  pin(m,[0,9,13],8)
  // A hollow spoon, not a flat oval. Its silver back shows when it turns.
  const bowl = (a: number,r: number): P => [66*r*sin(a)*(1+.16*cos(a)),318+86*r*cos(a),-21+29*r*r]
  for (const k of signs) m.patch(k===1 ? china : tin,48,11,(u,v)=>{
    const [x,y,z] = bowl(tau*u,v)
    return [x,y,z+2*k,.79+.19*v,x,y]
  },true,k<0)
  m.tube(gilt,sequence(56,i=>bowl(tau*i/56,1)),4.2,8,0,true)
  m.tube(rose,[[-16,297,-14],[0,289,-15],[16,297,-14]],2.6,7,18)
  daisy(m,[-2,379,0],21,paper,9)
}

/** A quilt pulled from the footboard. The alternating puffs, scalloped
 * fringe and crossed lines of stitching all move with the cloth. */
function quilt(m: Workshop) {
  const point = (u: number,v: number): P => {
    const k = 2*v-1
    const tuft = 7*sin(6*pi*u)**2*sin(8*pi*v)**2
    return [-269*u,237+tuft-22*k*k-78*k**8,139*k]
  }
  for (const k of signs) m.patch(k>0 ? blue : indigo,36,48,(u,v)=>{
    const [x,y,z] = point(u,v)
    return [x,y+k*3,z,.75+.22*sin(pi*v),269*u,278*v]
  },false,k<0)
  for (let i=0; i<=6; i++) {
    m.tube(i===6 ? paper : sky,sequence<P>(33,j=>{
      const [x,y,z] = point(i/6,j/32)
      return [x,y+2.8,z]
    }),i%6===0 ? 5 : 1.7,6)
  }
  for (let i=0; i<=8; i++) {
    m.tube(cream,sequence<P>(17,j=>{
      const [x,y,z] = point(j/16,i/8)
      return [x,y+3,z]
    }),i%8===0 ? 4.2 : 1.35,6)
  }
  for (let i=0; i<23; i++) m.bead(paper,[-(i+.5)*269/23,137,139],[6.3,9,4.8],9,5)
}

function crockery(m: Workshop) {
  m.at([-69,top,0],O,()=>{
    m.turn(china,O,[[0,96],[5,108],[17,103],[22,122],[44,164],[72,194],[102,219],
      [135,233],[155,236],[158,226],[132,224],[78,186],[26,102]],64)
    m.hoop(rose,[0,153,0],232,6,68,8)
    m.hoop(blue,[0,128,0],230,3.5,66)
    m.hoop(blue,[0,18,0],104,4,47)
    radial(24,(a,i)=>m.at(O,[0,a,0],()=>{
      m.at([0,104,220],[-.54,0,0],()=>{
        if (i%3===0) daisy(m,O,19,blush,6)
        else m.bead(blue,O,[5,8,4],13,6)
      })
      m.tube(blue,[[0,84,207],[15,72,195],[33,69,189],[49,84,201]],[1.6,2.8,2.8,1.6],6,12)
    }))
  })
  // The little pink-rimmed milk jug has a pulled lip at its left side.
  m.at([258,top,-36],O,()=>{
    m.turn(china,O,[[0,62],[9,70],[52,80],[170,66],[208,53],[223,59],[231,63],[232,54],[197,47]],38)
    for (const y of [12,220,229]) m.hoop(rose,[0,y,0],y===12 ? 71 : 60,3.1,38)
    m.tube(china,[[61,178,0],[105,173,0],[119,126,0],[108,85,0],[73,67,0]],12,11,24)
    m.mould(china,[-54,0,0],[[191,oval(13,35,6)],[214,oval(45,41,8)],[232,oval(78,46,15)]])
    m.disc(paper,[0,212,0],54,4,36)
    m.tube(rose,[[-39,230,-46],[-88,232,-15],[-97,232,0],[-88,232,15],[-39,230,46]],3,7,21)
  })
}

function breadBoat(m: Workshop, pennant: Paint) {
  // The crust is cut back from the crumb. Each sailor gets a napkin
  // for a sail, caught between the two cleats on the butter-knife mast.
  m.mould(toast,O,[[-12,oval(105,44,21,8)],[7,oval(149,68,31,8)],[23,oval(158,79,37,8)]])
  m.block(wheat,[0,22,0],[145,6,69],2,32)
  m.outline(cream,[0,24,0],oval(126,55,26,8),1.8)
  m.at([-24,55,0],O,()=>blackberry(m,28))
  m.rod(brass,[26,21,0],[26,179,0],3.7,2.7)
  m.bead(gilt,[26,179,0],6)
  plate(m,pennant,0,3,[[25,171],[-17,159],[25,147]])
  const sail = (u: number,v: number): P =>
    [20-75*u*(1-v),70+76*v+19*u*(1-v),19*(1-v)*sin(pi*u)]
  for (const k of signs) m.patch(k>0 ? paper : cream,14,12,(u,v)=>{
    const [x,y,z] = sail(u,v)
    return [x,y,z+k*1.2,1,x,y]
  },false,k>0)
  for (const end of [0,1]) {
    m.tube(pennant,sequence(17,i=>sail(end,i/16)),2,6)
    m.hoop(bronze,[26,end ? 146 : 70,0],5,1.9,13)
  }
  m.tube(pennant,sequence(17,i=>sail(i/16,0)),2,6)
}

export const supper = {
  tea: [35,'One table-spoonful','A Drowsy Dose','The camomile worked. The tablespoon fell asleep before Peter.',7.83,b=>{
    b.base(blue,807,468,66)
    bed(b.m)
    const sleeper = b.joint('One tablespoon',hinge,spoon)
    sleeper.rotation.order = 'ZXY'
    const eyes = signs.map(k=>b.joint(`Drowsy eye ${k}`,[k*27,332,-12],m=>{
      m.bead(cream,O,[14,13,7],18,9)
      eye(m,[0,0,6],9)
      m.at([0,0,-7],[0,pi,0],()=>eye(m,O,9,true))
    },sleeper))
    const covers = b.joint('Tucked in',[222,0,0],quilt)
    return u=>{
      const sleepy = hold(u,.17,.46,.786,.982)
      sleeper.rotation.z = .18+(pi/2-.18)*sleepy
      sleeper.rotation.y = 1.36*sleepy
      covers.scale.x = .066+.934*hold(u,.473,.604,.691,.775)
      eyes.forEach((g,i)=>g.rotation.y = pi*(peak(u,.042,.081,.115)+hold(u,.354+i*.027,.5,.799,.961)))
    }
  }],

  supper: [36,'bread and milk','The Bread Regatta','Three boats of bread, three blackberry sailors, and not a crumb of dry land.',11.45,b=>{
    b.base(rose,786,539,83)
    crockery(b.m)
    const milk = b.joint('Sea of milk',[-69,202,0],m=>{
      m.disc(paper,[0,-4,0],225,8,64)
      radial(3,a=>m.at(O,[0,a,0],()=>{
        for (const k of signs) m.tube(cream,[[-41,2,136+k*30],[-81,2,119+k*40],
          [-133,2,81+k*39]],[2,3,.6],6,18)
      }))
    })
    const sailors = [rose,blush,blue].map((p,i)=>{
      const a = tau*i/3
      const boat = b.joint(`Blackberry sailor ${i+1}`,[136*sin(a),0,136*cos(a)],m=>breadBoat(m,p),milk)
      boat.rotation.order = 'YXZ'
      boat.rotation.y = a
      return boat
    })
    return u=>{
      milk.rotation.y = tau*u-.15*sin(3*tau*u)
      sailors.forEach((g,i)=>{
        const phase = tau*(4*u+i/3)
        g.position.y = 2.9*sin(phase)
        g.rotation.x = .087*cos(phase)
        g.rotation.z = .061*sin(2*phase)
      })
    }
  }],
} satisfies Drawer
