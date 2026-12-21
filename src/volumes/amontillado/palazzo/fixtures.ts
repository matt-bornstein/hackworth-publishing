import { brass, bronze, gilt, ivory, lit, paint, silver } from '../../../furniture/finishes'
import { garland, leaf, rosette, screw, shell } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { carve, ground, iron, lampBlack, origin, scan, verdigris, type Palace } from './shop'

const { sin, cos } = Math
const crystal=paint('prism',0xe3f5e6), ruby=paint('prism',0x8d3323)
const sea=paint('glass',0x6c928e), candle=paint('filament',0xffb866)

function flame(m:Workshop) {
  m.patch(lit,15,13,(u,v)=>{
    const r=.0114*sin(v*pi)**.79*(1-.32*v)
    return [r*sin(tau*u)+.007*v*v,v*.059,r*cos(tau*u),.65+.35*v]
  },true)
  m.bead(candle,[.004,.018,.007],[.004,.013,.003],10)
}

export function taper(m:Workshop, at:P, h:number, burning=true) {
  m.at(at,origin,()=>{
    m.turn(brass,origin,[[-.033,.027],[-.018,.037],[-.009,.068],[.006,.069],[.011,.063],
      [.002,.06],[-.001,.03],[.023,.028],[.029,.031],[.032,.021]],24)
    m.turn(ivory,origin,[[.016,.021],[h-.019,.019],[h-.008,.022],[h,.018],[h-.007,.014],[h-.008,.003]],21)
    radial(7,(a,i)=>{
      const x=.019*sin(a),z=.019*cos(a)
      m.tube(ivory,[[x,h-.007,z],[x,h-.021,z],[x*.94,h-.037-.009*i,z*.94]],[.005,.003,.002],5,6)
      m.bead(ivory,[x*.94,h-.037-.009*i,z*.94],[.003,.006,.003],7)
    })
    m.rod(lampBlack,[0,h-.008,0],[.004,h+.008,0],.002)
    if(burning) m.at([0,h,0],origin,()=>flame(m))
  })
}

function drop(m:Workshop, at:P, length:number, dark=false) {
  m.at(at,origin,()=>{
    const r=.19*length
    m.at(origin,front,()=>m.hoop(brass,origin,.009,.0023,13))
    m.turn(dark?ruby:crystal,origin,[[-length,0],[-length*.88,r*.93],[-length*.76,r],
      [-length*.34,r*.4],[-length*.22,r*.44],[-.01,0]],9,.56)
    m.hoop(brass,[0,-length*.23,0],r*.41,.0017,11)
  })
}

/** Rezzonico chandelier: the iron core shows through the blown sleeves;
 * the scrolled arms carry bobèches, fins and hanging cut pear-drops. */
function branch(m:Workshop) {
  const shape:P[]=[[0,.337,.072],[0,.262,.164],[0,.245,.339],
    [0,.18,.473],[0,.156,.562],[0,.223,.618],[0,.337,.598]]
  m.tube(brass,shape,.012,9,28)
  m.tube(sea,shape,[.027,.042,.022,.037,.022],22,38)
  for(const k of signs) {
    m.tube(gilt,shape.map(([x,y,z],i)=>[x+k*.023,y+.006*cos(3*i),z]),.0026,6,32)
    m.at([0,.316,.363],[.74,k*.37,k*.41],()=>{
      m.patch(sea,14,19,(u,v)=>{
        const w=sin(pi*v)**.78*(1-.16*cos(v*tau*5))
        return [w*(u-.5)*.139,.324*v,.052*w*cos(u*tau)+.036*sin(v*tau),.84+.16*u]
      })
      m.tube(gilt,[[0,0,0],[0,.129,-.007],[0,.21,-.053],[0,.324,-.005]],.0031,6,16)
      drop(m,[0,.296,-.016],.136)
    })
  }
  m.turn(crystal,[0,.291,.598],[[0,.024],[.016,.038],[.026,.072],[.041,.086],[.047,.076],[.039,.029]],27)
  radial(11,(a,i)=>{
    m.bead(i%3?crystal:ruby,[.067*sin(a),.326,.598+.067*cos(a)],[.012,.013,.013])
  })
  taper(m,[0,.354,.598],.152)
  drop(m,[0,.126,.537],.126,true)
  // Beaded festoon to the next arm, each bead threaded on the wire.
  const wire=(u:number):P=>[.598*sin(pi*u/5),.31-.198*sin(u*pi),.598*cos(pi*u/5)]
  m.tube(bronze,sequence(23,i=>wire(i/22)),.0023)
  for(let i=1;i<20;i++) m.bead(i%4?crystal:brass,wire(i/20),i%4?.009:.012,9)
  drop(m,wire(.5),.104)
}

