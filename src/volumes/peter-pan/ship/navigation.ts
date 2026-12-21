import { DoubleSide, MeshStandardMaterial, PlaneGeometry, type Group } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, tone } from '../../../furniture/finishes'
import { garland, rosette, screw, shell } from '../../../furniture/ornament'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { canvasMap, group, mesh, random } from '../../../world/workshop'
import { whipping } from './tackle'
import { bolt, bottle, carve, heart, hemp, iron, joint, oak, oxblood, pinchbeck, shroud, station,
  tar, verdigris, zero } from './yard'

const { sin, cos } = Math

function carveWheel(m: Workshop) {
  // Through-tenoned spokes project beyond the three laminated felloes.
  // The grip on the king spoke has seizing to identify it in the dark.
  radial(8,(a,i)=>m.at(zero,[0,0,a],()=>{
    m.turn(i===0?heart:oak,zero,[[.075,.037],[.129,.038],[.14,.043],[.15,.041],[.167,.03],
      [.178,.033],[.195,.033],[.212,.026],[.247,.022],[.263,.023],[.285,.032],[.313,.033],
      [.337,.021],[.428,.019],[.445,.026],[.464,.031],[.476,.027],[.493,.03],[.564,.03],
      [.576,.034],[.587,.034],[.606,.026],[.644,.029],[.672,.034],[.682,.033],
      [.693,.026],[.7,.011],[.701,0]],23)
    for(const y of [.144,.19,.297,.46,.582]) {
      m.hoop(brass,[0,y,0],y===.144?.042:.032,.0039,26,7)
    }
    if (!i) whipping(m,[0,.612,0],.0295,.0051)
    // Cut seams at every scarf; alternate plies have staggered joints.
    for(const k of [-1,0,1]) {
      const p=k===0 ? heart : tone(oak, .78+.14*sin(i+2*k))
      const path = [[.49,-.014],[.492,-.016],[.567,-.016],[.571,-.012],
        [.571,.012],[.567,.016],[.492,.016],[.49,.014],[.49,-.014]]
      m.patch(p,20,path.length-1,(u,_v,_i,j)=>{
        const [r,z]=path[j], angle=(.002+u*.996+.29*k+.6*r)*pi/4
        return [r*sin(angle),r*cos(angle),.032*k+z,.83+.17*sin(pi*u),angle*r,z+r]
      },false,true)
    }
    for (const k of signs) {
      m.at([0,.531,.047*k],[k*pi/2,0,0],()=>bolt(m,zero,.011,pinchbeck))
      for(const angle of [.169,.388,.622]) {
        m.at([.529*sin(angle),.529*cos(angle),k*.049],[k*pi/2,0,0],()=>screw(m,zero,.007))
      }
    }
  }))
  m.at(zero,front,()=>{
    for (const k of signs) {
      for (const r of [.506,.555]) m.hoop(brass,[0,k*.047,0],r,.0045,113,7)
    }
    m.turn(heart,zero,[[-.163,.064],[-.115,.077],[-.099,.103],[-.067,.117],[.067,.117],
      [.084,.106],[.093,.099],[.103,.087],[.112,.082]],42)
    m.flutes(bronze,[0,.094,0],16,[[0,.093,0],[.012,.092,.015],[.026,.066,0]],.143)
    m.hoop(brass,[0,.113,0],.068,.005,36,7)
    m.disc(pinchbeck,[0,.126,0],.036,.025,8)
    // Windlass turning with the wheel, but not with the stationary rope.
    m.turn(oak,zero,[[-.269,.112],[-.252,.112],[-.245,.083],[-.129,.083],[-.122,.112],[-.108,.11]],38)
    for(const h of [-.252,-.12,.065]) m.hoop(brass,[0,h,0],.114,.0064,36,8)
  })
  rosette(m,[0,0,.137],.031,gilt)
}

