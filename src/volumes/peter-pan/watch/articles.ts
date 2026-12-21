import { SkinnedMesh, type MeshStandardMaterial } from 'three'
import { ease, hold, mix, peak, turn, vec, type Direction, type Performer } from '../direction'
import { barrel, boys, east, glance, hands, pi, row, west, type Boys, type Watch } from './company'

const { sin, cos } = Math
const stipulation = vec(-3.82,-1.02,-6.52)

/** Suppress the left half of the ordinary blink for one wink. Both LODs
 * keep the same morph index. Never edit an atlas or a donor's vertices. */
function wink(d:Direction,tootles:Performer,at:number) {
  const amount={value:0}
  let installed=false
  d.after(p=>{
    amount.value=hold(p,at-.012,at,at+.021,at+.036)
    if(installed) return
    installed=true
    const face=tootles.part('Face') as SkinnedMesh
    const blink=face.morphTargetDictionary!.blink
    tootles.root.traverse(o=>{
      if (!(o instanceof SkinnedMesh) || o!==face&&!o.userData.followsFace) return
      if (!o.geometry.morphAttributes.position?.[blink]) return
      const stock=o.material as MeshStandardMaterial
      const mat=o.material=stock.clone()
      const key=stock.customProgramCacheKey()
      mat.customProgramCacheKey=()=>`${key}:tootles:${blink}`
      mat.onBeforeCompile=function(shader,renderer) {
        stock.onBeforeCompile.call(this,shader,renderer)
        shader.uniforms.singleLid=amount
        shader.vertexShader='uniform float singleLid;\n'+shader.vertexShader
          .replace('#include <morphtarget_vertex>',`#include <morphtarget_vertex>
            #ifdef USE_MORPHTARGETS
            if(position.x>0.) transformed-=getMorph(gl_VertexID,${blink},0).xyz*morphTargetInfluences[${blink}]*singleLid;
            #endif`)
          .replace('#include <morphnormal_vertex>',`#include <morphnormal_vertex>
            #ifdef USE_MORPHNORMALS
            if(position.x>0.) objectNormal-=getMorph(gl_VertexID,${blink},1).xyz*morphTargetInfluences[${blink}]*singleLid;
            #endif`)
      }
      d.s.cleanup.push(()=>{ o.material=stock; mat.dispose() })
    })
  })
}

// Marks at the end of the increasingly confident chain of refusals.
// Also used by the next director when Hook breaks up the deputation.
export const forward = {
  tootles:[2.18,1.794], slightly:[2.243,1.202], twin1:[2.214,.598],
} as const

function file(lads:Boys, teynte:Performer, p:number) {
  teynte.visible=p<33.753
  teynte.route(p,[33,-3.82,-6.931,pi],[33.128,-3.82,-2.817,-2.11],
    [33.183,-2.009,-2.707,west],[33.206,-1.329,-2.65,pi],
    [33.475,-1.19,-7.48,pi],[33.614,-.34,-8.78,pi],[33.779,-1.157,-12.034,pi])
  teynte.watch(lads.tootles,1-ease(p,33.168,33.215))
  const steady=hold(p,33.101,33.121,33.177,33.193)
  teynte.mood.bend=.22*steady
  for(const [i,name] of boys.entries()) {
    const boy=lads[name], [x,z]=row[name]
    const step=33+.021*i
    boy.visible=p>=step
    boy.route(p,[step,-3.82,-7.579,0],[step+.117,-3.82,-3.718,0],
      [step+.145,-3.82,-2.81,east],[step+.199,-2.009,-2.707,east],
      [step+.29,1.08,-2.565,east],[step+.313,1.65,-2.37,0],
      [step+.313+(z+2.37)*.031,x,z,[4.18,-.1]])
    boy.mood.bend=.174*hold(p,step,step+.019,step+.121,step+.163)
    boy.mood.tilt=.112*sin(2.19*i)*ease(p,step+.222,step+.287)
  }
}

