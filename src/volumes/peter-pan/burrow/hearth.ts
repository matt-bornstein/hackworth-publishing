import { paint, tone } from '../../../furniture/finishes'
import { mix, pi, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { bolt, rivet, scroll } from '../../../world/boroughs/relief'
import { half, random } from '../../../world/workshop'
import { ash, bark, brass, bronze, clamp, flax, indigo, iron, joint, scarlet,
  shale, stone, string, whipping, zero, type Lodge } from './atelier'
import { cut, rock, root } from './bark'
import { droop, stocking } from './textiles'

const { cos, sin } = Math
const grate: P = [-4.33,0,.32]

/** The flue narrows where it enters the great root. The throat is open,
 * with thick overlapping cheeks projecting in front of the lining. */
function fireplace(m: Detail) {
  const rand=random(704)
  m.block(tone(shale,.52),[0,.061,-.046],[3.31,.14,1.108],.041,.161)
  m.block(tone(stone,.18),[0,1.482,-.603],[3.41,3.1,.16],.021)
  for (let j=0;j<11;j++) {
    for (let i=-4;i<=4;i++) {
      const x=(i+(j%2-.5)*.4)*.353
      const soot = .31+.064*cos(i+j)-.17*sin(pi*j/13)*cos(x*1.74)
      rock(m,tone(stone,soot),[x,.209+.211*j,-.505],
        [.20,.13,.056+rand()*.054],i*74+j*91)
    }
  }
  for (let i=0;i<16;i++) {
    const x=(i-7.5)*.209
    rock(m,tone(i%3?shale:stone,.44+.19*rand()),[x,.087,.39],[.124,.086,.133],i+419)
  }
  for (const k of signs) {
    m.block(tone(stone,.47),[k*1.511,1.084,-.123],[.253,2.2,.881],.097)
    for (let j=0;j<10;j++) {
      rock(m,tone(stone,.56+.36*rand()),[k*1.492,.212+j*.208,.181],
        [.197,.14,.235],j+k*37)
      rock(m,tone(shale,.37+.38*rand()),[k*1.401,.213+j*.208,-.267],
        [.15,.144,.264],j+k*21)
    }
    m.rod(iron,[k*1.37,.13,.397],[k*1.37,2.218,.397],.018,.017,14)
    for (const y of [1.729,2.079]) m.hoop(brass,[k*1.37,y,.397],.024,.005)
  }
  for (let i=-6;i<=6;i++) {
    rock(m,tone(stone,.41+.28*rand()),[i*.244,2.271,.134],[.167,.173,.243],i*39)
  }
  m.block(tone(stone,.49),[0,2.363,.047],[3.392,.14,.714],.036)
  m.patch(tone(shale,.76),63,27,(u,v)=>{
    const x = (u-.5)*2, bulge = .075*cos(14*x+v)
    return [x*mix(1.721,.227,v),2.4+v*1.387,.37-.35*v+bulge*(1-.9*v)-.41*x**6,
      .83+.094*sin(31*x),u*2.4,v*1.48]
  })
  for (let i=-4;i<=4;i++) {
    const x=i/4
    m.tube(tone(stone,.49),sequence(12,j=>{
      const v=j/11
      return [x*mix(1.721,.227,v),2.414+v*1.387,.377-.35*v+.075*cos(14*x+v)*(1-.9*v)-.41*x**6]
    }),[.028,.031,.016],9)
  }
  // Heavy iron fire dogs with brass knobs and open scroll feet.
  for (const k of signs) {
    const x=k*.514
    m.beam(iron,[x,.24,-.376],[x,.24,.312],.043,.039,.004)
    m.turn(iron,[x,0,.307],[[.177,.033],[.277,.028],[.286,.039],[.316,.039],
      [.332,.029],[.511,.018],[.528,.035],[.554,.026]],21)
    m.bead(brass,[x,.585,.307],[.036,.044,.036],17,11)
    for (const j of signs) {
      m.tube(iron,[[x,.31,.312],[x+.037*j,.231,.321],[x+.116*j,.168,.368]],.014,8,13)
      scroll(m,bronze,[x+.119*j,.22,.37],.044,-half,j)
    }
    m.block(iron,[x,.185,-.349],[.04,.123,.042],.004)
  }
  // Slightly buckled bars over a charcoal bed; individual spaces between them.
  for(let i=-4;i<=4;i++) {
    const z=i*.057
    m.tube(tone(iron,.69),[[-.59,.272,z],[0,.253,z],[.59,.272,z]],.012,9,14)
  }
  m.mould(tone(shale,.2),[0,.116,0],[[0,[[-.64,-.272],[-.64,.273],[.64,.273],[.64,-.272]]],
    [.057,[[-.72,-.287],[-.72,.297],[.72,.297],[.72,-.287]]]])
  // The stand remains even when the pot, too, is make-believe.
  m.at([-1.18,0,.34],zero,()=>{
    m.hoop(iron,[0,.399,0],.138,.014,42,9)
    radial(3,a=>m.at(zero,[0,a,0],()=>{
      m.tube(iron,[[0,.109,.179],[0,.309,.131],[0,.397,.144],[0,.403,.087]],.012,10,16)
      m.bead(bronze,[0,.388,.147],.015)
    }))
  })
}

function billet(m: Detail) {
  const p = tone(bark,.54)
  root(m,[[0,0,0],[.01,.412,.006],[.004,.674,-.009],[0,1.11,0]],
    [.068,.059,.064,.054],7,p,24)
  for (const k of signs) m.at([0,k<0?0:1.11,0],[k<0?pi:0,0,0],()=>cut(m,zero,k<0?.069:.056,441))
  for(let i=0;i<27;i++) {
    const a = i*2.4,t=(.5+.5*cos(i))*1.02
    m.tube(tone(bark,.214),[[.064*sin(a),t,.063*cos(a)],[.066*sin(a+.05),t+.04,.067*cos(a+.05)],
      [.064*sin(a),t+.091,.061*cos(a)]],.006,5,6)
  }
}

function kettle(m: Detail) {
  // Especially important in 7:6: Wendy can look into an EMPTY pot.
  m.turn(bronze,zero,[[-.183,.124,.62],[-.176,.149],[-.162,.162],[-.147,.173],[-.062,.205],
    [.014,.214],[.097,.211],[.137,.201],[.146,.201],[.157,.213],[.167,.211],[.17,.203],
    [.162,.199],[.147,.196],[.123,.193],[.04,.203],[-.048,.197],[-.133,.167],
    [-.159,.135],[-.17,.091],[-.17,.008]],62)
  m.hoop(brass,[0,.164,0],.211,.005,61,9)
  for (const y of [-.071,-.056,.069,.084]) m.hoop(tone(bronze,.65),[0,y,0],.212-y*y*.69,.0027,57,7)
  radial(31,a=>m.at(zero,[0,a,0],()=>rivet(m,brass,[0,.119,.206],.0056)))
  for (const k of signs) m.at([k*.205,.082,0],[0,k*half,0],()=>{
    m.tube(iron,[[-.06,0,0],[-.068,.017,.047],[-.055,.023,.066],
      [.05,.023,.066],[.068,.017,.047],[.06,0,0]],.011,9,19)
    for (const j of signs) m.at([j*.06,0,0],zero,()=>{
      m.disc(brass,[0,0,0],.016,.022)
      bolt(m,iron,zero,.011)
    })
  })
  m.disc(tone(iron,.27),[0,-.166,0],.113,.005,39)
}

/** A pair of pegged drying lines. The load rolls down out of the rolled
 * hems when Wendy shakes the washing out in front of the fire. */
function washing(lodge: Lodge) {
  const root = joint(lodge.s.live,'Two fibre strings',grate,half)
  const clothes = joint(root,'The washing',[0,1.64,.4])
  lodge.draw(root,'Braided flax lines',m=>{
    droop(m,string,[0,1.64,.4],2.74,.089,.0054)
    droop(m,string,[0,1.989,.126],2.75,.076,.0058)
    for(const k of signs) {
      whipping(m,[1.37*k,1.729,.4],.023,.004,6)
      m.rod(iron,[1.37*k,1.84,.303],[1.37*k,2.095,.126],.015)
      whipping(m,[1.37*k,2.065,.126],.023,.004,4)
    }
  })
  function peg(at: P) {
    lodge.copy(clothes,'A forked clothes peg',m=>{
      for (const k of signs) m.beam(ash,[.009*k,-.054,0],[0,.019,0],.009,.013,.002)
      m.turn(ash,zero,[[.012,.007],[.022,.012],[.035,.01],[.041,.006]],13)
      m.hoop(bronze,[0,.015,0],.009,.0019)
    },at,half)
  }
  for(const [i,x] of [-.88,-.635,-.397,.037,.264,.755,.97].entries()) {
    const y=.089*(x/1.37)**2,size=.84+.069*sin(i*4)
    lodge.draw(clothes,`Stocking on the line · ${i}`,m=>stocking(m,
      [flax,indigo,flax,scarlet,flax,indigo,flax][i],size,false),[x,y-.416*size,0],.24*cos(6*i))
    peg([x,y,0])
  }
  for (const [i,x] of [-.96,.041,.888].entries()) {
    const w = [.43,.59,.56][i], h=[.51,.61,.46][i]
    const paper = [flax,paint('batiste',0xb4ccbf),flax][i]
    const y = (t: number)=> .349+.076*((x+w*(t-.5))/1.375)**2
    lodge.draw(clothes,'Hemmed napkin',m=>{
      const point=(u:number,v:number):P=>{
        const a = tau*u*3.62+sin(5*v+i)
        return [x+w*(u-.5),y(u)-v*h+.016*cos(a)*v,-.274+.025*sin(a)*v+.009*cos(17*u)]
      }
      m.patch(paper,46,31,(u,v)=>[...point(u,v),.89+.116*sin(19*u),w*u,h*v],false,true)
      for(const t of [0,.066,.94,1]) m.tube(i===1?scarlet:indigo,sequence(46,j=>point(j/45,t)),.003,5)
      for(const t of [0,1]) m.tube(flax,sequence(31,j=>point(t,j/30)),.004,6)
    })
    for(const t of [.13,.87]) peg([x+w*(t-.5),y(t),-.274])
  }
  return (amount: number) => {
    clothes.visible=amount>0
    clothes.scale.y=.012+.988*clamp(amount)
  }
}

export function hearth(lodge: Lodge) {
  lodge.piece('An enormous fieldstone hearth',grate,half,fireplace)
  lodge.s.block(-4.392,.32,1.25,3.40)
  for (let i=0;i<5;i++) {
    lodge.stamp('Split billets on the dogs',billet,[-4.51+i*.098,.35+.033*sin(i*2),.86],
      [-half,.042*sin(i*7),0],[.78+.14*cos(i),.98,.94],.59+.11*sin(i))
  }
  const bowl = lodge.draw(lodge.s.live,'The pot Wendy watches',kettle,[-3.99,.60,1.50],half)
  return {
    pot(amount: number) {
      bowl.visible=amount>0
      bowl.scale.setScalar(.002+.998*clamp(amount))
      bowl.position.y=mix(.417,.60,clamp(amount))
    },
    wash:washing(lodge),
  }
}
