import * as T from 'three'
import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { actor } from '../acting'
import { box, contact, group, half, material, PI, random, spark, surface, texture } from '../workshop'
import { black, brass, Detail, glass, iron, lamp, matte, nickel, plates, sash, stain, trim } from './detail'
import { lunchroom } from './lunchroom'
import { mechanic } from './mechanic'
import { repairBay } from './repairBay'
import { board, bolt, panel, surround } from './relief'
import { doorTrack, officeDoor, piers, pumpCasting, roofAndLintel, shopFittings, upstairs, walls, windowDetail } from './serviceFront'

const { sin, cos } = Math
const rust=iron(0x794734), red=iron(0xb73821), steel=iron(0x444340), pine=paint('veneer',0x6b5135)

function brick() {
  return material('buff brick',()=>{
    const b=new T.MeshStandardMaterial({
      map:texture('city-buff'), normalMap:texture('gray-n',true), roughness:.86,
    })
    b.userData.repeat=2.66
    return b
  })
}

export function globePump(m: Detail, sign: number) {
  // Visible-measure pump: glass jar, rods, vanes, liquid, graduations,
  // counterweight, hand lever and an enamel-faced, milk glass globe.
  m.turn(red,[0,0,0],[
    [.006,.289],[.041,.29],[.047,.273],[.089,.272],[.105,.245],[.28,.244],[.3,.231],
    [.34,.218],[.413,.206],[1.14,.204],[1.192,.214],[1.22,.252],[1.27,.253],[1.29,.235],
  ],32)
  for (const y of [.055,.312,1.22,1.286]) m.disc(nickel,[0,y,0],y<.104 ? .279 : y<1 ? .234 : .253,.014,32)
  m.block(red,[0,.772,.199],[.256,.653,.068],.027)
  m.block(brass,[0,.744,.237],[.211,.369,.016],.006)
  m.print(plates.oil,[0,.744,.247],.191,.343)
  for (const i of signs) for (const y of [.517,1.027]) m.bead(nickel,[.093*i,y,.239],[.014,.014,.01])
  for (const y of [1.33,1.957]) m.disc(red,[0,y,0],.24,.059,32)
  m.turn(glass,[0,0,0],[[1.361,.201],[1.924,.201]],32)
  m.turn(paint('lacquer',0xba6922),[0,0,0],[[1.359,.188],[sign>0 ? 1.521 : 1.679,.188]],28)
  m.disc(brass,[0,1.662,0],.034,.597,12)
  for (let i=0;i<6;i++) {
    const a=(i+.5)*tau/6
    const x=.221*sin(a), z=.221*cos(a)
    m.rod(nickel,[x,1.317,z],[x,1.967,z],.009)
    m.disc(brass,[x,1.992,z],.016,.024,6)
  }
  for (let i=0;i<10;i++) {
    const y=1.389+i*.054
    m.block(steel,[0,y,.202],[i%2 ? .061 : .097,.008,.008])
    m.block(brass,[-.043,y+.011,.204],[.013,.013,.007])
  }
  m.turn(red,[0,0,0],[[1.984,.219],[2.023,.22],[2.082,.127],[2.084,.077],[2.163,.067]],28)
  m.at([0,2.311,0],[half,0,0],()=>{
    m.turn(lamp,[0,0,0],[[-.093,.175],[-.07,.203],[-.043,.221],[.043,.221],[.07,.203],[.093,.175]],32)
    m.hoop(red,[0,.078,0],.194,.012,32)
  })
  m.dial(plates.gas,[0,2.311,.095],.184)
  m.at([0,2.311,-.095],[0,PI,0],()=>m.dial(plates.gas,[0,0,0],.184))
  m.at([.225*sign,.878,0],[0,0,half],()=>m.disc(steel,[0,0,0],.091,.209,16))
  m.rod(steel,[.315*sign,.87,0],[.326*sign,1.13,-.243],.018)
  m.rod(black,[.326*sign,1.13,-.243],[.484*sign,1.13,-.243],.027)
  pumpCasting(m,red)
  m.tube(black,[[-.19*sign,1.296,0],[-.437*sign,1.28,0],[-.582*sign,.658,.072],[-.526*sign,.188,.081],
    [-.41*sign,.156,.127],[-.322*sign,.392,.168],[-.306*sign,.862,.165]],.026,9,27)
  m.tube(brass,[[-.311*sign,.805,.165],[-.289*sign,.918,.16],[-.25*sign,1.068,.139],[-.1*sign,1.143,.081]],.026,8,9)
  m.beam(steel,[-.309*sign,.815,.166],[-.203*sign,.966,.155],.028)
}

