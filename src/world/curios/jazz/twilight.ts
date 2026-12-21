import {
  O, beat, blush, brass, bronze, cherry, china, cocoa, cos, ebony, enamel, front, garland, gilt, ginger,
  ink, ivory, jade, lagoon, leafGreen, lift, marigold, matt, part, pi,
  radial, ring, rosewood, rosette, sequence, signs, silver, sin, toy,
  type Chapter, type Paint, type Workshop,
} from './clockwork'
import { cup, saucer } from './contraptions'
import { book, bow, eye, flower, frond, hat, valise } from './notions'

function ale(m: Workshop,body: Paint) {
  m.turn(body,O,[[0,6],[1,7],[20,7],[23,6.5],[27,3.49],[37,3],[39,3.62],[41,3.51]],35)
  m.flutes(brass,O,22,[[39,3.7,0],[39.51,4.02,.389],[41,3.78,.331],[41.31,3.53,0]])
  m.disc(gilt,[0,41,0],3.59,.727,26)
  m.disc(ivory,[0,12,0],7.058,11,38)
  for(const y of [7,17])m.hoop(gilt,[0,y,0],7.06,.333,31)
  rosette(m,[0,12,7.041],4,body)
  for(const k of signs)eye(m,[k*2.761,22,5.91],2.04,ink,-.224*k)
}

/** A Fabergé-like little moth. The wire veins extend out to a gilt hem
 * around each enamel panel. Its head points up along the flower stem. */
function wing(m: Workshop,body: Paint) {
  for(const k of signs) {
    const r=k>0?10:7
    m.at([r*.681,k*r*.581,0],[0,0,.615*k],()=>{
      m.bead(body,O,[r,r*.567,1.31],23,9)
      m.at(O,front,()=>m.outline(gilt,O,ring(r,32,r*.567),.281,6))
      m.bead(ink,[.33*r,0,1],[2.261,1.921,.42],17,7)
      m.bead(marigold,[.33*r,0,1.426],1.031,11,6)
      for(let i=-1;i<=1;i++)m.tube(gilt,[[-r*.893,0,.41],[-r*.39,i*r*.138,1.212],
        [.433*r,i*r*.498,.247]],.113,6,9)
    })
  }
}

