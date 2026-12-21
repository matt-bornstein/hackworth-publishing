import { brass, bronze, gilt, ivory, paint, silver, tone, type Paint } from '../../furniture/finishes'
import { front, oval, pi, radial, sequence, signs, tau, type Workshop } from '../../furniture/workshop'
import { cast, mount as frame } from '../../world/grounds/forge'
import { radialPaving } from '../../world/grounds/paving'
import { moulding } from '../../world/interiors/studio'
import type { Stage } from '../../world/stage'
import { box, half, random, surface } from '../../world/workshop'
import { chalk, iron, lichen, mallow, nickel, origin, patina, piece, seaGlass, shadow, shell } from './atelier'
import { ease, score } from './blocking'

const { cos,sin,sqrt,abs }=Math
const weather = paint('alabaster',0xc7c9b5), white = paint('alabaster',0xf5f2ec)

/** A blind face, with the lips, lids and broken edge of the headdress
 * carved in depth. The same profile is used for distant and cabinet casts. */
export function mask(m:Workshop,stone=white) {
  const dark=tone(stone,.34)
  m.turn(stone,origin,[[-.574,.097],[-.54,.239],[-.391,.427],[-.063,.536],[.222,.593],
    [.411,.574],[.653,.536],[.83,.389],[.944,.174],[.963,0]],53,1.092)
  for(const k of signs) {
    m.at([k*.231,.236,.532],[0,k*.295,k*.074],()=>{
      m.bead(dark,origin,[.194,.091,.059],22,10)
      m.bead(weather,[0,.007,.03],[.176,.072,.056],28,13)
      for(const j of signs) {
        m.tube(stone,sequence(19,i=>{
          const a=i*pi/18
          return [.194*cos(a),.076*j*sin(a),.032+.036*sin(a)]
        }),[.013,j>0?.039:.027,.016],8)
      }
      m.tube(stone,[[-.196,.069,.031],[0,.134,.071],[.115,.139,.051],[.231,.076,-.013]],[.029,.043,.014],9,14)
    })
    m.bead(stone,[k*.071,-.046,.621],[.066,.052,.067],18,9)
    m.bead(dark,[k*.063,-.071,.661],[.025,.014,.025])
    m.bead(weather,[k*.549,.044,-.051],[.114,.233,.129],25,12)
    m.tube(stone,[[k*.501,.446,.116],[k*.632,-.027,.159],[k*.644,-.471,.083],[k*.837,-.9,-.167]],
      [.135,.14,.112,.021],13,21)
    for(let i=0;i<6;i++) m.tube(tone(stone,.83+.043*(i%3)),
      [[k*.47,.499,.298-i*.072],[k*.659,.031,.284-i*.062],[k*.763,-.52,.227-i*.046],
        [k*.852,-.86,-.133]],[.033,.043,.014],7,18)
  }
  m.tube(stone,[[0,.342,.547],[0,.113,.602],[0,-.024,.691],[0,-.064,.657]],[.067,.061,.082,.061],16,17)
  const lip=(y:number,r:number,stock:Paint)=>m.tube(stock,sequence(23,i=>{
    const x=(i-11)/11
    return [.236*x,y+.047*x*x+.009*cos(7*x),.593-.078*x*x]
  }),[.006,r,r*.79,r,.006],9)
  lip(-.218,.034,dark);lip(-.192,.032,stone);lip(-.244,.039,weather)
  // A frayed, radial diadem, not a flat disc.
  for(let i=-12;i<=12;i++){
    const a = i*.104
    m.at([0,.249,-.154],[0,0,a],()=>{
      const h = .938+.109*cos(4*a)-(i===8?.183:0)
      m.tube(i%2?weather:stone,[[0,.45,.251],[0,.71,.211],[0,h,.03]],[.031,.047,.019],9,12)
      m.bead(stone,[0,h,.046],[.046,.052,.047])
    })
  }
}

