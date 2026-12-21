import { Group, Quaternion } from 'three'
import { brass, gilt, ivory, paint } from '../../../furniture/finishes'
import { model, pi, ring, sequence, type P } from '../../../furniture/workshop'
import { ease, hold, peak, point, vec, type Direction, type Performer } from '../direction'
import { animal } from '../fauna'
import { axis, cos, course, place, sin, tau } from './air'

// A rippled quadrant chart held at one corner; a navigator even has
// soundings. Both bird and cargo lean into the gust at the corner.
function chart() {
  return model('A chart of the windy corner',m=>{
    const sea=paint('satin',0xe0dcb3), ink=paint('satin',0x30494f), island=paint('satin',0x87995d)
    const map=(x:number,y:number,z=0):P=>[x,y,z+.008*sin(x*75)+.003*sin(y*33)]
    m.patch(sea,42,10,(u,v)=>map(.26*u,-.157*v),false,true)
    m.patch(ivory,42,10,(u,v)=>map(.26*u,-.157*v,-.0006))
    for (let i=1;i<6;i++) {
      m.tube(ink,sequence(36,j=>map(.006+j*.007,-.024*i,.0004)),.00032)
      m.tube(ink,sequence(15,j=>map(i*.043,-.006-j*.01,.0004)),.00032)
    }
    m.patch(island,26,12,(u,v)=>{
      const x=.03+.135*u, w=.034*(.79+.24*cos(29*u))*sin(pi*u)**.5
      return map(x,-.083+(2*v-1)*w+.016*sin(8*u),.0012)
    })
    for (let i=0;i<8;i++) {
      const a=i*pi/4
      m.rod(i%2 ? brass : ink,map(.21,-.047,.002),
        map(.21+.021*sin(a),-.047+.021*cos(a),.008),.0028,.0002)
    }
    m.bead(gilt,map(.21,-.047,.004),.0038)
  })
}

export function navigators(d:Direction, approach:number, corner:number, leave:number) {
  for (const [i,species] of (['gull','swallow'] as const).entries()) {
    const bird=animal(d.s,species), map=chart()
    if (i) map.scale.setScalar(.51)
    d.s.live.add(map)
    const lane=course(d,[1,12,4+i,-8,-1.22,0,0],[approach,3,2.46+i*.6,-2,-1.56,.03,-.24],
      [corner,.4-i*1.03,2.12+.75*i,-.56,-1.04,.27,.77],
      [leave,-2.2,3.1+.66*i,-2.9,-2.95,-.17,-.8],[3.4,2.2,8,-22,2.43,-.18,.3])
    d.block((p,t)=>{
      bird.root.visible=map.visible=p<3.4
      place(bird.root,lane(t))
      const fold=peak(p,approach,corner,leave)
      bird.sample({phase:t+.38*i,wings:1,pitch:.35*fold,turn:.43*fold})
      map.position.copy(point(bird.jaw))
      map.rotation.set(.34*sin(t*4)+.67*fold,.49*sin(t*2.7)-.3,-.18-.41*fold)
    })
  }
}

// Torn heel of a small cottage loaf. The far 53 mm is in the beak,
// the narrow end in the fingers. Ragged crust, open crumb and butter.
function bread() {
  return model('Buttered crust',m=>{
    const crust=paint('satin',0xab5824), crumb=paint('satin',0xf4d8a0)
    const butter=paint('lacquer',0xffdb7f), pit=paint('satin',0xb38452)
    const width=(v:number)=>.025*(.42+.72*sin(pi*v)**.55)+.002*sin(32*v)
    m.patch(crust,32,26,(u,v)=>{
      const a=tau*u, grain=.00084*cos(47*v+3*a)*cos(9*a-4*v)
      return [width(v)*cos(a)+grain,(.009+grain)*sin(a),.081*v-.022,
        .82+.06*sin(6*a)+.19*cos(v*39+a)]
    },true)
    m.patch(crumb,36,20,(u,v)=>{
      const x=(2*u-1)*width(v), y=.0093-.0029*(u-.5)**2+.0008*sin(u*32)*sin(v*53)
      return [x,y,.081*v-.022,.9+.08*cos(v*43)*sin(u*37)]
    },false,true)
    for (const end of [0,1]) {
      m.at([0,0,.081*end-.022],[end ? pi/2 : -pi/2,0,0],()=>{
        m.face(crumb,[0,0,0],ring(width(end),32,.009))
      })
    }
    for (let i=0;i<88;i++) {
      const v=(i+.5)/88
      m.bead(pit,[width(v)*.87*cos(i*17),.0092,.081*v-.022],
        [.001+.0006*cos(i),.00042,.0012+.0006*sin(i*5)],7,4)
    }
    for (let i=0;i<6;i++) m.bead(butter,[-.009+i*.003,.0105,.015+.001*cos(4*i)],
      [.003,.0026,.021+.003*sin(i)],12,6)
  })
}

