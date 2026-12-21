import { Quaternion, type Group, type Vector3 } from 'three'
import { clamp, ease, hold, peak, vec, type Performer } from '../direction'
import { edge, grasp } from '../duel/rig'
import { between, oppose, wield, type Line } from '../duel/steel'
import type { Score } from './battle'
import { east, hands, sheathe, west, type Deck, type Hand } from './company'
import { weapons } from './jonah'
import type { Armed, Rack } from './rack'

const {sin,cos,PI,max,min}=Math
type Rival = Hand | 'hook'
type Contact = [at:number, foe:Rival, boy:Armed, high:number, outside:number, roll:number, delay?:number]
type Fencer = {a:Performer, steel:Group, side:'left'|'right', guard:Line}

// The accents on the nouns are supplemented by distinct answering beats
// on the same clock intervals as the steel and wood in audio/action.ts.
function engagements(q: Score): Contact[] {
  return [
    [q.clash,'mullins','peter',.231,.126,-.42],
    [q.clash,'sailor','curly',.077,-.143,.48,.213],
    [q.clash,'noodler','nibs',.18,.119,-.33,.407],
    [q.clash,'cookson','twin2',.14,-.13,-.45,.69],
    [q.echo,'noodler','johnIsland',-.12,.041,.33],
    [q.echo,'mullins','twin1',.21,.127,.37],
    [q.echo,'sailor','tootles',.19,-.04,-.17,.221],
    [q.ship,'cookson','twin2',.24,.051,.44],
    [q.together,'smee','tootles',.17,.144,.62],
    [q.together,'mullins','peter',.04,-.14,-.76],
    [q.won,'giant','twin1',.26,.114,.5],
    [q.onset,'mullins','peter',-.14,.12,.65],
    [q.wild,'smee','tootles',.02,-.21,-.4],
    [q.wild,'mullins','peter',.17,.09,-.12,.247],
    [q.wild,'giant','twin1',.06,-.23,.66,.61],
    [q.wild,'sailor','curly',.18,-.06,-.18,1.16],
    [q.lone,'mullins','peter',-.024,.17,.41],
    [q.weight,'noodler','johnIsland',.221,.148,.57],
    [q.stronger,'smee','tootles',.112,-.043,.32],
    [q.defence,'giant','twin1',-.095,.11,.73],
    [q.defence,'sailor','curly',.15,.13,-.64],
    [q.pairs,'smee','tootles',.09,-.22,.39],
    [q.pairs,'sailor','curly',.21,-.173,.64],
    [q.find,'mullins','peter',-.128,.11,.3],
    [q.flash,'giant','twin1',.136,.156,-.6],
    [q.prey,'mullins','peter',.056,.179,.46],
    [q.steel,'giant','twin1',-.126,-.01,.4],
    [q.clang,'sailor2','nibs',.27,.03,.72],
    [q.clang,'giant','curly',.139,-.12,.43,.208],
    [q.clang,'mullins','peter',-.17,.18,-.62,.46],
    [q.clang,'sailor2','johnIsland',.175,.14,-.69,.87],
    [q.clang,'giant','twin1',.13,.1,.64,1.12],
    [q.count,'mullins','peter',-.05,-.21,-.17],
    [q.charm,'hook','nibs',.21,.17,.51],
    [q.guard,'hook','twin1',-.23,.18,-.51],
    [q.fire,'hook','johnIsland',.173,.09,-.34],
    [q.fire,'hook','johnIsland',.035,-.14,.49,.247],
    [q.fire,'hook','curly',.11,-.24,.67,.61],
    [q.fire,'hook','twin2',-.18,.031,-.55,1.16],
    [q.fire,'mullins','peter',.24,.18,-.35],
    [q.match,'mullins','peter',.1,.24,-.47],
    [q.again,'hook','johnIsland',.22,.094,-.22],
    [q.close,'hook','tootles',.082,-.16,.61],
    [q.clear,'hook','nibs',-.14,.05,.46],
    [q.clear,'hook','twin1',.077,.14,-.39,.247],
    [q.clear,'hook','johnIsland',.23,.11,.48,.61],
    [q.clear,'hook','curly',.12,-.15,-.27,1.16],
    [q.another,'mullins','peter',.082,.27,.66],
  ]
}