function feather(m:Workshop,material:Paint,length:number,w:number) {
  for(const k of signs) m.patch(material,9,16,(u,v)=>{
    const width = w*sin(v*pi)**.47
    return [(u-.5)*2*width,.11*sin(v*pi)+k*(.023+.029*sin(v*pi))+.083*cos(u*pi),
      length*v,.67+.28*v+.055*sin(v*60+6*u),u,v]
  },false,k>0)
  m.tube(tone(material,.864),sequence(13,i=>[0,.15*sin(i*pi/12)+.028,length*i/12]),[.027,.006],6)
}

export function sphinx(m:Workshop) {
  m.bead(weather,[0,.831,-.257],[1.53,1.013,2.252],54,26)
  m.bead(white,[0,1.487,.938],[1.255,1.441,1.255],48,22)
  m.turn(white,[0,0,1.213],[[1.9,.928],[2.194,1.02],[2.536,.734],[2.816,.542],[3.107,.589]],44)
  m.at([0,3.333,1.378],[-.074,0,0],()=>mask(m))
  for(const k of signs){
    m.bead(chalk,[k*1.069,.756,-1.32],[.828,.812,1.264],30,15)
    m.tube(white,[[k*.727,1.686,.983],[k*.909,.797,1.292],[k*.957,.442,1.72],[k*.96,.374,2.356]],
      [.461,.351,.322,.281],26,21)
    for(let i=-2;i<=2;i++)m.bead(white,[k*.951+i*.152,.233,2.417-.02*i*i],[.122,.204,.349],18,8)
    m.tube(weather,[[k*.749,1.591,.044],[k*1.443,2.53,-.116],[k*3.147,3.122,-.512],
      [k*5.041,2.711,-.077],[k*7.084,2.286,.15]],[.514,.422,.328,.186,.026],21,39)
    // Three shingled rows of flight feathers, fanned out horizontally.
    for(let row=0;row<3;row++) for(let j=0;j<20-row*2;j++) {
      const t=j/19
      const x=1.226+5.764*t
      const y=2.232+.828*sin(t*pi)+.053*row
      const d=(2.717+sin(2.612*t))*(1-.241*row)-(j===12&&row===0?.427:0)
      m.at([x*k,y,-.056-.341*sin(t*pi)],[.138+.169*t,.13*k+t*.82*k,k*.06],()=>{
        feather(m,(j+row)%3?white:weather,d,.237)
      })
    }
    for(let i=0;i<15;i++) {
      const a=i*.17
      m.tube(weather,[[k*.251,2.645,.778],[k*(.63+.233*sin(a)),2.568,.851+.519*cos(a)],
        [k*(1.077+.188*sin(a)),1.659,.911+.762*cos(a)]],[.122,.063,.017],8,14)
    }
  }
  m.tube(white,[[0,.611,-1.618],[-.096,1.044,-2.295],[-1.631,.531,-2.326],[-2.108,.176,-1.673],
    [-2.134,.11,-.201],[-1.924,.216,.866],[-1.647,.311,.746]],[.177,.151,.089,.128],14,42)
  const rnd=random(603)
  for(let i=0;i<97;i++){
    const a=tau*rnd()
    m.bead(i%3?weather:shadow,[1.457*sin(a),.227+.423*rnd(),-.261+2.103*cos(a)],[.128,.071,.102])
  }
}

export function bronzeValve(m:Workshop,w:number,h:number) {
  m.block(patina,[0,h/2,0],[w,h,.221],.031)
  moulding(m,bronze,[0,h/2,.117],w-.416,h-.401,.139,true)
  moulding(m,patina,[0,h/2,.181],w-.261,h-.265,.056,true)
  m.at([0,h*.5,.131],front,()=>{
    const r=.308*Math.min(w,h)
    for(const a of [.291,.49,.578,.941,1])m.hoop(a>.5?patina:bronze,origin,r*a,.027,54,8)
    radial(12,(a,i)=>{
      m.at(origin,[0,a,0],()=>{
        m.bead(i%3?bronze:patina,[0,.029,r*.76],[r*.083,.043,r*.151],16,8)
        m.tube(bronze,sequence(25,n=>{
          const k = n*.211
          return [.083*cos(k),.043,r*.76+.084*sin(k)]
        }),.016,7)
      })
    })
    radial(8,a=>m.tube(bronze,sequence(16,i=>{
      const b = a+.312*sin(i*.213)
      return [r*.489*i/15*sin(b),.052,r*.489*i/15*cos(b)]
    }),.019,7))
  })
  for(const k of signs) for(let i=0;i<12;i++){
    const z=.241,x=(w/2-.122)*k
    m.bead(patina,[x,.18+(h-.36)*i/11,z],[.031,.032,.026],12,6)
  }
}

