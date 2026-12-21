import * as T from 'three'
import { brass, ebony, gilt, silver, tone, type Paint } from '../../../furniture/finishes'
import { garland, rosette, screw, shell } from '../../../furniture/ornament'
import { front, mix, pi, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { contact, half } from '../../../world/workshop'
import { lettering } from './pigment'
import { carve, chestnut, dye, frame, hemp, indigo, iron, linen, oak, rectangle, rim,
  station, velvet, zero } from './stonework'

const { cos,sin,exp,abs } = Math

function pavilion(m: Workshop, silk: boolean) {
  const print = silk?indigo:velvet
  for (const k of signs) {
    const x = k*1.741
    for (const z of [-1.949,-.081]) {
      m.turn(chestnut,[x,0,z],[[0,.073],[.044,.071],[.081,.058],[.144,.061],[.17,.041],
        [2.284,.04],[2.327,.057],[2.396,.068],[2.462,.052],[2.738,.042]],18)
      m.turn(brass,[x,2.71,z],[[0,.063],[.019,.07],[.044,.05],[.063,.035],[.134,.061],
        [.169,.047],[.208,.003]],16)
      for (const y of [.157,2.318,2.466]) m.hoop(brass,[x,y,z],y===.157 ? .057 : .052,.006)
      m.tube(hemp,sequence(71,j=>{
        const a = j*5*tau/70
        return [x+.053*sin(a),2.583+.094*j/70,z+.053*cos(a)]
      }),.009,7,0,false,.06)
    }
    m.rod(chestnut,[x,2.637,-2.127],[x,2.637,.309],.036,.036,12)
    for (const z of [-.081,-1.949]) m.rod(oak,[x,2.246,z],[x*.791,2.64,z],.021,.021,8)
    m.rod(chestnut,[x,2.693,-.019],[x,3.135,-1.015],.029,.024,10)
    m.rod(chestnut,[x,2.693,-1.979],[x,3.135,-1.015],.029,.024,10)
  }
  for (const [z,h] of [[-2.114,2.632],[-1.015,3.13],[.08,2.651]]) {
    m.rod(oak,[-1.937,h,z],[1.937,h,z],.039,.039,16)
    for (const k of signs) m.bead(brass,[k*1.939,h,z],.048)
  }
  // Cut every stripe between the same sagging battens; follow the folds
  // with the gold cord instead of stretching a flat fringe across them.
  const strip = 3.94/15
  for (let j=0;j<15;j++) {
    const p = j%2===0?print:linen
    const canvas = (u: number,v: number): P => {
      const x = -1.97+(j+u)*strip, d = abs(v-.5)*2
      return [x,3.202-.485*d-.064*sin(pi*d)-.041*cos(x*.82)+.013*cos(19*x)*d,-2.124+v*2.347]
    }
    m.patch(p,7,18,(u,v)=>[...canvas(u,v),.94+.05*cos(7*u),strip*u,2.38*v])
    for (const side of [0,1]) {
      const hem = (u: number,v: number): P=>{
        const [x,y,z] = canvas(u,side)
        return [x,y-(.21+.113*sin(u*pi))*v,z+.041*sin(u*5+2*j)*v]
      }
      m.patch(p,16,7,(u,v)=>[...hem(u,v),.94+.05*sin(u*5+j),strip*u,v*.32])
      m.tube(gilt,sequence(19,i=>hem(i/18,.96)),.005,6)
      const [x,y,z] = hem(.5,.989)
      m.turn(brass,[x,y,z],[[-.071,.012],[-.019,.006],[-.01,.013],[0,.008]],10)
    }
    m.tube(hemp,sequence(25,i=>canvas(0,i/24)),.005,5)
  }
  for (const x of [-1.345,1.345]) {
    m.rod(iron,[x,2.653,-.095],[x,2.653,.133],.012)
    m.at([x,2.635,.08],front,()=>m.hoop(iron,zero,.023,.005,16))
  }
  for (const x of [-.79,.79]) {
    m.rod(brass,[x,2.741,-.014],[x,3.215,-.681],.014)
    m.rod(chestnut,[x,2.926,-.512],[x,3.339,-.512],.017)
  }
  m.block(chestnut,[0,3.235,-.511],[2.512,.398,.056],.014)
  rim(m,brass,rectangle(0,3.235,2.357,.314),[[0,-.48],[.011,-.47],[.019,-.47],[.031,-.485]])
  for (const x of [-1.203,1.203]) rosette(m,[x,3.235,-.462],.049,gilt)
}

function counter(m: Workshop) {
  // The two counter footprints and the .94 m edge are also the marks
  // used by the merchant and the mask maker. Keep their work spaces open.
  for (const x of [-1.651,-.525,.525,1.651]) for (const z of [-.555,-.091]) {
    m.turn(chestnut,[x,0,z],[[0,.069],[.049,.073],[.071,.048],[.146,.037],[.201,.055],[.243,.051],
      [.302,.033],[.621,.041],[.694,.065],[.744,.046],[.829,.074],[.883,.077]],16)
    m.hoop(brass,[x,.202,z],.054,.004)
  }
  m.block(oak,[0,.205,-.323],[3.455,.041,.583],.007)
  m.block(chestnut,[0,.799,-.324],[3.543,.192,.599],.009)
  for (let i=0;i<4;i++) {
    const z = -.65*(i+.5)/4
    m.block(tone(oak,1-.11*(i%2)),[0,.907,z],[3.598,.066,.161],.005)
    for (const k of signs) screw(m,[1.531*k,.939,z],.006,iron)
  }
  for (let i=0;i<6;i++) {
    const x = (i-2.5)*.548
    m.block(chestnut,[x,.511,-.051],[.511,.502,.064],.012)
    rim(m,oak,rectangle(x,.511,.428,.39),[[0,-.018],[.013,-.004],[.026,.002],[.032,-.018]])
    shell(m,[x,.42,-.016],.153,brass)
    garland(m,[x,.308,-.009],.41,brass)
    m.at([x,.758,-.006],front,()=>m.hoop(iron,zero,.042,.005,16))
  }
  for (let i=-7;i<=7;i++) {
    m.block(tone(chestnut,i%2?1.1:.91),[.23*i,1.346,-1.988],[.225,1.972,.046],.009)
  }
  for (const y of [.961,1.376,1.805]) {
    m.block(oak,[0,y,-1.867],[3.496,.047,.251],.008)
    m.block(brass,[0,y,-1.741],[3.456,.019,.01],.003)
  }
}

const porcelain = dye(ebony,0xf1dfbe)
const masks = [porcelain,dye(ebony,0x84202a),dye(ebony,0x224350),ebony]

/** A pierced pasteboard shell, shaped over a two-part negative. Each half
 * runs from the almond-shaped eye opening to the contour. Cheek, orbital
 * hollow, bridge and lips are in the form, not painted onto an ellipsoid. */
export function volto(m: Workshop, style: number) {
  const full = style===0 || style===3, raised = style===2
  const field = masks[style], trim = style===1?silver:gilt
  const hull: XY[] = [[.089,0],[.09,.022],[raised ? .118 : .086,raised ? .082 : .041],[.064,.054],[.038,.059],
    [.021,.049],[0,raised ? .073 : .043],[0,.011],[0,-.009],[0,-.028],[0,full?-.108:-.049],
    [.019,full?-.102:-.027],[.041,full?-.091:-.035],[.063,full?-.068:-.028],[.079,full?-.046:-.019],[.086,-.018]]
  const dome = (x: number,y: number) => {
    const bump = (a: number,b: number,w: number,h: number)=>exp(-(((x-a)/w)**2+((y-b)/h)**2))
    return .018-.052*(x/.089)**2-.007*(y/.078)**2+.009*bump(.052,-.026,.025,.016)
      +.012*bump(.037,.024,.031,.013)-.011*bump(.032,0,.027,.016)
      +(raised ? .068 : .038)*bump(0,-.033,.014,.024)+.012*bump(0,-.012,.011,.037)
      +(full ? .024*bump(0,-.066,.047,.034) : 0)
  }
  for (const k of signs) {
    const shellAt = (u: number,v: number,extra=0): P=>{
      const n = u*hull.length, i = Math.floor(n), j = (i+1)%hull.length
      const [a,b] = hull[i%hull.length], [d,f] = hull[j]
      const end = mix(a,d,n-i), top = mix(b,f,n-i)
      const angle = Math.atan2(top,end-.033)
      const x = mix(.033+.022*cos(angle),end,v)
      const y = mix(.012*sin(angle)*(1-.38*abs(cos(angle)))+.002*cos(angle),top,v)
      return [x*k,y,dome(x,y)+extra]
    }
    m.patch(field,64,15,(u,v)=>[...shellAt(u,v),.83+.19*sin(v*pi)],true,k>0)
    m.patch(tone(linen,.64),64,9,(u,v)=>shellAt(u,v,-.0034),true,k<0)
    m.tube(trim,sequence(64,i=>shellAt(i/64,0,-.001)),.0021,7,0,true)
    // Stop the cording at the centre seam. No doubled strip over the nose.
    m.tube(trim,sequence(57,i=>shellAt((.625+.75*i/56)%1,1,-.001)),.0024,7)
    for (let i=0;i<11;i++) {
      const [x,y,z] = shellAt((i+1)/36,.89,.001)
      m.bead(trim,[x,y,z],.00174,7,4)
    }
    m.tube(trim,sequence(27,i=>{
      const x = .013+.058*i/26, y = .022+.01*sin(pi*i/26)
      return [x*k,y,dome(x,y)+.001]
    }),.0013,5)
    if (full) {
      m.tube(style===0?velvet:trim,sequence(21,i=>{
        const x = .019*i/20, y = -.067+.0027*sin(1.4*pi*i/20)
        return [x*k,y,dome(x,y)+.001]
      }),[.0016,.0024,.0006],6)
    }
    m.tube(style===2?indigo:velvet,[[.086*k,0,-.035],[.097*k,-.022,-.054],[.109*k,-.079,-.062],
      [.089*k,-.116,-.073]],.0033,6,16)
  }
  if (raised) for (let j=0;j<4;j++) {
    m.at([.072,.028,-.016],[.1,0,.23-.385*j],()=>{
      const vane = (u: number,v: number): P=>[.023*(u-.5)*sin(pi*v)+.018*v*v,.127*v,-.023*v*v]
      m.patch(j%2?velvet:indigo,7,14,(u,v)=>[...vane(u,v),.81+.16*cos(28*u+64*v)])
      m.tube(gilt,sequence(13,i=>vane(.5,i/12)),.0012,4)
    })
  }
}

function masksForSale(g: T.Group) {
  const shelf: T.Matrix4[] = [], displays: T.Matrix4[][] = masks.map(()=>[])
  for (const [i,h] of [1,1.418,1.851].entries()) {
    for (let j=0;j<10;j++) {
      const x = (j-4.5)*.327, a = .125*sin(2.4*j+i)
      shelf.push(frame(x,h-.016,-1.858,a))
      displays[(j+2*i)%4].push(frame(x,h+.163,-1.789,a,-.08,.059*sin(j+3*i)))
    }
  }
  for (const k of signs) for (let j=0;j<3;j++) {
    const x = k*(.802+.32*j), z = -.281-.132*(j%2)
    const angle = -k*.08*j
    shelf.push(frame(x,.94,z,angle))
    displays[(j+(k>0?0:2))%4].push(frame(x,1.119,z+.069,angle,-.139,.032*j))
  }
  carve(g,'Mask maker · ebony display easels',m=>{
    m.turn(chestnut,zero,[[0,.071],[.014,.077],[.023,.043],[.03,.024],[.051,.011],
      [.148,.008],[.154,.014],[.17,.012]],14)
    for (const k of signs) m.tube(brass,[[0,.165,0],[.041*k,.162,.019],[.071*k,.149,.046],
      [.076*k,.173,.049]],.0037,6,9)
  },shelf)
  displays.forEach((places,i)=>carve(g,`Cartapesta · ${['volto','colombina','crest','moretta'][i]}`,m=>volto(m,i),places))
  carve(g,'Chalk, shell gold and brushes',m=>{
    m.turn(dye(ebony,0xc58f55),[.568,.94,-.367],[[0,.074],[.024,.071],[.116,.052],[.129,.059],[.146,.056],
      [.15,.047],[.121,.042]],24)
    for (let j=0;j<8;j++) {
      const a = j*tau/8
      m.at([.568,.974,-.367],[.21*sin(a),0,.226*cos(a)],()=>{
        const h = .194+.03*cos(j*3)
        m.rod(chestnut,zero,[0,h,0],.004)
        m.turn(brass,[0,h,0],[[0,.006],[.014,.007],[.021,.005]],9)
        m.bead(j%2?oak:linen,[0,h+.027,0],[.006,.013,.006],9)
      })
    }
    for (let j=0;j<4;j++) {
      m.disc(tone(linen,1-j*.07),[-.547,.95+j*.008,-.201],.068,.008,22)
    }
  })
}

function bolt(m: Workshop,p: Paint) {
  m.at(zero,front,()=>{
    m.disc(p,zero,.092,.433,30)
    m.disc(oak,[0,.224,0],.024,.028,19)
    m.tube(tone(p,.63),sequence(151,i=>{
      const a = i*tau/15, r = .024+.068*i/150
      return [r*sin(a),.217,r*cos(a)]
    }),.0024,5)
    for (const k of signs) m.hoop(brass,[0,k*.128,0],.092,.0024)
  })
}

function draper(g: T.Group) {
  const colors = [velvet,indigo,dye(velvet,0x307167),dye(velvet,0xe39b47),dye(velvet,0xbc6573),linen]
  const names = ['damask','indigo','lagoon','ochre','madder','batiste']
  const places: T.Matrix4[][] = colors.map(()=>[])
  for (const k of signs) for (let j=0;j<4;j++) {
    places[(j+(k>0?2:0))%6].push(frame(k*(.831+j*.196),1.033,-.356))
    if (j>0) places[(j+(k>0?0:3))%6].push(frame(k*(.73+j*.196),1.196,-.354))
  }
  for (let j=0;j<14;j++) {
    places[(j*7)%6].push(frame((j-6.5)*.227,2.059,-1.823,0,half).scale(new T.Vector3(.94,.94,.94)))
  }
  colors.forEach((p,i)=>carve(g,`Silk · ${names[i]}`,m=>bolt(m,p),places[i]))
  carve(g,'Suit lengths, folded ribbons and shears',m=>{
    for (let i=0;i<11;i++) {
      const x = (i-5)*.301
      for (let j=0;j<5;j++) {
        const y = 1.025+.069*j
        m.block(colors[(i+2*j)%6],[x+.011*cos(i+j),y,-1.839],[.274,.066,.238],.024)
        m.tube(gilt,[[x-.109,y,-1.725],[x,y,-1.717],[x+.109,y,-1.725]],.0018)
      }
      const p = colors[(i+2)%6]
      m.turn(oak,[x,1.401,-1.829],[[0,.084],[.013,.084],[.016,.043],[.269,.043],[.273,.084],[.288,.084]],17)
      for (let j=0;j<6;j++) {
        m.disc(j%2?p:colors[(i+j)%6],[x,1.437+j*.042,-1.829],.073,.038,18)
      }
    }
    for (const k of signs) {
      m.at([-.39,.949,-.304],[0,k*.126,0],()=>{
        m.hoop(brass,[0,0,-.12],.036,.005,20,6)
        m.tube(silver,[[0,0,-.091],[0,0,.043],[0,0,.165]],[.006,.011,.001],6)
      })
      const drape = (u: number,v: number): P => [k*(.64+.169*u+.024*sin(7*v)),.945-.366*v,.032-.106*exp(-37*v)+.012*cos(9*u)]
      m.patch(k>0?velvet:indigo,11,17,(u,v)=>[...drape(u,v),.91+.08*cos(9*u),.2*u,.39*v])
      for (const u of [.051,.935]) m.tube(brass,sequence(19,j=>drape(u,j/18)),.003,4)
    }
    screw(m,[-.39,.957,-.304],.009)
  })
}

function stall(s: Stage, x: number,z: number,silk: boolean) {
  const name = silk?'Seta e nastri':'Mascareri'
  const g = station(s.fixed,`Mercato · ${name}`,x,z,silk?0:half)
  function block(z0: number,d: number) {
    if (silk) s.block(x,z+z0,3.6,d)
    else s.block(x+z0,z,d,3.6)
  }
  block(-.325,.65)
  block(-1.875,.32)
  contact(g,0,.001,-.323,4.72,1.43)
  contact(g,0,.001,-1.925,4.61,.92)
  carve(g,'Merchants · sewn awning, pegs and battens',m=>pavilion(m,silk))
  carve(g,'Merchants · carved bench at 94 cm',counter)
  lettering(g,name.toUpperCase(),0,3.235,-.479,2.34,.307,silk?'#193735':'#572126')
  if (silk) draper(g)
  else masksForSale(g)
}

export function market(s: Stage) {
  stall(s,-6,-2,false)
  stall(s,5.35,-7,true)
}