function airTower(m: Detail) {
  m.turn(iron(0x28423d),[0,0,0],[[0,.217],[.078,.217],[.1,.168],[.179,.166],[.246,.121],
    [.848,.09],[.979,.073],[1.03,.111],[1.16,.09]],20)
  m.at([0,1.368,0],[half,0,0],()=>{
    m.turn(red,[0,0,0],[[-.116,.145],[-.093,.219],[-.038,.247],[.07,.247],[.117,.216]],30)
    m.hoop(nickel,[0,.116,0],.218,.022,28)
  })
  m.dial(plates.gauge,[0,1.368,.119],.213)
  m.beam(black,[.015,1.323,.13],[-.054,1.49,.131],.009)
  m.bead(brass,[0,1.368,.13],.016)
  for (let i=0;i<4;i++) {
    m.at([.209,.672,.027*i],[half,.134,0],()=>{
      m.tube(black,sequence(20,j=>[(.142+i*.009)*sin(j*PI/10),.018*cos(j*PI/5+i),.311*cos(j*PI/10)]),.014,6,0,true)
    })
  }
  m.rod(steel,[.022,.99,-.006],[.249,.99,.022],.028)
  m.tube(black,[[.051,.973,.041],[.322,.89,.088],[.492,.593,.122],[.286,.248,.17],[.131,.298,.209]],.013,6,18)
  m.rod(brass,[.131,.298,.209],[.044,.357,.209],.019)
}

function pendant(m: Detail, [x,y,z]: P, h: number) {
  m.rod(black,[x,y,z],[x,y+h,z],.011)
  m.turn(steel,[x,y,z],[[0,.234],[.039,.232],[.081,.13],[.16,.081],[.169,.041],[.253,.034]],20)
  m.bead(lamp,[x,y-.047,z],[.068,.097,.068],12,7)
  for (let i=0;i<6;i++) {
    const a=i*PI/3
    m.tube(steel,[[x+.118*cos(a),y,z+.118*sin(a)],[x+.086*cos(a),y-.138,z+.086*sin(a)],[x,y-.165,z]],.004,4)
  }
}

function office(m: Detail) {
  const wall=iron(0x434839), gold=matte(0xc49859)
  m.at([-2.46,.029,-6.736],[0,0,0],()=>{
    officeDoor(m)
    m.block(pine,[0,1.222,0],[1.292,2.444,.11])
    m.block(tone(pine,.51),[0,1.22,.052],[1.12,2.296,.054])
    m.block(wall,[0,1.196,.086],[1.057,2.248,.035])
    m.panel(gold,[0,1.532,.113],.862,1.249)
    m.panel(glass,[0,1.532,.166],.92,1.313)
    for (const k of signs) {
      m.block(wall,[k*.442,1.52,.124],[.061,1.431,.058])
      m.block(wall,[0,1.52+k*.639,.124],[.928,.049,.059])
      m.block(pine,[0,.46+k*.139,.116],[.82,.224,.049],.014)
      m.block(trim,[0,2.388+k*.051,.049],[1.27,.062,.151])
    }
    for (let i=0;i<13;i++) {
      m.at([0,2.121-i*.04,.119],[.17,0,.013],()=>m.block(wall,[0,0,0],[.805,.018,.057]))
    }
    m.print(plates.office,[0,1.408,.16],.509,.221)
    m.block(steel,[.41,1.024,.153],[.096,.234,.016])
    m.bead(brass,[.41,1.05,.239],[.058,.058,.046],28,14)
    // High borrowed light above the office door.
    m.panel(gold,[0,2.72,0],1.087,.411)
    for (let j=-2;j<=2;j++) m.block(pine,[.254*j,2.72,.037],[.037,.45,.067])
    for (const k of signs) m.block(pine,[0,2.72+k*.206,.042],[1.128,.051,.066])
  })
  m.block(pine,[-3.89,1.767,-6.665],[1.081,1.141,.131])
  for (let i=0;i<14;i++) {
    const x=-4.278+i%5*.191, y=2.17-Math.floor(i/5)*.33
    m.block(trim,[x,y,-6.593],[.123,.062,.012])
    m.rod(steel,[x,y-.037,-6.59],[x,y-.037,-6.498],.009)
    if (i%4) {
      m.at([x,y-.068,-6.521],[half,0,0],()=>m.hoop(brass,[0,0,0],.033,.006,10,4))
      m.rod(brass,[x,y-.091,-6.519],[x+.025,y-.201,-6.526],.009)
      m.block(brass,[x+.032,y-.187,-6.511],[.035,.024,.019])
    }
  }
}