export function monument(s:Stage,x:number,z:number,open:boolean) {
  const depth=5.68,width=7.47
  const veneer=surface('metal',0x507765,.528)
  const base = piece(s,'Verdigris under the White Sphinx',[x,0,z],0,m=>{
    m.block(patina,[0,3.057,0],[width,.427,depth],.038)
    for(const y of [2.899,3.094,3.213])m.outline(bronze,[0,y,0],oval(width+.095,depth+.143,.231),.054,8)
    for(const k of signs)for(const j of signs){
      m.flutes(patina,[k*3.428,0,j*2.641],16,[[0,.308,0],[.271,.386,.044],[.346,.322,.052],[2.65,.323,.041],[2.909,.421,0]])
      for(const y of [.153,.348,2.617,2.738])m.hoop(bronze,[3.428*k,y,2.641*j],.377,.037)
    }
    m.block(chalk,[0,3.271,0],[7.907,.21,6.08],.051,.158)
    m.at([0,3.368,0],origin,()=>sphinx(m))
  })
  const wall=(cx:number,cz:number,w:number,d:number)=>{
    box(base,veneer,w,2.851,d,cx,1.426,cz)
    s.block(x+cx,z+cz,w,d)
  }
  for(const k of signs) {
    wall(k*3.354,0,.772,5.811)
    wall(k*2.329,2.539,1.791,.638)
    piece(s,'Side panel of the Sphinx',[x+k*3.734,0,z],k*half,m=>bronzeValve(m,4.62,2.759))
    piece(s,'Inset panel of the Sphinx',[x+k*2.254,0,z+2.821],0,m=>bronzeValve(m,1.608,2.811))
    for(const j of signs)s.block(x+3.507*k,z+2.67*j,.721,.817)
  }
  wall(0,-2.6,6.042,.526)
  piece(s,'West panel of the Sphinx',[x,0,z-2.911],pi,m=>bronzeValve(m,5.919,2.773))
  if(!open)piece(s,'Seam in the bronze',[x,0,z+2.821],0,m=>bronzeValve(m,2.884,2.794),3.031,.433)
  else{
    box(s.fixed,surface('metal'),2.91,.079,.452,x,-.017,z+2.769)
    const light=s.lightAt(x,2.451,z-.472,0x8afdf6,7.412,6)
    score(s).frame(p=>{light.intensity=5.2+2.221*ease(p,8.638,9.131)})
  }
}

export function pillar(m:Workshop,h:number,stone:Paint=chalk,trim:Paint=patina) {
  m.block(stone,[0,.104,0],[.982,.208,.982],.046)
  m.turn(stone,origin,[[.187,.436],[.276,.462],[.319,.414],[.349,.381],[.408,.407],[.499,.333]],32)
  m.flutes(stone,origin,18,[[.467,.353,0],[.601,.342,.038],[h-.655,.291,.027],[h-.541,.308,0]],.129)
  m.turn(stone,origin,[[h-.578,.281],[h-.474,.374],[h-.419,.339],[h-.248,.401],[h-.185,.437],[h-.124,.452]],36)
  m.block(stone,[0,h-.057,0],[.956,.149,.963],.023)
  for(const y of [.317,h-.49,h-.17])m.hoop(trim,[0,y,0],y===.317?.429:y===h-.49?.373:.452,.019,36)
  radial(12,a=>m.at(origin,[0,a,0],()=>{
    m.bead(trim,[0,h-.312,.379],[.061,.109,.032],9,5)
    m.bead(stone,[0,h-.273,.406],[.029,.069,.027])
  }))
}

