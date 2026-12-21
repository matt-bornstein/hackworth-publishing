import type * as T from 'three'
import { paint, tone, type Paint } from '../../furniture/finishes'
import { oval, sequence, signs, tau, type P, type XY } from '../../furniture/workshop'
import { half } from '../workshop'
import { black, brass, Detail, iron, nickel } from './detail'
import { bolt, hinge, panel, rivet, rosette, scroll, surround } from './relief'

const oak=paint('veneer',0x743516), walnut=paint('veneer',0x5b2f19)
const bronze=paint('metal',0x85532b), steel=iron(0x484540)
const {sin,cos}=Math

export function seatCastings(m:Detail,k:number) {
  // Lever and knurled pivot caps outside the old rocker. Keep all metal
  // inside the radius allowed for a shoulder passing the end of the row.
  m.at([k*.478,.38,-.034],[0,k*half,0],()=>{
    m.at([0,0,0],[half,0,0],()=>{
      m.turn(bronze,[0,0,0],[[0,.069],[.014,.068],[.018,.059],[.027,.059],[.03,.039]],22)
      m.disc(brass,[0,.032,0],.032,.009,9)
    })
    bolt(m,steel,[0,0,.037],.021)
    for(let j=0;j<6;j++) {
      const a=tau*j/6
      rivet(m,nickel,[.047*cos(a),.047*sin(a),.029],.007,7)
    }
    scroll(m,bronze,[.069*k,-.143,-.042],.096,half,k)
    scroll(m,bronze,[-.027*k,.173,-.033],.09,half,-k)
    m.beam(steel,[.153*k,.271,-.033],[-.074*k,.281,-.035],.029,.037,.004)
    for(const d of signs) bolt(m,brass,[k*(d*.184-.023),.312,-.004],.009,true)
  })
}

function vent(m:Detail,at:P) {
  // The pierced lattice has actual empty slots and a dark recess behind
  // it; the rolled lips stand out when viewed along the length of the car.
  m.at(at,[half,0,0],()=>{
    const slots:XY[][]=[]
    for(let j=-12;j<=12;j++) {
      const x=j*.041
      const w=.097+.045*cos(j*.71)
      slots.push(oval(.024,w,.011,3).map(([u,v])=>[u+x,v]))
    }
    m.block(black,[0,-.013,0],[1.139,.021,.209],.008)
    m.face(bronze,[0,.014,0],oval(1.127,.204,.036),false,undefined,slots)
    m.outline(brass,[0,.018,0],oval(1.114,.195,.037),.008)
    for(const slot of slots) m.outline(brass,[0,.013,0],slot,.002,4)
  })
}

function interiorBay(m:Detail) {
  // The plank wearing surface remains down in the recess. Carved panels
  // and mitred stops catch light above it, returning round all four sides.
  for (const d of signs) {
    panel(m,walnut,oak,[d*.423,.422,.042],.784,.596,.078)
    surround(m,brass,[d*.423,.422,.077],.622,.431,.013,true)
    m.block(oak,[d*.826,.428,.067],[.056,.704,.047],.009)
    m.flutes(walnut,[d*.834,0,.09],10,[[.933,.048,0],[1.091,.041,.007],
      [2.212,.04,.007],[2.324,.046,0]])
    for(const y of [1,2.239]) m.disc(brass,[d*.834,y,.09],.047,.022,14)
  }
  surround(m,oak,[0,1.623,.067],1.452,1.336,.102)
  surround(m,bronze,[0,1.623,.117],1.557,1.437,.021,true)
  m.block(walnut,[0,.887,.118],[1.738,.069,.114],.019)
  m.block(brass,[0,.855,.14],[1.733,.012,.091],.004)
  m.block(walnut,[0,.117,.076],[1.758,.091,.071],.013)
  for(const y of [.17,.761,2.375,2.672]) m.rod(brass,[-.879,y,.084],[.879,y,.084],.013)
  // Sash pulls, mounting plates and the small geared catch at the centre.
  for (const d of signs) {
    const u=d*.428
    for(const j of signs) {
      m.block(brass,[u+.066*j,.965,.116],[.044,.057,.022],.005)
      bolt(m,bronze,[u+.066*j,.965,.128],.01,true)
    }
    m.tube(brass,[[u-.06,.966,.125],[u-.056,1.016,.149],[u+.059,1.016,.149],[u+.063,.969,.129]],.01,7,9)
    m.at([.497*d,2.166,.573],[0,0,0],()=>{
      m.block(bronze,[0,0,.043],[.069,.056,.134],.012)
      bolt(m,brass,[0,0,.114],.018)
    })
    m.at([.808*d,1.998,.244],[0,half,0],()=>{
      scroll(m,bronze,[0,0,0],.083,-half,1)
      m.beam(bronze,[.142,-.135,0],[-.137,.169,0],.019)
    })
  }
  m.block(brass,[0,1.917,.091],[.212,.061,.023],.008)
  m.beam(bronze,[0,1.916,.117],[.067,1.953,.122],.024,.021,.004)
  for(const d of signs) bolt(m,bronze,[.081*d,1.913,.11],.01,true)
  vent(m,[0,2.539,.062])
  for (const d of signs) rosette(m,brass,[.697*d,2.54,.067],.081,6)
}

