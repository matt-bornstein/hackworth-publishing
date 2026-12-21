import { Vector3, type Group } from 'three'
import { brass, bronze, ebony, gilt, paint, silver, tone, type Paint } from '../../../furniture/finishes'
import { front, mix, oval, pi, radial, ring, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group } from '../../../world/workshop'
import { bolt, carve, heart, iron, joint, linen, oak, station, zero } from '../ship/yard'
import { line } from './line'

const { sin, cos, sqrt } = Math
const japanned = paint('lacquer', 0x132b2c), apple = paint('veneer', 0xd39a67)
const red = paint('batiste', 0xa7382b), braid = paint('batiste', 0xf9c570)
const side: P = [0,0,-pi/2] // lathe along +X
const bed = .794, axle = .969, throat = -.036, stitch = .094
const crankY = axle-.045, crankZ = throat-sqrt(.072**2-.045**2)
const seat = -3.4, stationZ = 3.2

/** Ebonised drawer pulls, a brace to each foot and a rack for the reels.
 * The two aprons stop short of the knees. */
function cabinet(m: Workshop) {
  m.block(heart,[0,.715,0],[1.084,.034,.539],.009,.04)
  m.block(oak,[0,.746,0],[1.12,.032,.56],.006,.061)
  for (const i of [0,.012]) m.outline(i ? heart : brass,[0,.762,0],oval(1.08-2*i,.518-2*i,.047,9),.0018)
  for (const k of signs) {
    for (const l of signs) {
      const foot: P = [.456*k,0,.181*l]
      m.turn(heart,foot,[[0,.035],[.009,.045],[.054,.031],[.068,.04],[.082,.034],
        [.136,.027],[.168,.046],[.181,.046],[.186,.032],[.536,.032],[.572,.051],
        [.586,.049],[.59,.039],[.612,.043],[.7,.045]],20)
      m.flutes(apple,foot,12,[[.19,.033,0],[.207,.037,.005],[.493,.042,.005],[.537,.033,0]],.24)
      for (const y of [.064,.162,.57]) m.hoop(brass,[foot[0],y,foot[2]],y===.064?.038:.045,.0035)
      m.rod(iron,[k*.456,.18,l*.181],[k*.456,.561,-l*.181],.009,.016,12)
    }
    m.rod(heart,[k*.456,.14,-.18],[k*.456,.14,.18],.028,.028,16)
    m.block(heart,[k*.451,.63,0],[.133,.126,.42],.008)
    m.block(oak,[k*.451,.633,-.217],[.122,.111,.019],.004)
    m.at([k*.451,.633,-.227],[-pi/2,0,0],()=>{
      m.disc(brass,zero,.026,.005)
      m.turn(ebony,zero,[[0,.014],[.014,.009],[.022,.023],[.033,.022],[.037,.011]],18)
      bolt(m,[0,.037,0],.005)
    })
  }
  m.block(heart,[0,.138,.17],[.936,.06,.05],.009)
  m.at([0,0,-.48],zero,()=>{
    for (const k of signs) for (const l of signs) {
      m.turn(heart,[.145*k,0,.125*l],[[0,.021],[.018,.025],[.053,.017],[.089,.027],
        [.118,.018],[.31,.021],[.35,.036],[.379,.024],[.407,.026]],16)
      m.rod(apple,[k*.145,.12,0],[k*.145,.12,l*.125],.012)
    }
    for (const k of signs) m.rod(apple,[-.145,.14,k*.125],[.145,.14,k*.125],.016)
    m.block(heart,[0,.4,0],[.42,.036,.38],.009,.043)
    m.mould(paint('damask',0x616147),zero,[
      [.416,oval(.392,.36,.04)],[.429,oval(.409,.37,.041)],[.44,oval(.38,.345,.05)]])
    m.outline(apple,[0,.429,0],oval(.408,.371,.041),.0021)
    for (let i=-5;i<=5;i++) m.bead(brass,[i*.033,.405,-.19],.0055)
  })
  m.at([-.443,.762,.121],[0,.13,0],()=>{
    m.block(heart,[0,.01,0],[.14,.02,.149],.004)
    for (const k of signs) for (const l of signs) {
      const h=.041+.007*k-.009*l
      m.disc(brass,[k*.032,.068,l*.033],.003,.107)
      m.disc(k===l ? red : l<0 ? linen : braid,[k*.032,.025+h/2,l*.033],.023,h)
      for (const y of [.023,.028+h]) m.disc(apple,[k*.032,y,l*.033],.027,.006)
      for (let i=1;i<12;i++) m.hoop(k===l ? tone(red,.82) : l<0 ? tone(linen,.9) : tone(braid,.75),
        [k*.032,.026+i*h/12,l*.033],.023,.00055,20)
    }
  })
}