function salute(a: Performer, key: Rival | Armed, bias=0): Line {
  const inside=vec(cos(a.yaw),0,-sin(a.yaw))
  if (key==='hook') {
    const dir=vec(.83,.53,-.38).applyAxisAngle(vec(0,1,0),a.yaw-east)
    return {grip:a.local(.216,1.11,.419),q:edge(dir,'left',-.289)}
  }
  if (key==='peter') {
    const dir=vec(-.76,.84,.26).applyAxisAngle(vec(0,1,0),a.yaw-west)
    return {grip:a.local(-.213,1.188,.439),q:edge(dir,'right',.133)}
  }
  const pitch=(key==='michaelIsland'?-.73:.22)+bias
  const dir=vec(sin(a.yaw)*cos(pitch),sin(pitch),cos(a.yaw)*cos(pitch))
  return {grip:a.local(-.238,1.25-.12*bias,.477),q:edge(dir,'right',.12+.31*bias,inside)}
}

/** The cutlass is not a rod. Compensate for the actual ground arc at the
 * station where it meets the short sword (the section in props/steel).
 * Re-measure both fists after the diagonal wrist solve, even on a seek. */
function cross(man:Fencer, boy:Fencer, high:number, outside:number, roll:number, amount:number) {
  const left=man.guard.grip.clone(), right=boy.guard.grip.clone()
  const line=right.clone().sub(left), span=line.length()
  const normal=line.clone().cross(vec(0,1,0)).normalize()
  const up=normal.clone().cross(line.normalize())
  const x=clamp(.548,1-.504/span,.687/span)
  const height=min(1,Math.sqrt(max(.001,.542**2-((1-x)*span)**2)/(high**2+outside**2)))
  const at=left.clone().lerp(right,x).addScaledVector(up,height*high).addScaledVector(normal,height*outside)
  for (let pass=0;pass<3;pass++) {
    const sword=at.clone().sub(right), cutlass=at.clone().sub(left)
    const side=cutlass.clone().cross(sword).normalize()
    const long=edge(cutlass,'right',roll)
    const short=edge(sword,'right',-.75*roll)
    // Separate the centre planes by the working half-width at the crossing.
    const bevel=(q:Quaternion,w:number)=> {
      const n=side.clone().applyQuaternion(q.clone().invert())
      return Math.max(w*Math.abs(n.x),.0027*Math.abs(n.z))
    }
    cutlass.addScaledVector(side,bevel(long,.0204))
    sword.addScaledVector(side,-bevel(short,.0127))
    const u=clamp((cutlass.length()-.072)/.688)
    const curve=-.044*sin(PI*u)*(.61+.62*u)
    const local=vec(curve,cutlass.length(),0).normalize().applyQuaternion(long)
    long.premultiply(new Quaternion().setFromUnitVectors(local,cutlass.normalize()))
    short.premultiply(new Quaternion().setFromUnitVectors(vec(0,1,0).applyQuaternion(short),sword.normalize()))
    for (const [actor,angle] of [[man,long],[boy,short]] as const) {
      wield(actor.a,actor.side,actor.steel,{grip:actor.guard.grip,q:actor.guard.q.clone().slerp(angle,amount)})
    }
    if (left.distanceToSquared(man.steel.position)+right.distanceToSquared(boy.steel.position)<1e-12) break
    left.copy(man.steel.position)
    right.copy(boy.steel.position)
  }
}

/** Arrest the thrust at a changing point on the coat. There is no wound
 * effect. The performer reacts to the checked touch and takes the fall. */
function touch(f: Fencer, at: Vector3, span: number, force: number) {
  const a=f.a
  const axis=at.clone().sub(a.at('armR').lerp(f.guard.grip,.46)).normalize()
  const grip=at.clone().addScaledVector(axis,-span)
  const q=edge(axis,'right',-.17,vec(cos(a.yaw),0,-sin(a.yaw)))
  wield(a,'right',f.steel,between(f.guard,{grip,q},force))
}

function dropCutlass(f:Fencer, dt:number, x:number,z:number,yaw:number) {
  const flat=ease(dt,0,.472)
  f.steel.quaternion.slerp(edge(vec(sin(yaw),-.064,cos(yaw)),'right',east),flat)
  const hop=.026*peak(dt,.43,.517,.69)+.007*peak(dt,.69,.735,.84)
  f.steel.position.lerp(vec(x,.054+hop,z),flat*flat)
}