function workshop(g: T.Object3D, m: Detail, mourning: boolean, swing: boolean) {
  const masonry=surface('gray',0xa49f9a), cement=surface('plaster',0x877e6c)
  box(g,surface('garage'),10,.114,7.176,0,-.024,-3.49)
  box(g,masonry,10,3.4,.18,0,1.7,-6.9)
  box(g,cement,9.8,1.3,.037,0,.65,-6.797)
  box(g,surface('weathered'),9.93,.088,6.98,0,3.346,-3.51)
  roofAndLintel(m)
  for (const k of signs) {
    const x=k*4.91
    box(g,masonry,.18,1.202,6.96,x,.6,-3.508)
    box(g,cement,.036,1.2,6.96,x-k*.098,.6,-3.508)
    if (k<0) {
      box(g,masonry,.18,2.24,2.198,x,2.3,-5.902)
      box(g,masonry,.18,2.24,1.29,x,2.3,-.661)
      // An odd number of lights keeps the billboard in a clear bay from
      // George's mark. The high lintel matters at the oblique inside angle.
      box(g,masonry,.18,.277,3.51,x,3.22,-3.054)
      m.at([-4.811,2.134,-3.055],[0,half,0],()=>{
        m.panel(glass,[0,0,0],3.48,1.908)
        surround(m,pine,[0,0,.064],3.457,1.855,.068)
        for (let j=0;j<6;j++) {
          const x=(j-2.5)*.695
          m.block(steel,[x,0,.027],[.053,1.913,.084],.006)
          m.rod(rust,[x,-.93,.069],[x,.931,.069],.012)
          bolt(m,steel,[x,.143,.072],.019)
        }
        for (const y of [-.943,.143,.943]) m.block(steel,[0,y,.031],[3.52,.042,.073])
        m.block(pine,[0,-.951,.031],[3.69,.134,.32])
      })
    } else box(g,masonry,.18,2.24,6.96,x,2.3,-3.508)
    m.block(steel,[x-.137*k,1.21,-3.42],[.046,.059,6.72])
    m.block(rust,[x-.137*k,.143,-3.42],[.046,.193,6.72])
    m.block(steel,[k*1.89,3.1,-3.42],[.174,.265,6.83])
    m.block(rust,[k*1.89,2.969,-3.42],[.251,.032,6.83])
    for (let j=0;j<7;j++) {
      stain(g,[k*4.777,.612,-.463-j],1.31,1.132,'drip',.47).rotation.y=-k*half
    }
  }
  for (let i=0;i<=11;i++) {
    const z=-.29-.574*i
    m.block(pine,[0,3.238,z],[9.74,.185,.089],.009)
    for (const k of signs) m.block(steel,[k*1.881,3.053,z],[.225,.197,.073])
  }
  for (const x of [-4.46,-3.23,-1.528,.83,2.91,4.45]) {
    stain(g,[x,1.699,-6.767],2.18,3.16,'drip',.73)
    m.block(steel,[x,1.633,-6.743],[.086,3.34,.094])
  }
  for(let j=-5;j<=5;j++) panel(m,matte(0x80786a),steel,[j*.851,.663,-6.775],.804,1.098,.041)
  office(m)
  // Bent and patched electrical conduit; the shop light still works.
  for (let i=0;i<3;i++) {
    const y=2.849+i*.099
    m.tube(rust,[[-4.59,.535,-6.591],[-4.59,y-.19,-6.59],[-4.44,y,-6.59],[4.387,y,-6.591],[4.566,y-.165,-6.596],[4.57,.216,-6.592]],.029)
    for (const x of [-3.45,-1.534,1.55,3.47]) m.rod(steel,[x,y,-6.582],[x+.061,y,-6.582],.043)
  }
  for (const x of [-2.96,.042,2.916]) {
    m.tube(black,[[x,3.21,-6.71],[x+.18,3.06,-5.83],[x,3.19,-4.31],[x-.145,2.912,-2.498],[x,3.222,-.582]],.014,5,26)
  }
  m.at([.632,2.338,-6.641],[half,0,0],()=>{
    m.disc(steel,[0,0,0],.285,.116,32)
    m.hoop(brass,[0,.064,0],.275,.019,32)
    m.at([0,.068,0],[-half,0,0],()=>{
      m.dial(plates.clock,[0,0,0],.266)
      m.beam(black,[0,0,.005],mourning ? [.054,-.134,.005] : [-.11,.055,.005],.011)
      m.beam(black,[0,0,.007],[-.04,.187,.007],.008)
      m.bead(brass,[0,0,.011],.018)
    })
  })
  // Stacked rims and a ladder against the blind rear wall.
  m.at([2.818,.027,-6.232],[-.18,0,-.069],()=>{
    for (const k of signs) m.block(pine,[k*.266,1.388,.069],[.089,2.78,.07])
    for (let i=0;i<8;i++) m.block(tone(pine,1.23),[0,.26+.322*i,.076],[.521,.056,.079],.007)
  })
  m.at([4.73,2.213,-1.221],[0,-half,0],()=>{
    m.print(plates.service,[0,0,0],.811,1.21)
    for (const k of signs) {
      m.block(rust,[.702*k,-.091,.061],[.081,.995,.091])
      for (const i of signs) {
        m.at([.696*k,.246*i-.081,.114],[half,0,0],()=>{
          m.hoop(steel,[0,0,0],.232,.044,19)
          m.hoop(nickel,[0,.036,0],.24,.019,19)
        })
      }
    }
  })
  if(!swing) {
    pendant(m,[.033,2.657,-1.593],.525)
    spark(g,.033,2.61,-1.593,0xffbc65,.731,.31)
  }
  pendant(m,[-.39,2.594,-5.55],.605)
  pendant(m,[3.88,2.54,-3.612],.694)
  spark(g,-.39,2.554,-5.55,0xffbc65,.731,.31)
  mechanic(g,mourning)
  repairBay(g,mourning)
}