/** Curved voussoirs leave real gaps between the voussoirs, and a clear
 * opening below. Local +Z looks into the entry. */
export function arch(m:Workshop,r:number,dy:number,d:number,stone=chalk) {
  m.at([0,dy,0],front,()=>{
    for(let j=0;j<24;j++){
      const a0=pi*(j-12)/24+.002, a1=pi*(j-11)/24-.002
      const wedge=sequence<[number,number]>(8,i=>{
        const a=a0+(a1-a0)*(i<4?i:7-i)/3,q=i<4?r:r+.427
        return [q*sin(a),-q*cos(a)]
      })
      m.mould(tone(stone,.71+.24*abs(cos(j*1.97))),origin,[[-d/2,wedge],[d/2,wedge]])
      const a=(a0+a1)*.5
      m.bead(j%2?patina:shadow,[(r+.23)*sin(a),d/2,-(r+.23)*cos(a)],[.087,.077,.087])
    }
    for(const k of signs)for(const reach of [r+.02,r+.393]){
      m.tube(tone(stone,.87),sequence(71,i=>[reach*sin((i-35)*pi/70),k*d/2,-reach*cos((i-35)*pi/70)]),.047,9)
    }
  })
}

export function wellFrame(m:Workshop,cupola:boolean) {
  // The hollow cylinder is open all the way down to the vanishing shaft.
  m.turn(iron,origin,[[-19,1.313],[.213,1.313],[.214,1.189],[-19,1.189]],64,1,false)
  m.turn(patina,origin,[[0,1.613],[.086,1.647],[.17,1.521],[.49,1.473],[.61,1.591],
    [.649,1.593],[.684,1.476],[.694,1.133],[.551,1.12],[.526,1.177],[.158,1.188]],72,1,false)
  for(const [r,y] of [[1.12,.648],[1.496,.464],[1.527,.165],[1.491,.683]])m.hoop(bronze,[0,y,0],r,.022,72,8)
  for(let j=0;j<39;j++) {
    const y=.553-j*.343
    m.tube(nickel,[[-.241,y,-1.169],[-.21,y,-.937],[.207,y,-.937],[.241,y,-1.169]],.022,9)
  }
  radial(48,(a,i)=>m.at(origin,[0,a,0],()=>{
    m.bead(i%3?patina:bronze,[0,.349,1.491],[.061,.131,.044],12,8)
    m.bead(silver,[0,.693,1.377],[.019,.013,.027])
  }))
  m.disc(iron,[0,-18.969,0],1.255,.039)
  if(!cupola)return
  radial(5,a=>m.at(origin,[0,a+pi,0],()=>{
    m.turn(patina,[0,.601,1.376],[[0,.178],[.156,.192],[.233,.152],[.304,.106],[2.136,.082],[2.318,.151],[2.43,.191]],22)
    m.flutes(bronze,[0,.752,1.376],9,[[.08,.13,0],[.231,.123,.018],[1.834,.102,.017],[2.09,.112,0]],.347)
    for(const k of signs)m.tube(bronze,[[0,2.348,1.379],[.206*k,2.693,1.311],[.829*k,2.879,1.111]],.043,9,18)
  }))
  m.turn(patina,[0,2.977,0],[[0,1.617],[.087,1.804],[.139,1.74],[.223,1.609],[.494,1.263],[.606,.937],
    [.699,.612],[.875,.331],[.966,.136]],48)
  radial(24,a=>m.at([0,2.981,0],[0,a,0],()=>{
    m.tube(bronze,[[0,.117,1.768],[0,.362,1.452],[0,.654,.813],[0,.719,.531],[0,.981,.126]],.029,7,14)
    m.bead(brass,[0,.031,1.643],.051)
  }))
  m.turn(bronze,[0,3.947,0],[[0,.149],[.128,.211],[.244,.143],[.533,.023]],24)
}