export function steering(s: Stage, rudder: Group) {
  const helm = joint(s,'Helm · eight spokes and seized king spoke',-2.45,.96,5.55)
  carve(helm,'Jolly Roger · helm and drum',carveWheel)
  const frame=station(s,'Steering gear · the barrel and leads',-2.45,5.55)
  s.block(-2.45,5.55,1.419,.177)
  s.block(-2.45,5.454,.479,.35)
  carve(frame,'Knees · steering tackle to the tiller',m=>{
    // Hung bearing in front of the drum; two knees brace the stock.
    m.block(heart,[0,.073,-.096],[.479,.146,.35],.016)
    m.block(oak,[0,.517,-.098],[.155,.823,.094],.015)
    m.at([0,.96,-.093],front,()=>m.hoop(bronze,zero,.11,.019,40,12))
    for (const k of signs) {
      m.tube(heart,[[.194*k,.107,-.089],[.188*k,.212,-.089],[.116*k,.462,-.094],
        [.091*k,.764,-.098],[.042*k,.895,-.098]],[.041,.037,.029,.038,.049],15,22)
      for(const z of [-.217,.022]) bolt(m,[.134*k,.143,z],.016)
      m.hoop(bronze,[.143*k,.008,-.204],.04,.008,32,7)
    }
    // The two steering falls are continuations of the same spiral.
    m.tube(hemp,sequence(279,i=>{
      const a=pi*9*i/278
      return [.094*cos(a),.96+.094*sin(a),-.24+.106*i/278]
    }),.0121,13,0,false,.071)
    for(const k of signs) {
      const z=k===1 ? -.24 : -.134
      m.tube(hemp,[[k*.094,.96,z],[k*.102,.864,z],[k*.162,.37,-.195],
        [k*.154,.121,-.204],[k*.143,-.015,-.204]],.012,14,93,false,.071)
    }
  })
  function wheel(rad: number) {
    helm.rotation.z=rad
    // A .094 m drum takes up one fall and pays out the other on a
    // 1.74 m tiller. Stop the blade at thirty-five degrees each side.
    const limit=35*pi/180
    rudder.rotation.y=Math.max(-limit,Math.min(limit,-rad*.094/1.74))
  }
  return {helm,wheel}
}

/** Rhumb lines and coasts drawn on the same piece of paper as the route.
 * In 16:3 Peter reckons to make the Azores, then take to the air. */
function pilotChart() {
  return canvasMap(2048,1024,c=>{
    const rng=random(160321)
    const wash=c.createLinearGradient(0,0,1310,1024)
    wash.addColorStop(0,'#c8a26a')
    wash.addColorStop(.49,'#f3d9a2')
    wash.addColorStop(1,'#d6bb83')
    c.fillStyle=wash
    c.fillRect(0,0,2048,1024)
    for(let i=0;i<4800;i++) {
      c.fillStyle=i%2?'#fef9d81f':'#52371a17'
      c.fillRect(rng()*2048,rng()*1024,rng()*5,rng()*2)
    }
    c.strokeStyle='#60432c'
    c.lineWidth=4
    c.strokeRect(18,18,2012,988)
    c.strokeRect(30,30,1988,964)
    for(let j=0;j<83;j++) for(const y of [19,994]) {
      if(j%2===0) {
        c.fillStyle='#714535'
        c.fillRect(30+24*j,y,24,11)
      }
    }
    const rose=(x:number,y:number,r:number)=>{
      c.save()
      c.translate(x,y)
      for(let i=0;i<32;i++) {
        c.rotate(tau/32)
        c.lineWidth=1.35
        c.strokeStyle=i%4?'#72533161':'#395e6eaa'
        c.beginPath()
        c.moveTo(0,0)
        c.lineTo(0,-1800)
        c.stroke()
        const l=r*(i%2?.47:i%4?.78:1)
        c.fillStyle=i%2?'#9a3425':'#274c51'
        c.beginPath()
        c.moveTo(0,0)
        c.lineTo(-r*.075,-r*.24)
        c.lineTo(0,-l)
        c.closePath()
        c.fill()
        c.stroke()
      }
      for (const d of [.76,.83,1.18]) {
        c.strokeStyle='#573e2a'
        c.beginPath()
        c.arc(0,0,r*d,0,tau)
        c.stroke()
      }
      c.restore()
    }
    rose(391,317,95)
    rose(1170,728,57)
    rose(1210,165,37)
    function coast(points: number[][]) {
      c.lineWidth=3
      c.strokeStyle='#4f4135'
      c.fillStyle='#829474'
      c.beginPath()
      c.moveTo(points[0][0],points[0][1])
      for (const [x,y] of points.slice(1)) c.lineTo(x,y)
      c.closePath()
      c.fill()
      c.stroke()
    }
    coast([[2014,34],[1926,34],[1776,118],[1693,121],[1765,189],[1761,248],[1779,311],
      [1585,305],[1559,359],[1574,392],[1551,434],[1580,443],[1561,486],[1571,513],
      [1623,505],[1646,549],[1709,542],[1764,556],[1816,494],[1809,471],[1871,444],
      [1894,384],[1973,342],[2015,361]])
    coast([[2014,562],[1868,559],[1811,581],[1690,587],[1660,571],[1623,623],[1542,656],
      [1476,764],[1498,792],[1441,854],[1399,870],[1343,922],[1270,997],[2015,997]])
    for (const [x,y] of [[774,365],[792,344],[840,410],[865,424],[888,404],
      [910,427],[991,485],[1042,512],[1435,634],[1384,810],[1323,824],[1341,843]]) {
      coast([[x-13,y],[x+3,y-7],[x+16,y+3],[x+10,y+10],[x,y+9]])
    }
    c.textAlign='center'
    c.font='italic 39px Georgia'
    c.fillStyle='#523c2b'
    c.fillText('Azores',895,367)
    c.fillText('Madeira',1417,594)
    c.fillText('Canaries',1307,891)
    c.font='31px Georgia'
    c.fillText('N',391,188)
    c.fillText('ATLANTIC',652,668)
    c.fillText('OCEAN',722,711)
    c.lineWidth=4
    c.strokeStyle='#9d3522'
    c.beginPath()
    c.moveTo(154,927)
    c.quadraticCurveTo(455,561,858,427)
    c.stroke()
    for(let i=0;i<=14;i++){
      const t=i/14,x=154+602*t+102*t*t,y=927-732*t+232*t*t
      c.beginPath()
      c.arc(x,y,6.5,0,tau)
      c.stroke()
    }
  })
}