export function skirmish(c: Deck,rack: Rack,q: Score) {
  const {d,peter,child,men,hook}=c
  const {rapier,cutlasses}=weapons(c)
  const actors=(k:Armed)=>k==='peter'?peter:child[k]
  const roster=engagements(q).map(([p,rival,boy,y,z,roll,delay=0])=>({
    at:d.phase(p)+delay,rival,boy,y,z,roll,begin:.36,end:.48,
  })).sort((a,b)=>a.at-b.at)
  for (const [i,a] of roster.entries()) {
    const next=roster.slice(i+1).find(b=>a.rival===b.rival||a.boy===b.boy)
    if (next) {
      const space=next.at-a.at
      a.end=min(a.end,.48*space)
      next.begin=min(next.begin,.48*space)
    }
  }
  const strike=(t:number,at:number,begin:number,end:number)=>hold(t-at,-begin,-.023,.037,end)
  d.block((_p,t)=>{
    for (const {at,rival,boy,roll,begin,end} of roster) {
      const force=strike(t,at,begin,end)
      if (!force) continue
      const a=rival==='hook'?hook:men[rival], b=actors(boy)
      const push=peak(t-at,-begin,-.033,end)
      a.pose('brace',.57*force)
      b.pose('brace',.43*force)
      b.mood.bend+=.11*push
      b.mood.twist+=roll*push*.36
      b.mood.brow-=.38*force
      a.mood.twist-=roll*force*.33
      a.mood.lean-=.08*push
      a.mood.lids+=.27*peak(t-at,0,.047,end)
      a.mood.swing-=roll*force
    }
  })

  d.contact((p,t)=>{
    const defence={} as Record<Rival,Fencer>, attack={} as Record<Armed,Fencer>
    defence.hook={a:hook,side:'left',steel:rapier,guard:salute(hook,'hook')}
    for (const [i,key] of hands.entries()) {
      const a=men[key]
      const keyGuard=salute(a,key,.17+.22*sin(t*1.76+i))
      const wild=peak(t,d.phase(q.wild)-.93,d.phase(q.wild)-.46,d.phase(q.wild))
      keyGuard.grip.y+=.31*wild
      keyGuard.q.multiply(new Quaternion().setFromAxisAngle(vec(0,0,1),(i%2?1:-1)*1.32*wild))
      defence[key]={a,side:'right',steel:cutlasses[i],guard:keyGuard}
    }
    for (const key of Object.keys(rack.swords) as Armed[]) {
      const a=actors(key), guard=salute(a,key,.31*hold(p,q.first,q.run,q.count,70)*cos(1.82*t+a.x))
      attack[key]={a,side:'right',steel:rack.swords[key],guard}
    }
    // Draw from the opposite hip. The hand comes to the hilt before
    // any of the weapons clear the actor's coat.
    const draw=hold(p,68,q.cleave,q.doubt,q.charge)
    for (const f of [...Object.values(defence),...Object.values(attack)]) {
      const {a,steel,guard,side}=f
      // Also solve the two blades now below the surface. Otherwise a
      // direct entry and a reverse seek retain different last guards.
      steel.visible=a.visible
      if (p<q.first && (a===peter||a===hook||hands.some(k=>men[k]===a))) {
        sheathe(steel,a,a===hook?-1:1)
        const up=d.u(p,a===peter?q.down:q.doubt,q.first)
        const angle=steel.quaternion.clone().slerp(guard.q,up)
        const point=steel.position.clone().lerp(guard.grip,up)
        const palm=grasp(a,side,point,angle,1,max(draw,up))
        steel.position.lerp(palm,up)
        steel.quaternion.copy(angle)
      } else wield(a,side,steel,guard)
    }
    for (const {at,rival,boy,y,z,roll,begin,end} of roster) {
      const force=strike(t,at,begin,end)
      if (!force) continue
      const a=defence[rival], b=attack[boy]
      const slide=ease(t,at,at+end)
      if (rival==='hook') oppose(a.a,a.steel,a.guard,b.a,b.steel,b.guard,
        {x:.581,y:y-.079*slide,z:z+.13*slide,side:roll<0?-1:1,force},roll,-roll)
      else cross(a,b,y+.15*slide,z-.046*slide,roll,force)
    }
    for (const [k,r,mark,span] of [
      ['johnIsland','noodler',q.fall,.6],['michaelIsland','cookson',q.prey,.29],
      ['curly','giant',q.cry,.6],['peter','mullins',q.hit,.6],
    ] as const) {
      const moment=d.phase(mark)
      const effort=hold(t,moment-.42,moment,moment+.063,moment+.352)
      if (!effort) continue
      const fold=men[r].at('waist',-.068,.026,.154)
      touch(attack[k],fold,span,effort)
    }
    for (const [key,at,x,z,yaw] of [
      ['noodler',q.fall,-3.36,6.079,-1.64],['cookson',q.prey,-3.16,.167,west],
      ['giant',q.cry,3.73,3.91,east],['mullins',q.hit,3.79,-2.21,PI],['smee',q.quarry,4.75,.76,west],
    ] as const) {
      const dt=t-d.phase(at)
      if (dt<0) continue
      const f=defence[key]
      f.steel.visible=true
      dropCutlass(f,dt,x,z,yaw)
      const a=f.a
      a.hand('right',a.local(-.36,.94,.13),ease(dt,0,.31),.17)
    }
  })
}