export const twilight = {
  homeward: toy('Many Happy Returns', 'Nick thought thirty would fit in his briefcase. The candles had other ideas.', 5, g=>{
    part(g,'The birthday briefcase',O,m=>{
      m.at([0,10.54,0],[-pi/2,0,0],()=>valise(m,[0,-15,0],51,rosewood))
      m.turn(blush,[0,20,0],[[0,16],[1,17],[9,17],[10,16]],38)
      for(const y of [21,29])m.hoop(ivory,[0,y,0],17,.676,48,8)
      radial(21,a=>m.bead(china,[16.181*sin(a),30,16.181*cos(a)],1.011,11,6))
      for(const r of [7,13]) radial(r===7?10:20,(a,i)=>{
        const x=r*sin(a),z=r*cos(a)
        m.disc(i%2?jade:china,[x,35,z],.816,10,12)
        m.tube(cherry,sequence(21,n=>[x+.803*sin(n*.516),31+n*.414,z+.8*cos(n*.516)]),.19,5)
        m.rod(ebony,[x,40,z],[x,41,z],.181)
      })
    },.139)
    const flames=[7,13].map((r,i)=>part(g,'Thirty candles',[0,41,0],m=>{
      radial(i===0?10:20,(a,j)=>{
        const x=r*sin(a),z=r*cos(a)
        m.tube(j%2?marigold:ginger,[[x,0,z],[x,.94,z],[x+.532,3.42,z]],[.57,.964,.018],9,8)
      })
    },.139))
    return t=>flames.forEach((set,i)=>{
      set.position.x=.557*sin(8*t+i)
      set.scale.y=.951+.331*sin(11*t+i)+.167*sin(18*t)
    })
  }),

  upstairs: toy('A Cup of Forty Winks', 'Michaelis slept through the heat. His coffee has been counting sheep for him.', 6.8, g=>{
    part(g,'Afternoon coffee',O,m=>{
      saucer(m,O,27)
      cup(m,[0,2.43,0],17,ivory,ink,cocoa)
      for(let j=0;j<2;j++) m.tube(ivory,sequence(21,i=>[6*sin(j*pi+i*.353),18+.913*i,4*cos(j*pi+i*.353)]),
        [.19,.526,.071],6)
    },-.17)
    const lamb=part(g,'A curl of steam',[0,40,0],m=>{
      m.bead(ivory,O,[10,7,7],23,9)
      for(let i=0;i<38;i++) {
        const a=i*2.4, y=2*i/37-1, r=Math.sqrt(1-y*y)
        m.bead(i%2?ivory:china,[9*r*sin(a),7*y,7*r*cos(a)],3.27,14,6)
      }
      for(const k of signs){
        for(const j of signs)m.bead(cocoa,[6*k,-7,4*j],[1.621,5.177,1.878],13,6)
        m.bead(cocoa,[9+4*k,5,4],[3.47,1.531,2.27],13,6)
      }
      m.bead(cocoa,[9,3,4],[5.47,6.799,4.61],21,8)
      for(const k of signs)eye(m,[9+2.3*k,4,7.831],1.639,jade)
      bow(m,[9,-2,7],7,cherry)
    })
    return t=>{
      lamb.position.set(11*sin(t),37+11*lift(t*2),0)
      lamb.rotation.z=.218*cos(2*t)
      lamb.scale.setScalar(.7+.3*lift(2*t))
    }
  }),

  accident: toy('A Little Color for Myrtle', 'A moth has saved the brightest blue in the valley for a sprig of myrtle.', 7, g=>{
    part(g,'Flowering myrtle',O,m=>{
      for(let i=0;i<36;i++) {
        const d=3.2*Math.sqrt(i), r=3.92+.91*sin(i)
        m.bead(matt(i%2?0x77727a:0x9b9291),[d*sin(i*2.4),r,d*cos(i*2.4)],[6,r,5.71],13,6)
      }
      for(let i=-1;i<=1;i++) {
        const y=i?32+5*i:51,x=14*i
        m.tube(jade,[[0,3,0],[x*.42,18,-4],[x,y,0]],[1.117,.826,.338],9,19)
        for(const k of signs)m.at([x*.62,18,-3],[0,.3,-k*1.11],()=>frond(m,O,16,4.69,leafGreen,5))
        flower(m,[x,y,0],9.66,ivory,marigold,5)
        radial(12,a=>m.rod(china,[x,y,2],[x+3.3*sin(a),y+3.3*cos(a),5.491],.168,.083))
      }
    })
    const moth=part(g,'Kingfisher-blue moth',[0,54,13],m=>{
      m.bead(ink,O,[1.943,5.23,1.66],21,8)
      for(const k of signs)m.tube(ink,[[0,3,0],[k,6,0],[k*3,8,1]],.271,7,11)
    })
    const pair=signs.map(k=>part(moth,'Chased wings',O,m=>wing(m,enamel(0x2185d2)),k<0?pi:0))
    return t=>{
      moth.position.set(9*sin(t),51+7*lift(t),9+3*sin(3*t))
      moth.rotation.z=.351*sin(2*t)
      pair.forEach((q,i)=>q.rotation.y=(i?0:pi)+signs[i]*(.21+.714*lift(8*t)))
    }
  }),

  crowd: toy('Taking Down the Name', 'Under the swinging lamp, the pencil goes back for one more letter.', 5.4, g=>{
    part(g,'Notebook under a hook',O,m=>{
      book(m,[0,0,5],46,5,ink)
      m.block(ivory,[0,5.61,5],[40,1.019,27],.276)
      for(let i=0;i<7;i++)m.block(lagoon,[0,6.14,i*3-4],[36,.064,.172])
      for(let i=0;i<9;i++)m.at([-18+i*4.5,5,-9],[0,0,pi/2],()=>m.hoop(bronze,O,2,.181,14))
      m.tube(ink,[[-23,1,-10],[-25,9,-12],[-25,54,-12],[-20,62,-12],[-6,62,-12],[-3,57,-12]],1.046,12,29)
      m.tube(ink,sequence(51,i=>[-15+i*.381,6.24,4+1.39*sin(.791*i)]),.19,5)
    })
    const shade=part(g,'Yellow light in a wire basket',[-3,57,-12],m=>{
      m.at(O,front,()=>m.hoop(brass,O,1.763,.67))
      m.turn(ink,O,[[-9,9],[-7,6],[-6,3],[-1,2.471]],28)
      m.flutes(bronze,O,18,[[-6,3.146,0],[-5.41,3.423,.44],[-2,3.119,.48],[-1.17,2.61,0]])
      for(const [y,r] of [[-6.211,4.01],[-2,3.31],[-24,6.333]])m.hoop(gilt,[0,y,0],r,.492,28,7)
      m.bead(marigold,[0,-15,0],[6.411,8,6.411],23,11)
      radial(12,a=>m.at(O,[0,a,0],()=>m.tube(bronze,[[0,-9,8],[0,-17,9],[0,-24,6],[0,-26,0]],.47,7,18)))
      radial(12,a=>m.bead(silver,[9*sin(a),-9,9*cos(a)],.849,12,7))
      for(const [y,r] of [[-9,9],[-17,9],[-24,6]])m.hoop(brass,[0,y,0],r,.647,29)
    })
    const pencil=part(g,'Reconsidering pencil',[6,6.37,4],m=>{
      m.turn(ginger,O,[[0,.13],[5,1.92],[34,1.92]],6)
      m.disc(marigold,[0,19,0],1.97,29,6)
      m.disc(silver,[0,36,0],2.143,5.77,18)
      m.bead(blush,[0,40,0],[1.957,3.11,1.957],16,8)
      for(let i=0;i<5;i++)m.hoop(brass,[0,34+i,0],2.1,.223)
      m.turn(ebony,O,[[0,.19],[1,.537]],12)
    })
    return t=>{
      shade.rotation.z=.249*sin(2*t)
      pencil.position.set(6+7*lift(t),6.36+2.1*beat(4*t),4+1.994*sin(t*6))
      pencil.rotation.z=-.313+.094*sin(6*t)
    }
  }),

  vigil: toy('An Extra Pair of Lights', 'A firefly volunteers to relay any message from the pink window.', 5.7, g=>{
    part(g,'A single pink casement',[0,0,-9],m=>{
      m.block(rosewood,[0,4,0],[42,8,15],1.43)
      m.block(blush,[0,29,0],[35,42,2],.581)
      for(let i=-1;i<=1;i++)m.block(ivory,[17*i,28,1],[3.51,47,4],.641)
      for(let i=-2;i<=2;i++)m.block(ivory,[0,29+i*10,1],[33,2.28,4],.421)
      m.block(rosewood,[0,52,0],[42,5,9],.831)
      garland(m,[0,51,4.67],39,gilt)
      for(const k of signs)m.at([k*12,4,2],[0,0,-k*.841],()=>frond(m,O,22,3.874,leafGreen))
    },-.14)
    const bug=part(g,'Enamel signalman',O,m=>{
      m.bead(ink,O,[5.376,8.44,5.376],21,11)
      m.bead(jade,[0,8,0],6,21,10)
      for(const k of signs) {
        eye(m,[k*2.69,9,4.616],1.854,ink)
        m.tube(ink,[[k*2,13,0],[k*3,17,0],[k*6,18,0]],.396,8,13)
        m.bead(gilt,[k*6,18,0],1.113,14,6)
        for(let j=-1;j<=1;j++) {
          m.tube(ink,[[k*3,j*3,3],[k*7,j*4,6],[k*9,j*4-2,7]],.441,8,13)
          m.bead(gilt,[k*9,j*4-2,7],.749,12,6)
        }
      }
      bow(m,[0,4,5],7,blush)
    })
    const lamp=part(bug,'Reply', [0,-8,0],m=>{
      m.bead(marigold,O,[4.94,6.76,5],22,11)
      m.hoop(gilt,[0,2,0],4.973,.517,25)
    })
    const wings=signs.map(k=>part(bug,'Veined wing',[3*k,1,0],m=>wing(m,lagoon),k<0?pi:0))
    return t=>{
      bug.position.set(10*sin(t),32+8*cos(2*t),14+2*cos(t))
      bug.rotation.z=.299*cos(t)
      lamp.scale.setScalar(.611+.518*beat(t*3))
      wings.forEach((w,i)=>w.rotation.y=(i?0:pi)+signs[i]*.576*sin(10*t))
    }
  }),

  eastKitchen: toy('Strictly Between Bottles', 'The two ales have reached an understanding. Neither will breathe a word to the chicken.', 5.7, g=>{
    part(g,'Untouched supper',[0,0,14],m=>{
      saucer(m,O,16,china,ink)
      for(const k of signs)m.at([k*4,5,0],[.313,k*.716,0],()=>{
        m.bead(ginger,O,[4.121,3.773,6.731],23,11)
        m.tube(ivory,[[0,0,3],[0,0,9],[0,0,10]],[1.6,1.301,1.997],12,8)
      })
    })
    const ales=signs.map(k=>part(g,'Confidential ale',[k*14,0,-7],m=>ale(m,k<0?jade:cocoa),-k*.347))
    return t=>ales.forEach((b,i)=>{
      const lean=.099+.151*lift(t+.731*i)
      b.rotation.z=signs[i]*lean
      b.rotation.x=.091*beat(4*t+i*pi)
      b.position.y=7.431*sin(lean)+.69*beat(4*t+i*pi)
    })
  }),

  watch: toy('Relief for the Night Watch', 'The moon has brought opera glasses. Gatsby may go to bed whenever he likes.', 7, g=>{
    part(g,'Borrowed boater',O,m=>{
      hat(m,[0,.621,0],24.84,false,ink)
      m.tube(silver,sequence(55,i=>{
        const a=-2.324+4.61*i/54
        return [-18*cos(a),36+20*sin(a),-1]
      }),[.118,4.07,8.533,10.13,11.431,9.47,6.101,2,.175],22)
      for(const k of signs)m.bead(gilt,[-13,41+6*k,5],[1.43,1.43,2.31])
    },-.156)
    const glasses=part(g,'Mother-of-pearl opera glasses',[-8,41,6],m=>{
      for(const k of signs)m.at([k*6,0,0],front,()=>{
        m.turn(brass,O,[[-2,3],[0,3],[3,4.637],[13,5.466],[14,5.721]],31)
        m.flutes(ivory,O,18,[[4,4.937,0],[5,5.111,.26],[10,5.73,.324],[11.62,5.491,0]],.289)
        radial(12,a=>m.bead(gilt,[5.28*sin(a),11.499,5.28*cos(a)],.449,10,5))
        m.bead(ink,[0,14,0],[5.116,.978,5.116],23,8)
        for(const y of [4,12,14])m.hoop(gilt,[0,y,0],4.397+y*.068,.459,27)
        m.bead(ivory,[-1,14.937,-1.61],[1.033,.133,.823],12,6)
      })
      m.rod(rosewood,[-6,0,3],[6,0,3],1.444)
      m.rod(brass,[11,0,5],[11,-17,5],.884)
      rosette(m,[11,-17,6],2.597)
    })
    return t=>{glasses.rotation.y=.169+.271*cos(t);glasses.rotation.x=.319*sin(2*t)}
  }),
} satisfies Chapter
