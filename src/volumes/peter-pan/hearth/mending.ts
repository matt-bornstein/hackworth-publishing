import { Group } from 'three'
import { paint } from '../../../furniture/finishes'
import { Detail } from '../../../world/boroughs/detail'
import { stocking } from '../burrow/textiles'
import { clamp, ease, hold, mix, peak, point, ramp, vec, type Direction, type Performer } from '../direction'
import { animal } from '../fauna'
import { prop } from '../props'
import { basket, boys, cos, face, focus, fold, half, hostess, nights, occupied, pi, places, reach, row,
  settle, sign, sides, sin, sit, tuck, work, yaw, type House } from './house'
import { nut, sewing } from './needlework'
import { quilt } from './quilt'

/** Hold one up against the fire: use the same open knit with the missing
 * section of heel as the pile in the joiner's basket. */
function stockingInHand(d: Direction) {
  const sock = new Group(), m = new Detail()
  sock.name = 'A hole in every heel'
  stocking(m,paint('batiste',0xe6b372),.82)
  m.mount(sock,sock.name)
  d.s.live.add(sock)
  return (w: Performer, height: number, weight: number)=>{
    const heel = w.hand('left',reach(w,.154,height,.254),weight,.66)
    sock.rotation.set(-.15,w.yaw-.52,.24+.17*weight)
    const cuff = vec(0,.332,0).applyQuaternion(sock.quaternion)
    sock.position.copy(basket).add(vec(-.024,-.206,.013)).lerp(heel.sub(cuff),weight)
    return point(sock,.005,.062,.044)
  }
}