function nextDoor(g: T.Object3D, m: Detail) {
  // Michaelis' lunch counter and the vacant unit share Wilson's compact
  // yellow-brick block. Both are seen through the shopfront, from the road.
  box(g,brick(),10.99,4.264,7,10.5,5.128,-3.49)
  box(g,brick(),5.26,3.012,7,13.369,1.497,-3.49)
  box(g,brick(),.332,3.012,7,5.171,1.497,-3.49)
  box(g,brick(),5.405,3.012,3.785,8.038,1.497,-5.098)
  lunchroom(g)
  for (const [x,w,open] of [[8,5.97,true],[13.52,4.93,false]] as const) {
    const frame=iron(open ? 0x77402a : 0x3e5045)
    const r=w*.44
    shopFittings(m,[x,0,0],w,open)
    if (open) {
      m.block(frame,[x,.303,.119],[w-.32,.602,.183])
      m.block(frame,[x,3.088,.119],[w-.32,.306,.183])
      m.panel(glass,[x,1.78,.217],r*2,2.396)
    } else {
      m.block(frame,[x,1.648,.119],[w-.32,3.188,.183])
      sash(g,[x,1.78,.217],r*2,2.396,false,3)
    }
    for (const k of signs) {
      m.block(frame,[x,1.76+1.179*k,.266],[r*2+.19,.094,.136])
      m.block(trim,[x,1.76+1.245*k,.248],[r*2+.33,.064,.14])
    }
    for (let j=-3;j<=3;j++) m.block(frame,[x+r*j/3,1.78,.23],[.086,2.46,.169])
    if (open) {
      m.block(frame,[x,3.814,.166],[w-.28,.996,.287])
      m.print(plates.diner,[x,3.814,.314],5.61,.867)
      m.print(plates.open,[x-1.12,2.209,.338],1.07,.534)
      m.print(plates.menu,[x+1.288,1.733,.339],.571,.849)
      m.block(frame,[x-2.11,1.434,.319],[1.085,2.698,.186])
      sash(g,[x-2.11,1.757,.418],.816,1.674,true,1)
      m.block(brass,[x-1.663,1.228,.434],[.039,.334,.069])
      for (let j=-8;j<=8;j++) {
        const p=j%2 ? red : trim
        const u=x+j*.33
        for(const k of signs) m.patch(p,6,7,(a,b)=>[u+(a-.5)*.33,
          2.78+.661*b+.063*sin(PI*b)+.023*sin(PI*a)+.008*k,1.412-1.284*b],false,k<0)
        m.patch(p,12,3,(a,b)=>[u+(a-.5)*.33,2.78+.023*sin(PI*a)-(1-b)*(.126+.124*sin(PI*a)),
          1.412+.02*sin(PI*a)+.023*b*(1-b)])
        m.tube(trim,sequence(13,i=>[u-.165+i*.0275,2.655-.101*sin(i*PI/12),1.413+.02*sin(i*PI/12)]),.008,5)
      }
      m.rod(steel,[x-2.809,2.787,1.389],[x+2.809,2.787,1.389],.027)
      for (const k of signs) m.beam(steel,[x+2.717*k,2.031,.231],[x+2.717*k,2.781,1.393],.039)
      for (let j=0;j<5;j++) {
        const u=x-.879+j*.678
        m.turn(matte(0xafc1bb),[u,.593,.297],[[0,.06],[.138,.067],[.195,.021],[.246,.021]],10)
      }
    } else {
      for (let j=0;j<5;j++) {
        const y=.764+.386*j
        const v=.331*sin(j*1.9)
        m.at([x,y+v*.5,.381],[0,0,Math.atan2(v,2*r)],()=>{
          board(m,pine,Math.hypot(2*r,v),.156,.044,57+j)
          for(const k of signs) bolt(m,rust,[k*(r-.076),0,.024],.014)
        })
      }
      m.block(trim,[x,1.73,.415],[1.954,.893,.058])
      m.print(plates.rent,[x,1.73,.449],1.88,.82)
    }
  }
}

