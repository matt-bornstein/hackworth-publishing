import { Group, Quaternion } from 'three'
import { brass, ebony, ivory, paint, tone } from '../../../furniture/finishes'
import { oval, signs, type Workshop } from '../../../furniture/workshop'
import { group, put } from '../../../world/workshop'
import { ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { carve, joint, zero } from '../ship/yard'
import { pi } from './company'

const red = paint('lacquer',0x923022), sea=paint('lacquer',0x245769)

/** Cut corners, a block-printed back; diamonds on one card, clubs on
 * the other. Local Y is normal to the card, as it lies on the cask. */
function card(m:Workshop,spots:number) {
  m.block(ivory,zero,[.061,.0012,.089],.00015,.003)
  m.outline(red,[0,-.00068,0],oval(.055,.082,.002),.00051)
  for(let i=-2;i<=2;i++) for(let j=-3;j<=3;j++) {
    m.at([.01*i,-.00069,.01*j],[0,pi/4,0],()=>m.block(sea,zero,[.006,.00027,.006]))
  }
  const pip = (x:number,z:number)=>{
    if (spots%2) m.face(red,[x,.00071,z],[[0,.008],[.0056,0],[0,-.008],[-.0056,0]])
    else {
      for (const k of signs) m.disc(ebony,[x+k*.0033,.0007,z+.001],.00345,.00032,12)
      m.disc(ebony,[x,.0007,z-.004],.00371,.00029,12)
      m.face(ebony,[x,.00081,z],[[0,0],[.0028,.008],[-.0028,.008]])
    }
  }
  for(const k of signs) for (const l of signs) pip(k*.014,l*.026)
  if(spots===5) pip(0,0)
  if(spots===6) for(const k of signs) pip(k*.014,0)
}

function die(m:Workshop) {
  m.block(ivory,zero,[.028,.028,.028],.0018)
  for(const k of signs) for(let i=1;i<=3;i++) {
    m.at(zero,[i===2?k*pi/2:k===-1&&i===1?pi:0,0,i===3?k*pi/2:0],()=>{
      const n=k===1 ? i : 7-i
      for (let x=-1;x<=1;x++) for(let z=-1;z<=1;z++) {
        const dot=x===0 ? z===0 && n%2 : (x===z && n>1) || (z!==0 && n>=4) || n===6
        if(dot) m.disc(n===1?red:ebony,[x*.0078,.014,z*.0078],.0019,.0003,10)
      }
    })
  }
}

export function game(d:Direction,players?:readonly [Performer,Performer]) {
  const barrel=joint(d.s,'Game of hazard',3.8,.82,-5.7)
  carve(barrel,'Reales, spilt cards and a loaded coin',m=>{
    for(let i=0;i<7;i++) m.at([.102+.013*i,.0016+.00121*i,-.142+.028*i],[0,.11*(i-3),0],()=>card(m,4+i%3))
    for(let i=0;i<13;i++) {
      const a=i*4.48
      const x=-.104+.03*Math.cos(a), z=.038*Math.sin(a)-.136
      m.disc(brass,[x,.0015+.002*i,z],.014,.002)
      m.hoop(tone(brass,.67),[x,.0025+.002*i,z],.012,.00061)
    }
  })
  const dice=signs.map((k,i)=>{
    const piece=group(barrel,-.057+.081*k,.014,.039+i*.048)
    carve(piece,'Bone dice',die)
    return piece
  })
  const played=group(barrel,.143,.002,.118,.075)
  played.name='Hazard · last card'
  carve(played,'Five of diamonds',m=>card(m,5))
  if (!players) return
  const [cookson,noodler] = players
  const cast=d.at(3,'dice'), show=d.at(3,'cards')
  d.contact(p=>{
    const toss=hold(p,cast-.115,cast-.033,cast,cast+.088)
    const deal=hold(p,show-.093,show-.03,show+.018,show+.102)
    cookson.hand('left',vec(3.68,1.03+.11*toss,-5.445),toss,.61-.49*ease(p,cast-.015,cast))
    const throwing = barrel.worldToLocal(cookson.grip('left'))
    for(const [i,piece] of dice.entries()) {
      const k=signs[i], u=ease(p,cast-.007,cast+.092+.017*i)
      piece.position.set(-.057+.081*k,.014,.039+i*.048)
      piece.position.lerp(throwing,1-u)
      piece.position.x+=k*.014*(1-u)
      piece.position.y+=.105*Math.sin(pi*u)+.033*Math.abs(Math.sin(3*pi*u))
      piece.rotation.set(k*pi*4*u,.32*k+.95*u,6*pi*u)
    }
    noodler.hand('right',vec(3.913,.955,-5.967),deal,.49)
    const playedAt=barrel.worldToLocal(noodler.grip('right'))
    played.position.set(.143,.002,.118)
    played.position.lerp(playedAt,1-ease(p,show,show+.073))
    played.rotation.set(.19-.19*ease(p,show,show+.073),.075+pi*(1-ease(p,show,show+.073)),0)
  })
}

const packPoint = vec(3.68,.823,.015)
function packet() {
  const base=new Group()
  carve(base,'The captain’s marked pack',m=>{
    m.block(ivory,[0,.013,0],[.06,.024,.089],.001)
    for(let i=1;i<=13;i++) m.outline(tone(ebony,.48),[0,.0018*i,0],oval(.06,.089,.003),.00027)
    m.at([0,.025,0],[pi,0,0],()=>card(m,4))
  })
  const top=group(base,0,.027,0)
  carve(top,'Six of clubs',m=>card(m,6))
  return {base,top}
}

/** He lets the questions wait on the last cut of his cards. */
export function pack(d:Direction,hook:Performer) {
  const {base,top}=packet()
  put(d.s.live,base,...packPoint.toArray(),-.38)
  base.name='Hook · pack of cards'
  if (d.start!==33) return
  const loll=d.at(33,'lolled'), fingers=d.at(33,'fingering'), glow=d.at(33,'light from')
  const setDown=d.at(34,'briskly')
  const embers=['Right ember','Left ember'].map(name=>{
    const flame=d.s.lightAt(0,0,0,0xff6e2e,0,.74)
    flame.name=`Hook · cigar light · ${name}`
    return {flame,name}
  })
  const rise=new Quaternion()
  d.contact((p,t)=>{
    const rest=hold(p,loll-.17,loll-.062,setDown,setDown+.045)
    const thumb=peak(p,fingers-.042,fingers+.027,glow)+peak(p,glow,glow+.048,33.986)
    const lift=hold(p,loll-.062,loll+.02,33.937,setDown)
    const deal=packPoint.clone().add(vec(.103*lift,.034+(.32+.023*Math.sin(3*t))*lift,.048*lift))
    const hand=hook.hand('left',deal,rest,.73-.18*thumb,.46,vec(0,1,0))
    base.rotation.set(0,-.38,0)
    base.position.copy(packPoint)
    // The hand is free to leave after the pack is put down. Do not
    // drag the cards off their landing with the departing fingers.
    base.position.lerp(hand.add(vec(0,-.034,0)),lift)
    rise.setFromAxisAngle(vec(1,0,0),.28*lift+.19*thumb)
    base.quaternion.multiply(rise)
    top.rotation.set(.22*thumb,-.74*thumb,0)
    top.position.set(-.033*thumb,.027+.013*thumb,.019*thumb)
    const burn=hold(p,33.43,33.57,33.94,34)
    const draw=peak(p,glow-.059,glow+.009,glow+.077)+.61*peak(p,33.93,33.97,34)
    for (const {flame,name} of embers) {
      flame.position.copy(hook.at(name))
      flame.intensity=burn*(.004+.053*draw)
    }
  })
}

/** The actual spectacles leave the bridge of Smee's nose. Never reparent
 * a socket from a temporary copy of the actor or remember a world pose. */
export function spectacles(smee:Performer, child:Performer) {
  let home: {x:number,y:number,z:number,q:Quaternion} | undefined
  return (borrow:number) => {
    const rims=smee.part('Smee spectacles'), parent=rims.parent!
    home ??= {...rims.position, q:rims.quaternion.clone()}
    rims.position.set(home.x,home.y,home.z)
    rims.quaternion.copy(home.q)
    if(!borrow) return
    const place=ease(borrow,.6,1)
    const face=child.at('eyeL').lerp(child.at('eyeR'),.5)
    const pose=child.part('head').getWorldQuaternion(new Quaternion())
    face.add(vec(0,-.14*(1-place),mix(.135,.029,place)).applyQuaternion(pose))
    const pass=ease(borrow,0,.65)
    rims.position.lerp(parent.worldToLocal(face),pass)
    pose.premultiply(parent.getWorldQuaternion(new Quaternion()).invert())
    rims.quaternion.slerp(pose,pass)
    rims.rotateZ(.15*place)
    child.hand('left',point(rims,.067,0,-.011),pass,.68,.32)
    child.hand('right',point(rims,-.067,0,-.011),pass,.68,.32)
  }
}
