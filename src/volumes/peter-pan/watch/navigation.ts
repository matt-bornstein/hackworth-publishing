import { Matrix4, Quaternion, type Group } from 'three'
import { brass, bronze, ebony, gilt, ivory, silver } from '../../../furniture/finishes'
import { front, pi, radial, sequence, signs } from '../../../furniture/workshop'
import { group } from '../../../world/workshop'
import { ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { carve, hemp, iron, joint, zero } from '../ship/yard'
import { line } from './line'

const {cos,sin,sqrt}=Math

// The rising chart in ship/navigation.ts is turned about Y to face the
// bow. Follow its printed quadratic course, including the small paper fold.
function chart(u:number) {
  const x=1.271*((154+602*u+102*u*u)/2048-.5)
  const y=.684*(.5-(927-732*u+232*u*u)/1024)
  const z=.001+(.002*(1+cos(x*20))**2+.0015*sin(x*51+y*33))*(1-(x/.636)**8)
  return vec(1.85-x,.91+y*sin(.119)+z*cos(.119),5.5+y*cos(.119)-z*sin(.119))
}

/** Walk a pair of brass dividers across alternate courses. Keep one
 * steel point planted as the other passes over it. */
export function reckoning(d:Direction,peter:Performer,check:number,chartAt:number,azores:number,date:number,fly:number) {
  const head=joint(d.s,'Reckoning · dividers',0,0,0)
  carve(head,'Wing nut and serrated head',m=>{
    m.at(zero,front,()=>{
      m.disc(bronze,zero,.017,.017)
      m.hoop(brass,[0,.009,0],.013,.002)
      m.disc(silver,[0,.012,0],.008,.007,8)
      for(const k of signs) m.bead(brass,[.011*k,.016,0],[.01,.004,.003])
    })
    m.turn(brass,zero,[[.008,.006],[.015,.007],[.028,.006],[.036,.009],[.042,.007]],18)
  })
  const span=.152
  const arms=signs.map(k=>{
    const pivot=joint(d.s,`Reckoning · leg ${k}`,0,0,0)
    carve(pivot,'Dividers · folded shanks and points',m=>{
      m.turn(brass,zero,[[-.124,.004],[-.122,.006],[-.108,.006],[-.107,.004],
        [-.046,.006],[-.044,.008],[-.039,.007],[-.034,.006],[-.016,.008],[0,.007]],15)
      m.rod(silver,[0,-.118,0],[0,-span,0],.0034,.00022,12)
      m.hoop(bronze,[0,-.113,0],.006,.0013)
    })
    const point=group(pivot,0,-span,0)
    point.name=k<0?'Reckoning · western toe':'Reckoning · eastern toe'
    return pivot
  })
  const up=vec(0,cos(.119),-sin(.119)), axis=new Matrix4()
  d.contact(p=>{
    const open=hold(p,3,check,date,fly)
    const u=6*ease(p,chartAt,azores), step=Math.floor(u)
    const swing=ease(u,step,step+1), moving=step%2
    const foot=(i:number)=>{
      const sliding=moving===i
      const station=(step+(sliding?2*swing:1))/7
      const lift=sliding ? sin(pi*swing) : 0
      return chart(station).add(vec(.031*lift,.036*lift,.032*lift))
    }
    const a=foot(0), b=foot(1)
    const feet=a.clone().lerp(b,.5)
    const ab=b.clone().sub(a), height=sqrt(span**2-.25*ab.lengthSq())
    const axisX=ab.normalize(), normal=up.clone().cross(axisX).normalize()
    const v=axisX.clone().cross(normal).normalize()
    const high=feet.clone().addScaledVector(v,height)
    const parked=vec(1.462,.903,5.352)
    const rest=vec(.064,.017,.137)
    head.position.copy(parked).lerp(high,open)
    head.quaternion.setFromRotationMatrix(axis.makeBasis(axisX,v,normal.negate()))
    head.rotateX((1-open)*pi/2)
    for (const [i,arm] of arms.entries()) {
      const end=i?b:a
      const toe=parked.clone().add(vec(rest.x*signs[i],rest.y,rest.z)).lerp(end,open)
      arm.position.copy(head.position)
      arm.quaternion.setFromUnitVectors(vec(0,-1,0),toe.sub(head.position).normalize())
    }
    peter.hand('right',point(head,0,.021,0),open,.87,.66)
    peter.hand('left',chart(.168).add(vec(.013,.036,0)),hold(p,3,check,chartAt,azores),.062,.027,vec(0,-1,0))
  })
}

export function roundRobin(d:Direction,nibs:Performer,john:Performer,pirate:number,cowed:number,petition:number,obey:number) {
  const paper=joint(d.s,'The unpresented round robin',0,0,0)
  carve(paper,'Folded paper · petition without a name',m=>{
    m.block(ivory,zero,[.198,.156,.003],.001)
    m.at([0,0,.0017],front,()=>{
      m.hoop(ebony,zero,.034,.00053,52)
      m.hoop(bronze,zero,.038,.00062,52)
      radial(8,a=>m.at(zero,[0,a,0],()=>{
        m.rod(ebony,[-.013,0,.059],[.014,0,.059],.00066)
      }))
      for(let i=-3;i<=3;i++) m.block(ebony,[0,0,.0061*i],[.037-.002*i*i,.00032,.0013])
    })
  })
  d.contact(p=>{
    const dare=hold(p,4,pirate,cowed,obey)
    const blot=peak(p,cowed,petition,obey)
    const offer=nibs.local(.117,1.131,.398)
    paper.position.copy(nibs.at('hips',.157,.039,.088)).lerp(offer,dare)
    paper.rotation.set(-1.02*dare+.17*blot,nibs.yaw+.26*blot,.31*(1-dare),'YXZ')
    nibs.hand('left',point(paper,.087,-.044,0),1,.53,.34)
    john.hand('right',point(paper,-.087,-.039,0),dare,.46,.333)
  })
}

/** A dozen on the rail, in lieu of an assault. A second rope, Slightly's
 * marked lead line, must actually pass outside the ship before it drops. */
export function leadLine(d:Direction,slightly:Performer,tootles:Performer,end:Group,
  stern:number,dozen:number,doubt:number,sound:number,report:number) {
  const bob=joint(d.s,'Soundings · lead',0,0,0)
  carve(bob,'Tallow hollow, seizing and lead',m=>{
    m.turn(iron,zero,[[-.13,.012],[-.148,.021],[-.14,.028],[-.058,.017],[-.031,.014],[-.017,.007]],22,1,false)
    m.disc(ivory,[0,-.139,0],.015,.004)
    m.at([0,-.013,0],front,()=>m.hoop(brass,zero,.013,.004))
  })
  const run=line(d.s.live,'Lead line · fall',hemp,.005,.091)
  const marks=sequence(4,i=>{
    const knot=joint(d.s,`Lead line · mark ${i+1}`,0,0,0)
    carve(knot,'Waist of the line, leather and twine',m=>{
      for(let h=0;h<=i;h++) m.hoop(i%2?ebony:gilt,[0,.006*h,0],.006,.003,14)
      m.rod(hemp,zero,[.031,-.039,0],.004)
    })
    return knot
  })
  const rail=vec(5.61,1.027,1.743)
  const down=vec(0,-1,0)
  const dots=(p:number)=>12*ease(p,dozen,report)
  d.contact(p=>{
    const cast=hold(p,doubt,sound+.008,report+.022,report+.084)
    const dip=hold(p,sound,report-.015,report+.012,report+.054)
    const hand=slightly.hand('right',vec(5.586,1.219+.154*cast,1.019),hold(p,stern,dozen,report+.083,report+.109),.813)
    const foot=hand.clone().add(vec(-.266+.801*cast,-.133-2.97*dip,.19*cast))
    bob.position.copy(foot)
    bob.rotation.z=-.44*cast*(1-dip)
    run(hand,foot)
    const length=foot.distanceTo(hand)
    for(const [i,mark] of marks.entries()) {
      const f=(.431+.58*i)/length
      mark.visible=f<.98
      mark.position.lerpVectors(hand,foot,Math.min(1,f))
    }
    const pulse=hold(p,stern,dozen,report,report+.026)
    end.scale.y=.632
    if(pulse>0) {
      const n=dots(p), swing=sin(n*pi)**2
      const stick=tootles.hand('right',vec(5.36,1.189+.061*swing,1.814),pulse,.97)
      const aim=rail.clone().add(vec(.019*swing,.308*swing,.118*swing)).sub(stick)
      const drop=new Quaternion().setFromUnitVectors(down,aim.clone().normalize())
      end.position.copy(stick)
      end.quaternion.slerp(drop,pulse)
      end.scale.y=mix(.632,aim.length()/.84,pulse)
    }
  })
}