// One upper sash really opens into the room. Nick notices the movement in
// the curtains at the end of the stop; Myrtle is looking down at Jordan.
function lookout(s: Stage, g: T.Object3D, m: Detail) {
  box(g,brick(),10,3.89,5.1,0,5.311,-4.436)
  for (const k of signs) box(g,brick(),4.12,3.89,1.9,k*2.94,5.311,-.936)
  box(g,brick(),1.76,.712,1.9,0,3.722,-.936)
  box(g,brick(),1.76,.901,.148,0,4.5285,-.06)
  box(g,brick(),1.76,.582,1.9,0,6.965,-.936)
  m.block(pine,[0,4.974,-.16],[1.495,.042,.486],.006)
  m.block(pine,[0,6.595,-.105],[1.572,.079,.144],.007)
  for(const k of signs) {
    const cloth = new Detail()
    cloth.patch(paint('batiste',0xcd9f7b),76,24,(u,v)=>{
      const a = u*tau*7.5
      const fold = sin(a+.43*cos(v*4))
      return [k*(-.767*u+.021*sin(PI*v)),4.99+v*1.62+.024*fold*(1-v),-.113+.045*fold,
        .82+.15*fold,u,v*2]
    },false,k>0)
    const panel = group(s.live,3.66+k*.77,0,-5.72)
    cloth.mount(panel,'Drawn chintz curtain')
    s.script?.details.push((t,line)=>{
      panel.scale.x = .981-.551*T.MathUtils.smoothstep(line,4353.704,4353.998)+.011*sin(t*1.83+k)
    })
  }
  const myrtle=actor(s,'myrtle',3.805,-6.117,-.85,'listen',{color:'#b5463b',y:4.078,parent:s.live})
  s.follow(4360,'Myrtle at the window',myrtle,1.91)
  s.lightAt(3.505,6.471,-5.747,0xffd394,2.937,3.076)
}