function binnacle(m: Workshop) {
  m.turn(heart,zero,[[0,.231],[.046,.231],[.063,.198],[.093,.169],[.74,.157],
    [.757,.18],[.794,.183],[.815,.158]],14)
  for(const h of [.124,.335,.725]) m.hoop(brass,[0,h,0],.168,.012,28,7)
  m.hoop(pinchbeck,[0,.929,0],.175,.011,60,9)
  for (const k of signs) {
    m.rod(bronze,[k*.169,.771,0],[k*.173,.93,0],.013)
    m.rod(iron,[k*.183,.93,0],[k*.123,.93,0],.007)
    m.rod(brass,[0,.93,k*.177],[0,.93,k*.121],.007)
  }
  m.turn(bronze,[0,.93,0],[[-.104,.046],[-.083,.11],[-.048,.132],[.025,.139],[.037,.13],
    [.033,.122],[-.041,.119]],50,1,false)
  m.disc(ivory,[0,.937,0],.121,.012,52)
  radial(64,(a,i)=>m.at([0,.944,0],[0,a,0],()=>{
    m.block(tar,[0,0,.108],[.002,.001,i%4?.011:.021])
    if(i%4===0) m.face(i%8?bottle:oxblood,[0,.001,0],[[0,0],[.009,.02],[0,i%8?.061:.093],[-.009,.02]])
  }))
  m.at([0,.948,0],[0,.071,0],()=>{
    for(const k of signs) m.face(k<0?oxblood:ebony,zero,[[0,.096*k],[.008,0],[-.008,0]])
  })
  m.bead(gilt,[0,.952,0],.007,12,6)
  m.turn(paint('glass'),[0,.965,0],[[0,.123],[.004,.087],[.006,0]],42,1,false)
  // An open hood protects the gimbals without hiding the compass card.
  m.patch(brass,42,9,(u,v)=>{
    const a=pi*(u-.5)*.94
    return [.187*sin(a),.868+.206*v,.187*cos(a),.78+.21*v,a*.187,v*.206]
  })
  m.tube(verdigris,sequence(39,i=>{
    const a=pi*(i/38-.5)*.94
    return [.187*sin(a),1.074,.187*cos(a)]
  }),.008,9)
}