/** The fish swims towards the bobbin. The arched castings have an open
 * throat and an open end: look in from starboard to see the eccentric. */
function ironwork(m: Workshop) {
  const lip=oval(.553,.305,.041,8), edge=oval(.565,.317,.047,8)
  const aperture=oval(.068,.069,.006).map<XY>(([x,z])=>[x+stitch-.032,z+throat])
  m.mould(japanned,[.032,bed,0],[[-.032,lip],[-.026,edge],[-.006,edge],[0,lip]],false)
  m.face(japanned,[.032,bed,0],lip,false,undefined,[aperture])
  // A real opening in the throat plate for the needle, two long ones
  // for the serrated feed. The bottom of the well is below the stroke.
  m.face(ebony,[.032,bed-.027,0],aperture)
  const holes=[ring(.003,16),...[-.026,.026].map(off=>oval(.0047,.037,.001).map<XY>(([x,z])=>[x+off,z]))]
  m.face(silver,[stitch,bed+.0008,throat],oval(.09,.083,.009),false,undefined,holes)
  for (const path of holes) m.mould(iron,[stitch,bed,throat],[[-.004,path],[.0008,path]],false)
  for (const k of signs) for(const x of [.052,.34]) {
    m.block(bronze,[x,.771,k*.21],[.034,.019,.057],.003)
    m.block(japanned,[x,.798,k*.21],[.012,.049,.023],.003)
    m.at([x,bed+.03,k*.21],side,()=>{
      m.disc(brass,zero,.016,.017)
      m.disc(heart,zero,.009,.037)
    })
  }
  for (const r of [0,.007]) m.outline(gilt,[.032,bed,.0],oval(.539-r*2,.292-r*2,.034,8),.0013)
  for (const z of [-.113,.113]) for (const x of [-.209,.276]) {
    bolt(m,[x,bed,z],.005,brass)
    m.at([x,bed,z],zero,()=>radial(8,a=>m.at(zero,[0,a,0],()=>{
      m.outline(gilt,[0,.0005,.014],ring(.0029,10,.006),.00061)
    })))
  }
  m.at([-.158,bed,throat],zero,()=>{
    m.turn(japanned,zero,[[0,.074],[.009,.071],[.016,.06],[.021,.059],[.044,.046],
      [.103,.042],[.141,.047],[.18,.042],[.205,.025]],36,1.12)
    for (const y of [.012,.039,.11]) m.outline(gilt,[0,y,0],
      ring(y===.012?.067:y===.039?.049:.044,36,y===.012?.075:y===.039?.055:.049),.0017)
    m.at([0,.076,-.05],[-pi/2,0,0],()=>{
      m.disc(brass,zero,.031,.006,32)
      m.disc(japanned,[0,.004,0],.025,.003,32)
      m.hoop(gilt,[0,.006,0],.022,.0011)
      m.face(gilt,[0,.006,0],[[-.017,.008],[-.016,-.008],[-.009,-.003],[.002,-.01],
        [.017,0],[.007,.005],[.012,.013],[0,.006],[-.008,.002]])
      m.bead(ebony,[.009,.0068,0],.0017)
    })
  })
  m.tube(japanned,[[-.159,.916,throat],[-.145,.957,throat],[-.104,.969,throat],[-.028,.974,throat],
    [.031,.971,throat],[.066,.969,throat]], [.041,.05,.045,.038,.036,.043],28,36)
  m.tube(gilt,[[-.136,.909,-.078],[-.121,.944,-.079],[-.065,.948,-.067],
    [.024,.951,-.067],[.061,.946,-.069]],.00135,8,18)
  for (let i=0;i<6;i++) for(const k of signs) {
    m.at([-.102+.027*i,.967,-.078+.006*sin(i*.59)],[pi/2,.05,-.42*k],()=>{
      m.outline(gilt,[0,0,.007*k],ring(.0034,12,.009),.00087)
    })
  }
  m.at([.052,axle,throat],side,()=>{
    m.disc(brass,zero,.044,.006,36)
    m.turn(japanned,zero,[[.003,.045],[.014,.043],[.025,.039]],32)
  })
  // Silver face plate, separate needle guide and a forked presser foot.
  m.block(iron,[stitch,.9,throat+.034],[.044,.153,.019],.005)
  m.block(japanned,[stitch,.859,throat],[.062,.064,.049],.008)
  m.disc(silver,[stitch,.843,throat],.013,.052)
  m.disc(brass,[stitch,.817,throat],.012,.007)
  for (const z of [-.028,.03]) bolt(m,[stitch,.893,throat+z],.004,brass)
  for (const k of signs) {
    m.rod(silver,[stitch+.009*k,bed+.026,throat+.017],[stitch+.009*k,bed+.004,throat+.017],.004)
    m.tube(silver,[[stitch+.009*k,bed+.004,throat+.02],[stitch+.009*k,bed+.004,throat],
      [stitch+.009*k,bed+.004,throat-.012],[stitch+.009*k,bed+.011,throat-.018]],.003,9,12)
    for (let i=0;i<7;i++) m.block(ebony,[stitch+.036*k,bed+.0009,throat-.03+.01*i],[.01,.0002,.001])
  }
  // Reel pin and tension discs. The last two ceramic eyes move with
  // the take-up and the needle, below.
  m.disc(brass,[-.064,1.055,throat],.003,.105)
  m.at([.031,.969,-.088],[-pi/2,0,0],()=>{
    for (const y of [-.004,.003]) m.disc(silver,[0,y,0],.016,.004)
    m.disc(bronze,zero,.005,.032)
    m.flutes(brass,zero,12,[[.011,.01,.001],[.019,.01,.001]])
  })
  m.at([stitch,.846,-.065],front,()=>m.hoop(brass,zero,.005,.0015))
  // Fixed pillow block for the separate hand drive.
  m.tube(iron,[[-.183,.81,-.06],[-.262,.843,-.085],[-.279,crankY,crankZ]],.011,12,15)
  m.at([-.279,crankY,crankZ],side,()=>m.disc(brass,zero,.017,.027))
}