function frontage(g: T.Object3D,m: Detail,s:Stage) {
  const stone=matte(0xbda378)
  walls(g,brick())
  if (s.id==='fuel') lookout(s,g,m)
  else box(g,brick(),10,3.89,7,0,5.311,-3.486)
  box(g,surface('garage'),21.33,.164,7.31,5.51,7.267,-3.481)
  box(g,brick(),21,.46,.274,5.5,7.49,-.043)
  box(g,surface('metal',0x9a9287),21.24,.118,.514,5.5,7.748,-.021)
  for (const k of signs) {
    box(g,brick(),2.007,3.411,.187,3.995*k,1.702,-.094)
    m.block(rust,[3.019*k,1.691,.081],[.175,3.362,.187])
    m.block(steel,[3.017*k,1.691,.192],[.059,3.362,.041])
    for (let i=0;i<11;i++) m.bead(nickel,[3.015*k,.248+.281*i,.217],.017,6,3)
    doorTrack(m,k)
    for (const y of [.235,1.332,2.971]) m.block(rust,[3.891*k,y,.151],[1.56,.106,.07])
    m.beam(pine,[3.241*k,.288,.128],[4.562*k,1.28,.128],.138,.044)
    m.print(k===1 ? plates.tire : plates.oil,[3.877*k,2.14,.159],.938,1.396)
    m.rod(steel,[3.263*k,1.27,.191],[3.263*k,1.671,.191],.021)
    m.at([4.806*k,0,.321],[0,0,0],()=>{
      m.tube(rust,[[0,.169,.391],[0,.346,0],[0,6.937,0],[0,7.183,-.091]],.074,10)
      for (const y of [.44,2.21,4.26,6.83]) m.disc(steel,[0,y,0],.097,.087,14)
    })
  }
  for (const x of piers) {
    box(g,brick(),.403,7.367,.28,x,3.696,.039)
    m.block(stone,[x,7.424,.086],[.578,.27,.386])
    m.block(steel,[x,.278,.062],[.493,.56,.312])
    stain(g,[x,4.737,.205],.36,4.71,'drip',.6)
  }
  for (const y of [6.992,7.171,7.34]) m.block(stone,[5.5,y,.062],[21.249,.079,.369])
  for (let i=0;i<64;i++) m.block(i%5 ? stone : matte(0x987455),[-4.784+.327*i,6.899,.104],[.174,.179,.222])
  for (const [i,x] of upstairs.entries()) {
    windowDetail(m,x)
    const lit=s.late && i!==1 && i!==5
    const p=iron(0x503e2b)
    const open = s.id==='fuel' && i===1
    if (!open) sash(g,[x,5.827,.048],1.324,1.692,lit,i===2 ? 3 : i%4)
    for (const k of signs) {
      m.block(p,[x+.676*k,5.827,.086],[.096,1.821,.151])
      m.block(trim,[x+.72*k,5.827,.038],[.056,1.896,.112])
      m.block(stone,[x,5.827+.896*k,.093],[1.613,.157,.273])
      m.block(p,[x+.224*k,open?6.237:5.827,.074],[.031,open?.811:1.709,.078])
      if (i<3) {
        m.block(steel,[x+k*.747,5.838,.147],[.057,1.678,.059])
        if (!open || k>0) m.block(trim,[x,5.83+.43*k,.08],[1.327,.03,.043])
      }
    }
    m.block(p,[x,5.818,.089],[1.37,.076,.11])
    stain(g,[x,4.246,.041],1.88,1.211,'drip',.84)
  }
  for (const [x,y,w,h,art] of [[0,4.207,7.381,.847,plates.wilson],[-2.305,3.56,2.758,.377,plates.repairs],[1.393,3.56,4.609,.377,plates.used]] as const) {
    m.block(tone(pine,.53),[x,y,.181],[w+.106,h+.064,.19],.013)
    m.print(art,[x,y,.279],w,h)
    surround(m,rust,[x,y,.278],w,h,.032,true)
    for(const j of signs) for(const k of signs)
      bolt(m,nickel,[x+j*(w*.5-.067),y+k*(h*.5-.052),.279],.014,true)
  }
  for (const x of [-2.47,.07,2.524]) {
    m.tube(steel,[[x,4.704,.036],[x,4.831,.266],[x,4.759,.669],[x,4.595,.781]],.027,7,9)
    pendant(m,[x,4.394,.785],.211)
  }
  m.block(steel,[0,3.286,.091],[6.282,.158,.349])
  m.tube(black,[[-4.79,6.83,.294],[-4.21,5.711,.393],[-3.674,4.64,.258],[-2.506,4.79,.322]],.016,5,14)
}