export function navigation(s: Stage) {
  const chart=station(s,'Dead reckoning · Azores and the line of bearing',1.85,5.5,1.421,.86)
  const top=group(chart,0,.91,0,pi)
  top.rotation.order='YXZ'
  top.rotation.x=.119
  carve(chart,'Map locker · dovetailed legs',m=>{
    for(const k of signs) for(const j of signs) {
      const p:P=[.574*k,0,.307*j]
      m.turn(heart,p,[[0,.059],[.018,.065],[.054,.064],[.076,.04],[.206,.047],
        [.412,.031],[.582,.067],[.661,.047],[.7,.052],[.845+.119*p[2],.05]],20)
      m.hoop(brass,[p[0],.071,p[2]],.05,.007)
    }
    for(const k of signs) {
      m.block(heart,[.574*k,.24,0],[.058,.067,.61],.006)
      m.block(bottle,[.574*k,.748,0],[.054,.144,.62],.007)
    }
    m.block(heart,[0,.263,0],[1.17,.06,.047],.004)
    m.block(oak,[0,.759,0],[1.224,.14,.664],.012)
    m.at([0,.735,-.349],[0,pi,0],()=>{
      m.block(heart,zero,[1.1,.107,.033],.005)
      for(const k of signs) {
        m.at([k*.36,0,.024],front,()=>m.hoop(brass,[0,.023,.019],.037,.005,22,8))
        rosette(m,[k*.36,.014,.021],.03)
      }
      garland(m,[0,-.018,.021],.35,bronze)
    })
  })
  carve(top,'Chart rail · sliding battens and brass index',m=>{
    m.block(oak,[0,-.041,0],[1.38,.075,.78],.013)
    m.outline(heart,[0,.012,0],oval(1.371,.78,.038),.017,9)
    m.outline(brass,[0,-.025,0],oval(1.38,.78,.041),.004,8)
    for(const k of signs) {
      m.block(heart,[.628*k,.012,0],[.026,.028,.718],.005)
      for(const z of [-.307,.307]) screw(m,[.628*k,.026,z],.008)
    }
    for(let i=0;i<124;i++) {
      m.block(tar,[i*.01-.618,.029,.371],[.0015,.001,i%10?.007:.017])
    }
    for(const k of signs) m.block(verdigris,[k*.658,0,.321],[.039,.06,.119],.006)
  })
  const paper=new PlaneGeometry(1.271,.684,64,36), points=paper.attributes.position
  for(let i=0;i<points.count;i++) {
    const x=points.getX(i), y=points.getY(i)
    const fold=.002*(1+cos(x*20))**2 + .0015*sin(x*51+y*33)
    points.setZ(i,.001+fold*(1-(x/.636)**8))
  }
  paper.computeVertexNormals()
  const map=new MeshStandardMaterial({map:pilotChart(),side:DoubleSide,roughness:.81})
  mesh(top,paper,map,0,0,0).rotation.x=-pi/2
  carve(station(s,'Pedestal compass · two gimbals',.773,5.56,.493,.5),'Binnacle',binnacle)
}

export function bell(s: Stage) {
  const g=station(s,'Forward bell · three bells in the morning watch',1.51,-8.25,.436,.492)
  carve(g,'Bell and ornamental bracket',m=>{
    m.block(heart,[0,2.125,-.207],[.166,.531,.136],.017)
    m.rod(bronze,[0,2.193,-.173],[0,2.193,.03],.034,.024,14)
    m.at([0,2.098,0],front,()=>m.hoop(brass,zero,.074,.014,32,9))
    shell(m,[0,2.155,-.141],.141,gilt)
    m.turn(brass,[0,1.694,0],[[.035,.144],[.01,.179],[0,.186],[.009,.199],[.024,.204],
      [.037,.182],[.071,.153],[.133,.123],[.228,.103],[.257,.109],[.276,.101],
      [.298,.083],[.319,.049],[.338,.027]],56,1,false)
    for (const [y,r] of [[1.724,.192],[1.779,.149],[1.93,.104]]) {
      m.hoop(bronze,[0,y,0],r,.003,53,6)
    }
  })
  const clapper=joint(s,'Bell rope · wind off the river',1.51,1.987,-8.25)
  carve(clapper,'Clapper and braided sally',m=>{
    m.rod(iron,zero,[0,-.242,0],.014,.009,12)
    m.bead(bronze,[0,-.216,0],.039,20,12)
    m.tube(hemp,sequence(71,i=>[0,-.24-i*.006,0]),.014,15,0,false,.084)
    whipping(m,[0,-.623,0],.019,.0063,shroud)
    for(let i=0;i<22;i++) {
      const a=i*2.4
      m.tube(hemp,[[.011*sin(a),-.645,.011*cos(a)],[.017*sin(a),-.698,.018*cos(a)],
        [.026*sin(a),-.72-.047*cos(a*4),.026*cos(a)]],.0024,6)
    }
  })
  s.ticks.push(t=>{clapper.rotation.z=(s.late?.032:.168)*sin(1.67*t)*cos(.47*t)})
}