export function chandelier(p:Palace, at:P, ceiling:number) {
  const h=ceiling-at[1], g=p.place('Lampadario · vetro verde',at)
  carve(g,m=>{
    m.turn(bronze,origin,[[-.172,.008],[-.113,.027],[-.06,.069],[-.051,.091],[-.044,.094],
      [.021,.047],[.069,.044],[.147,.061],[.213,.068],[.287,.152],[.342,.147],[.405,.059],
      [.754,.029],[.801,.074],[.86,.041],[.902,.023]],44)
    m.turn(sea,origin,[[.271,.126],[.333,.217],[.372,.226],[.378,.205],[.39,.148],[.4,.086],
      [.447,.089],[.621,.152],[.698,.142],[.747,.076],[.783,.07]],56)
    m.turn(brass,[0,h,0],[[-.163,.039],[-.128,.057],[-.113,.078],[-.062,.091],[-.037,.137],
      [-.025,.17],[-.019,.201],[.008,.209]],36)
    for(const [y,r] of [[-.044,.092],[.311,.17],[.369,.222],[.411,.071],[.771,.062],[.827,.057]]) {
      m.hoop(gilt,[0,y,0],r,.008,42,8)
    }
    const chain=Math.ceil((h-1)/.066)
    for(let j=0;j<=chain;j++) m.at([0,.913+(h-1.058)*j/chain,0],[0,j*pi/2,0],()=>{
      m.tube(bronze,sequence(23,i=>[.021*sin(i*tau/23),.044*cos(i*tau/23),0]),.006,8,0,true)
    })
    radial(20,a=>m.at(origin,[0,a,0],()=>{
      m.tube(gilt,[[0,.471,.095],[0,.607,.152],[0,.695,.147],[0,.761,.061]],.0034,6,16)
      m.bead(crystal,[0,.413,.095],[.019,.037,.013])
      drop(m,[0,.342,.196],.121)
    }))
    // A small silvered oil cup projects light below the wax branches.
    m.turn(silver,origin,[[.104,.153],[.108,.166],[.132,.129],[.179,.072],[.2,.059]],32,1,false)
    m.turn(sea,origin,[[-.091,.06],[-.015,.135],[.05,.12],[.098,.09]],36,1,false)
  })
  radial(10,a=>p.stamp(g,'Vetro verde · one scrolled candle arm',origin,[0,a,0],branch))
  const lamp = p.s.practical('Lampadario · recessed oil cup',{
    at,aim:[-.18,1.07,-.113],angle:1.22,color:p.s.late?0xffbe7c:0xffdaa5,
    intensity:17.3,range:9.5,near:.41,
  })
  const wick=p.live('Oil wick · under the wax branches',at)
  carve(wick,m=>{
    m.bead(lit,origin,[.048,.079,.05],23,11)
    m.at([0,.034,0],origin,()=>flame(m))
  })
  const base=p.s.late?16.8:14.6
  p.s.script!.details.push((_t,line)=>{
    const p=line-10000,a=.053*sin(157*p)+.039*cos(211*p)
    wick.rotation.z=a
    wick.scale.y=1+a*1.2
    lamp.intensity=base*(1+.3*a)
  })
}

function branchLight(m:Workshop) {
  m.at([0,0,0],front,()=>m.turn(bronze,origin,[[0,.114],[.013,.117],[.021,.093],[.037,.076]],24,1.72))
  for(const k of signs) {
    const path:P[]=[[0,-.075,.035],[k*.086,-.048,.154],[k*.213,-.115,.262],[k*.23,-.085,.311],
      [k*.218,-.012,.347],[k*.186,.018,.33]]
    m.tube(brass,path,[.031,.017,.011,.016],12,21)
    m.tube(bronze,[[0,.076,.033],[k*.038,.053,.189],[k*.167,-.089,.226]],.009,9,13)
    taper(m,[k*.186,.047,.33],k>0?.18:.225)
    drop(m,[k*.184,-.112,.248],.11)
  }
  shell(m,[0,-.056,.073],.143)
  garland(m,[0,.014,.068],.375,gilt)
  for(const y of [-.13,.112]) m.at([0,y,.032],front,()=>screw(m,origin,.012))
}