/** Meet the beak twice in VII's long sentence. John remembers one
 * success in XXIII; in his version the bird does not get the bit back. */
export function snatch(d:Direction, a:Performer, chase:number, take:number, away:number, back?:number) {
  const eagle=back===undefined, bird=animal(d.s,eagle ? 'eagle' : 'gull')
  const loaf=bread(), beak=new Group()
  beak.name=eagle ? 'Eagle · crust end' : 'Gull · crust end'
  beak.position.z=.053
  loaf.add(beak)
  d.s.live.add(loaf)
  const lane=eagle ? course(d,[21.4,-9,4,-7,1.2,0,0],[chase,-3,2.37,-1,.94,.26,-.34],
    [take,-.81,1.54,.22,2.62,.13,.11],[away,1.93,2.23,.58,1.27,-.13,.4],
    [24.55,13,6,-7,1.97,-.19,-.31]) :
    course(d,[6,-11,3,-9,1,.12,.17],[chase,-3.2,2.35,-2.6,1.12,0,-.23],
      [take,-.26,1.53,.56,-2.67,.1,.35],[d.at(7,'then the birds'),-1.4,2.39,-.28,-1.6,-.1,.74],
      [back,.84,1.5,.75,-2.56,.26,-.44],[away,3.25,2.3,-1,1.91,-.2,-.49],
      [d.at(7,'good-will'),-2.45,2.7,-2.8,-1.18,-.14,.41],[8,-16,5,-15,-2.37,-.16,.1])
  const bite=d.phase(take), recover=back ? d.phase(back) : Infinity
  const eat=eagle ? d.phase(away) : Infinity
  const side=eagle ? 'right' : 'left'
  const s=eagle ? -1 : 1
  const end=eagle ? 24.55 : 8
  const start=eagle ? 21.4 : 6
  d.block((p,t)=>{
    bird.root.visible=p>=start && p<end
    place(bird.root,lane(t))
    const open=hold(t,bite-.15,bite+.23,recover-.32,recover+.08)
    bird.sample({phase:t,wings:1,pitch:.24*open,turn:s*.29*peak(t,bite,bite+.63,bite+1.2),bite:.17+.71*open})
  })
  d.contact((p,t)=>{
    loaf.visible=p>=start && p<end && t<eat+.25
    const clasp=hold(t,bite-.12,bite-.03,recover+.04,recover+.15)
    const reach=hold(t,bite-.7,bite-.07,Math.min(recover,eat)+.12,Math.min(recover,eat)+.71)
    const meet=peak(t,bite-.42,bite,bite+.52)+peak(t,recover-.57,recover,recover+.33)
    const gather=hold(t,bite+.1,bite+.59,recover-.68,recover-.1)
    const lip=ease(t,eat-.73,eat-.02)
    const palm=a.at(eagle ? 'armR' : 'armL').add(axis(a,s*(.23-.18*gather),-.067+.1*meet,.22))
      .lerp(a.at('lips').add(axis(a,0,-.032,.051)),lip)
    const grip=a.hand(side,palm,reach,.19+.59*clasp,.08+.48*clasp)
    const carried=hold(t,bite-.025,bite+.025,recover-.025,recover+.025)
    // At transfer the bird isn't merely turned towards the object:
    // constrain its animated beak socket to the far end of the crust.
    const q=new Quaternion().setFromAxisAngle(vec(0,1,0),s*(.45+.61*gather))
    q.slerp(a.pivot.quaternion,lip)
    if (lip) q.multiply(new Quaternion().setFromAxisAngle(vec(1,0,0),-2.57*lip))
    loaf.quaternion.copy(q)
    const tip=beak.position.clone().applyQuaternion(q)
    const jaw=point(bird.jaw)
    const delta=grip.clone().add(tip).sub(jaw).multiplyScalar(ease(meet,.02,.97))
    bird.root.position.add(delta)
    loaf.position.copy(jaw.add(delta).sub(tip)).lerp(grip,carried)
    loaf.scale.setScalar(1-.98*ease(t,eat,eat+.25))
  })
}
