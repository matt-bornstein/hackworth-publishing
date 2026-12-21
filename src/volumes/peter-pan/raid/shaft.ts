import { DoubleSide, DynamicDrawUsage, Mesh, PlaneGeometry, ShaderMaterial, SphereGeometry,
  type BufferAttribute, type Vector3 } from 'three'
import { stock } from '../materials'
import { ease, hold, mix, peak, point, ramp, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { boys, bundle } from './company'
import { drum } from './instruments'
import { cos, half, mark, outside, PI, sin, type Wood } from './marks'
import { morass } from './porters'

// At the cut the chimney is out of sight but its final puff is still
// aloft. Integrate a few wisps in a sphere; there is no billboard that
// turns with the viewer and no second house standing in the forest.
function afterSmoke(d: Direction, clear: number) {
  const fade = {value:0}
  const steam = new Mesh(new SphereGeometry(1,32,18),new ShaderMaterial({
    uniforms:{fade},transparent:true,depthWrite:false,
    vertexShader:`
      varying vec3 at,eye;
      void main(){
        at = position;
        eye = (inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 at,eye;
      uniform float fade;
      void main(){
        vec3 d = normalize(at-eye);
        float stepSize = max(0., -dot(at,d)/8.);
        float density = 0.;
        for(int i=0;i<16;i++){
          vec3 p = at + (float(i)+.5)*stepSize*d;
          vec3 q = p+.154*sin(p.yzx*8.+sin(p.xyz*10.)+fade*3.);
          density += (1.-smoothstep(.05,.84,length(q)))*stepSize;
        }
        gl_FragColor = vec4(.687,.724,.756,.53*density*(1.-fade));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }))
  steam.name = 'The last of the chimney smoke'
  d.s.live.add(steam)
  d.block(p=>{
    const u = fade.value = ease(p,7,clear)
    steam.visible = u<1
    steam.position.set(-15.96+.481*u,4.59+u*1.142,-.781+.241*u)
    steam.scale.set(.203+.48*u,.438+.32*u,.172+.34*u)
  })
  return steam
}

/** Release from the brooch, hem first to touch the ground. The path of
 * each pleat depends only on its ordinate and the drop, so the folds
 * settle in the same places on either side of a seek. */
function mantle(d: Direction) {
  const nx = 104, ny = 82
  const g = new PlaneGeometry(1,1,nx,ny)
  const pos = g.getAttribute('position') as BufferAttribute
  pos.setUsage(DynamicDrawUsage)
  const cloth = stock('linen',0xffffff,.19).clone()
  cloth.side = DoubleSide
  cloth.vertexColors = true
  const color = pos.clone()
  for (let i=0;i<=nx;++i) for (let j=0;j<=ny;++j) {
    const edge = Math.min(i,nx-i,j,ny-j)
    const k = i+j*(nx+1)
    if (edge===1 || edge===4) color.setXYZ(k,.64,.34,.071)
    else if (edge<5) color.setXYZ(k,.11,.031,.054)
    else {
      const rib = .92+.085*cos(PI*i*.273)*cos(PI*j*.165)
      color.setXYZ(k,.021*rib,.022*rib,.039*rib)
    }
  }
  g.setAttribute('color',color)
  const coat = new Mesh(g,cloth)
  coat.name = 'Cloak on the sward'
  coat.castShadow = coat.receiveShadow = true
  d.s.live.add(coat)
  return (fall: number, x: number, z: number)=>{
    coat.visible = fall>=0
    const drop = Math.max(0,fall)
    for (let i=0;i<=nx;++i) for (let j=0;j<=ny;++j) {
      const u = i/nx, v = j/ny
      const a = (u-.5)*3.86
      const flute = .027*sin(13*a+4*v)+.022*cos(16*a-1.3*v)
      const down = 1.612 - v*1.298 - 1.609*drop
      const heap = ease(down,.105,-.218)
      const width = .279+.163*v+.074*heap
      const ripple = 1+sin(22*v+1.9*sin(3*a+v)+2*drop)
      const along = (.231+.19*v+flute)*cos(a)+.04+drop*.246
      pos.setXYZ(i+j*(nx+1),
        x-along-heap*(.32*v+.061*ripple),
        Math.max(.013,down)+heap*(.018+.049*ripple+.012*sin(5*a+41*v)),
        z+(width+flute)*sin(a)+heap*.071*sin(6*v+2.1*a))
    }
    pos.needsUpdate = true
    g.computeVertexNormals()
    g.computeBoundingSphere()
  }
}

/** Hook has no right palm. Fit the actual tip, compensating for the
 * oblique curl of the iron as the IK solver turns the cuff. */
function gauge(hook: Performer, at: Vector3, weight: number) {
  if (!weight) return
  const ready = hook.grip('right')
  const aim = at.clone()
  for (let i=0;i<4;i++) {
    hook.hand('right',aim)
    aim.add(at.clone().sub(hook.at('Hook point')))
  }
  hook.hand('right',ready.lerp(aim,weight))
}

export function shaft(d: Direction, set: Wood) {
  const opening = d.cue(d.start,'Let the last smoke die in his eyes. The road is already empty.')
  const pity = d.word(7,'pity','One breath of hesitation, the iron closing against his coat.')
  const anger = d.word(7,'infuriated','An abrupt turn. Let all the weight fall on the forward foot.')
  const alone = d.cue(8,'Listen once for the last of his men before leaving the path.')
  const toes = d.word(8,'tiptoe','Approach between the two root flares; clear the verge on the balls of the feet.')
  const shaft = d.word(8,'Slightly’s tree','Feel the near return first, palm flat on the pale wood.')
  const measure = d.word(8,'make sure','Spread his shoulders in the cut. Set the iron tip against the opposite cheek.')
  const space = d.word(8,'passage','Fit the breadth of the coat between both stops; yes, the boy has given him room.')
  const still = d.word(8,'brooding','Retract the iron. Lean away to clear the feathers.')
  const hatOff = d.word(8,'his hat','Take it by the brim, well clear of the long curls.')
  const grass = d.word(8,'sward','The brim settles on the grass. Leave it behind.')
  const breeze = d.word(8,'gentle breeze','Spread the heavy curls across his shoulders.')
  const soft = d.word(8,'blue eyes','Lift the lids; for a moment, not a spark of red.')
  const listen = d.word(8,'Intently','Bring his ear towards the shaft. One finger holds a lock away.')
  const empty = d.word(8,'empty tenement','Nothing answers. Put his weight on the other heel.')
  const wait = d.word(8,'boy asleep','Try to see to the bottom.')
  const blade = d.word(8,'dagger','Flinch from the thought of the waiting knife.')
  const commit = d.cue(9,'One look behind him, and the decision is made.')
  const loose = d.word(9,'let his cloak','Unpin the cloak under his chin; let the two sides go together.')
  const fallen = d.word(9,'ground','The wool piles over the hem. His left hand stays at his neck.')
  const bite = d.word(9,'biting','His lips draw to a line; take the first silent step.')
  const step = d.word(9,'stepped','Walk on the axis through the opening, clearing both sides.')
  const stop = d.word(9,'stop there','Catch his balance, soles just over the shaft, shoulder to the wall.')
  const wipe = d.word(9,'wipe his brow','The back of the left hand crosses both eyebrows.')
  const drip = d.word(9,'dripping','The wet fingers fall away from the temple.')
  const release = d.word(9,'let himself','A final breath; withdraw the claw, release both feet together.')
  const below = d.word(9,'unknown','The last curl slips below the rim. Leave the cloak and the hat alone.')
  const t = set.trees.slightly
  const hook = d.actor('hook',2.73,4.84,-half).look('hookBare')
  const hat = prop(d.s,'hookHat')
  hat.name = 'Hat of ill omen'
  const plume = afterSmoke(d,anger)
  const pool = mantle(d)
  drum(d)
  for (const id of boys) bundle(d,set,id)
  morass(d)
  d.guide(hook)
  const follow = mark(d,'Slightly’s tree',true)
  d.s.view(.65,6.73,3.51,5.23,1.25)
  const foot = outside(t,.805)
  const near = outside(t,.353,-(t.radius+.029),1.435)
  const far = outside(t,.353,t.radius+.029,1.487)
  const hatFloor = outside(t,1.265,-.784,.031)
  d.block(p=>{
    if (p>=loose) hook.wear('hookBare')
    const descend = ease(p,release,below)
    const rising = peak(p,alone,toes,shaft)
    hook.route(p,[opening,2.73,4.84,-half],[pity,2.73,4.84,-half],
      [anger,2.94,4.64,[t.x,t.z]],[alone,2.94,4.64,[t.x,t.z]],
      [toes,3.54,5.19,1.29],[shaft,foot.x,foot.z,half],
      [space,foot.x,foot.z,half],[still,foot.x-.19,foot.z,half],
      [listen,foot.x-.19,foot.z,half-.3],[empty,foot.x-.13,foot.z,half],
      [blade,foot.x-.25,foot.z,half],[commit,foot.x-.25,foot.z,half],
      [loose,foot.x-.12,foot.z,half],[bite,foot.x-.12,foot.z,half],
      [step,foot.x+.1,foot.z,half],[stop,t.x,t.z,half],
      [release,t.x,t.z,half],[below,t.x,t.z,half,-2.13])
    hook.pivot.position.y += .031*rising
    hook.watch(p<anger ? plume : p<listen ? near : outside(t,0,0,-1.31),
      1-.61*peak(p,grass,soft,listen))
    hook.mood.bend = .136*rising + .22*peak(p,toes,measure,still) + .367*peak(p,soft,listen,empty)
      + .343*peak(p,empty,wait,blade) + .15*descend
    hook.mood.nod = -.27*peak(p,grass,soft,listen)+.14*peak(p,fallen,bite,step)
    hook.mood.lean = -.145*peak(p,soft,listen,empty)
    hook.mood.tilt = .39*peak(p,soft,listen,wait)
    hook.mood.shake = .71*peak(p,blade,commit,loose)
    hook.mood.wind = .79*peak(p,grass,breeze,listen)
    hook.mood.flush = .91*hold(p,opening,anger,shaft,still)
    hook.mood.damp = .8*ease(p,step,stop)
    hook.mood.lids = .83*peak(p,stop,wipe,drip)
    hook.mood.smile = -.23*hold(p,fallen,bite,drip,release)
    hook.mood.brow = -.33*peak(p,pity,anger,shaft)+.31*peak(p,wait,blade,commit)
    hook.mood.pupil = 3.55+.85*ease(p,listen,empty)
    hook.visible = descend<.999
    follow(outside(t,.497,0,1.69-1.27*descend))
  })
  d.contact(p=>{
    const worn = p<hatOff
    hook.part('Hook holder').visible = false
    if (p<loose) hook.part('Hook hat').visible = worn
    hat.visible = !worn
    if (worn) {
      hook.hand('left',near,hold(p,toes,shaft,space,still),.22,.06)
      gauge(hook,far,hold(p,shaft,measure,space,still))
    } else {
      const f = ramp(p,hatOff,grass)
      const head = f===1 ? hatFloor : hook.at('Hook hat')
      hat.position.copy(head).lerp(hatFloor,ease(f,.21,1))
      hat.position.y += .185*sin(PI*ease(f,0,.677))+.031*peak(f,.779,.91,1)
      hat.position.z -= .218*sin(PI*f)
      hat.rotation.set(-.27*sin(PI*f),half+.63*f,.36*sin(PI*f),'YXZ')
      hook.hand('left',point(hat.getObjectByName('brim')!),1-ease(f,.25,.48),.79)
    }
    const listenHand = hold(p,soft,listen,empty,wait)
    hook.hand('left',hook.at('head',.113,.045,-.036),listenHand,.43,.03)
    hook.hand('left',hook.at('neck',.072,-.055,.145),hold(p,commit,loose,fallen,bite),.57)
    hook.hand('left',hook.at('head',mix(-.043,.105,ease(p,stop,drip)),.099,.127),
      hold(p,stop,wipe,drip,release),.31,.21)
    if (p>=stop) hook.hand('right',hook.local(-.19,1.03,.091),ease(p,stop,release))
    pool(p<loose ? -1 : ease(p,loose,fallen),foot.x-.12,foot.z)
  })
}