export function sconce(p:Palace, at:P, yaw:number, power:number) {
  const g=p.place('Twin tapers · pierced silver backs',at,yaw)
  p.stamp(g,'Applique · twin flames',origin,origin,branchLight)
  const [x,y,z]=at, s=sin(yaw),c=cos(yaw)
  p.s.block(x+s*.173,z+c*.173,.553*Math.abs(c)+.39*Math.abs(s),.553*Math.abs(s)+.39*Math.abs(c))
  const lamp=p.s.lightAt(x+.33*s,y+.279,z+.33*c,0xffc17b,power,6.3)
  p.s.script!.details.push((_t,line)=>{
    const p=line-10000
    lamp.intensity=power*(1+.045*cos(187*p+x)+.032*sin(89*p+z))
  })
}

/** An open throat, not a closed ring. The shafts come forward as they
 * come up; keep both palms and the whole 8 cm mouth clear. */
function socket(m:Workshop) {
  const blued=ground(0xc2baa8)
  m.block(blued,[0,.061,-.204],[.128,.653,.041],.009,.023)
  for(const side of signs) {
    m.tube(blued,[[0,.329*side+.063,-.212],[.059*side,.265*side+.061,-.194],
      [.092*side,.235*side+.063,-.194],[.061*side,.181*side+.063,-.189]],.012,9,21)
    m.at([0,.3*side+.061,-.179],front,()=>screw(m,origin,.012,brass))
    m.at([0,.14*side+.061,-.178],[0,0,side>0?0:pi],()=>{
      leaf(m,verdigris,origin,.111,.033)
    })
  }
  rosette(m,[0,.074,-.179],.051,brass)
  // The flat of the iron ferrule rests on this chased dish, 210 mm
  // below the hand socket on the moving brand.
  m.turn(blued,origin,[[-.254,.022],[-.238,.031],[-.223,.056],[-.209,.059],
    [-.207,.054],[-.21,.049],[-.21,0]],36)
  m.hoop(brass,[0,-.222,0],.056,.003,36)
  for(const h of [-.187,.256]) {
    m.tube(blued,[[0,h-.089,-.178],[0,h-.064,-.091],[0,h-.035,-.063],[0,h,-.052]],
      [.022,.012,.019],11,14)
    m.tube(iron,[[0,h+.034,-.173],[0,h,-.118],[0,h,-.06]],.012,10,9)
    for(const y of [-.014,.014]) m.tube(y>0?brass:blued,sequence(31,i=>{
      const a=1.42+(tau-2.84)*i/30
      return [.054*sin(a),h+y,.054*cos(a)]
    }),.007,9)
    m.patch(blued,45,5,(u,v)=>{
      const a=1.42+(tau-2.84)*u
      return [.054*sin(a),h+.029*(v-.5),.054*cos(a),1,u*.3,v*.04]
    })
    for(const k of signs) m.bead(gilt,[k*.053,h,.008],[.008,.019,.008],10)
  }
}

export function flambeauSockets(p:Palace) {
  const plate=p.place('Burnished plate · two flambeaux',[-.93,1.28,-.718])
  carve(plate,m=>{
    m.block(iron,[0,.067,0],[.545,.817,.065],.011,.048)
    m.at([0,.067,.033],front,()=>m.turn(bronze,origin,[[0,.138],[.018,.138],[.022,.134]],24,2.73))
    for(const h of [-.26,.382]) garland(m,[0,h,.051],.369,brass)
    shell(m,[0,.402,.035],.142)
    for (const k of signs) for (const j of signs) m.at([k*.234,.066+j*.353,.037],front,()=>screw(m,origin,.012))
  })
  for(const x of [-1.12,-.74]) {
    const g=p.place('Flambeau socket · empty fork',[x,1.28,-.48])
    p.stamp(g,'Iron and brass · torch forks',origin,origin,socket,undefined,1,scan('iron',0xd4c8b5,.39,.16))
    p.s.block(x,-.567,.154,.296)
  }
}

