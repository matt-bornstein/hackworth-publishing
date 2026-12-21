// The cabinet mechanisms are built in centimetres. Borrow the furniture
// workshop's enamel, brogue, crockery and book cutters, not a finished gag.
import type { Group } from 'three'
import {
  O, brass, bronze, cherry, china, cos, ebony, front, gilt, ink, ivory, jade, lagoon,
  lilac, marigold, oval, part, pi, radial, rosewood, sequence, signs, sin,
  tone, type P, type Workshop,
} from '../../world/curios/jazz/clockwork'
import { eye, flower, hat, specs } from '../../world/curios/jazz/notions'
import { watch } from '../../world/curios/jazz/contraptions'
import { gear } from './machine'

export * from '../../world/curios/jazz/clockwork'
export { eye, specs, bow, hat, cap, book, shoe, letter, valise, note, flower, frond } from '../../world/curios/jazz/notions'
export { basket, cup, saucer, sofa, spoon, watch, wheel } from '../../world/curios/jazz/contraptions'
export { hull, horn, sail, locomotive, gramophone, disc } from '../../world/curios/jazz/transport'
export { bird, fish, owl, owlHead } from '../../world/curios/jazz/menagerie'
export { glove, star, snail, canopy, spring, bezel } from './toy-parts'
export { gear } from './machine'
export { mask } from './monuments'
export { half } from '../../world/workshop'

export function timepiece(parent:Group,at:P,r:number,hour=10,minute=0) {
  part(parent,'Engraved case',at,m=>watch(m,O,r,hour,minute))
  return part(parent,'Independent second hand',at,m=>{
    m.rod(cherry,[0,-.23*r,.492*r],[0,.737*r,.492*r],.027*r,.012*r)
    m.bead(gilt,[0,0,.493*r],r*.068)
    m.at([0,-.153*r,.492*r],front,()=>m.hoop(cherry,O,.064*r,.023*r,17))
  })
}

export function traveller(m:Workshop,hair=bronze,top=true) {
  m.bead(ivory,O,[9.716,10.717,9.642],30,18)
  m.bead(hair,[0,4.38,-3.562],[10.821,9.714,8.631],26,13)
  for(const k of signs){
    eye(m,[k*3.89,.959,8.62],2.919,ink)
    m.bead(ivory,[k*9.22,.328,.623],[2.041,2.769,1.733])
    for(let j=0;j<4;j++)m.tube(tone(hair,.77+j*.11),[[k*.436,-2.38,10.216],[k*4.131,-3.113,10.137],
      [k*7.317,-2.63-j*.462,8.927],[k*7.641,-1.631-j*.322,8.484]],[.386,.677,.286],8,19)
  }
  m.bead(ivory,[0,-.666,10.056],[1.487,1.293,1.951],17,12)
  specs(m,[0,1,10.72],3.516)
  if(top)hat(m,[0,8.141,0],14.11,true)
}

export function tinyMachine(m:Workshop) {
  m.block(ebony,[0,2.7,0],[30,5.2,21],1.2,4)
  m.outline(gilt,[0,4.7,0],oval(30,21,4),.48,7)
  m.turn(rosewood,[-1,5,0],[[0,5],[1,5],[3,3],[7,3],[8,6]],27)
  m.bead(cherry,[-1,13,0],[8,2.78,7],21,10)
  m.block(ebony,[-6,19,0],[3,13,13],1.1)
  m.bead(cherry,[-4.86,19,0],[2.1,6,6.9],20,9)
  for(const k of signs){
    m.tube(brass,[[-13,4,9*k],[-10,18,9*k],[-6,22,9*k],[0,17,9*k],[12,17,9*k],[14,5,9*k]],
      .69,9,23)
    m.turn(ink,[-12,4,8*k],[[0,2],[3,2.7],[4,1.9],[21+k*2,1.66],[24+k*2,1]],12)
    for(let i=0;i<6;i++)m.hoop(i%2?ivory:gilt,[-12,11+i*2,8*k],1.92,.44,14)
    m.rod(china,[13,5,k*6],[11,23,k*6],.789)
    m.rod(brass,[11,17,k*5],[6,26,k*5],.646)
    m.bead(jade,[6,26,k*5],1.63)
    m.at([4,9,10.714*k],front,()=>gear(m,6.321,24))
  }
  m.at([11.746,22,0],[0,-pi/2,0],()=>{
    for(let i=0;i<4;i++) {
      const x=(i-1.5)*4.19
      m.at([x,0,0],front,()=>{
        m.disc(ivory,O,2.03,1)
        m.hoop(brass,[0,.53,0],2.03,.171,16)
        m.rod(ink,[0,.611,0],[sin(i)*1.62,.611,cos(i)*1.62],.152)
      })
    }
  })
}

