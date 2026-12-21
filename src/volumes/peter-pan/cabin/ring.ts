import { ease, hold, mix, peak, turn } from '../direction'
import type { Score } from './battle'
import { buckler } from './buckler'
import { boys, east, eyes, ring, towards, west, type Boy, type Deck } from './company'

const {cos,sin,PI}=Math

// Directions from the centre, ordered as Hook has to turn. Leave the
// starboard gap for Peter's arrival instead of taking a uniform circle.
const angles: Record<Exclude<Boy,'slightly'>,number>={
  johnIsland:2.13, twin1:2.97, nibs:-2.39, tootles:-1.19, twin2:-.17, curly:.67, michaelIsland:1.51,
}

export function closeRing(c: Deck,q: Score) {
  const {d,hook,child,peter}=c
  const {cleave,doubt,charge,clash,together,onset,run,lone,pairs,sea,flash,prey,clang,count,
    alone,circle,charm,guard,fire,dogs,match,again,close,clear,lift,iron,buckler:shield,another,spring}=q
  const {johnIsland:john,michaelIsland:michael,curly,nibs,tootles,twin1,twin2}=child
  const seconds=d.phase(71)-d.phase(70)
  const pickedUp=(t:number)=>ease(t,d.phase(lift)+.19,d.phase(iron))
  const pressure=(t:number)=>hold(t,d.phase(lift)-.23,d.phase(lift)+.19,d.phase(71),d.phase(71)+1)
  d.block((p,t)=>{
    const clinch=pickedUp(t)
    const sweep=hold(p,guard,fire,fire+.024,dogs)+hold(p,close,clear,clear+.027,lift)
    const low=peak(t,d.phase(lift)-.42,d.phase(lift)+.19,d.phase(iron))
    hook.route(p,[68,-.6,.82,2.99],[charge,-.61,.83,2.61],[clash,-.89,1.18,2.17],
      [together,-1.11,-.32,.92],[onset,-.29,-.57,1.91],[run,.23,-.94,1.77],
      [lone,.38,-1.38,.31],[pairs,-1.06,-.91,.17],[sea,-.79,-.37,.36],
      [flash,-.78,-.91,.63],[prey,-.94,-1.02,east],[clang,-.36,-.73,1.23],
      [count,-.41,-.28,1.31],[alone,-.46,-.04,.03],[circle,-.46,-.04,west],
      [charm,-.47,-.04,angles.nibs],[guard,-.47,-.04,angles.twin1],[fire,-.44,-.06,angles.johnIsland],
      [fire+.61/seconds,-.43,-.04,angles.curly],[fire+1.16/seconds,-.47,-.01,angles.twin2],
      [dogs,-.53,-.07,.39],[match,-.55,-.11,east],[again,-.47,-.05,angles.johnIsland],
      [close,-.49,-.03,angles.tootles],[clear,-.51,-.04,angles.nibs],
      [clear+.247/seconds,-.54,-.04,angles.twin1],[clear+.61/seconds,-.59,-.03,angles.johnIsland],
      [clear+1.16/seconds,-.65,-.06,angles.curly],[lift,-.84,-.04,east],[71,-.84,-.04,east])
    hook.mood.grief=.71*(1-d.u(p,cleave,doubt))
    hook.mood.nod=.22*(1-d.u(p,cleave,charge))+.19*low
    hook.mood.brow=-.49*sweep+.38*low
    hook.mood.flush=.22*peak(p,run,lone,sea)+.72*sweep+.41*low
    hook.mood.smile=-.16*d.u(p,count,alone)
    hook.mood.pupil=2.83-.41*sweep
    hook.mood.damp=.56
    hook.mood.bend=.11*peak(p,clash,together,onset)+.33*low
    hook.mood.twist=.27*peak(p,guard,fire,dogs)-.31*peak(p,close,clear,lift)
    hook.mood.lean=.084*peak(p,lift,iron,shield)
    hook.pose('brace',.47*hold(p,clash,together,sea,count)+d.u(p,count,circle))
    hook.pose('crouch',.55*low)
    eyes(d,hook,t,peter,[clash,child.twin2],[onset,peter],[run,c.men.mullins],[pairs,child.tootles],
      [flash,c.men.cookson],[clang,child.twin1],[count,child.slightly],[circle,nibs],[guard,twin1],
      [fire,john],[fire+.61/seconds,curly],[fire+1.16/seconds,twin2],[dogs,michael],[again,john],
      [close,tootles],[clear,nibs],[clear+.5/seconds,john],[lift,michael],[spring,peter])
    if (p<70) return

    for (const [i,k] of boys.entries()) {
      const a=child[k], [gx,gz]=ring[k]
      if (k==='slightly') {
        a.place(gx,gz,[-.84,-.04])
        a.watch(hook,1-d.u(p,another,spring))
        a.watch(peter,d.u(p,another,spring))
        a.mood.nod=-.19*peak(p,lift,iron,shield)
        a.mood.jaw=.29*peak(p,lift,iron,shield)
        continue
      }
      const last=k==='michaelIsland'
      const from=last ? .76 : gx, start=last ? .83 : gz
      const form=ease(t,d.phase(70),d.phase(circle)-.34+.041*i)
      const near=hold(t,d.phase(circle)+.057*i,d.phase(charm),d.phase(fire)+1.16,d.phase(dogs))
      const againAt=hold(t,d.phase(match)+.06*i,d.phase(again),d.phase(clear)+1.14,d.phase(lift))
      const stop=ease(t,d.phase(clear)+1.15, last?d.phase(lift):d.phase(iron))
      const step=.53*near+.62*againAt
      const radius=1.937-step+.14*peak(p,fire,dogs,match)
      const theta=angles[k]+.091*sin(i+1)*near-.054*againAt
      const x=mix(mix(from,-.49+radius*sin(theta),form),gx,stop)
      const z=mix(mix(start,-.04+radius*cos(theta),form),gz,stop)
      const yaw=towards(x,z,hook.x,hook.z)
      const jump=(k==='curly'||k==='johnIsland' ? .19 : 0)*near+(k==='nibs'||k==='twin1' ? .18 : 0)*againAt
      const high=last?clinch:0
      a.place(x,z,last?turn(yaw,east,stop):yaw,jump+.56*high,.06*high,-.08*high)
      const advance=step+.58*form+.39*stop
      a.stride(advance,Math.max(sin(PI*form),sin(PI*near),sin(PI*againAt),sin(PI*stop)))
      a.fly(3.1*jump+.59*high,last ? .8 : .49)
      a.pose('brace',.48*(near+againAt))
      const halt=peak(p,lift,iron,another)
      a.mood.bend=.14*(near+againAt)-.091*halt
      a.mood.jaw=(last ? .64 : .28)*halt
      a.mood.grief=last ? .47*halt : 0
      a.mood.brow=-.36*(near+againAt)+.47*halt
      a.mood.tilt=.041*sin(i*3.4)
      a.mood.smile=.07
      eyes(d,a,t,hook,[iron,last?hook:michael],[spring,last?hook:peter])
    }
  })
  d.contact((p,t)=>{
    const summon=peak(p,68,cleave,doubt)
    hook.hand('right',hook.local(-.31,1.43,.49),summon)
    hook.hand('right',hook.local(-.51,1.18,.34),hold(p,clash,onset,match,close))
    if (p<70) return
    const reach=peak(p,dogs,match,again)
    michael.hand('left',michael.local(.12,1.37,.41),reach,.2)
    const guard=hold(p,lift,iron,shield,another)
    john.hand('left',john.local(.54,1.19,.34),guard,.12)
    nibs.hand('left',nibs.local(.33,1.27,.44),guard,.08)
    buckler(hook,michael,pressure(t),pickedUp(t))
    michael.hand('left',hook.at('handR'),guard,.47)
  })
}
