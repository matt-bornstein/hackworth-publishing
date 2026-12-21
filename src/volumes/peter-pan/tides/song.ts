import { type Direction, vec, ease, peak, hold, mix, turn } from '../direction'
import { seaLevel } from '../lagoon'
import { hatOnPole } from './islet'
import { type Lagoon, PI, cos, sin, surface, focus, hands, side, stroke } from './navigation'
import { overshirt } from './shirt'

/** At the cut each singer is still at her note. The three arrivals
 * anticipate the actual three closing doors in lagoon/caves.ts. */
export function singers(d: Direction, set: Lagoon) {
  const morning = d.chapter === 9
  const company = (['mermaid','mermaid2','mermaid3'] as const).map((role,i) => {
    const a = d.actor(role,6*(i-1),-5.8)
    const wave = set.wake(), dive = set.splash()
    const start = 162.47+.105*i, shut = 1.31+.227*i
    d.block((p,t) => {
      const appear = morning ? 1 : ease(p,start,start+.14)
      const away = morning ? ease(p,shut-.30,shut-.052) : 0
      const note = appear*(1-ease(away,0,.26))
      const down = ease(away,.63,1)
      const yaw = turn(.32*(1-i),PI,ease(away,0,.28))
      const x = 6*(i-1)+.5*sin(PI*away)*(1-i)
      const z = mix(-5.82,-13.86,away)
      const water = seaLevel(d.v,p)
      surface(a,x,water,z,yaw,t,1.24+.35*away,.09*cos(t*.91+i),-.46+.82*appear-1.64*down,.58)
      a.mood.nod = -1.20*note
      a.mood.bend = -.66*note
      a.mood.tilt = .23*(i-1)*note
      a.mood.jaw = note*(.53+.21*sin(t*3.2+i))
      a.mood.round = note*.52
      a.mood.lids = .55*note
      a.mood.grief = note*.46
      a.visible = appear > 0 && away < 1
      wave(x,z,yaw,.65*sin(PI*away))
      dive(x,-5.82,morning ? -1 : (p-start-.053)/.077,.63)
    })
    d.contact((p,t) => {
      if (!a.visible) return
      const swim = morning ? ease(p,shut-.30,shut-.22) : 0
      for (const hand of hands) {
        const k = side(hand)
        const arm = a.at(k === 1 ? 'armL' : 'armR')
        a.hand(hand,arm.add(vec(.36*k,.047+.11*sin(t*1.8+.73*i+k),.29)),1-swim,.12,.05)
        stroke(a,hand,t*4.2+i,swim)
      }
    })
    return a
  })
  return company
}

export function alone(d: Direction, set: Lagoon) {
  const small = d.cue(d.start,'Peter’s fingers are still open where the tail slipped through.')
  const sink = d.word(162,'submerged','Draw one heel in from the little runnel.')
  const rays = d.word(162,'Pale rays','Follow the first silver streak from west to east.')
  const music = d.word(162,'be heard','One ear turns to the far side of the rock.')
  const moon = d.word(162,'mermaids calling','Three long vowels climb above the coral shelves.')
  const afraid = d.cue(163,'He hears his own breath between their notes.')
  const tremor = d.word(163,'A tremour','One contraction, shoulders to fingers. The water carries on without him.')
  const one = d.word(163,'just the one','Uncurl his hands; test the supporting knee.')
  const upright = d.word(163,'standing erect','Find his full height above the dwindling island.')
  const smile = d.word(163,'that smile','Turn his chin into the cold light, grinning.')
  const drum = d.word(163,'drum beating','One palm on the answering drum. He says nothing aloud.')
  const adventure = d.word(163,'big adventure','A last lifted look across the water.')
  hatOnPole(d)
  const peter = d.actor('peter',.04,.31)
  const voices = singers(d,set)
  overshirt(d,peter)
  d.s.view(.14,5.6,.12,0,.56)
  d.block((p,t) => {
    const listen = d.u(p,rays,moon)
    const fear = hold(p,afraid,tremor,one,upright)
    const shiver = sin(PI*ease(t,d.phase(tremor),d.phase(tremor)+.70))
    const rise = ease(p,one,upright)
    peter.place(.04+.08*rise,.31-.14*rise,turn(-1.48,-PI+.1,listen)+.12*shiver)
    peter.pose('kneel',1-rise)
    peter.mood.damp = 1
    peter.mood.lids = .36*shiver
    peter.mood.brow = -.4*fear
    peter.mood.tilt = -.16*peak(p,rays,music,moon)+.085*shiver
    peter.mood.nod = .22*peak(p,small,sink,rays)-.21*ease(p,smile,adventure)
    peter.mood.bend = -.25*(1-rise)+.123*shiver
    peter.mood.lean = .072*shiver
    peter.mood.smile = .79*ease(p,upright,smile)
    peter.watch(vec(mix(-4,4,listen),.05,-5.8),.78*hold(p,sink,rays,moon,one))
  })
  d.contact((p,t) => {
    const shiver = sin(PI*ease(t,d.phase(tremor),d.phase(tremor)+.70))
    peter.hand('left',peter.local(.12,1.07,.36),1-ease(p,small,sink),.08)
    peter.hand('right',peter.at('chest',-.12,.16,.16),shiver,.91)
    const pulse = .009*Math.max(0,cos((t-d.phase(drum))*8.1))**6
    peter.hand('right',peter.at('chest',.063,.093,.15+pulse),ease(p,smile,drum),.05)
  })
  focus(d,'The call in the dark',false,p => p < music ? peter.at('head') : voices[0].at('head'))
  d.guide(peter,undefined,true)
}
