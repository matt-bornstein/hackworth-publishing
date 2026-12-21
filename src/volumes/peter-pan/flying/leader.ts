import { ease, hold, peak, point, ramp, vec, type Direction } from '../direction'
import { animal } from '../fauna'
import { axis, company, course, fly, guides, indicate, into, PI, sin, type Course, type Land } from './air'
import { snatch } from './birds'
import { flecks, spray } from './wake'

export function fins(d:Direction,set:Land) {
  const start=d.cue(d.start,'Wendy brings her mouth close to John’s ear. Let Peter sail just beyond their confidence.')
  const whisper=d.word(12,'whispered','Cup the whisper; Michael noses in from the other side.')
  const leader=d.word(12,'Follow my Leader','Peter looks to see whether all his imitators are in line.')
  const object=d.word(13,'showing off','John shakes her off with a little kick of disgust.')
  const skim=d.word(14,'fly close','Fold into the steep descent; open the arms just above the water.')
  const one=d.word(14,'shark’s tail','Let the right forefinger skim the first wet lobe.')
  const two=d.word(14,'in passing','Another, without looking. Flick the water from the index.')
  const three=d.word(14,'finger along','Move into the third contact hand-first, heel still high.')
  const four=d.word(14,'iron railing','A fourth touch and the wrist is shining with drops.')
  const miss=d.word(14,'could not follow','John misses over the top; Wendy passes wide; Michael recoils altogether.')
  const check=d.word(14,'looking behind','Bank so hard the whole body turns to count the misses.')
  const count=d.word(14,'tails they missed','Michael displays his utterly dry palm.')
  const warn=d.word(15,'must be nice','Wendy flies across the boys’ bows to turn them.')
  const leave=d.word(15,'leave us','She turns first to Peter, going his own way.')
  const home=d.word(16,'go back','Michael starts back before the others can answer.')
  const which=d.word(17,'find our way','Wendy shows him the identical horizon in either direction.')
  const on=d.word(18,'go on','John sails through their argument with a single outstretched arm.')
  const awful=d.word(19,'awful thing','The sister tries to demonstrate a stop.')
  const stop=d.word(19,'how to stop','The heels come down, the air goes on carrying her.')
  const forget=d.word(20,'forgotten','Peter has remembered no such lesson; drift on past him.')
  const straight=d.word(21,'straight on','John draws an uncompromising straight line.')
  const round=d.word(21,'world was round','Now bend it round into a very small world.')
  const window=d.word(21,'own window','Bring fingertip to fingertip: their own window.')
  const food=d.word(22,'get food','Wendy looks at the empty place between the fingertips.')
  const nip=d.word(23,'nipped','An eagle sweeps in. John essays the same trick with an awkward lunge.')
  const mouth=d.word(23,'eagle’s mouth','Take a very little bit out of the beak, and keep it.')
  const eat=d.word(23,'neatly','Pop the evidence into his mouth in triumph.')
  const twenty=d.word(24,'twentieth try','A dry sidelong look quashes the boast.')
  const bump=d.word(24,'bump against clouds','The brothers turn away from a growing bank and skid straight into it.')
  const hand=d.word(24,'give us a hand','Wendy reaches for Peter; he is already high above the cloud.')

  const {peter,wendy,john,michael,tink}=company(d)
  guides(d,wendy,peter)
  const {sea}=set
  const fish=[one,two,three,four].map((cue,i)=>{
    const shark=animal(d.s,'shark'), tap=d.phase(cue), x=-3.75+2.5*i
    const fin=shark.root.getObjectByName('tailTip')!
    const wash=spray(d,`Tail ${i+1} · windblown spume`)
    const beads=flecks(d,`Tail ${i+1} · running water`,31,0xbbe1ed)
    return {shark,fin,tap,x,wash,beads}
  })
  const lane=course(d,[object,-3.32,1.2,-4.84,-2.72,1.62,-.41],
    [skim,-5.83,-2.16,-9.83,2.78,2.06,.82],
    [one,-4,sea+.79,-13.23,1.54,1.45,-.17],[two,-1.5,sea+.74,-13.36,1.71,1.39,.12],
    [three,1,sea+.77,-13.18,1.41,1.46,-.12],[four,3.5,sea+.75,-13.35,1.63,1.39,.19],
    [miss,5.05,sea+1.2,-12.35,.62,1.1,.54],[check,3,-1.1,-8,-1.05,.91,1.13],
    [count,-.82,1.28,-3.15,-1.06,.7,.15])
  const captain=course(d,[start,-1.77,2.04,-1.53,.72,.74,.38],[leader,-2,2.41,-2.87,-2.14,1.19,-.27],
    [object,-3.32,1.2,-4.84,-2.72,1.62,-.41],[count,-.82,1.28,-3.15,-1.06,.7,.15],
    [warn,-2.73,1.74,-1.93,-2.13,.97,.51],[which,-.72,2.5,-4.26,1.86,1.31,-.72],
    [stop,1.14,2.03,-2.93,.67,1.02,-.38],[forget,2.76,1.63,-2.07,1.1,.72,.05],
    [round,.74,2.86,-4.75,-1.69,1.19,.25],[nip,-2.84,3.42,-2.62,-.51,.4,.1],
    [twenty,-1.37,3.12,-4.43,2.58,.88,-.32],[bump,1.55,3.42,-6,1.53,.73,-.29],
    [hand,5.2,5.78,-8.92,2.42,.61,.23],[d.end,8.7,8,-13,2.34,.72,.12])
  const [cx,cy,cz]=set.cloud
  const brother=course(d,[start,.5,1.69,.26,-.54,.44,.09],[whisper,.37,1.67,.25,-.04,.24,.13],
    [object,.77,1.89,-.61,-1.28,.66,-.21],[skim,-1.76,1.83,-3.76,-2.27,1.61,.23],
    [count,-.42,1.68,-1.48,.69,.78,-.13],[warn,.99,1.83,.18,-.83,.64,.06],
    [which,1.71,1.79,.26,-1.56,.81,-.36],[on,.83,1.74,-.55,-1.81,1.15,.04],
    [awful,-.28,2.49,-1.29,-1.66,1.17,.23],
    [stop,-1.58,1.86,-.47,-1.3,.66,-.28],[straight,-1.47,1.77,.29,1.12,.33,-.14],
    [round,-.82,1.54,.51,.34,.13,-.07],[window,-.27,1.62,.35,.82,.16,.02],
    [food,-.41,1.64,.14,.55,.5,.22],[mouth,-.18,1.63,-.49,-.55,.42,-.26],
    [eat,-.05,1.85,.08,.12,.19,.28],[twenty,.27,1.7,-.15,.86,.37,-.12],
    [bump,cx-1.33,cy+.27,cz+.19,1.89,1.05,-.72],[hand,cx-.53,cy+.53,cz,1.14,.69,.34])
  const sister=course(d,[start,-.26,1.63,.53,1.09,.62,.09],[whisper,-.09,1.71,.45,1.73,.23,-.1],
    [object,-.66,1.62,.21,-.51,.56,.21],[skim,-1.22,2.37,-2.49,-2.4,1.49,.17],
    [count,-1.39,1.84,-2.1,.26,.99,.28],[warn,.05,1.74,.57,1.54,.44,-.37],
    [leave,.39,1.63,.86,-1.23,.58,-.11],[which,-.17,1.61,-.23,-.73,.52,-.19],
    [awful,-.56,1.53,-.81,.91,.84,-.46],[stop,.32,1.74,-.1,.99,-.43,-.23],
    [forget,1.59,1.72,.57,1.19,-.12,.14],[window,.62,1.53,.44,-1.38,.41,-.09],
    [nip,1.03,1.67,.51,-1.51,.64,-.09],[twenty,1.23,1.61,.28,-1.42,.55,.09],
    [bump,.14,1.93,-.61,2.21,.83,.43],[hand,.39,1.61,-.37,2.06,1.06,.17])
  const little=course(d,[start,1.74,1.34,-.3,-.66,.93,-.11],[whisper,1.01,1.43,.3,-1.45,.52,.07],
    [object,1.21,1.31,-.65,-1.04,.76,.46],[skim,-.34,1.77,-1.8,-2.07,1.3,.16],
    [count,1.63,1.26,-1.1,-.85,.48,.12],[leave,-.55,1.37,.48,-1.86,.71,-.05],
    [home,-2.21,1.41,-.57,-1.8,1.22,.36],[which,-1.56,1.35,-1.31,.78,.48,-.14],
    [on,-.47,1.48,-1.97,1.41,.84,.17],[stop,.28,1.47,-1.7,1.07,.92,.19],
    [round,.64,1.29,-.49,-.83,.47,-.17],[food,1.11,1.53,-.89,-.98,.68,.37],
    [twenty,.67,1.47,-1.5,1.3,.73,-.11],[bump,cx-1.4,cy-.45,cz-.63,1.58,.98,.08],
    [hand,cx-.71,cy-.31,cz-.62,1.18,.77,.28])
  const light=course(d,[start,-1.29,2.55,-1.36,1.15,.56,.21],[leader,-2.67,2.5,-3.36,-2.13,1.05,-.61],
    [one,-2.62,-2.68,-12.7,1.36,1.31,.29],[four,4,-2.61,-12.5,1.32,1.19,-.34],
    [count,-2.13,2.34,-2.27,-1.22,.81,.13],[which,-.49,2.96,-4.29,1.44,.93,-.25],
    [forget,3.06,1.87,-3.14,2.37,1.07,.4],[mouth,-1.98,3.04,-2.62,-1.41,.97,-.65],
    [hand,5.14,5.67,-8.41,1.86,.62,-.48])
  d.block((p,t)=>{
    for (const [i,{shark,fin,tap,x,wash,beads}] of fish.entries()) {
      const age=t-tap
      const surface=hold(age,-15,-8,6,10)
      // Each lobe comes across just as the hand does. Let the real
      // articulated caudal stroke drive the contact, not a fixed X mark.
      shark.sample({phase:age+.26,swim:1,tail:.8+.2*peak(age,-.06,.19,.4)})
      shark.root.rotation.y=PI-.05*sin(t*.86+i)
      shark.root.position.set(x+.07*sin(age),sea-1.73+.81*surface+.035*sin(4*age)-.17*peak(age,0,.19,.42),
        -14.84-.47*age+.03*sin(t))
      shark.root.visible=surface>0
      const tip=point(fin)
      wash(ramp(age,.01,.82),tip,.31,.68,sea)
      beads(surface,j=>{
        const v=(t*.71+j*.618)%1, side=j%2 ? 1 : -1
        const at=point(fin,side*(.002+.012*v),-.39*v,.249*v+.021*sin(j)*v)
        return [at,.0041*sin(PI*v),1.7,vec(.08*side,-1,-.61)]
      })
    }
    const descent=hold(t,d.phase(leader),d.phase(object),d.phase(count),d.phase(warn))
    fly(peter,t,into(captain(t),lane(t),descent),.054,1,1-descent)
    peter.mood.damp=.43*hold(p,one,two,count,home)
    peter.mood.twist-=.8*peak(p,miss,check,count)
    peter.mood.smile=.24+.6*peak(p,four,check,warn)
    fly(tink,t,light(t),.11)
    for (const [i,[a,path,lag,kick]] of ([
      [john,brother,1.35,.68],[wendy,sister,2.35,.34],[michael,little,3.34,.94],
    ] as const).entries()) {
      const imitate=hold(t,d.phase(object)+lag,d.phase(one)+lag-.43,d.phase(four)+lag,d.phase(count))
      const route:Course=lane(t-lag)
      route[1]+=[.49,.64,1.21][i]
      route[2]+=[.34,.96,-.41][i]
      route[4]-=.19*i
      route[5]+=.27*sin(2.9*t+1.5*i)
      fly(a,t+i*.44,into(path(t),route,imitate),kick)
    }
    const privateWord=peak(p,start,whisper,leader)
    wendy.watch(john,privateWord+hold(p,on,awful,twenty,bump))
    wendy.watch(peter,peak(p,warn,leave,home)+ease(p,bump,hand))
    wendy.watch(michael,peak(p,leave,home,on))
    wendy.mood.brow=.37*peak(p,start,whisper,leader)+.54*peak(p,awful,stop,forget)
    wendy.mood.tilt+=.25*peak(p,eat,twenty,bump)
    wendy.mood.smile=.09
    john.mood.shake=.26*peak(p,leader,object,skim)
    john.mood.brow=-.63*peak(p,leader,object,skim)
    john.watch(wendy,privateWord+peak(p,count,warn,leave)+peak(p,window,food,nip))
    john.mood.smile=.51*peak(p,nip,eat,twenty)
    john.mood.lids=.46*ease(p,bump,hand)
    michael.watch(wendy,peak(p,warn,leave,home)+peak(p,home,which,on))
    michael.watch(john,hold(p,forget,straight,eat,twenty))
    michael.mood.jaw=.37*peak(p,miss,check,count)
    peter.watch(john,peak(p,four,check,warn))
  })
  d.contact((p,t)=>{
    wendy.hand('left',wendy.at('lips',.074,-.016,.048),peak(p,start,whisper,leader),.21)
    for (const {fin,tap} of fish) {
      const age=t-tap, contact=hold(age,-.31,-.045,.044,.33)
      const tip=point(fin)
      if (contact>0) {
        const hand=tip.clone().add(vec(-.012,.047,.008))
        const overhead=hand.clone().add(vec(-.12,.315,-.126))
        peter.pivot.position.addScaledVector(overhead.sub(peter.at('armR')),contact)
        peter.hand('right',hand,contact,.52,.025,vec(0,-1,0))
        const finger=peter.part('f23R')
        const pad=finger.localToWorld(finger.position.clone().setLength(.012))
        peter.pivot.position.addScaledVector(tip.sub(pad),contact)
      }
      indicate(john,'right',tip,peak(age,1.04,1.37,1.7))
      indicate(wendy,'right',tip,peak(age,2.09,2.34,2.63))
    }
    michael.hand('left',michael.local(.24,1.43,.34),peak(p,check,count,warn),.08)
    indicate(michael,'right',vec(-6,2,-3),peak(p,leave,home,which))
    const halt=peak(p,awful,stop,forget)
    for (const side of [-1,1]) {
      const h=side>0 ? 'left' : 'right'
      indicate(wendy,h,vec(9*side,1,-4),peak(p,home,which,on))
      wendy.hand(h,wendy.local(side*.28,1.35,.39),halt,.15,.12,axis(wendy,0,0,1))
      const angle=d.u(p,straight,window)*PI
      john.hand(h,john.local(side*(.066+.21*sin(angle)),1.27+.21*Math.cos(angle),.34),
        hold(p,forget,straight,window,food),.63,.035)
    }
    indicate(wendy,'left',peter.at('chest'),peak(p,bump,hand,d.end))
  })
  snatch(d,john,food,mouth,eat)
}