export function mending(d: Direction, h: House) {
  const w = hostess(d), c = boys(d,'change'), peter = d.actor('peter',1.59,0,-half)
  const sleepers = [...row.map(id=>c[id]),peter]
  const cub = animal(d.s,'whelp')
  const stitch = sewing(d,w), stocking = stockingInHand(d), ladle = prop(d.s,'spoon')
  ladle.scale.setScalar(1.54)
  ladle.getObjectByName('liquid')!.visible=false
  const bite = nut(d,3), extra = nut(d,4)
  const pot = vec(-3.99,.77,1.5)
  const { michael, slightly, curly } = c

  d.cue(6,'Turn with a stocking still in hand as the children come racing in for dinner.')
  const boysIn = d.word(6,'rampagious','The twins cross in pursuit; Curly springs aside, then breaks back.')
  const evening = d.word(6,'a stocking','Take one last look at the heel, lower it into the work-basket and turn to the cookery.')
  const cooking = d.word(6,'cooking','Bend from the hips over the dark rim, elbow going round.')
  const nose = d.word(6,'nose to the pot','A cautious sniff and the quickest possible recoil.')
  const empty = d.word(6,'nothing in it','Raise a perfectly dry spoon. Look from the bowl to the pot.')
  const gone = d.word(6,'no pot','Take the iron away; leave the concentration exactly where it was.')
  const boil = d.word(6,'came aboil','Lean back from the imaginary steam, blow, then call them to table.')
  const dinner = d.word(6,'real meal','Take the chairs; a single real nut rests in front of the captain.')
  const whim = d.word(6,'Peter’s whim','Peter looks round to make certain everyone is waiting on him.')
  const toss = d.word(6,'could eat','Toss up the nut and receive it on the lip.')
  const eat = d.word(6,'really eat','Teeth close on the one real morsel. Curly wants his turn.')
  const game = d.word(6,'a game','Bow over an imaginary second helping and decline a real third.')
  const full = d.word(6,'stodgy','Slightly pats the place where he would like it to have settled.')
  const talk = d.word(6,'talk about it','Measure the width of a hypothetical pudding with both hands.')
  const pretend = d.word(6,'Make-believe','Peter scoops a prodigious mouthful of nothing. The shoulders yield to the belly.')
  const rounder = d.word(6,'getting rounder','Spread his fingers over the new circumference. A succession of smaller bellies follows.')
  const lead = d.word(6,'follow his lead','All copy him but Slightly, already making for his tree.')
  const loose = d.word(6,'loose for your tree','Slightly lets out all his breath to show the gap between him and the trunk.')
  const more = d.word(6,'let you stodge','Peter relents. One real nut crosses the gap to Slightly.')
  const dark = d.word(7,'favourite time','Clear the board, lower the bed. Wendy goes to the needle and the double thread.')
  const asleep = d.word(7,'all gone to bed','The last heel slips up and over. Leave the little heels and their owner in the cradle.')
  const breath = d.word(7,'a breathing time','A long held breath, released through the smile. Sit squarely to the work.')
  const workOn = d.word(7,'making new things','Pull the knot through and begin the little gold ladder.')
  const twice = d.word(7,'double pieces','Turn the patch and take a second row of stitches across it.')
  const knees = d.word(7,'hard on their knees','Tug the thread taut before setting the work down.')
  const pile = d.word(8,'basketful','Fish out another stocking by the ribbed cuff.')
  const hole = d.word(8,'hole in it','A finger goes straight through the heel.')
  const fling = d.word(8,'fling up','Up go both wrists, stocking and all, on the same indignant breath.')
  const oh = d.word(8,'Oh dear','Leave the stocking dangling while she surveys the household.')
  const envied = d.word(8,'spinsters','Lay it back in the basket; the more solemn the words, the less solemn the face.')
  const beam = d.word(9,'beamed','Allow the grin to reach the eyes at last.')
  const pet = d.word(10,'pet wolf','A familiar nose in the eastern tunnel. He knows her first.')
  const scent = d.word(10,'discovered','He catches her scent and streaks in, all tail.')
  const found = d.word(10,'found her out','Wendy starts up before he has finished crossing the room.')
  const run = d.word(10,'ran into','Run towards each other. Come down on one knee to meet him.')
  const hug = d.word(10,'other’s arms','Two hands round the ruff, both front paws up; a muzzle under her chin.')
  const heel = d.word(10,'followed','Turn home; he swings round to the unoccupied side of the skirt.')

  d.s.view(-.48,3.44,-2.71,1.02,1)
  focus(d,'The cook and her household',p=>face(p<whim?w:p<lead?peter:p<dark?slightly:w))
  focus(d,'The little wolf',p=>p<pet?face(w):point(cub.jaw,0,.19,0),true)
  const fall = (p:number,i:number) => clamp(d.u(p,dark,asleep)*1.68-i*.089)
  quilt(d,sleepers,(p,i)=>ease(fall(p,i),.8,1))
  const arms = (p:number) => hold(p,hole,fling,oh,envied)
  const lift = (p:number) => hold(p,found,run,hug,heel)
  d.block((p,t)=>{
    const supper = hold(p,gone,dinner,more,dark), night = d.u(p,more,asleep)
    h.pot(1-ease(p,empty,gone))
    h.fire(1-.53*night)
    h.lamp(.94-.28*night)
    h.tea(supper,supper,hold(p,boil,dinner,more,dark))
    h.bed(d.u(p,more,dark))
    h.slightly(hold(p,rounder,lead,more,dark))
    h.curtains(0)
    w.route(p,[6,-2.57,.81,1.13],[boysIn,-2.57,.81,1.18],[evening,-2.81,1.32,-1.94],
      [cooking,-3.49,1.57,-half],[boil,-3.49,1.57,-half],[dinner,-1.59,0,half],
      [more,-1.59,0,half],[dark,-2.58,.47,-1.47],[asleep,-2.91,.46,half],
      [found,-2.91,.46,half],[run,-1.88,1.31,1.09], [hug,-1.12,1.69,1.09],[heel,-1.12,1.69,-1.97],
      [11,-2.56,.72,-2.19])
    if (p>=dinner && p<=more) occupied(w,h,8,hold(p,dinner,whim,lead,more))
    if (p>=asleep && p<=found) sit(w,work,half,hold(p,asleep,breath,scent,found))
    const inspect = hold(p,cooking,nose,empty,gone)+peak(p,empty,gone,boil)
    w.pose('kneel',lift(p))
    w.mood.bend = .59*inspect+.24*hold(p,breath,workOn,knees,pile)-.15*arms(p)+.18*lift(p)
    w.mood.round = peak(p,gone,boil,dinner)
    w.mood.brow = .73*arms(p)
    w.mood.nod = .19*peak(p,breath,workOn,twice)-.17*arms(p)
    w.mood.grief = .28*peak(p,hole,oh,envied)
    w.mood.smile = .23+.6*peak(p,envied,beam,pet)+.63*lift(p)
    w.watch(p<evening?curly:p<dinner?pot:p<lead?peter:p<dark?slightly:p<breath?michael:
      p<fling?vec(-2.66,.67,.48):p<pet?peter:cub.root)

    places.forEach((name,i)=>{
      const a = c[name], [x,,z] = h.seats[i]
      const race = i>=5, wait = .01*(i%4)
      a.route(p,[6,race?(i-6)*1.45:1.43*x,race?1.41+.44*(i%3):2.06*z,yaw(i)],
        [boysIn,race?(6-i)*1.43:1.33*x,race?1.74+.4*(i%3):1.68*z,yaw(i)],
        [evening,x+.18*sin(i*2),1.51*z,yaw(i)],[boil,x,1.21*z,yaw(i)],[dinner,x,z,yaw(i)])
      if (name==='curly') {
        const dodge = peak(p,6,boysIn,evening)
        a.pivot.position.y+=dodge*.27
        a.pose('jump',dodge)
      }
      const riseAt=mix(rounder,lead,.22)
      if (p>=dinner) occupied(a,h,i,name==='slightly'
        ? hold(p,dinner,dinner+.024+wait,rounder,riseAt)
        : hold(p,dinner,dinner+.024+wait,more,dark))
      const copy = peak(p,rounder+wait*.64,lead+wait*.31,more)
      a.mood.bend = .14*copy
      a.mood.jaw = .37*copy
      a.mood.smile = .16+.34*peak(p,boil,dinner,whim)
      if (name==='slightly' && p>riseAt) {
        a.route(p,[riseAt,x,z,0],[lead,2.51,-1.11,1.21],[loose,4.77,-.3,-half],
          [more,3.41,-.28,-half],[dark,1.71,-.76,-2.35])
        a.mood.bend = -.14*peak(p,lead,loose,more)
        a.mood.round = peak(p,lead,loose,more)
      }
      if (p<dark) a.watch(p<boysIn?c[places[(i+1)%8]]:p<whim?w:p<lead?peter:slightly)
    })
    peter.route(p,[6,2.3,-.4,-1.12],[nose,2.66,.41,-1.55],[dinner,1.59,0,-half])
    if (p>=dinner) occupied(peter,h,9,hold(p,dinner,whim,rounder,lead))
    if (p>=lead) peter.route(p,[lead,1.59,0,-half],[loose,2.41,-.08,1.69],[more,2.7,-.18,1.7])
    if (p<dark) peter.watch(p<whim?w:p<toss?curly:p<eat?vec(1.39,1.32,.081):p<lead?c.john:slightly)
    const swell = hold(p,pretend,rounder,more,dark)
    peter.pivot.scale.x *= 1+.084*swell
    peter.pivot.scale.z *= 1+.17*swell
    peter.mood.jaw=.54*peak(p,toss,eat,game)+.26*peak(p,pretend,rounder,lead)
    peter.mood.round=.71*swell
    peter.mood.bend=-.22*swell
    peter.mood.shake=.21*peak(p,eat,game,full)

    sleepers.forEach((a,i)=>{
      const u = fall(p,i)
      if (u>.5 && i<7) a.wear(nights[row[i]])
      settle(a,i,u,.27+.23*sin(i*1.72))
    })
    if (p>=dark) {
      const swing=.032*sin(t*2.17)*ease(p,asleep,breath)
      const up=d.u(p,dark,asleep)
      if (up<1) {
        h.cradle(0)
        michael.place(mix(-.975,-3.46,up),mix(.81,-1.43,up),pi*(1-up),.71*up+.48*sin(pi*up),-half*up)
        michael.fly(sin(pi*up))
        if (up>.5) michael.wear('michael')
      } else {
        michael.wear('michael')
        tuck(h,michael,swing)
      }
    } else h.cradle(0)

    const rush=ease(p,pet,hug), follow=ease(p,heel,11), welcome=peak(p,run,hug,heel)
    cub.root.visible=p>=pet
    cub.root.position.set(mix(4.48,-.79,rush)-1.27*follow,0,mix(4.33,1.86,rush)-.87*follow)
    cub.root.rotation.y=-2.02+.36*welcome-.2*follow
    cub.sample({phase:t,stride:(rush*5.89+follow*1.56)/.39,walk:sin(pi*rush)+sin(pi*follow),
      rear:welcome,pitch:-.26*lift(p),tail:.95,bite:.38*lift(p),shake:.57*welcome})
  })

  d.contact((p,t)=>{
    const stirring = hold(p,evening,cooking,empty,gone)
    const stir = 2*pi*ramp(p,cooking,empty)
    const bowl = pot.clone().add(vec(.04+.054*cos(stir),-.035+.19*peak(p,nose,empty,gone),.076*sin(stir)))
    const wrist = w.hand('right',bowl.clone().add(vec(.164,.13,0)),stirring)
    ladle.visible=stirring>0
    ladle.position.copy(wrist)
    ladle.quaternion.setFromUnitVectors(vec(0,1,0),bowl.sub(wrist).normalize())
    w.hand('left',pot.clone().add(vec(.16,.012,.08)),hold(p,cooking,nose,gone,boil),.17)
    const throwNut = ramp(p,toss,eat), mouth = peter.at('lips',0,0,.024)
    const eatReal=hold(p,whim,toss,eat,game)
    const palm = peter.hand('right',reach(peter,-.131,.738+.098*eatReal,.284),eatReal,.51)
    bite.position.copy(vec(1.18,.694,-.135)).lerp(palm,eatReal).lerp(mouth,throwNut)
    bite.position.y+=.36*sin(pi*throwNut)
    bite.visible=p>=dinner && p<=eat
    for (const side of sides) {
      const s=sign(side)
      peter.hand(side,peter.at('waist',s*.129,.01,.147),hold(p,pretend,rounder,lead,loose),.24)
      slightly.hand(side,slightly.at('waist',s*.154,0,.16),peak(p,game,full,talk),.17)
      slightly.hand(side,reach(slightly,s*.315,.9,.11),peak(p,lead,loose,more),.32)
      c.john.hand(side,reach(c.john,s*.34,.81,.2),peak(p,full,talk,pretend),.03)
    }
    peter.hand('right',peter.at('lips',0,0,.041),peak(p,talk,pretend,rounder),.78)
    const serve = hold(p,loose,more,more,7)
    const here = peter.hand('left',reach(peter,.092,.916,.346),serve)
    const there = slightly.hand('right',here,serve)
    extra.visible = p>=loose && p<7
    extra.position.copy(here).lerp(there,ease(p,loose,more))
    places.forEach((name,i)=>{
      if (name!=='slightly') {
        const a = c[name]
        a.hand('right',a.at('lips',0,0,.029),peak(p,rounder,lead+(i%4)*.004,more),.74)
      }
    })
    sleepers.forEach((a,i)=>fold(a,i,ease(fall(p,i),.71,1)))
    fold(michael,2,d.u(p,asleep,breath))

    const pass = 5*ramp(p,breath,twice)+6*ramp(p,twice,knees)+ease(p,knees,8)
    stitch(pass,hold(p,asleep,breath,knees,8),peak(p,workOn,twice,knees))
    const raised = arms(p)
    const show = Math.max(1-ease(p,boysIn,evening),hold(p,8,pile,oh,envied))
    const opening=stocking(w,p<evening?.95:.87+.245*raised,show)
    w.hand('right',opening,peak(p,pile,hole,fling),.57,0)
    w.hand('right',reach(w,-.286,1.159,.09),raised,.16)
    const puppy = point(cub.root.getObjectByName('withers')!)
    for (const hand of sides) w.hand(hand,puppy.clone().add(vec(.021,.036+.012*sin(t*4),sign(hand)*.074)),peak(p,run,hug,heel),.22)
  })
}