export function cottage(m:Workshop,at:P,hue=jade) {
  m.at(at,O,()=>{
    m.block(china,[0,8,0],[24,16,16],.37)
    m.block(rosewood,[0,1,0],[25,2,17],.3)
    m.block(hue,[0,6,8.4],[5,11,1],.24)
    m.bead(brass,[1.45,5.9,9.01],.52)
    for(const k of signs){
      m.block(ink,[7.67*k,9,8.51],[5.5,7,.56],.26)
      m.block(lagoon,[7.67*k,9,8.834],[4.73,6.21,.26])
      for(let j=-1;j<=1;j++)m.block(ivory,[7.67*k,9+2.997*j,8.988],[5,.377,.244])
      m.block(ivory,[7.67*k,9,9],[.28,6.22,.27])
      m.at([6.412*k,19,0],[0,0,-.527*k],()=>{
        m.block(hue,O,[15.948,1.969,19.78],.41)
        for(let j=0;j<5;j++)m.rod(rosewood,[-6.95+j*3.472,.954,-9.879],[-6.95+j*3.472,.954,9.879],.349)
      })
    }
    m.block(cherry,[8.89,22,-3.79],[3.849,9.27,4.19],.38)
    m.block(rosewood,[8.89,26.749,-3.79],[4.93,1.611,5.072],.373)
  })
}

export function wellToy(m:Workshop) {
  m.turn(jade,O,[[0,19.94],[1.469,20.672],[2.769,18.991],[12.71,17.713],
    [14.234,19.631],[15.386,19.511],[15.421,14.272],[1.762,14.373]],48,1,false)
  m.disc(ink,[0,1,0],14.517,1.667,36)
  for(const y of [2.012,12.526,14.928])m.hoop(brass,[0,y,0],y===12.526?17.971:19.696,.624,48,7)
  radial(24,(a,i)=>m.at(O,[0,a,0],()=>{
    m.bead(i%2?lagoon:gilt,[0,7.81,18.442],[1.342,3.538,1.214],10,7)
    m.bead(bronze,[0,15.426,16.775],.521,9,6)
  }))
}

export function plantToy(m:Workshop,at:P,h=21,p=china) {
  m.at(at,O,()=>{
    m.tube(jade,[O,[-1.538,h*.433,0],[0,h,0]],.63,8,19)
    for(const k of signs){
      m.tube(jade,[[0,3,0],[3*k,8,0],[6*k,9.371,0]],[.33,1.812,.09],11,16)
      m.rod(gilt,[0,4,1.033],[5.863*k,9.371,.948],.121)
    }
    flower(m,[0,h,0],9.227,p,marigold,9)
  })
}

export function pot(m:Workshop,colour=lagoon) {
  m.turn(colour,O,[[0,10],[2,11],[3,10],[14,14],[14,15],[17,15],[17,12],[12,11]],36)
  m.disc(rosewood,[0,14,0],12,1,32)
  for(const y of [1.341,14.276,16.686])m.hoop(gilt,[0,y,0],y<2?10.992:15,.361,44)
  radial(17,a=>m.at(O,[0,a,0],()=>{
    m.rod(brass,[0,4,10.157],[0,13,13.852],.29)
    m.bead(china,[0,9.158,12.481],1.011)
  }))
}

