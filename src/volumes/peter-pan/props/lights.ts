import {
  CylinderGeometry, Mesh, ShaderMaterial, SpotLight, Vector3, type Group,
} from 'three'
import { front, mix, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import {
  brass, bronze, centre, clamp, ebony, gold, ink, iron, ivory, joint, mark, oak, silver, work,
} from './bench'

const { cos, sin } = Math

// Treat a flame as hot gas in a small chimney, never a card facing the
// reader. Integrate the blue foot, luminous mantle and rising tongue
// between the entry and exit points on that cylinder. Units here are
// chimney radii in the horizontal plane and flame lengths in Y.
const vertexShader = /* glsl */`
  uniform vec3 chamber;
  varying vec3 entry, eye;
  void main() {
    entry = position / chamber;
    eye = (inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz / chamber;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`
const fragmentShader = /* glsl */`
  uniform float phase, wind, strength;
  varying vec3 entry, eye;
  void main() {
    vec3 d = normalize(entry-eye);
    float a = dot(d.xz,d.xz), b = dot(entry.xz,d.xz);
    float c = dot(entry.xz,entry.xz)-1.;
    float rim = (sqrt(max(0.,b*b-a*c))-b)/max(.000001,a);
    float cap = (d.y>0. ? 1.-entry.y : entry.y)/max(.000001,abs(d.y));
    float stepSize = max(0.,min(a<.000001 ? cap : rim,cap)) / 26.;
    float clear = 1.;
    vec3 energy = vec3(0.);
    for (int i=0; i<26; ++i) {
      vec3 p = entry+(float(i)+.5)*stepSize*d;
      float h = p.y, pulse = 7.*phase-8.*h;
      vec2 drift = vec2(.19*sin(pulse)+.46*wind,.09*cos(1.17*pulse))*h*h;
      float r = length(p.xz-drift);
      float width = (.39+.032*sin(pulse*2.)) * (1.-h*h) * smoothstep(-.06,.19,h);
      float body = (1.-smoothstep(.57,1.1,r/max(.002,width)))*smoothstep(0.,.12,h);
      float inner = 1.-smoothstep(.08,.69,h+r);
      float blue = (1.-smoothstep(.06,.19,h)) * smoothstep(.03,.16,r);
      vec3 heat = mix(vec3(5.1,.92,.12),vec3(11.6,7.3,2.46),inner);
      heat = mix(heat,vec3(.8,1.46,4.5),blue);
      float halo = exp(-4.5*r)*sin(3.14159*h)*.48;
      float absorb = 1.-exp(-stepSize*(9.*body+halo));
      energy += clear*absorb*heat;
      clear *= 1.-absorb;
    }
    float alpha = 1.-clear;
    if (alpha<.002) discard;
    gl_FragColor = vec4(energy/alpha,strength*alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

/** Additional real spill, never a second shadow-casting key. The spotlight
 * target belongs to the reflector; the light itself goes out with the wick. */
function ignition(s: Stage, parent: Group, y: number, shield?: Group) {
  const flame = joint(parent,'flame',0,y)
  const radius = shield ? .022 : .015, height = shield ? .049 : .033
  const uniforms = {
    chamber: { value:new Vector3(radius,height,radius) },
    strength: { value:1 }, phase: { value:0 }, wind: { value:0 },
  }
  const glow = new Mesh(
    new CylinderGeometry(radius,radius,height,28).translate(0,height*.5,0),
    new ShaderMaterial({ vertexShader,fragmentShader,uniforms,transparent:true,depthWrite:false }),
  )
  glow.name = 'Flame · blue foot and amber mantle'
  glow.renderOrder = 2
  const power = shield ? 1.56 : .94
  const light = s.lightAt(0,height*.41,0,0xffbb6a,power,shield ? 3.45 : 2.65)
  light.name = 'light'
  flame.add(glow,light)
  let beam: SpotLight | undefined
  if (shield) {
    beam = new SpotLight(0xffce84,8.65,5.37,.602,.61)
    beam.name = 'beam'
    beam.position.copy(light.position)
    beam.target = mark(shield,'aim',0,height*.41,1)
    flame.add(beam)
  }
  const up = new Vector3(0,1,0), sky = new Vector3()
  return (t: number, level = 1, wind = 0) => {
    flame.updateWorldMatrix(true,false)
    const frame = flame.matrixWorld.elements
    sky.set(frame[1],frame[5],frame[9]).normalize()
    const flicker = .94+.05*sin(19*t+.61*sin(7.4*t))+.044*cos(12.8*t)
    const strength = clamp(level)
    flame.visible = strength>0
    glow.quaternion.setFromUnitVectors(up,sky)
    glow.scale.y = flicker*(.37+.63*strength)
    light.position.copy(sky).multiplyScalar(height*.41*glow.scale.y)
    light.intensity = power*flicker*strength
    if (beam && shield) {
      beam.position.copy(light.position)
      beam.intensity = 8.65*flicker*strength
      // The mantle still rises vertically when the cage swings. Offset
      // the aim by the same rise, keeping the beam on the shield's axis.
      shield.worldToLocal(beam.getWorldPosition(beam.target.position))
      beam.target.position.z += 1
    }
    uniforms.phase.value = t
    uniforms.strength.value = strength
    uniforms.wind.value = Math.max(-1,Math.min(1,wind))
  }
}

function wick(m: Workshop,y: number) {
  m.tube(ebony,[[0,y-10,0],[0,y-4,.32],[0,y,0],[1.41,y+4,0],[-.73,y+6,.3]],
    [1.43,1.27,1.04,.51],12,29,false,2.11)
}

export function candle(root: Group, s: Stage) {
  work(root,'Candle · hand dipping, runs and charred wick','wax',m => {
    const wax = ink(0xffe2af), rng = random(43)
    m.turn(wax,centre,[[-72,11.77],[-71,12.63],[-66,12.89],[-18,12.63],[42,12.38],
      [81,12.47],[108,12.16],[116,11.97],[119,11.4],[121,10.1],[121.8,8.4],
      [120,7.21],[117,6.68],[115.4,3.21],[115.44,0]],56)
    radial(16, (a,i) => {
      const low = 74+39*rng(), l = 1.05+1.42*rng()
      m.tube(i%3 ? wax : ivory,sequence(22,j => {
        const t = j/21, b = a+.078*sin(i+5*t)
        const r = mix(11.81,10,t**14)
        return [r*sin(b),mix(low,120,t),r*cos(b)]
      }),[.48*l,l,.6*l,l*.75,l],9)
      m.bead(wax,[12*sin(a),low+1.43,12*cos(a)],[l,1.65*l,l],12,7)
    })
    wick(m,128)
  })
  work(root,'Candle · crimped brass drip cup','brass',m => {
    m.turn(brass,centre,[[39,12.45],[40,14.32],[45,14.87],[46,16],[49,16.3],
      [51,14],[59,14],[61,15],[61,12.38]],48,1,false)
    for (const k of signs) m.patch(brass,112,8,(u,v) => {
      const r = mix(14,39,v), a = tau*u, crimp = cos(a*14)
      return [r*sin(a),48+7*v*v+2.42*crimp*v*v+.67*k,r*cos(a),
        .86+.2*crimp,u*207,v*25]
    },true,k>0)
    m.tube(gold,sequence(168,i => {
      const a = i*tau/168
      return [39*sin(a),55+2.42*cos(14*a),39*cos(a)]
    }),1.04,7,0,true)
    m.hoop(gold,[0,44,0],15.32,.88,48,7)
  })
  mark(root,'base',0,-.072,0)
  root.userData.burn = ignition(s,root,.128)
}

// A ship's lamp carried by its bail. The cage rocks on transverse
// pins; both pins stay with the hand. All heights now relative to them.
function bail(root: Group) {
  work(root,'Lantern · bail and pivot pins','steel',m => {
    for (const side of signs) {
      m.tube(iron,[[0,0,0],[side*46,0,0],[side*77,-11,0],[side*91,-34,0],
        [side*91,-89,0],[side*92,-104,0]],[3.81,3.42,3.16,4.31],12,26)
      m.at([side*92,-105,0],[0,0,-side*pi/2],() => {
        m.turn(brass,centre,[[-29,4.11],[-6,4.61],[-5,8.34],[-4,9],[2,9],[4.1,8],
          [4.45,5.64],[8.74,5.6],[9.72,4.71],[10.34,0]],28)
        m.hoop(gold,[0,3.72,0],8.23,.84,26)
      })
    }
  })
  work(root,'Lantern · oiled bail handle','oak',m => m.at(centre,[0,0,-pi/2],() => {
    m.turn(oak,centre,[[-49,6.76],[-48,10],[-44,11],[-41,10],[-36,8.81],[0,11.18],
      [36,8.81],[41,10],[44,11],[48,10],[49,6.76]],36)
    for (const k of signs) for (const h of [44,47]) m.hoop(ebony,[0,k*h,0],h===44 ? 11 : 10,.78,32)
  }))
}

function housing(m: Workshop) {
  // Folded skirt, raised fuel cup, wick gallery and star wheel.
  m.turn(bronze,centre,[[-256,0],[-256,52],[-260,68],[-260,76],[-259,81],[-257,83],
    [-255,83],[-253,81],[-253,75],[-249,73],[-237,73],[-234,75],[-232,79],
    [-227,80],[-224,79],[-220,75],[-219,62],[-223,53],[-226,0]],80)
  m.turn(brass,centre,[[-226,43],[-221,44],[-217,38],[-211,34],[-206,30],
    [-202,29],[-198,22],[-195,21],[-194,23],[-192,23],[-191,19],[-188,11],
    [-184,9],[-179,9],[-176,8],[-175,7],[-172,6]],56)
  for (const [y,r] of [[-255,82],[-238,73],[-232,79],[-226,80],[-220,76],[-215,37],[-193,23]])
    m.hoop(gold,[0,y,0],r,1.22,72,8)
  m.at([0,-198,38],front,() => {
    m.turn(iron,centre,[[-24,2.7],[0,2.7],[1,6],[2,11],[5,11],[6,9.35],[6.43,3.2]],36)
    radial(26,a => m.bead(brass,[11*sin(a),3.42,11*cos(a)],1.13,8))
  })
  wick(m,-162)
  // Door wires and stays. Stagger the front pair around the reflector's
  // beam so that a ray along its centre clears the brass.
  radial(8, a => {
    const b = a+pi/8, x = sin(b), z = cos(b)
    m.tube(brass,[[x*74,-225,z*74],[x*78,-209,z*78],[x*78,-93,z*78],[x*74,-79,z*74]],
      [3.8,2.38,2.38,4.12],10,12)
    for (const y of [-218,-210,-93,-84]) m.bead(gold,[x*77,y,z*77],[3.74,3.21,3.74],12,6)
  })
  for (const y of [-205,-107]) {
    m.hoop(iron,[0,y,0],78,1.47,88,7)
    radial(8,a => m.at(centre,[0,a+pi/8,0],() => {
      for (const side of signs) m.tube(gold,[[0,y-5,78],[side*4,y-2,78],[side*4,y+3,77],
        [0,y+6,78]],[1.4,.84,.97],7,9)
    }))
  }
  // The sprung canopy does not seal off the chimney. Smoke escapes
  // under the hood, between the upright ribs.
  m.turn(iron,centre,[[-89,67],[-89,78],[-86,83],[-83,83],[-81,79],
    [-69,73],[-65,58],[-51,38],[-46,35],[-43,34],[-43,28],
    [-52,31],[-72,49],[-81,62],[-89,67]],72,1,false)
  m.turn(iron,centre,[[-23,0],[-24,20],[-26,35],[-31,46],[-30,48],[-26,47],
    [-19,34],[-13,20],[-10,16],[-6,15],[-4,17],[-2,15],[0,12],[1,0]],64)
  radial(16,(a,i) => {
    m.rod(i%2 ? brass : bronze,[32*sin(a),-44,32*cos(a)],[30*sin(a),-24,30*cos(a)],2.9,2.16,8)
    m.tube(brass,[[70*sin(a),-71,70*cos(a)],[46*sin(a),-57,46*cos(a)],
      [33*sin(a),-44,33*cos(a)]],[1.96,2.34,1.09],8,9)
  })
  for (const [y,r] of [[-86,82],[-80,79],[-68,70],[-44,35],[-29,48],[-7,16]])
    m.hoop(brass,[0,y,0],r,1.41,72,8)
  for (const side of signs) {
    m.tube(bronze,[[side*74,-79,0],[side*77,-61,0],[side*74,-38,0],[side*73,-8,0],
      [side*74,0,0]],[6.63,4.15,4.97,5.6,7.88],14,22)
    m.at([side*73,0,0],[0,0,pi/2],() => {
      m.turn(brass,centre,[[-6,11],[-4,12],[4,12],[6,11],[6,5],[-6,5],[-6,11]],36,1,false)
    })
  }
}

function reflector(m: Workshop) {
  const at = (a: number,t: number,offset: number): P => {
    const r = 55+5*t*t+offset+1.42*sin(16*a)
    return [r*sin(a),49*t,r*cos(a)]
  }
  const start = 1.17, angle = tau-2*start
  for (const k of signs) {
    m.patch(k>0 ? bronze : silver,96,14,(u,v) => {
      const a = start+u*angle
      return [...at(a,2*v-1,k),.91+.24*cos(16*a),u*229,v*98]
    },false,k<0)
    m.tube(brass,sequence(96,j => at(start+angle*j/95,k,0)),1.86,8)
    m.tube(gold,sequence(19,j => at(pi+k*angle/2,j/9-1,0)),1.91,9)
  }
  // The lower trunnion and tab run in a circular slide, carrying the
  // polished shield and its patch of light as one part.
  m.turn(iron,centre,[[-58,55],[-58,64],[-55,64],[-55,55],[-58,55]],64,1,false)
  for (let i=0; i<5; i++) {
    const a = start+angle*(i+.5)/5
    m.rod(brass,at(a,-1,0),[59*sin(a),-57,59*cos(a)],2.13)
  }
}

export function lantern(root: Group, s: Stage) {
  bail(root)
  const body = joint(root,'body',0,-.105)
  work(body,'Lantern · ventilated cap, cage, burner and tank','brass',housing)
  work(body,'Lantern · hand-blown storm cylinder','glass',m => {
    const pane = ink(0xffedcd)
    m.turn(pane,centre,[[-222,68],[-220,71],[-211,71.65],[-97,71.65],[-86,71],
      [-83,70],[-83,68],[-86,67.87],[-214,68.37],[-222,68]],80,1,false)
    radial(43,(a,i) => m.bead(pane,[70*sin(a),-156+53*cos(a*17),70*cos(a)],
      [.52,.67+.61*(i%4),.38],8,4))
  }).renderOrder = 3
  const shield = joint(body,'shield',0,-.162)
  work(shield,'Lantern · fluted reflector and slide','steel',reflector)
  mark(body,'base',0,-.26,0)
  root.userData.burn = ignition(s,body,-.162,shield)
}