function cog(m: Workshop, finish: Paint, teeth: number) {
  const pitch = .0015*teeth
  // Pitch diameters 108 : 36. Thin roots leave running clearance between
  // the rounded tooth tips. The rims only meet at the pitch point.
  m.disc(finish,zero,pitch-.003,.01,teeth*2)
  radial(teeth,a=>m.at(zero,[0,a,0],()=>m.block(finish,[0,0,pitch-.0004],[.0042,.01,.006],.00075)))
  m.hoop(brass,[0,-.0053,0],pitch-.006,.0016,teeth*2)
  m.disc(bronze,zero,.009,.022)
}

function transmission(root: Group) {
  const handle = group(root,-.304,crankY,crankZ)
  handle.name = 'Sailmaker · 36 teeth'
  carve(handle,'Hand wheel · bronze driving dog',m=>{
    m.at(zero,side,()=>cog(m,bronze,36))
    m.block(brass,[-.017,.027,0],[.008,.084,.017],.003)
    m.at([-.02,0,0],side,()=>m.disc(bronze,zero,.013,.009))
    m.rod(silver,[-.017,.061,0],[-.124,.061,0],.005)
  })
  const grip = group(handle,-.069,.061,0)
  grip.name = 'Sailmaker · free-running handle'
  carve(grip,'Boxwood grip and end ferrules',m=>m.at(zero,side,()=>{
    m.turn(apple,zero,[[-.05,.013],[-.046,.017],[-.04,.016],[-.024,.013],[.019,.013],
      [.037,.018],[.044,.017],[.048,.013]],20)
    for (const k of signs) m.disc(brass,[0,k*.048,0],.016,.005)
    m.disc(silver,[0,-.053,0],.007,.005,8)
  }))
  const wheel = group(root,0,axle,throat)
  wheel.name = 'Sailmaker · through shaft'
  const pin = group(wheel,stitch,.017,0)
  pin.name = 'Sailmaker · crank pin'
  carve(wheel,'Pierced flywheel, pinion, shaft and eccentric',m=>{
    m.rod(iron,[-.318,0,0],[stitch,0,0],.006,.006,16)
    const bearing = Math.atan2(throat-crankZ,axle-crankY)
    // Local +Z is the first tooth; subtract half a tooth pitch so the
    // drive teeth meet the spaces in the twelve-tooth pinion.
    m.at([-.304,0,0],[4*bearing-pi/12,0,0],()=>m.at(zero,side,()=>cog(m,brass,12)))
    m.at([-.247,0,0],side,()=>{
      m.disc(japanned,zero,.022,.047,30)
      m.hoop(japanned,zero,.089,.01,64,12)
      for (const k of signs) m.hoop(brass,[0,.008*k,0],.089,.0032,60,7)
      radial(7,a=>m.at(zero,[0,a,0],()=>{
        m.tube(japanned,[[0,0,.017],[.01,0,.039],[.006,0,.069],[0,0,.087]],
          [.008,.005,.004,.008],11,14)
        m.bead(brass,[.006,-.004,.069],.003)
      }))
    })
    m.at([.08,0,0],side,()=>{
      m.disc(bronze,zero,.027,.007)
      m.disc(silver,[-.017,.013,0],.004,.026)
    })
  })
  return {handle, grip, wheel, pin}
}