export function well(s:Stage,x:number,z:number,broken=false){
  piece(s,broken?'Ruined lip of the well':'Bronze of the air well',[x,0,z],0,m=>wellFrame(m,!broken),3.274)
  radialPaving(s.fixed,x,0,z,1.572,2.563)
  if(broken) {
    piece(s,'A fallen pier',[x,1.066,z-.646],-.179,m=>{
      m.at([-2.897,0,0],[0,0,-half],()=>pillar(m,5.791,weather,nickel))
    },5.816,1.023)
    for(const k of signs)box(s.fixed,surface('stone'),1.33,.732,1.017,x+k*2.477,.347,z-.651+.462*k)
  }
}

function eagle(m:Workshop) {
  m.tube(bronze,[[0,.448,-.194],[0,.694,-.191],[0,.663,.123],[0,.826,.183]],[.062,.043,.036,.064],12,18)
  m.bead(brass,[0,.828,.239],[.089,.091,.129],18,9)
  m.tube(brass,[[0,.829,.291],[0,.818,.351],[0,.772,.367],[0,.735,.331]],[.048,.038,.021,.005],9,11)
  for(const k of signs){
    m.bead(seaGlass,[k*.078,.853,.286],.017,12)
    for(let j=0;j<8;j++)m.tube(j%2?bronze:brass,[[k*.034,.761,.159],[k*.071,.803,.098],
      [k*.081,.831+j*.013,.064],[k*.066,.872+j*.017,.044]],[.014,.024,.002],6,11)
  }
}

export function seat(m:Workshop,griffin:boolean) {
  const metal = griffin ? paint('metal',0xc6a249):chalk
  m.block(metal,[0,.397,0],[2.048,.126,.627],.047,.144)
  for(const k of signs) {
    m.turn(metal,[.764*k,0,0],[[0,.194],[.109,.228],[.169,.162],[.271,.136],[.373,.182]],18,1.223)
    if(griffin)m.at([.935*k,0,0],origin,()=>eagle(m))
  }
  if(!griffin)return
  const rust=paint('metal',0xd29b84)
  m.block(metal,[0,.689,-.282],[1.966,.539,.072],.021)
  moulding(m,bronze,[0,.699,-.243],1.739,.32,.039)
  const rnd=random(444)
  for(let i=0;i<80;i++) {
    const x = (i%2?1:-1)*(.496+rnd()*.476)
    m.bead(i%4?lichen:rust,[x,.453,-.25+.493*rnd()],[.064,.041,.054],10,5)
    m.bead(i%3?rust:lichen,[1-2*rnd(),.661+.285*rnd(),-.245],[.035,.046,.013])
  }
}

export function arbour(s:Stage,x:number,z:number,yaw:number) {
  const base=piece(s,'Shelter of stone',[x,0,z],yaw,m=>{
    seat(m,false)
    for(const k of signs)for(const j of signs)m.at([k*1.714,0,j*1.672+.344],origin,()=>pillar(m,3.246))
    for(const k of signs) {
      m.block(chalk,[0,3.371,k*1.671+.344],[4.557,.296,.521],.042)
      for(let i=-3;i<=3;i++)m.block(chalk,[i*.633,3.582,.343],[.237,.136,4.566],.021)
      m.tube(lichen,sequence(32,i=>[1.721*k+.424*sin(i*.571),.121+i*.11,1.997+.413*cos(i*.571)]),.031,8)
      for(let j=1;j<6;j++)m.at([k*1.721+.42*sin(j*3),j*.57,2.022+.417*cos(j*3)],[.71,k,0],
        ()=>mallow(m,origin,.136,j%2?ivory:shell))
    }
  },2.086,.679)
  base.updateWorldMatrix(true,false)
  for (const k of signs)for (const j of signs) {
    const dx=k*1.714,dz=j*1.672+.344
    s.block(x+dx*cos(yaw)+dz*sin(yaw),z+dz*cos(yaw)-dx*sin(yaw),.989,.984)
  }
}