export function wilsons(s: Stage) {
  const g=group(s.fixed,3.66,0,-5.72), m=new Detail()
  const block=(x:number,z:number,w:number,d:number)=>s.block(x+3.66,z-5.72,w,d)
  nextDoor(g,m)
  block(10.441,-3.159,11.308,7.337)
  block(0,-6.719,10,.337)
  frontage(g,m,s)
  workshop(g,m,s.id==='wilson',s.id==='crowd')
  m.at([-5.44,0,.352],[0,.167,0],()=>airTower(m))
  block(-5.371,.352,.699,.553)
  for (const k of signs) {
    block(4*k,0,2.064,.519)
    block(4.806*k,.327,.241,.253)
    block(4.87*k,-3.493,.331,6.93)
    const x=k*4.04,z=1.12
    m.block(matte(0x786e61),[x,.013,z],[1.38,.132,.919],.029,.144)
    m.at([x,.079,z],[0,-k*.106,0],()=>globePump(m,k))
    block(x,z,1.364,.911)
    contact(g,x,.079,z,1.163,.876)
    stain(g,[x,.081,z],1.046,.731,'oil',.68)
    m.tube(black,[[x,.06,z-.096],[x-.359,.033,z-.389],[x-.973,.033,z-.198],[x-.883,.033,z-.612],[x*.764,.119,.033]],.018,6,13)
  }
  // Footprints for the benches, engine dolly, shelves, drums and wheels.
  block(2.818,-6.373,.811,.518)
  block(4.584,-1.276,.54,1.986)
  block(.962,-2.442,.229,.236)
  if(s.id!=='wilson')block(-.516,-5.754,1.333,.281)
  for (const [x,z,w,d] of [[-.627,-6.31,2.431,.834],[-4.261,-2.077,1.031,2.958],
    [1.114,-1.321,1.118,.773],[-4.278,-4.551,.829,.884],[-3.21,-3.892,1.173,.782],[-3.011,-2.249,1.471,.753],
    [4.506,-4.124,.621,3.589],[-4.096,-5.87,1.35,1.05],[3.837,-1.099,1.064,.681],[3.374,-5.863,.62,.613]]) block(x,z,w,d)
  const rand=random(809)
  for (let i=0;i<21;i++) {
    const x=rand()*20-5
    stain(g,[x,-.018,.628+rand()*.74],.336+rand()*.586,.668,'dust',.38)
  }
  m.mount(g,'Wilson’s Garage')
  const forecourt = s.id === 'crowd' || s.id === 'fuel'
  if (forecourt) s.practical('Pump globe', {
    parent: g, at: [-4.04,2.39,1.12], aim: [-2,.52,3.02],
    color: 0xffcb87, intensity: 18, range: 7.5, near: .3,
  })
  // On the road at dusk the moving car supplies the main light instead.
  if(s.id==='crowd') {
    const hinge=group(s.live,3.693,3.182,-7.313), basket=new Detail()
    hinge.name='Swinging garage light'
    pendant(basket,[0,-.525,0],.525)
    basket.mount(hinge,'Repair bay cage')
    spark(hinge,0,-.572,0,0xffbc65,.731,.31)
    const bulb=s.lightAt(0,-.572,0,0xffbd79,12,6.6)
    hinge.add(bulb)
  }
  else if (forecourt || s.id === 'accident') s.lightAt(3.693,2.61,-7.313,0xffbd79,12,6.6)
  else s.practical('Repair bay pendant', {
    parent: g, at: [.033,2.61,-1.593], aim: [-.72,.38,-2.66],
    color: 0xffc27e, intensity: s.late ? 22 : 16, range: 7.2,
  })
  s.lightAt(3.289,2.439,-11.211,0xffca8f,9.3,4.9)
  s.lightAt(12.14,2.384,-7.191,0xffcd89,12,4.4)
}