function shuttle(root: Group, thread: Paint) {
  const conrod = group(root,stitch), bar = group(root,stitch,0,throat)
  conrod.name = 'Sailmaker · connecting rod'
  bar.name = 'Sailmaker · needle bar'
  const needle = group(bar,0,-.09,0)
  needle.name = 'Sailmaker · needle point'
  carve(conrod,'Silvered straps and split bearings',m=>{
    for (const y of [0,-.076]) m.at([0,y,0],side,()=>{
      m.hoop(brass,zero,.007,.0031,24,9)
      m.disc(bronze,[0,.005,0],.005,.003,8)
    })
    m.rod(silver,[0,-.008,0],[0,-.069,0],.0048,.0038,12)
  })
  carve(bar,'Chuck, eyed needle and clamp',m=>{
    m.disc(iron,[0,-.024,0],.005,.06)
    m.disc(brass,[0,-.054,0],.007,.011)
    m.at([.006,-.055,0],side,()=>m.disc(silver,zero,.004,.011,10))
    m.rod(silver,[0,-.057,0],[0,-.0855,0],.0015,.00092,12)
    for (const k of signs) m.rod(silver,[k*.00051,-.0855,0],[k*.00054,-.0882,0],.00034)
    m.rod(silver,[0,-.0882,0],[0,-.09,0],.00087,.00017)
  })
  const takeup = group(root,.048,.979,-.089), bobbin = group(root,-.064,1.047,throat)
  takeup.name = 'Sailmaker · take-up'
  bobbin.name = 'Sailmaker · reel'
  carve(takeup,'Crooked thread lifter',m=>{
    m.at(zero,front,()=>m.disc(brass,zero,.007,.031))
    m.tube(silver,[[0,0,0],[.016,.012,0],[.025,.024,.001],[.04,.024,0]],.0028,8,12)
    m.at([.045,.024,0],front,()=>m.hoop(brass,zero,.005,.0016))
  })
  carve(bobbin,'Thread reel · crossed winding',m=>{
    for (const k of signs) m.disc(apple,[0,k*.027,0],.028,.006)
    m.disc(thread,zero,.023,.052,32)
    m.tube(tone(thread,.79),sequence(353,i=>[.023*cos(i*pi/8),.048*(i/352-.5),.023*sin(i*pi/8)]),.00067)
    m.block(brass,[.015,.03,0],[.007,.001,.003])
  })
  const runs = sequence(5,()=>line(root,'Sailmaker · cotton',thread,.00056))
  return (angle: number, paid: number) => {
    const z = .017*sin(angle), y = axle+.017*cos(angle)
    conrod.position.set(stitch,y,throat+z)
    conrod.rotation.x = Math.asin(z/.076)
    bar.position.y = y-sqrt(.076**2-z*z)
    takeup.rotation.z = .59*cos(angle-.73)
    bobbin.rotation.y = paid/.023
    const high = new Vector3(.045,.024,0).applyQuaternion(takeup.quaternion).add(takeup.position)
    const points = [new Vector3(-.064,1.051+.018*sin(paid*3),throat-.023),new Vector3(.031, .982,-.088),
      high,new Vector3(stitch,.846,-.065),new Vector3(stitch,bar.position.y-.087,throat),new Vector3(stitch,bed+.003,throat)]
    runs.forEach((run,i)=>run(points[i],points[i+1]))
  }
}

