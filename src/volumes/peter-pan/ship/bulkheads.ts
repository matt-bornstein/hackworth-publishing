import { CircleGeometry, DoubleSide, MeshStandardMaterial, type Matrix4 } from 'three'
import { brass, bronze, gilt, tone } from '../../../furniture/finishes'
import { garland, rosette, screw, shell } from '../../../furniture/ornament'
import { front, oval, pi, radial, ring, sequence, signs, tau, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { canvasMap, group, material, mesh, random } from '../../../world/workshop'
import { bolt, bottle, carve, clamp, frame, heart, iron, joint, oak, oxblood, piercing, pinchbeck,
  plank, rectangle, rust, station, tar, verdigris, zero } from './yard'

const { abs, cos, sin } = Math
const height=2.57, glassY=1.47, opening=.246

/** Salt crystals, runs of dirty oil, and the two words Wendy has already
 * drawn in the grime (14:55). They are clear streaks, not ink on a sign. */
function dirtyGlass(wiped: boolean) {
  return material(`Grimy bull's eye:${wiped}`,()=>{
    const map=canvasMap(512,512,c=>{
      const rng=random(1455)
      const grease=c.createRadialGradient(252,279,96,256,256,264)
      grease.addColorStop(0,'#8b8268ae')
      grease.addColorStop(.78,'#635f48b4')
      grease.addColorStop(1,'#3b3c2ae8')
      c.fillStyle=grease
      c.fillRect(0,0,512,512)
      for (let j=0;j<920;j++) {
        c.fillStyle=j%3?'#463c291a':'#f5dd9823'
        c.fillRect(512*rng(),512*rng(),1+3*rng(),1+62*rng()**8)
      }
      if (!wiped) return
      c.globalCompositeOperation='destination-out'
      c.strokeStyle='#000'
      c.lineCap=c.lineJoin='round'
      c.lineWidth=13
      c.translate(10,28)
      c.rotate(-.11)
      const finger=(...p:XY[])=>{
        c.beginPath()
        c.moveTo(...p[0])
        for(let j=1;j<p.length;j++) c.lineTo(...p[j])
        c.stroke()
      }
      finger([87,139],[80,229],[102,229],[134,208],[142,180],[130,153],[110,143],[75,137])
      finger([164,171],[159,229])
      finger([166,147],[168,144])
      finger([191,174],[188,224],[198,185],[210,176],[220,176])
      finger([255,137],[247,218],[258,226],[270,222])
      finger([237,169],[278,169])
      finger([292,177],[304,213],[322,223])
      finger([338,175],[329,216],[308,254],[291,256])
      finger([162,285],[155,376])
      finger([147,284],[174,275],[192,277],[208,297],[201,320],[184,331],[161,331])
      finger([235,310],[230,363])
      finger([236,282],[238,282])
      finger([311,310],[273,307],[256,334],[261,355],[286,361],[305,338],[310,312],[301,383],[288,410],[265,404])
    })
    return new MeshStandardMaterial({map,side:DoubleSide,transparent:true,depthWrite:false,
      opacity:.71,metalness:.42,roughness:.26,envMapIntensity:1.36})
  })
}

function scuttle(m: Workshop) {
  m.at(zero,front,()=>{
    // Continuous inner reveal through the full thickness of the bulkhead.
    m.turn(bronze,zero,[[.119,.269],[.105,.25],[.091,.227],[-.089,.227,.5],
      [-.112,.24],[-.114,.267],[-.092,.28]],58,1,false)
    for (const k of signs) {
      m.hoop(brass,[0,k*.115,0],.257,.009,63,9)
      m.hoop(verdigris,[0,k*.101,0],.289,.019,63,10)
      radial(16,a=>m.at([.294*cos(a),k*.117,.294*sin(a)],k<0?[pi,0,0]:zero,()=>{
        screw(m,zero,.0095,pinchbeck)
      }))
    }
  })
  for (const k of signs) {
    m.block(verdigris,[k*.05,.312,.095],[.056,.121,.058],.009)
    m.rod(brass,[-.089,.326,.137],[.089,.326,.137],.018,.018,16)
    for(const a of [.62,1.31]) m.at(zero,[0,0,k*a],()=>{
      m.block(bronze,[0,-.283,.126],[.047,.081,.037],.008)
      m.at([0,-.281,.161],front,()=>bolt(m,zero,.013,brass))
      m.rod(bronze,[0,-.28,.164],[.017,-.214,.149],.012,.014,9)
      m.bead(brass,[.017,-.216,.148],.017)
    })
  }
}

// Local +X runs down the wall. An interval without glazing gets complete
// strakes; where a light goes, substitute a pierced panel, never a decal.
function partition(s: Stage, name: string, a: XY, b: XY, ports: number[] = [], wiped = false) {
  const dx=b[0]-a[0], dz=b[1]-a[1], length=Math.hypot(dx,dz)
  const g=station(s,name,(a[0]+b[0])/2,(a[1]+b[1])/2,abs(dx)+.27,abs(dz)+.27)
  g.rotation.y=Math.atan2(-dz,dx)
  const holes=ports.map(x=>x-length/2)
  const windows: Matrix4[]=[]
  carve(g,'Tongue-and-groove bulkhead',m=>{
    const run=(left:number,right:number,lo:number,hi:number)=>{
      const w=right-left, n=Math.round((hi-lo)/.183), dy=(hi-lo)/n
      for(let j=0;j<n;j++) {
        const wood=j===0 && !lo ? tar : tone(heart,.82+.22*sin(j*7+left))
        m.block(wood,[(left+right)/2,lo+(j+.5)*dy,0],[w,dy,.148],.004)
      }
    }
    let l=-length/2
    for (const x of holes) {
      const r=.39
      run(l,x-r,0,height)
      run(x-r,x+r,0,glassY-r)
      run(x-r,x+r,glassY+r,height)
      m.at([x,glassY,0],zero,()=>{
        const hole=sequence<XY>(56,i=>[opening*cos(i*tau/56),opening*sin(i*tau/56)])
        piercing(m,oak,rectangle(0,0,2*r,2*r),-.075,.075,[hole])
        for(const k of signs) {
          m.block(bottle,[r*k,height/2-glassY,0],[.067,height,.207],.007)
          for (const y of [-.361,.361]) m.block(heart,[0,y,k*.077],[.76,.036,.025],.004)
        }
      })
      windows.push(frame(x,glassY))
      l=x+r
    }
    run(l,length/2,0,height)
    for(const h of [.098,.635,2.21,2.46]) {
      m.block(h>2 ? oxblood : oak,[0,h,0],[length,h===.635?.079:.123,.202],.012)
      if(h===2.46) m.block(pinchbeck,[0,h,0],[length,.014,.209],.003)
    }
    for (const k of signs) {
      const x=k*(length-.108)/2
      m.block(oak,[x,height/2,0],[.108,height,.222],.011)
      for(const h of [.337,1.22,2.097]) for(const j of signs) {
        m.at([x,h,j*.111],[j*pi/2,0,0],()=>bolt(m,zero,.013,rust))
      }
    }
  })
  if (!windows.length) return
  carve(g,'Bronze portlights · dogs, hinge and reveal',scuttle,windows)
  for (const x of holes) {
    const pane=mesh(g,new CircleGeometry(.232,56),dirtyGlass(wiped),x,glassY,0)
    pane.name=wiped?'Dirty pig · traced through the grime':'Salt on the glass'
  }
}

function lintel(s: Stage, x: number, z: number, w: number, ornate = false) {
  const g=station(s, ornate?'Cabin · carved lintel':'Squared companion lintel',x,z)
  carve(g,'Door head and drip lip',m=>{
    m.block(heart,[0,2.394,0],[w+.056,.352,.156],.012)
    for (const k of signs) {
      m.block(oak,[k*(w/2+.018),1.117,0],[.088,2.221,.227],.011)
      m.block(bottle,[0,2.221,.094*k],[w+.266,.11,.113],.011)
      m.block(pinchbeck,[0,2.279,.117*k],[w+.196,.016,.046],.005)
      for (const side of signs) m.at([k*(w/2+.032),2.225,.148*side],[0,side===1?0:pi,0],
        ()=>rosette(m,zero,.037,bronze))
    }
    if(ornate) {
      m.at([0,2.34,-.102],[0,pi,0],()=>{
        garland(m,zero,1.195,pinchbeck)
        shell(m,[0,-.053,.021],.167,gilt)
      })
    }
  })
}

function roof(s: Stage, name: string, left: number, right: number, back: number, fore: number, mast = false) {
  const x=(left+right)/2, z=(back+fore)/2, width=right-left+.375, depth=fore-back+.343
  const g=station(s,name,x,z)
  carve(g,name,m=>{
    const outer=oval(width,depth,.043), dz=-12.8-z
    const hole=ring(.29,52).map<XY>(([u,v])=>[u,v+dz])
    for (const [y,down] of [[height,true],[height+.129,false]] as const) {
      m.face(down?heart:plank,[0,y,0],outer,down,undefined,mast?[hole]:[])
    }
    if (mast) {
      m.turn(tar,[0,height,dz],[[.175,.324],[.17,.262],[0,.262],[-.023,.318]],48,1,false)
      m.hoop(iron,[0,height+.15,dz],.32,.028,45,8)
    }
    for(const side of signs) {
      const run=side*depth/2
      m.block(heart,[0,height+.06,run],[width+.08,.162,.091],.014)
      m.block(pinchbeck,[0,height+.093,run],[width+.061,.025,.1],.005)
      m.block(heart,[side*width/2,height+.068,0],[.114,.164,depth],.012)
      m.block(tar,[side*width/2,height+.134,0],[.131,.046,depth+.024],.009)
    }
    const count=Math.floor(depth/.187)
    for(let j=1;j<count;j++) {
      const d=depth*(j/count-.5)
      for (const k of signs) {
        const cut=mast && abs(d-dz)<.321 ? .306 : 0
        m.block(tar,[k*(width/4+cut/2),height-.001,d],[width/2-cut,.004,.008])
      }
    }
    for(let j=0;j<6;j++) {
      const d=(depth-.67)*(j/5-.5)
      if (mast && abs(d-dz)<.42) continue
      m.block(oak,[0,height-.087,d],[width-.29,.184,.16],.014)
      for(const k of signs) {
        m.tube(heart,[[k*(width/2-.25),2.119,d],[k*(width/2-.31),2.28,d],
          [k*(width/2-.45),2.367,d],[k*(width/2-.751),2.469,d]],[.054,.081,.067,.036],9,12)
      }
    }
  })
}

function panelledDoor(m: Workshop) {
  // Raised and fielded panels in a frame cut for the actual hinge opening.
  m.block(heart,[.779,1.109,0],[1.539,2.19,.068],.006)
  for(const x of [.071,.777,1.48]) m.block(oak,[x,1.109,0],[.122,2.18,.091],.009)
  for(const y of [.102,.93,2.119]) m.block(oak,[.778,y,0],[1.402,.147,.087],.008)
  for(const k of signs) {
    m.at([.774,0,0],[0,k===1?0:pi,0],()=>{
      for (const j of signs) {
        for (const [h,d] of [[.51,.661],[1.525,1.028]]) {
          const x=.352*j
          m.block(bottle,[x,h,.031],[.564,d,.017],.008)
          m.block(heart,[x,h,.039],[.482,d-.078,.038],.013)
          m.at([x,h,.06],front,()=>{
            m.outline(oak,zero,oval(.506,d-.05,.031),.012,9)
            m.outline(pinchbeck,zero,oval(.46,d-.117,.026),.004,7)
          })
          if(h>1) {
            rosette(m,[x,h,.057],.09,brass)
            for (const side of signs) m.at([x,h+side*.134,.057],[0,0,side>0?0:pi],
              ()=>garland(m,zero,.35,bronze))
          }
        }
      }
    })
  }
  for(const y of [.29,1.124,1.971]) {
    m.turn(bronze,[0,y,0],[[-.094,.029],[-.072,.031],[.072,.031],[.093,.029]],16)
    m.hoop(brass,[0,y+.054,0],.032,.004)
    m.block(iron,[.153,y,-.06],[.284,.076,.029],.008)
    for(const x of [.057,.155,.259]) m.at([x,y,-.074],[-pi/2,0,0],()=>bolt(m,zero,.011,bronze))
  }
  for (const k of signs) {
    m.at([1.38,1,0],[0,k>0?0:pi,0],()=>{
      m.block(iron,[.016,-.024,.056],[.129,.201,.022],.012)
      m.at([0,0,.065],front,()=>{
        m.turn(brass,zero,[[0,.043],[.009,.049],[.015,.03],[.028,.02],[.04,.032]],26)
        m.bead(pinchbeck,[0,.047,0],[.041,.023,.041],24,12)
        m.hoop(verdigris,[0,.052,0],.039,.003,27,6)
        m.disc(tar,[0,.003,.071],.012,.003,16)
        for(const side of signs) screw(m,[side*.043,.004,.09],.005)
      })
    })
  }
}

function hingedLeaf(s: Stage) {
  const leaf=joint(s,'Captain’s cabin · moving door',-.78,0,7.6)
  carve(leaf,'Fielded oak · lock, strap hinges and brass knob',panelledDoor)
  group(leaf,1.38,1,-.11).name='Outside knob'
  const n=12, sector=1.56/n
  const panels=sequence(n,()=>{
    s.block(0,0,0,0)
    return s.walls.at(-1)!
  })
  function door(open: number) {
    const angle=clamp(open)*pi/2, u=cos(angle), v=sin(angle)
    leaf.rotation.y=-angle
    // Short footprints follow the blade all the way around, including the
    // handle. A single rectangular AABB would seal the diagonal passage.
    for(let i=0;i<n;i++) {
      const t=sector*(i+.5), r=i===10?.137:.072
      const x=-.78+t*u, z=7.6+t*v, w=.5*sector*u+r*v, d=.5*sector*v+r*u
      const wall=panels[i]
      wall[0]=x-w; wall[1]=x+w; wall[2]=z-d; wall[3]=z+d
    }
  }
  door(1)
  return {leaf,door}
}

export function bulkheads(s: Stage) {
  // Forecastle, open to the waist. Aisles on either side of the foremast.
  partition(s,'Fo’c’sle · port glass',[-2.75,-8.5],[-.8,-8.5],[.98],true)
  partition(s,'Fo’c’sle · starboard glass',[.8,-8.5],[2.75,-8.5],[1.21],true)
  lintel(s,0,-8.5,1.6)
  for(const k of signs) partition(s,'Fo’c’sle · bunk lights',[k*2.75,-14],[k*2.75,-8.5],[1.75,4.05])
  partition(s,'Fo’c’sle · bow wall',[-2.75,-14],[2.75,-14],[1.33,4.17])
  roof(s,'Fo’c’sle · deckhead',-2.75,2.75,-14,-8.5,true)

  partition(s,'Great cabin · port lights',[-.78,7.6],[-3.52,7.6],[.84,1.99],true)
  partition(s,'Cabin · starboard jamb',[2.38,7.6],[.78,7.6],[.8])
  lintel(s,0,7.6,1.56,true)
  partition(s,'Cabin · port forward',[-3.52,7.6],[-3.52,10.81],[.82,2.28])
  partition(s,'Cabin · port aft',[-3.52,11.99],[-3.52,13.78],[.96])
  // A second passage, not a second prop door. Keeps the room explorable
  // even during the dark interval in 15:55–57.
  const side=station(s,'Cabin · port side passage',-3.52,11.4)
  carve(side,'Scarf above the side opening',m=>{
    m.block(heart,[0,2.384,0],[.182,.391,1.213],.009)
    m.block(oxblood,[0,2.22,0],[.231,.109,1.531],.011)
  })
  partition(s,'Cabin · transom lights',[1.52,13.78],[-3.52,13.78],[.844,4.107])
  partition(s,'Cabin · division from magazine',[1.52,7.6],[1.52,13.78],[5.122])
  roof(s,'Cabin · deckhead',-3.52,1.52,7.6,13.78)
  partition(s,'Magazine · wing wall',[3.62,7.6],[4.34,7.6])
  lintel(s,3,7.6,1.24)
  partition(s,'Magazine · keep light out',[4.34,7.6],[4.34,11.67])
  partition(s,'Magazine · flash wall',[1.52,11.67],[4.34,11.67])
  roof(s,'Magazine · deckhead',1.52,4.34,7.6,11.67)
  return hingedLeaf(s)
}