export function hearth(p:Palace, x:number,z:number,yaw:number) {
  const g=p.place('Verona marble chimneypiece · banked embers',[x,0,z],yaw,1.821,.842)
  carve(g,m=>{
    m.block(ground(0x835345),[0,.033,.01],[1.8,.066,.856],.011)
    for(const h of [1.094,1.154,1.201]) m.block(h===1.154?bronze:ground(),[0,h,-.107],
      [h===1.094?1.61:1.801,.062,h===1.094?.54:.634],.014)
    m.block(ground(0xe9c9ab),[0,.963,-.098],[1.616,.203,.518],.009)
    shell(m,[0,.869,.189],.179)
    garland(m,[0,.963,.172],1.246,brass)
    for(const k of signs) {
      const side=k*.684
      m.block(ground(0xb16651),[side,.497,-.126],[.287,.926,.481],.019)
      for(const h of [.133,.833]) m.block(ground(),[side,h,-.091],[.342,.137,.532],.013)
      m.flutes(ground(),[side,0,.119],9,[[.189,.093,0],[.25,.088,.018],[.716,.096,.018],[.763,.117,0]],.51)
      for(const y of [.251,.712]) m.hoop(brass,[side,y,.119],.092,.007)
      rosette(m,[side,.822,.189],.061)
    }
  },scan('marble',0xffefcc,1.18,.096))
  const rng=random(341)
  carve(g,m=>{
    m.block(ground(0x43342b),[0,.475,-.348],[1.084,.836,.104])
    for(let j=0;j<8;j++) {
      for(let i=0;i<5;i++) m.block(ground(0x4c352a),[(i-2)*.214,.112+j*.101,-.284],[.211,.098,.049],.007)
    }
    for(const k of signs) {
      for(const dz of [-.171,.198]) m.turn(iron,[k*.41,0,dz],[[.057,.052],[.09,.062],[.113,.044],
        [.178,.018],[.384,.027],[.398,.037],[.415,.02]],13)
      m.bead(bronze,[k*.41,.44,.198],.047,17,9)
      m.rod(iron,[k*.41,.186,-.186],[k*.41,.186,.207],.021)
    }
    for(let j=0;j<10;j++) {
      const [h,d]=j<7?[.102,.031]:[.282,.038]
      m.rod(ground(0x31211a),[-.377,h,-.181+j*d],[.339,h+rng()*.065,-.163+j*d],.048,.037,13)
    }
    for(let j=0;j<4;j++) m.rod(iron,[-.396,.182,.197-j*.094],[.396,.182,.197-j*.094],.012)
    for(let j=0;j<117;j++) {
      const r=.009+.025*rng()
      m.bead(j%6?ground(0x37271f):candle,[.769*(rng()-.5),.114+rng()*.074,-.164+.337*rng()],[r,r*.6,r*.86])
    }
    for(let j=0;j<14;j++) m.rod(iron,[-.378+.057*j,.187,.201],[-.378+.057*j,.356,.257],.01)
    m.rod(iron,[-.394,.356,.257],[.394,.356,.257],.016)
  },scan('brick',0xc68c65,.71))
  const coal=p.s.lightAt(x+sin(yaw)*.177,.363,z+cos(yaw)*.177,0xff7537,4.6,5.5)
  const flame=p.live('Two tongues in the grate',[x, .156, z],yaw)
  carve(flame,m=>{
    for(const k of signs) {
      m.patch(candle,18,14,(u,v)=>{
        const r=.036*sin(pi*v)**.54
        return [k*.18+r*sin(tau*u)+.021*cos(v*9+k),(.211+.046*k)*v,.137+r*cos(tau*u)]
      },true)
    }
  })
  p.s.script!.details.push((_t,line)=>{
    const p=line-10000, draught=.19*sin(222*p)+.14*cos(163*p)
    flame.scale.y=1+draught
    flame.rotation.z=.37*draught
    coal.intensity=4.31+draught*1.52
  })
}