function sail(root: Group, wool: Paint, thread: Paint) {
  const rolls = signs.map(k=>{
    const roll=group(root,.196,bed+.03,k*.21)
    carve(roll,'Lap of the bolt',m=>m.at(zero,side,()=>{
      m.disc(wool,zero,.03,.252,40)
      for (const i of signs) {
        for(let j=0;j<7;j++) m.hoop(tone(wool,.74),[0,.126*i,0],.014+.00235*j,.00068)
        m.disc(heart,[0,.13*i,0],.01,.01)
      }
      for (const x of [-.101,.098,.104]) m.hoop(thread,[0,x,0],.03,.001)
      m.rod(tone(wool,.76),[0,-.123,.03],[0,.123,.03],.0008)
    }))
    return roll
  })
  const fold=group(root)
  fold.name='Sailmaker · hem'
  carve(root,'Folded selvedge',m=>{
    m.patch(wool,36,64,(u,v)=>{
      const z=.412*(v-.5), x=.07+.252*u
      const y=bed+.002+.007*u**2*(1+sin(33*u+6*v))*sin(pi*v)**2
      return [x,y,z,1,x,z]
    },false,true)
    m.block(tone(wool,.92),[.081,bed+.0028,0],[.022,.0018,.412],.0006)
    for(const x of [.295,.3]) m.tube(thread,sequence(65,i=>{
      const u=(x-.07)/.252, v=i/64
      return [x,bed+.002+.007*u**2*(1+sin(33*u+6*v))*sin(pi*v)**2,.412*(v-.5)]
    }),.001)
  })
  carve(fold,'New stitches',m=>{
    for(let i=0;i<48;i++) m.rod(thread,[stitch,bed+.0032,throat+.005*i],[stitch,bed+.0032,throat+.005*i+.0037],.00068)
  })
  const dogs=group(root,stitch,bed,throat)
  dogs.name='Sailmaker · feed dogs'
  carve(dogs,'Hardened feed teeth',m=>{
    for(const k of signs) {
      m.block(iron,[k*.026,-.003,0],[.004,.005,.03],.00034)
      for(let i=-4;i<=4;i++) m.at([k*.026,0,i*.0032],[.277,0,0],()=>{
        m.block(silver,zero,[.004,.0023,.0014],.00028)
      })
    }
  })
  return (paid:number,phase:number) => {
    // Both rollers feed at the lower tangent. The last row is hidden
    // in the lap; the repeat is exactly one stitch. The teeth return
    // below the plate with the cloth stationary and the needle down.
    for (const roll of rolls) roll.rotation.x=-paid/.03
    fold.position.z=paid-.005*Math.floor(paid/.005)
    dogs.position.z=throat-.0025*cos(tau*phase)
    dogs.position.y=bed+.0026*sin(tau*phase)-.0017
  }
}

/** One crank revolution drives three needle strokes. A full stroke
 * advances five millimetres, but ONLY on the upper half of its travel.
 * Returning to an earlier fraction rewinds reel, cloth and needle. */
export function machine(s: Stage) {
  const frame = station(s,'Sailmaker · sewing table',seat,stationZ,1.12,.56)
  s.block(seat,stationZ-.48,.42,.38)
  carve(frame,'Sailmaker · sea chest and stool',cabinet)
  carve(frame,'Sailmaker · fish on the arm',ironwork)
  const root=joint(s,'Ship’s sewing machine',seat,0,stationZ)
  const {handle, grip, wheel, pin}=transmission(root)
  const coat = s.setting.id.startsWith('peter-pan-16-')
  const stitchAt=shuttle(root,coat ? braid : red)
  const wind=sail(root,coat ? paint('damask',0x643348) : linen,coat ? braid : red)
  const guide = group(root,.199,bed+.028,-.128)
  guide.name = 'Sailmaker · guiding hand'
  function sew(turns: number) {
    const angle=tau*turns
    handle.rotation.x=angle
    grip.rotation.x=-angle
    wheel.rotation.x=-3*angle
    const n=turns*3+.25, u=Math.min(1,(n-Math.floor(n))*2)
    const paid=.005*(Math.floor(n)+u*u*(3-2*u))
    wind(paid,n)
    stitchAt(-3*angle,paid)
    guide.position.z=-.125+.013*sin(.4*angle)
    guide.position.x=mix(.19,.212,.5+.5*sin(.24*angle))
  }
  sew(0)
  return { root, grip, guide, pin, wheel, sew }
}