export function coachLining(g:T.Object3D,step:number) {
  const m=new Detail()
  for(const k of signs) m.at([1.615*k,0,0],[0,-k*half,0],()=>interiorBay(m))
  m.mount(g,'railway carriage joinery',{},sequence(9,i=>[0,0,step*(i-4)]))
}

export function endDoor(m:Detail) {
  surround(m,walnut,[0,1.27,.109],1.023,2.461,.091)
  surround(m,brass,[0,1.268,.17],1.087,2.513,.014,true)
  surround(m,oak,[0,1.751,.197],.737,1.103,.066)
  surround(m,nickel,[0,1.751,.218],.763,1.137,.017,true)
  surround(m,brass,[0,1.838,.21],.616,.148,.014,true)
  for(let i=0;i<3;i++) panel(m,oak,walnut,[0,.289+.294*i,.191],.816,.244,.043)
  for(const y of [.313,1.221,2.316]) hinge(m,bronze,[-.539,y,.166],.128)
  for (const y of [.921,1.139]) bolt(m,nickel,[.413,y,.205],.011,true)
  m.block(black,[.41,.969,.211],[.013,.026,.017])
  for(const k of signs) {
    const x=k*1.082
    panel(m,walnut,oak,[x,.529,.012],.862,.833,.066)
    surround(m,oak,[x,1.61,.029],.832,1.144,.074)
    surround(m,brass,[x,1.61,.049],.844,1.163,.018,true)
    panel(m,walnut,oak,[x,2.575,.021],.938,.521,.049)
    rosette(m,bronze,[x,2.576,.062],.113)
  }
}

export function exteriorDoor(m:Detail,x:number,p:Paint) {
  surround(m,p,[x,2.249,1.604],.823,2.397,.054)
  surround(m,brass,[x,2.612,1.626],.529,.971,.039)
  panel(m,tone(p,.891),p,[x,1.553,1.638],.683,.708,.064)
  for(const k of signs) {
    surround(m,bronze,[x+k*.346,1.989,1.638],.071,.211,.021,true)
    for(const y of [1.934,2.071]) bolt(m,nickel,[x+k*.347,y,1.651],.012,true)
    for(const y of [1.291,2.424]) {
      m.block(steel,[x+.453*k,y,1.589],[.129,.181,.046],.013)
      for(const d of signs) bolt(m,nickel,[x+.454*k+.039*d,y,1.613],.019)
    }
  }
  for(const y of [1.159,2.307,3.236]) hinge(m,steel,[x+Math.sign(x)*.411,y,1.625],.136)
  for(let i=-6;i<=6;i++) rivet(m,nickel,[x+.061*i,1.003,1.697],.009)
}

export function steelCarriage(m:Detail,x:number,p:Paint,piping:Paint,winter:boolean) {
  // Pressings, louvres and two different retaining profiles for the upper
  // and lower sash. Leave an unbroken field for the railway lettering.
  surround(m,p,[x,2.458,1.592],.958,1.224,.061)
  surround(m,piping,[x,2.458,1.626],.962,1.231,.019,true)
  for(const y of [1.806,2.656,3.074]) {
    m.block(piping,[x,y,1.643],[1.011,.029,.052],.007)
    for(const d of signs) bolt(m,bronze,[x+d*.451,y,1.672],.009,true)
  }
  m.panel(black,[x,3.378,1.536],.843,.224)
  for(let j=-2;j<=2;j++) m.at([x,3.378+j*.039,1.553],[-.386,0,0],()=>{
    m.block(p,[0,0,0],[.849,.017,.053],.004)
  })
  surround(m,steel,[x,3.377,1.549],.811,.197,.033,true)
  if(Math.abs(x)>(winter ? 3.01 : 2.026) && (winter || Math.abs(Math.abs(x)-5.318)>.78)) {
    panel(m,p,p,[x,1.424,1.533],1.104,.498,.043)
    surround(m,piping,[x,1.424,1.553],1.012,.384,.017,true)
  }
  for(const [y,z] of [[1.066,1.58],[1.704,1.526],[3.531,1.526]])
    for(let j=-5;j<=5;j++) rivet(m,p,[x+j*.107,y,z],.012,7)
}