export function cushion(m:Workshop,p:P,w:number,stock=lilac) {
  m.at(p,O,()=>{
    m.block(stock,[0,w*.085,0],[w,w*.17,.689*w],w*.067,w*.137)
    m.outline(gilt,[0,w*.081,0],oval(w,.691*w,w*.137),.011*w,8)
    for(const k of signs)for(const j of signs){
      m.bead(tone(stock,.66),[.289*w*k,.176*w,.174*w*j],.021*w)
      m.tube(brass,[[.294*w*k,.173*w,.174*w*j],[.432*w*k,.142*w,.233*w*j],
        [.479*w*k,.067*w,.294*w*j]],.006*w,6,9)
    }
  })
}

export function apple(m:Workshop,p:P,r:number,coat=cherry) {
  m.at(p,O,()=>{
    for(const k of signs)m.bead(coat,[.282*k*r,0,0],[.721*r,.871*r,.861*r],22,15)
    m.tube(rosewood,[[0,.613*r,0],[.121*r,r,0],[.392*r,1.283*r,0]],[.073*r,.041*r],8,7)
    m.at([-.146*r,1.137*r,0],[0,0,.527],()=>m.bead(jade,O,[.441*r,.174*r,.338*r],14,8))
    m.bead(ivory,[-.522*r,.354*r,.741*r],[.074*r,.167*r,.048*r],12,7)
  })
}

export function wax(m:Workshop,at:P,h=23) {
  m.at(at,O,()=>{
    m.turn(brass,O,[[0,8],[1.443,8.217],[2.893,5.657],[4.661,2.419],[8.634,1.946],
      [10.364,4.279],[12.625,5.718],[13.213,5.732]],32)
    m.hoop(gilt,[0,12.796,0],5.677,.441,32)
    m.disc(ivory,[0,13+h/2,0],3.572,h,25)
    radial(9,a=>m.bead(china,[3.372*sin(a),h+12,3.372*cos(a)],[.727,2.372+sin(a*3),.717]))
    m.rod(ebony,[0,h+12,0],[.823,h+16,0],.316)
  })
}

export function blaze(m:Workshop,at:P,h=13) {
  m.at(at,O,()=>{
    m.tube(cherry,[O,[0,h*.388,0],[.179*h,.721*h,0],[.039*h,h,0]],
      [.144*h,.272*h,.089*h,.003],15,19)
    m.bead(marigold,[0,.316*h,.114*h],[.181*h,.321*h,.156*h],20,13)
    m.bead(ivory,[0,.299*h,.227*h],[.081*h,.219*h,.074*h],14,9)
  })
}

export function wing(m:Workshop,k:number,colour=marigold) {
  for(const j of signs)m.at([k*8,j*5,0],[0,0,.792*j*k],()=>{
    m.bead(ink,O,[12,6.723,1.664],26,13)
    m.bead(colour,O,[10.686,5.451,1.814],26,13)
    m.bead(ink,[k*4,0,1.762],[2.709,2.709,.621],17,8)
    radial(11,a=>m.bead(ivory,[k*4+2.401*sin(a),2.401*cos(a),2.393],.349))
  })
}

export function butterflyToy(g:Group,stock=marigold) {
  part(g,'Body',O,m=>{
    m.bead(ink,O,[2.639,10.176,2.081],20,12)
    m.bead(ink,[0,9.357,0],3.522,18,9)
    for(const k of signs) {
      eye(m,[k*1.497,9.99,2.782],1.27)
      m.tube(brass,[[0,11,0],[k*2,15,0],[k*5,18,0]],.346,7,11)
      m.bead(gilt,[k*5,18,0],1.081)
    }
  })
  const wings=signs.map(k=>part(g,'Folded silk',O,m=>wing(m,k,stock)))
  return (a:number)=>wings.forEach((w,j)=>{w.rotation.y=signs[j]*.981*sin(3*a)})
}

