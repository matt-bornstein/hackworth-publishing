import { Quaternion, SkinnedMesh, type Bone } from 'three'
import { Joint, Leg } from '../../../cast/rig'
import { paint } from '../../../furniture/finishes'
import { pi, sequence, signs } from '../../../furniture/workshop'
import { clamp, ease, hold, mix, peak, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { carve, joint } from '../ship/yard'
import { boys, east, forefinger, glance, gunwale, hands, west, type Boy, type Boys, type Hand, type Mark, type Watch } from './company'
import { trapped } from './mast'
import { bound, knees, passage, rail, toward } from './tick'

const {sin,cos,floor}=Math
const screen:Record<Hand,Mark>={
  smee:[-4.16,1.06], starkey:[-4.54,.29], bill:[-3.48,.73], cecco:[-3.55,1.51],
  cookson:[-4.59,1.82], noodler:[-3.81,-.05], giant:[-2.88,1.19], mullins:[-2.99,.07],
  sailor:[-3.05,2.04], sailor2:[-4.03,2.05],
}
const side:Record<Boy,Mark>={
  johnIsland:[4.07,-1.82], michaelIsland:[4.41,-1.04], tootles:[4.35,-2.56],
  nibs:[3.59,-2.36], slightly:[3.35,-1.54], curly:[3.83,-.93], twin1:[5.02,-2.55], twin2:[5.04,-.72],
}

function wake(d:Direction) {
  const spray=joint(d.s,'Peter · bow wave',0,-1.616,0)
  const foam=paint('glass',0xb2f8ff)
  carve(spray,'Bubbles in the moonlight',m=>{
    for(const k of signs) for(let i=0;i<4;i++) {
      m.tube(foam,sequence(28,j=>{
        const u=j/27
        return [-.084+u*(.79+i*.256),.022*sin(18*u+i*.616),k*(.09+u*(.163+.164*i)+.016*sin(13*u))]
      }),[.006,.019,.008,.005],8)
      for(let j=0;j<9;j++) m.bead(foam,[.157*j,.012+.014*cos(i+j),k*(.204+.17*i+.042*sin(j*2.78))],.014+.008*sin(i+j))
    }
  })
  return (x:number,t:number,weight:number)=>{
    spray.visible=weight>0
    spray.position.set(x,-1.62+.031*sin(2.86*t),-1.65)
    spray.scale.set(weight,1,weight*(1+.15*sin(5.31*t)))
  }
}

// Rung addresses start at zero (the bottom rung); alternate the hand or
// shoe while its partner stays planted. An eighth step is the rail cap.
function climber(value:number,k:number) {
  const offset=k>0 ? 1 : 0
  const i=2*floor((value-offset)/2)+offset
  const u=ease(value-i,.556,1.427)
  return {r:clamp(i+2*u,0,8),lift:sin(pi*u)}
}

function shoe(peter:Performer,k:1|-1,rung:number,amount:number) {
  const mesh=peter.part('Face') as SkinnedMesh
  const bones=Object.fromEntries(mesh.skeleton.bones.map(b=>[b.name,b])) as Record<string,Bone>
  const hips=new Joint(bones.hips)
  hips.rotation.copy(bones.hips.quaternion)
  const leg=new Leg(bones,hips,k)
  const joints=[leg.upper.bone,leg.lower.bone,leg.end.bone]
  const rest=joints.map(j=>j.quaternion.clone())
  const {r,lift}=climber(rung,k)
  const target=vec(5.948+.115*lift,-1.38+.30*r+.064+.063*lift,-1.65+.101*k)
  leg.target.copy(peter.root.worldToLocal(target))
  leg.pole.set(k*.316,.016,1)
  leg.solve()
  leg.end.orient(new Quaternion().setFromAxisAngle(vec(1,0,0),.117*lift))
  joints.forEach((j,i)=>j.quaternion.slerp(rest[i],1-amount))
}

/** Swimmer -> ladder -> rail -> deck. The dagger stays in its belt
 * until his right hand has finished with the rail. */
export function approach(d:Direction,lads:Boys) {
  const peter=d.actor('peter',15.915,-1.65,west)
  const dagger=prop(d.s,'dagger')
  dagger.name='Peter · boarding dagger'
  const wash=wake(d)
  const far=d.at(72,'little heap'), sound=d.at(73,'steadily nearer')
  const near=d.at(76,'thought of fighting'), ladder=d.at(77,'curiosity')
  const sight=d.at(77,'strangest surprise'), over=d.at(77,'no crocodile')
  const land=d.at(77,'Peter'), quiet=d.at(78,'signed'), ticking=d.at(78,'went on ticking')
  const ticks=d.phase(d.at(70,'tick-tick'))
  const afloat=(p:number)=>1-d.u(p,near,ladder)
  const rise=(p:number)=>ramp(d.phase(p),d.phase(ladder),d.phase(sight))
  d.block((p,t)=>{
    const swimming=afloat(p)
    const swell=sin(t*2.86)
    const kicks=rise(p), take=ease(p,sight,over), down=ease(p,over,land)
    const above=d.u(p,sight,land)
    const close=d.u(p,sound,near)
    const x=mix(6.093,16.218-9.017*close,swimming)-.443*take-.77*down
    const y=mix(-1.431+1.604*kicks,-1.892+.054*swell,swimming)
      +.847*take-1.02*down+.241*sin(pi*down)
    peter.visible=p>=far
    peter.place(x,-1.65,west,y,1.147*swimming+.136*(1-above),.146*sin(5.37*t)*swimming)
    peter.fly(swimming,.943)
    peter.pose('brace',.47*hold(p,near,ladder,sight,over)+.63*peak(p,over,land,78.226))
    peter.mood.damp=1-.231*above
    peter.mood.bend=.139*(1-swimming)*(1-above)
    peter.mood.lids=.211*swimming+.427*peak(p,sight,over,land)
    peter.mood.tilt=-.119*peak(p,over,quiet,78.536)
    peter.mood.brow=.29*peak(p,over,quiet,78.187)-.13*ease(p,quiet,78.62)
    peter.mood.smile=.319*ease(p,sight,quiet)
    // Peter's tongue supplies both half-second contacts, including the
    // quiet ones that no one would yet think of attributing to him.
    const click=peak((t-ticks+.5)%.5,0,.044,.156)
    peter.mood.jaw=.02+.106*click
    peter.mood.round=.087+.261*click+.098*ease(p,78.73,ticking)
    glance(peter,gunwale,lads.johnIsland,ease(p,sight,land))
    wash(x-1.049,t,swimming*Number(peter.visible))
  })
  d.contact(p=>{
    dagger.visible=peter.visible
    if(!peter.visible) return
    const on=hold(p,near,ladder,sight,over)
    const steps=rise(p)*5.347
    if(on) {
      for(const k of [-1,1] as const) {
        const {r,lift}=climber(steps+3.47,-k)
        const high=ease(r,7,8)
        const aim=vec(mix(5.916,5.683,high)+.066*lift,-1.401+.3*r+.047*high,-1.65+.193*k)
        peter.hand(k===1?'left':'right',aim,on,1.019,.914,vec(0,-1,0))
        shoe(peter,k,steps,on)
      }
    }
    const draw=ease(p,over,land)
    const belt=peter.at('hips',-.168,.047,.087)
    const ready=peter.local(-.279,.812,.167)
    const hand=peter.hand('right',belt.clone().lerp(ready,draw),ease(p,sight,over),1)
    dagger.position.copy(belt).lerp(hand,draw)
    dagger.rotation.set(pi-.132+.243*draw,peter.yaw,-.114-.153*draw,'YXZ')
    const sign=hold(p,land,quiet,78.646,ticking)
    forefinger(peter,'left',peter.at('lips',.008,.003,.024),sign,vec(0,1,0),vec(1,0,.129))
  })
  return peter
}

export function boarding(d:Direction,{hook,crew}:Watch,lads:Boys,wendy:Performer,peter:Performer) {
  bound(d,wendy)
  d.s.view(-1.064,3.918,-4.368,.867,1.052)
  d.guide(hook,'Hook at the bulwark',false,.977)
  d.guide(peter,'Peter at the ladder',true,1.183)
  d.cue(75,'Chin just clear of the ruff, his left hand comes open in supplication.')
  const hide=d.word(75,'Hide me','A hoarse order addressed to Smee. The head goes straight back down.')
  const fold=d.cue(76,'They close in on the captain, nearest man first, all faces turned away from the ladder.')
  const eyes=d.word(76,'eyes averted','The tallest shoulders fill the last gap; the men dare not look back.')
  const noFight=d.word(76,'no thought','Hands that might have gone to swords fasten on a neighbour instead.')
  const fate=d.word(76,'Fate','No one at the rail, nothing between the swimmer and the children.')
  const hidden=d.cue(77,'Wait until Hook is completely lost to sight. The boys look sideways at each other.')
  const loose=d.word(77,'curiosity','A boy at the back slips the line, followed by both twins. The swimmer finds the first rung.')
  const rush=d.word(77,'rush','The others race to the side. The chains come up with their hands.')
  const gaze=d.word(77,'ship’s side','The boys look down; John makes a space at the head of the ladder.')
  const climbing=d.word(77,'climbing','A hand, the top of a wet head. The other hand closes on the next rung.')
  const surprise=d.word(77,'strangest surprise','Two hands on the rail. The children give him one pace of deck.')
  const not=d.word(77,'no crocodile','Up on the cap, then a quiet vault. Dagger safely at his side.')
  const pan=d.word(77,'Peter','Barely bend the knees on landing. The twins start to applaud.')
  const stop=d.cue(78,'He lifts one forefinger before a sound can escape.')
  const sign=d.word(78,'signed','Finger to the lips. The applause dies between two palms.')
  const fear=d.word(78,'rouse suspicion','Even now the men have not turned round.')
  const ticking=d.word(78,'went on ticking','The finger falls. A regular plosive at the mouth continues the deception.')
  d.block((p,t)=>{
    const call=peak(p,hide,75.399,fold)
    const shelter=ease(p,fold,noFight)
    hook.place(...rail,east)
    hook.pose('kneel')
    hook.mood.bend=.312+.249*shelter-.174*call
    hook.mood.nod=.143+.138*shelter-.24*call
    hook.mood.lean=.073*sin(13*t)*(1-.72*shelter)
    hook.mood.jaw=.172*(1-shelter)
    hook.mood.brow=.74
    hook.mood.grief=.918
    hook.mood.flush=-.719
    hook.mood.pupil=3.45
    hook.mood.lids=.23+.483*shelter
    hook.mood.damp=.52
    hook.watch(crew.smee,1-.877*shelter)
    for(const [i,role] of hands.entries()) {
      const man=crew[role], [a,b]=passage[role], [x,z]=screen[role]
      const end=role==='smee'?eyes+.135:noFight+.024*(i%4)
      const f=d.u(p,fold+.012*i,end)
      const tx=mix(a,x,f), tz=mix(b,z,f)+.24*sin(pi*f)*Math.sign(z-1)
      man.place(tx,tz,toward(hook,tx,tz))
      man.stride(f*Math.hypot(x-a,z-b),sin(pi*f))
      man.mood.bend=(.171+.088*cos(i*1.57))*f
      man.mood.lean=.072*sin(3.79*i)*f
      man.mood.tilt=.096*sin(i)*peak(p,eyes,noFight,fate)
      man.mood.grief=.261+.136*f
      man.mood.brow=.53*peak(p,hide,fold,noFight)
      man.mood.lids=.36*peak(p,eyes,end,hidden)
      man.watch(hook)
    }
    for(const [i,role] of boys.entries()) {
      const boy=lads[role], [x0,z0]=trapped[role], [x,z]=side[role]
      const first=role==='nibs'||role==='twin1'||role==='twin2'
      const run=d.u(p,loose+(first?0:.063)+i*.005,gaze+i*.012)
      const step=peak(p,climbing,surprise,not)
      const tx=mix(x0,x,run)-.159*step, tz=mix(z0,z,run)
      const look=ease(p,hidden+i*.008,rush-.04)
      const face=turn(toward(hook,tx,tz),east,look)
      boy.place(tx,tz,turn(face,toward(peter,tx,tz),ease(p,gaze,pan)))
      boy.stride(run*Math.hypot(x-x0,z-z0),sin(pi*run),true)
      boy.mood.bend=.235*peak(p,rush,gaze+.091,surprise)-.107*step
      boy.mood.nod=.204*peak(p,rush,climbing,surprise)
      boy.mood.tilt=.119*cos(i*2.49)*peak(p,hidden,loose,gaze)
      boy.mood.brow=.26+.449*step
      boy.mood.grief=.381*(1-look)
      boy.mood.jaw=.233*peak(p,climbing,surprise,pan)+.116*peak(p,not,pan,sign+.16)
      boy.mood.smile=.062+.435*ease(p,surprise,pan)-.214*ease(p,sign,fear)
      boy.mood.pupil=3.052-.48*ease(p,surprise,pan)
      glance(boy,hook,peter,look)
    }
    wendy.mood.tears=.183+.37*ease(p,not,pan)
    wendy.mood.smile=.273*ease(p,surprise,stop)
    wendy.mood.brow=.387*peak(p,loose,surprise,sign)
    wendy.mood.twist=.47*ease(p,climbing,pan)
    glance(wendy,hook,peter,ease(p,loose,climbing))
    peter.mood.nod+=.036*peak(p,fear,ticking,79)
  })
  d.contact(p=>{
    knees(hook,1)
    const cry=peak(p,hide,75.448,fold)
    hook.hand('left',hook.local(.185,.437+.588*cry,.445+.111*cry),1,.13,.08,vec(0,1,0))
    hook.hand('right',hook.local(-.315,.306,.401))
    const close=hold(p,eyes,noFight+.104,78.964,79.42)
    crew.cecco.hand('left',crew.smee.at('armL',.022,.044,0),close,.723)
    crew.bill.hand('right',crew.smee.at('armR',-.025,.048,0),close,.71)
    crew.sailor2.hand('right',crew.cookson.at('chest',.117,.05,-.136),close,.47)
    for(const who of ['twin1','twin2','michaelIsland'] as const) {
      const boy=lads[who], open=hold(p,not,pan,stop+.031,fear)
      const apart=.149-.106*ease(p,pan,sign)+.067*ease(p,sign,fear)
      for (const k of signs) boy.hand(k>0?'left':'right',boy.local(k*apart,1.154,.339),open,.093)
    }
  })
}