export function articles(d:Direction,{hook,crew}:Watch,lads:Boys,wendy:Performer) {
  const {tootles,slightly,twin1,nibs}=lads
  const teynte=d.actor('teynte',-3.82,-6.91,pi)
  d.s.view(-1.447,3.923,1.188,-.644,1.026)
  d.guide(hook)
  d.guide(tootles,'Tootles',true)
  d.cue(33,'Teynte backs up the companionway with Tootles close behind; eight separate pairs of irons.')
  const holdBelow=d.word(33,'all except Wendy','One face stays in the gloom under the deck.')
  const range=d.word(33,'ranged','Peel off in order, by the closed gun carriage. Leave a clear aisle to the cask.')
  const ignore=d.word(33,'unconscious','Every eye on the captain. The captain studies only his cards.')
  const loll=d.word(33,'lolled','His weight settles on the barrel rim. He takes up the pack left-handed.')
  const hum=d.word(33,'humming','A half tune under his breath; play the top card up against the thumb.')
  const turnCard=d.word(33,'fingering','Show a corner of the six of clubs. Let it go almost back.')
  const flame=d.word(33,'light from his cigar','A draw and an afterglow. The pack goes down by the right chime.')
  const then=d.cue(34,'Quite suddenly busy: eyes from the cards to the first child.')
  const six=d.word(34,'six of you','Sweep a line to the gangway, leaving two places in the air.')
  const two=d.word(34,'two cabin boys','The elbow bends to indicate the cabin. The hand waits for volunteers.')
  const which=d.word(34,'Which','One by one the faces slide away from his down the row.')
  const wendyAt=d.cue(35,'Down in the companion Wendy repeats her injunction, quietly, holding up one finger.')
  const step=d.word(35,'stepped forward','Tootles steps into the quiet and bows with the irons together.')
  const hate=d.word(35,'hated','Brave enough to lift his chin; not quite to catch the captain’s eye.')
  const device=d.word(35,'absent person','He looks about for someone not in the line.')
  const mothers=d.word(35,'mothers alone','Light in his face. The children will share this way out.')
  const explain=d.cue(36,'An excessively courteous start, with the smallest rise of both shoulders.')
  const mother=d.word(36,'my mother','Press the clasped hands to his breast, so the answer comes from home.')
  const redirect=d.word(36,'Would your mother','Turn the question inward to Slightly before the captain can answer.')
  d.cue(37,'Tootles turns further; there is one instant in which only Slightly can see him.')
  const hint=d.word(37,'winked','A quick right eyelid, with no answering movement of the left.')
  const sad=d.word(37,'mournfully','Slightly steps out, already grieving over his lost prospects.')
  const twin=d.word(37,'Would your mother','He offers the same escape to the first twin.')
  const accept=d.cue(38,'The first twin is on to it; he comes up even before Slightly has finished asking.')
  const next=d.word(38,'Nibs','A turn to Nibs, who is already taking breath for his bit.')
  wink(d,tootles,hint)

  d.block((p,t)=>{
    file(lads,teynte,p)
    const display=hold(p,range,loll,flame,then+.22)
    const asked=hold(p,then,six,two,which)
    hook.mood.bend=.29*display+.132*asked
    hook.mood.lean=.19*display+.04*asked
    hook.mood.tilt=-.122*display+.088*peak(p,then,six,two)
    hook.mood.smile=.16*display+.27*asked-.14*ease(p,hint,next)
    hook.mood.lids=.34*display+.129*asked
    hook.mood.flush=.067+.26*peak(p,turnCard,flame,then)+.53*ease(p,hint,next)
    hook.mood.jaw=.061*hold(p,loll,hum,turnCard,flame)*(.75+.25*sin(t*15))
    hook.mood.nod=.054*display*sin(3.96*t)+.138*peak(p,then,34.198,six)
    hook.mood.brow=.44*peak(p,then,34.102,six)-.72*ease(p,hint,next)
    hook.watch(barrel,1-ease(p,flame,then+.086))
    hook.watch(tootles,hold(p,flame,then+.086,redirect,hint))
    hook.watch(slightly,hold(p,redirect,hint,twin,accept))
    hook.watch(twin1,ease(p,twin,accept))
    wendy.watch(vec(-3.82,.54,-3.52))
    wendy.mood.grief=.23+.31*peak(p,holdBelow,range,ignore)
    wendy.mood.nod=.092*peak(p,wendyAt,35.088,step)
    for(const [i,name] of hands.entries()) {
      const man=crew[name], scrutiny=ease(p,33.1+.018*i,33.47+.018*i)
      glance(man,vec(-3.82,.5,-2.7),tootles,scrutiny)
      man.mood.brow=-.17*scrutiny+.31*peak(p,ignore,hum,then)
      man.mood.smile=.16*hold(p,six,two,which,wendyAt)
      man.mood.tilt=.123*sin(i*2.18)*peak(p,step,device,explain)
    }
    for (const [i,name] of boys.entries()) {
      const boy=lads[name]
      const flinch=peak(p,six+.012*i,two+.011*i,wendyAt)
      boy.mood.grief=.248+.324*flinch
      boy.mood.brow=.37*flinch
      boy.mood.nod+=.11*flinch
      const seek=hold(p,which+.012*i,wendyAt+.04,step,mothers)
      boy.watch(hook,(1-seek)*(1-ease(p,step,hate)))
      boy.watch(stipulation,seek)
      if (boy!==tootles && boy!==slightly && boy!==twin1) {
        boy.watch(tootles,hold(p,step,hate,hint,sad))
        boy.watch(slightly,hold(p,hint,sad,twin,accept))
        boy.watch(twin1,ease(p,twin,accept))
      }
    }
    if(p>=34) {
      tootles.route(p,[34,...row.tootles,2.22],[step-.047,...row.tootles,2.019],
        [step+.048,...forward.tootles,2.176],[redirect,...forward.tootles,2.176],
        [hint,...forward.tootles,pi],[sad+.09,...forward.tootles,2.176])
      slightly.route(p,[hint,...row.slightly,2.034],[sad,...forward.slightly,2.13],
        [twin,...forward.slightly,2.153],[accept,...forward.slightly,pi])
      twin1.route(p,[twin,...row.twin1,2.034],[accept,...forward.twin1,1.951],
        [38.48,...forward.twin1,1.951],[next,...forward.twin1,3.232])
    }
    const bow=peak(p,step,step+.076,hate+.057)
    const out=hold(p,hate,device,mothers,explain)
    tootles.mood.bend=.36*bow+.107*peak(p,explain,mother,redirect)
    tootles.mood.brow=.37*bow+.51*out+.162*peak(p,mother,redirect,hint)
    tootles.mood.grief=.327*(1-ease(p,hate,device))
    tootles.mood.smile=.251*peak(p,device,mothers,explain)+.32*peak(p,redirect,hint,sad)
    tootles.mood.lids=hold(p,hint-.009,hint,hint+.019,hint+.033)
    tootles.mood.tilt=.124*peak(p,redirect,hint,sad)
    tootles.watch(vec(.064,1.38,7.613),out)
    tootles.watch(hook,(1-out)*hold(p,step,hate,mother,redirect))
    tootles.watch(slightly,ease(p,mother,redirect))
    slightly.watch(tootles,hold(p,step,hate,hint,sad))
    slightly.watch(hook,hold(p,hint,sad,sad+.133,twin))
    slightly.watch(twin1,ease(p,sad+.133,twin))
    slightly.mood.grief+=.583*peak(p,hint,sad,twin)
    slightly.mood.nod+=.169*peak(p,hint,sad,twin)
    slightly.mood.shake=.108*sin(9*t)*hold(p,sad,sad+.059,37.572,twin)
    twin1.watch(slightly,hold(p,step,hate,accept,38.349))
    twin1.watch(nibs,ease(p,38.349,next))
    twin1.mood.shake=.161*cos(7.92*t)*peak(p,twin,38.21,next)
    nibs.mood.jaw=.253*ease(p,38.585,next)
  })
  d.contact(p=>{
    const draw=hold(p,33.101,33.121,33.177,33.193)
    teynte.hand('left',tootles.at('armR',0,.047,0),draw,.71)
    hook.hand('right',vec(3.793,.944,-.228),hold(p,ignore,loll,flame,then+.125))
    hook.hand('left',hook.local(.238,1.203,.423),hold(p,then+.177,six,two,which),.43,.062)
    wendy.hand('right',wendy.local(-.12,1.381,.302),hold(p,which,wendyAt,wendyAt+.085,step),.873,.014)
    const appeal=hold(p,explain,mother,mother+.116,redirect)
    tootles.hand('left',tootles.local(.071,1.13,.182),appeal,.241)
    tootles.hand('right',tootles.local(-.07,1.096,.18),appeal,.187)
    slightly.hand('left',slightly.local(.128,1.107,.381),peak(p,sad,twin,accept),.174)
  })
}

/** The previous visit cuts in the middle of the first twin's question. */
export function withdraw(lads:Boys,p:number,from:number,by:number) {
  const back=ease(p,from,by)
  for(const [i,key] of (['tootles','slightly','twin1'] as const).entries()) {
    const boy=lads[key], [x,z]=row[key], [sx,sz]=forward[key]
    boy.place(mix(sx,x,back),mix(sz,z,back),turn([2.176,pi,3.232][i],east,back))
    boy.stride(-.61*back,Math.sin(pi*back))
    boy.mood.lean=.154*peak(back,0,.39,1)
  }
}