export function tubeTree(m:Workshop,at:P,h:number,stock=jade) {
  m.at(at,O,()=>{
    m.rod(rosewood,O,[0,.79*h,0],.067*h,.044*h,11)
    for(let i=0;i<4;i++) {
      const y=h*(.189+i*.167)
      const r=h*(.36-i*.052)
      m.turn(i%2?tone(stock,.74):stock,[0,y,0],[[0,r],[.029*h,r],[h*.302,.013*h]],17)
      m.hoop(gilt,[0,y,0],r,h*.007,17)
      radial(9,a=>m.bead(i%2?ivory:cherry,[r*.896*sin(a),y+.041*h,r*.896*cos(a)],.027*h))
    }
  })
}

export function paper(m:Workshop,p:P,w:number,h:number){
  m.at(p,O,()=>{
    m.block(ivory,O,[w,h,.831],.383)
    for(let row=0;row<11;row++)for(const k of signs) {
      m.block(ink,[w*k*.223,h*(.251-row*.064),.469],[w*(.281+.088*cos(row*7.31)),.419,.137])
    }
    m.block(cherry,[0,h*.377,.487],[w*.832,h*.109,.234])
    m.at([0,h*.377,.587],front,()=>m.hoop(gilt,O,h*.059,.354))
  })
}

export function cloud(m:Workshop,at:P,colour=china){
  m.at(at,O,()=>{
    for(let j=-2;j<=2;j++){
      m.bead(colour,[j*8,6.153*cos(j*1.098),0],[9.173,9.347,8.276],22,14)
      m.bead(colour,[j*7.531,-5.349,3.184],[7.984,6.456,7.119],20,13)
    }
    for(const k of signs)eye(m,[k*6.381,2.456,7.867],3.84)
    m.tube(ink,[[-3.874,-3.419,10.487],[0,-1.771,10.354],[3.884,-3.419,10.487]],.447,7,14)
  })
}

export function sun(m:Workshop,at:P,r:number,face=true){
  m.at(at,O,()=>{
    m.bead(marigold,O,[r,r,r*.461],28,15)
    radial(16,(a,j)=>m.at(O,[0,0,a],()=>{
      m.rod(j%2?gilt:cherry,[0,.92*r,0],[0,r*(j%2?1.421:1.313),0],.131*r,.021*r,8)
      m.bead(gilt,[0,1.434*r,0],r*.044)
    }))
    if(face){
      for(const k of signs)eye(m,[k*.327*r,.17*r,.438*r],.236*r)
      m.tube(ink,[[-.393*r,-.19*r,.409*r],[0,-.37*r,.427*r],[.393*r,-.19*r,.409*r]],r*.047,7,16)
    }
  })
}

export function rail(m:Workshop,p:P,w:number) {
  m.at(p,O,()=>{
    for(let i=-6;i<=6;i++)m.block(rosewood,[w*i/13,1.21,0],[w*.044,2.42,23.82],.237)
    for(const k of signs)m.block(iron,[0,3.146,8*k],[w,1.825,2.076],.171)
  })
}
const iron = tone(bronze,.37)

export function wave(m:Workshop,y:number,depth=14) {
  for(let j=-3;j<=3;j++)m.tube(j%2?jade:lagoon,sequence(61,n=>{
    const x=n-30
    return [x,y+2.4*sin(.447*x+j*.443),j*depth/3]
  }),1.847,8)
}

export function digits(m:Workshop,n:number,at:P,r=1){
  const marks=['012345','12','01643','01623','5612','05623','054326','012','0123456','012356'][n]
  const segments=[[0,5,0],[3,2.5,1],[3,-2.5,1],[0,-5,0],[-3,-2.5,1],[-3,2.5,1],[0,0,0]]
  m.at(at,O,()=>[...marks].forEach(j=>{
    const [x,y,k]=segments[Number(j)]
    m.block(gilt,[x*r,y*r,0],[r*(k?.834:5.592),r*(k?4.567:.877),.743*r],.242*r)
  }))
}

export function question(m:Workshop,at:P){
  m.at(at,O,()=>{
    m.tube(cherry,[[ -8,17,0],[-5,23,0],[4,23,0],[9,17,0],[6,11,0],[0,7,0],[0,4,0]],1.88,14,27)
    m.bead(gilt,[0,-1,0],2.331,21,9)
  })
}
