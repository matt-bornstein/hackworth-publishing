import { Group, Sprite, SpriteMaterial } from 'three'
import { brass, bronze, gilt, paint, silver, walnut } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { front, oval, pi, radial, sequence, signs, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { canvasMap } from '../../../world/workshop'
import { build, letters } from '../london/atelier'
import { blueSteel, cream, hinge, obstacle, origin, oxblood, pane } from './joinery'

const {sin,cos,sqrt} = Math
const black = paint('metal',0x292d31), iron = paint('bindings',0x675956)
const green = paint('lacquer',0x1e5345), teak = paint('veneer',0xbc6729)
const wine = paint('damask',0x824140)
const size=.747, rail=-.85

/** A suburban tank engine; no separate tender to get between Michael and
 * his coach. All stations along Z are measured from the first-class door.
 * Axle midpoints are at the actual rail height plus the rolling radius. */
function buffers(m:Workshop, z:number) {
  m.block(oxblood,[0,.119,z],[2.681,.242,.168],.01)
  for (const k of signs) {
    m.at([k*.872,.117,z],front,()=>{
      m.turn(black,origin,[[.04,.163],[.097,.163],[.115,.121],[.211,.082],[.302,.079],
        [.335,.188],[.354,.194],[.373,.152]],28)
      radial(5,a=>screw(m,[.125*sin(a),.098,.125*cos(a)],.012))
    })
    m.tube(blueSteel,[[k*.117,.06,z+.076],[k*.114,-.102,z+.169],[k*.042,-.139,z+.211]],.021,9,10)
  }
  m.tube(iron,[[0,.117,z+.081],[0,.063,z+.284],[0,-.152,z+.276],[0,-.093,z+.192]],.027,11,12)
}

function axles(g:Group, r:number, zs:number[], driving=false) {
  const wheels: Group[]=[]
  const key=driving?'Driving wheel · crank and counterweight':'Flanged wheel · axle bearing'
  const centre = rail+r
  const template = hinge(g,key,origin,m=>{
    m.at(origin,[0,0,-pi/2],()=>{
      // Tyre, flange on the inside of each rail, and rolled inner arris.
      m.turn(iron,origin,[[-.104,r-.097],[-.104,r+.018],[-.081,r+.028],[-.058,r],
        [.055,r],[.072,r-.018],[.072,r-.072],[.041,r-.1],[-.104,r-.097]],64,1,false)
      m.hoop(cream,[0,.073,0],r-.053,.006,57)
      radial(driving?18:12,(a,i)=>m.at(origin,[0,a,0],()=>{
        m.tube(green,[[0,.009,.075],[0,.013,.17],[0,.018,r-.131],[0,.01,r-.065]],
          [.039,.025,.021,.031],7)
        if (driving && i>=7 && i<=11) m.block(green,[0,.019,r*.758],[.211,.074,.184],.008)
      }))
      m.turn(black,origin,[[-.096,.073],[-.049,.112],[.079,.109],[.091,.085],[.113,.071]],21)
      m.disc(brass,[0,.111,0],.062,.018,14)
      if (driving) {
        m.block(blueSteel,[0,.034,.15],[.118,.067,.356],.027)
        m.turn(iron,[0,0,.272],[[.066,.081],[.099,.089],[.132,.061],[.243,.052]],16)
        m.disc(silver,[0,.251,.272],.047,.024,6)
      }
    })
  })
  for (const z of zs) for (const k of signs) {
    const w = !wheels.length?template:template.clone()
    if (w!==template) g.add(w)
    w.position.set(k*.744,centre,z)
    w.scale.x=k
    wheels.push(w)
  }
  build(g,'Axleboxes, hangers and spring leaves',m=>{
    for (const z of zs) {
      m.rod(black,[-.743,centre,z],[.743,centre,z],.067,.067,12)
      for (const k of signs) {
        const x=.557*k
        m.block(blueSteel,[x,centre,z],[.168,.226,.25],.03)
        for (let i=0;i<4;++i) {
          const d=.437-.041*i, y=centre+.162+i*.019
          m.tube(black,[[x,y,z-d],[x,y-.042,z],[x,y,z+d]],.012,6,8)
        }
        for (const j of signs) m.rod(bronze,[x,centre+.131,z+.363*j],[x,.287,z+.363*j],.019)
      }
    }
  })
  return (travel:number) => {
    for (const w of wheels) w.rotation.x = travel/r
  }
}

function motor(g:Group) {
  const stations = [7.787,9.528,11.269]
  const drive = axles(g,size,stations,true)
  const bogie = axles(g,.425,[6.19,12.84])
  const rods = signs.map(k=>{
    const crank = hinge(g,'Coupling rod',origin,m=>{
      m.block(blueSteel,origin,[.046,.086,3.496],.009)
      for (const i of [-1,0,1]) m.at([0,0,1.741*i],[0,0,-pi/2],()=>{
        m.disc(iron,origin,.087,.076,18)
        m.hoop(brass,[0,.038,0],.064,.011)
        m.disc(silver,[0,.052,0],.043,.026,6)
      })
    })
    const beam = hinge(g,'Main connecting rod',origin,m=>{
      m.block(iron,[0,0,1.308],[.043,.107,2.616],.012)
      m.block(blueSteel,[0,0,.031],[.086,.147,.159],.015)
      m.rod(silver,[0,0,2.416],[0,0,2.656],.041,.042,12)
    })
    const piston = hinge(g,'Sliding crosshead',origin,m=>{
      m.block(blueSteel,origin,[.147,.153,.236],.018)
      m.rod(silver,origin,[0,0,.814],.038,.038,12)
    })
    return (travel:number) => {
      const a=travel/size, z=9.528+.272*cos(a), y=-.272*sin(a)
      crank.position.set(k*.916,rail+size+y,z)
      beam.position.set(k*1.036,rail+size+y,z)
      beam.rotation.x = Math.asin(y/2.616)
      piston.position.set(k*1.036,rail+size,z+sqrt(2.616**2-y*y))
    }
  })
  return (travel:number) => { drive(travel); bogie(travel); rods.forEach(set=>set(travel)) }
}

function engine(m:Workshop) {
  m.block(black,[0,.234,9.447],[1.189,.361,8.419],.026)
  m.block(green,[0,.701,9.453],[2.492,.083,8.223],.021)
  m.at([0,1.274,7.123],front,()=>{
    m.turn(green,origin,[[0,.698],[.108,.736],[4.39,.732],[4.421,.756],[4.49,.756]],48)
    for (let i=0;i<6;++i) {
      const z=i*.68+.611
      m.hoop(black,[0,z,0],.736,.03,48)
      m.hoop(gilt,[0,z,0],.765,.0063,48)
    }
    m.turn(black,origin,[[4.477,.773],[5.872,.773],[5.909,.747],[5.912,.628],
      [5.943,.627],[5.979,.603],[6.068,.531],[6.113,.417],[6.161,.092]],48)
    radial(28,a=>screw(m,[.684*sin(a),5.91,.684*cos(a)],.022,blueSteel))
    m.rod(silver,[0,6.176,0],[.496,6.165,0],.026)
    m.rod(blueSteel,[0,6.183,0],[0,6.195,.367],.03)
    m.hoop(brass,[0,6.206,0],.121,.017)
  })
  m.turn(black,[0,1.908,12.439],[[0,.337],[.141,.319],[.183,.247],[.776,.222],
    [.813,.268],[.898,.275],[.917,.221],[.463,.199]],32)
  m.hoop(bronze,[0,2.778,12.439],.266,.013,32)
  m.turn(green,[0,1.963,9.611],[[0,.369],[.086,.301],[.446,.291],[.547,.26],[.619,.143],[.641,0]],28)
  m.hoop(brass,[0,2.032,9.611],.314,.014,32)
  for (const k of signs) {
    const x=1.071*k
    m.at([x,rail+size,13.004],front,()=>{
      m.turn(black,origin,[[-.493,.168],[-.458,.192],[.164,.193],[.197,.227],[.226,.211]],26)
      radial(12,a=>screw(m,[.17*sin(a),.227,.17*cos(a)],.012,iron))
    })
    m.block(green,[k*.878,1.257,9.347],[.661,1.024,4.097],.074)
    for (const y of [.819,1.688]) {
      m.rod(gilt,[k*1.209,y,7.444],[k*1.209,y,11.284],.005)
      for (let j=0;j<27;++j)
        m.bead(blueSteel,[k*1.208,y+.028,7.457+.147*j],[.008,.012,.012])
    }
    m.rod(silver,[x,1.874,7.426],[x,1.874,12.811],.022,.022,11)
    for (let j=0;j<7;++j) m.rod(brass,[x,1.874,7.426+j*.846],[x*.599,1.613,7.426+j*.846],.015)
    m.tube(bronze,[[k*.21,1.967,9.664],[k*.469,1.98,9.658],[k*.747,1.873,9.53],
      [k*.747,1.904,7.165],[k*.632,1.322,7.003]],.028,9,27)
    m.block(green,[k*1.2,1.178,6.33],[.087,.903,1.91],.017)
    for (const z of [5.443,7.144]) {
      m.block(green,[k*1.2,2.167,z],[.093,1.149,.102],.024)
      m.rod(brass,[1.263*k,1.548,z],[1.263*k,2.609,z],.019)
    }
    m.block(black,[k*1.247,.35,6.245],[.32,.046,.717],.009)
    m.block(black,[k*1.19,-.037,6.245],[.296,.042,.715],.009)
    m.turn(brass,[k*.235,1.991,8.337],[[0,.151],[.069,.124],[.321,.097],[.347,.133]],18)
  }
  for (const i of signs) {
    m.block(green,[0,1.366,6.33+.85*i],[2.423,1.347,.095],.028)
    for (const k of signs) m.at([k*.649,2.223,6.33+.85*i],front,()=>{
      m.hoop(brass,origin,.267,.046,34,8)
      m.disc(pane,origin,.25,.018,28)
    })
  }
  m.block(black,[0,2.749,6.33],[2.723,.106,2.184],.04,.119)
  m.block(iron,[0,1.223,7.032],[1.113,1.051,.204],.061)
  for (const k of signs) {
    m.turn(brass,[.36*k,1.67,6.908],[[0,.06],[.187,.073],[.202,.06]],17)
    m.at([k*.398,1.951,6.888],[-pi/2,0,0],()=>{
      m.disc(cream,origin,.124,.051,22)
      m.hoop(brass,[0,.031,0],.122,.016,24)
      radial(19,a=>m.rod(black,[.092*sin(a),.026,.092*cos(a)],[.112*sin(a),.026,.112*cos(a)],.0031))
      m.rod(oxblood,[0,.028,0],[k*.052,.029,-.076],.005)
    })
  }
  buffers(m,13.628)
}

function coachDoor(m:Workshop) {
  m.block(teak,[0,.525,-.442],[.079,1.032,.876],.011)
  for (const z of [-.044,-.844]) {
    m.block(teak,[0,1.5,z],[.086,.921,.07],.009)
    m.rod(brass,[-.044,1.029,z],[-.044,1.934,z],.005)
  }
  m.block(pane,[0,1.455,-.444],[.009,.845,.714])
  m.block(teak,[0,1.93,-.442],[.083,.082,.881],.009)
  m.at([-.049,.528,-.443],[0,0,pi/2],()=>m.outline(gilt,origin,oval(.91,.773,.051),.006))
  m.bead(brass,[-.054,.919,-.741],[.052,.033,.027])
  m.rod(brass,[-.107,.919,-.754],[-.107,.919,-.623],.013)
}

function compartment(m:Workshop) {
  for (const k of signs) {
    for (const j of signs) {
      const z=.799*j, x=1.344*k
      m.block(teak,[x,.736,z],[.081,1.041,.707],.006)
      m.block(pane,[x,1.666,z],[.011,.869,.641])
      m.block(teak,[x,1.74,z+.318*j],[.087,.946,.063],.006)
      m.block(cream,[x,2.143,z],[.092,.142,.721],.006)
      m.block(gilt,[x,1.24,z],[.098,.021,.714],.004)
      m.rod(brass,[1.449*k,.728,z-.215*j],[1.449*k,1.52,z-.215*j],.013)
      for (const y of [.728,1.52]) m.rod(brass,[1.361*k,y,z-.215*j],[1.448*k,y,z-.215*j],.017)
      m.at([1.389*k,.724,z],[0,0,pi/2],()=>{
        m.outline(brass,origin,oval(.846,.588,.033),.007)
      })
    }
    m.block(walnut,[0,1.264,k*1.157],[2.694,2.227,.054],.004)
    m.block(wine,[0,.599,k*.858],[2.603,.239,.469],.067)
    m.block(wine,[0,1.011,k*1.064],[2.596,.749,.1],.041)
    for (let j=-6;j<=6;++j) {
      m.bead(brass,[j*.188,1.112,k*1.007],[.013,.015,.009])
      m.rod(brass,[j*.189,1.915,k*.717],[j*.189,1.915,k*1.152],.007)
    }
    m.rod(brass,[-1.293,1.915,k*.719],[1.293,1.915,k*.719],.019)
  }
  m.at([1.339,.218,.443],origin,()=>coachDoor(m))
  m.turn(brass,[0,2.239,0],[[0,.099],[.067,.144],[.097,.159]],17)
  m.bead(cream,[0,2.237,0],[.123,.069,.123],16)
}

/** Numbered compartment stock, real glazing and a single working door on
 * the platform side. The coach and engine share one brake and rail datum. */
export function train(s:Stage) {
  const root = hinge(s.live,'London · stopping train',[33.8,0,0])
  const loco = hinge(root,'Tank engine',[0,0,1.17],engine)
  letters(loco,'KINGFISHER',[-1.226,1.281,9.431],1.793,.304,'#19201d','#ebce7d',-pi/2)
  const motorAt = motor(loco)
  const regulator = hinge(loco,'Steam regulator',[-.485,1.463,6.848],m=>{
    m.rod(iron,origin,[0,.345,0],.016)
    m.rod(walnut,[0,.33,0],[0,.373,-.22],.028,.031,12)
  })
  const coast = axles(root,.481,[-4.756,-2.841,2.889,4.321])
  build(root,'Carriage roof and underframe',m=>{
    m.block(blueSteel,[0,.043,0],[2.474,.237,11.73],.032)
    m.block(walnut,[0,.172,0],[2.74,.089,11.728],.009)
    for (const k of signs) {
      m.block(black,[k*1.436,.037,0],[.24,.051,11.711],.011)
      m.rod(gilt,[k*1.549,.065,-5.86],[k*1.549,.065,5.86],.006)
    }
    m.patch(cream,32,2,(u,t)=>[(u-.5)*3.006,2.191+.36*sin(u*pi),5.958-t*11.916])
    for (const z of [-5.862,5.862]) m.block(teak,[0,1.295,z],[2.794,2.256,.074],.062)
    m.at([0,0,-5.862],[0,pi,0],()=>buffers(m,0))
    m.rod(iron,[0,.15,5.84],[0,.15,6.61],.069)
  })
  const master = hinge(root,'A compartment of the teak coach',origin,compartment)
  for (let i=-2;i<=2;i++) {
    if (i) {
      const duplicate=master.clone()
      duplicate.position.z=i*2.342
      root.add(duplicate)
      hinge(root,'Third-class door',[-1.344,.218,i*2.342+.443],coachDoor)
    }
    letters(root,i===0?'I':'III',[-1.401,1.977,i*2.342+.796],.291,.166,'#57291b','#fff0c9',-pi/2)
    build(root,'Oil pot and longitudinal rail',m=>{
      m.turn(black,[0,2.493,i*2.342],[[0,.126],[.116,.149],[.191,.138],[.199,.162]],16)
      m.block(cream,[0,2.352,i*2.342],[2.682,.107,2.342],.013)
    })
  }
  const door=hinge(root,'First-class door',[-1.344,.218,.443],coachDoor)
  const stop=obstacle(s,door,.107,.891,0,-.442)
  const steam = exhaust(loco)
  function roll(z:number,opening:number,power:number,t:number) {
    root.position.z = z
    motorAt(z); coast(z)
    door.rotation.y=opening*1.684
    regulator.rotation.z = -.62+power*.92
    steam(t,power)
    stop()
  }
  return { root, loco, door, regulator, roll }
}

/** Small clouds of condensate at the drain cocks, not a white screen
 * covering the machinery. A seek rebuilds the plume at the new pressure. */
function exhaust(parent: Group) {
  const map = canvasMap(96,96,c=>{
    const g=c.createRadialGradient(48,48,1,48,48,48)
    g.addColorStop(0,'#fff')
    g.addColorStop(.38,'#ffffff91')
    g.addColorStop(1,'#ffffff00')
    c.fillStyle=g
    c.fillRect(0,0,96,96)
  })
  const puffs=sequence(36,i=>{
    const material = new SpriteMaterial({map,color:i<18?0xaca3a0:0xe7ece7,transparent:true,depthWrite:false})
    const puff=new Sprite(material)
    puff.name='Condensate'
    parent.add(puff)
    return puff
  })
  return (t:number,power:number)=>puffs.forEach((p,i)=>{
    const high=i<18, f=(t*(high?.45:1.29)+i*.78117)%1
    p.position.set(high?.409*f*sin(i*4): -1.151-1.11*f,high?2.79+2.68*f:.09+.73*f,
      high?12.439-2.04*f:12.93-.66*f+.17*cos(i))
    p.scale.setScalar((high?.28:.157)+1.5*f)
    p.material.opacity=(.053+.25*power)*(1-f)
  })
}