export function spire(m:Workshop) {
  m.turn(shadow,origin,[[0,1.763],[.494,1.743],[.692,1.459],[7.767,.895],[8.073,1.339],[8.363,1.388]],9)
  radial(9,a=>m.at(origin,[0,a,0],()=>{
    m.rod(patina,[0,.173,1.493],[0,8.558,1.111],.147,.073)
    m.rod(silver,[0,8.381,1.193],[0,9.768,1.184],.053)
    m.bead(nickel,[0,9.983,1.234],.106)
  }))
  for(let j=0;j<4;j++)m.hoop(patina,[0,8.583+j*.289,0],1.345-.076*j,.074,27,7)
  m.turn(patina,[0,9.57,0],[[0,1.363],[.34,1.171],[.651,.668],[1.107,.503],[2.068,.063]],18)
}

export function dome(m:Workshop,r:number) {
  m.disc(patina,origin,r*1.054,.193,40)
  m.patch(shell,60,16,(u,v)=>{
    const a=tau*u,b=v*pi*.498
    return [r*cos(b)*sin(a),r*.78*sin(b),r*cos(b)*cos(a),.88+.084*sin(a*10),r*u,r*v]
  },true)
  radial(18,a=>m.at(origin,[0,a,0],()=>{
    m.tube(brass,sequence(17,i=>[0,r*.784*sin(i*pi/32),r*1.006*cos(i*pi/32)]),.023*r,6)
  }))
  m.turn(gilt,[0,.754*r,0],[[0,r*.112],[.223*r,.061*r],[.483*r,.013*r]],14)
}

export function palace(m:Workshop,museum=false) {
  const wall=museum?shell:weather
  m.block(wall,[0,3.134,0],[15.334,6.331,7.3],.147)
  for(const y of [.448,4.967,6.031])m.block(museum?patina:chalk,[0,y,0],[15.711,.376,7.539],.047)
  for(const k of signs) {
    for(let i=-6;i<=6;i++){
      m.block(iron,[i*1.122,2.996,k*3.664],[.733,2.604,.098])
      m.bead(patina,[i*1.122,4.12,k*3.681],[.369,.478,.079])
      m.rod(chalk,[i*1.122,.597,k*3.936],[i*1.122,4.929,k*3.936],.133,.097,8)
      m.block(chalk,[i*1.121,6.437,k*3.468],[.612,.49,.384])
    }
    m.at([6.821*k,0,1.33],origin,()=>spire(m))
  }
  m.at([0,6.178,0],origin,()=>dome(m,museum?3.81:2.641))
}

/** Mid-distance buildings sit on distinct rises, in front of the matte.
 * Separate outer and inner rings make parallax visible from the side paths. */
export function skyline(s:Stage,river=false,open=false) {
  const buildings=[],vents=[]
  for(let i=0;i<17;i++){
    const a=tau*i/17+.03
    if(open&&cos(a)<-.62)continue
    const r=38+(i%4)*5
    const x=sin(a)*r,z=cos(a)*r
    const h=river&&z<0?-2.342:1.648+1.901*cos(i*3.732)
    const base = box(s.fixed,surface('lawn',0xadec9b),15.121,4,7,x,h-2,z)
    base.rotation.y=a
    const shape=frame(x,h-.117,z,a+pi)
    if(i%3)buildings.push(shape)
    else vents.push(shape)
  }
  cast(s.fixed,'Houses of the far valley',buildings,m=>palace(m))
  cast(s.fixed,'Ventilating towers',vents,spire)
}

export function shells(s:Stage) {
  piece(s,'Fragments of the upper gallery',[-7.681,0,-2.114],-.26,m=>{
    for(let i=0;i<11;i++){
      const a=i*2.481, r=.97*sqrt(i)
      m.at([r*sin(a),.33,r*cos(a)],[.088*cos(a),a,.151],()=>{
        m.block(weather,origin,[1.649,.897,1.33],.094)
        m.block(nickel,[0,0,.637],[.141,.987,.103],.027)
      })
    }
  },6.631,6.028)
}
