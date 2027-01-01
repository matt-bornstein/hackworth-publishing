import { paint, tone } from '../../../furniture/finishes'
import { pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { group, random, spark } from '../../../world/workshop'
import type { Visit } from '../story'
import { rooms } from './bank'
import { birch, carve, chain, copper, gold, half, ink, iron, knot, oak, origin, type Home } from './bench'

const { sin, cos } = Math
const glass = paint('glass', 0xffe7b8), wick = paint('filament', 0xffcc79)

/** A bell like the cup of a wild flower, scalloped all round, with a
 * pierced copper calyx above the light and a real open chimney below. */
function lamp(m: Workshop) {
  m.turn(copper,origin,[[.132,.136],[.144,.146],[.152,.158],[.16,.15],[.164,.136],
    [.186,.117],[.197,.077],[.208,.07],[.22,.073],[.232,.051],[.243,.02]],46)
  for(const [y,r] of [[.139,.14],[.158,.152],[.219,.071],[-.114,.137]]) m.hoop(gold,[0,y,0],r,.004,48,8)
  m.turn(glass,origin,[[-.137,.066],[-.13,.076],[-.123,.072],[-.101,.079],
    [-.076,.094],[-.032,.102],[.05,.096],[.09,.072],[.146,.064]],48,1,false)
  m.turn(iron,origin,[[-.158,.02],[-.139,.066],[-.121,.071],[-.104,.047],[-.091,.024]],32)
  m.turn(wick,origin,[[-.091,.016],[-.062,.032],[-.017,.038],[.025,.027],[.088,0]],28)
  m.at([0,.26,0],[half,0,0],()=>m.hoop(gold,origin,.023,.004,24))
  radial(12,(a,i)=>m.at(origin,[0,a,0],()=>{
    m.tube(gold,[[0,.17,.094],[0,.149,.143],[0,.052,.145],[0,-.069,.138],[0,-.115,.137]],
      [.003,.005,.003,.003,.004],7,18)
    m.tube(copper,[[0,.193,.084],[.021,.163,.121],[.028,.137,.142],[0,.087,.158],[-.028,.137,.142],
      [-.021,.163,.121],[0,.193,.084]],.0035,7,24)
    m.bead(gold,[0,.137,.151],[.009,.013,.008],10,6)
    m.patch(glass,12,16,(u,v)=>{
      const a=(u-.5)*tau/12, q=(.3+.7*sin(u*pi))*v
      const r=.147-.02*v+.024*sin(pi*q)
      return [r*sin(a),.143-.232*v-.049*sin(pi*u)*v,r*cos(a),1,r*a,v*.21]
    })
    if (i%3===0) m.rod(gold,[0,-.115,.139],[0,-.14,.051],.004)
  }))
}

/** Only the lamp in the room that holds the tableau is the shadow key.
 * The small fire bowls supply their own moving, unshadowed radiance. */
export function lamps(h: Home, v: Visit) {
  const focus = v.beat==='sand' ? 0 : v.beat==='tea' ? 3 : 5
  const points: P[] = [[.3,2.75,-.92],[0,2.49,-10.31],[-11.96,2.56,.37],
    [12.62,2.67,-.21],[22.44,2.58,-.25],[.31,2.59,11.31]]
  const beams: P[] = [[-.21,.68,-2.22],[0,.7,-10],[-12,.7,0],
    [12,.74,-1.24],[22.6,.68,0],[0,.63,10.58]]
  rooms.forEach((r,i)=>{
    const near=i===focus, pos=points[i], name=r.name+' · the cowslip lantern'
    const g=h.place(name,pos)
    chain(h,g,0,.282,0,r.crown-pos[1]-.203)
    h.stamp(g,'Pierced copper calyx · honey glass',origin,origin,lamp)
    spark(g,0,0,0,0xffd496,.72,.24)
    if(near) {
      h.s.practical(name, { at:pos, aim:beams[i], near:.289, angle:1.24,
        intensity:i===0?19.3:14.25, range:8.55, color:0xffe5bc })
    } else {
      h.s.lightAt(...pos,0xffe2b4, i===0?11.7:9.7,7.81).name=name
    }
  })
}

/** A trivet, radiating splits in the billets, glowing cracks and scallops
 * of fire, each split with a paler inner brushstroke. */
export function embers(h: Home, at: P, yaw: number, name: string) {
  const rand=random(390)
  const g=h.place(name,at,yaw)
  carve(g,m=>{
    m.turn(iron, origin,[[0,.264],[.02,.312],[.033,.317],[.057,.289],[.073,.275],[.026,.233]],41, .74)
    for(const k of signs) {
      m.rod(iron,[k*.261,.03,.184],[k*.261,.151,.177],.012,.009)
      m.bead(gold,[k*.261,.16,.177],.016,12,6)
    }
    for(let i=0;i<6;i++) {
      m.at([.01,.083+.021*(i%3),.107*cos(i)],[.18*sin(i),.84*i,.09*cos(i)],()=>{
        const r=.035+.008*rand()
        m.rod(knot,[-.211,0,0],[.211,0,0],r,r,19)
        for(const k of signs) m.at([.211*k,0,0],[0,0,half*k],()=>{
          m.disc(oak,origin,r,.004)
          for(const radius of [.52*r,.74*r]) m.hoop(ink,[0,-.002,0],radius,.0012,15)
          m.rod(birch,[0,-.003,0],[r*.86,-.003,0],.0008,.0017)
        })
        for(let j=0;j<5;j++) m.at(origin,[j*tau/5,0,0],()=>{
          m.tube(j%2 ? tone(ink,.54) : wick, sequence<P>(9,t=>[(t-4)*.045,r*.97,.006*sin(j+4*t)]),
            [.001,.006,.003,.001],6)
        })
      })
    }
  })
  const tongues = sequence(8,i=>{
    const x=.167*sin(2.4*i), z=.107*cos(2.4*i)
    const root=group(h.s.live, at[0]+x*cos(yaw)+z*sin(yaw),at[1]+.125,at[2]+z*cos(yaw)-x*sin(yaw))
    root.name=name+' · paper flames'
    carve(root,m=>{
      m.tube(wick,[[0,-.021,0],[.012,.043,0],[0,.117,.012],[.027,.207,0],[.019,.231,0]],
        [.016,.043,.027,.011,.001],11,18)
      m.tube(tone(copper,2.21),[[0,.017,.031],[-.012,.051,.031],[-.018,.109,.019],[.004,.163,.011]],
        [.009,.03,.016,.001],9,14)
    })
    return root
  })
  const light=h.s.lightAt(at[0],at[1]+.235,at[2],0xff994c,2.6,4.9)
  light.name=name
  spark(g,0,.17,0,0xffb664,1.13,.36)
  h.s.script!.details.push(t=>{
    const flare=.055*sin(13*t)+.078*cos(t*6.3)
    light.intensity=1.87*(1+flare)
    tongues.forEach((o,i)=>{
      o.rotation.z=.194*sin(i*3+5*t)+flare
      o.scale.y=.72+.26*sin(i*13+t*7+cos(t))+.114*sin(3*t)+flare
    })
  })
}
