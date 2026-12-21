import { MeshStandardMaterial } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, rosewood, satinwood, silver, walnut } from '../../furniture/finishes'
import { front, oval, radial, sequence, signs, tau, type Workshop } from '../../furniture/workshop'
import { garland, rosette, shell } from '../../furniture/ornament'
import { moulding } from '../../world/interiors/studio'
import type { Stage } from '../../world/stage'
import { canvasMap, group, half, material, plane, random } from '../../world/workshop'
import { clam, spiral } from './life'
import { action } from './log'
import { helmet } from './wardrobe'
import { book, copper, fixture, form, gauge, green, ink, iron, oak, pane, ring, sable, steel, stud, wheel, zero } from './yard'

const {sin,cos}=Math
export type Plate = 'chart'|'family'|'isle'|'dawn'|'snow'|'paper'|'sunset'

/** Hand-coloured plates for Verne's saloon; the same coastline is visible
 * on the chart table and on the wall, in the light of different oceans. */
function plate(art: Plate) {
  return material(`Leagues print ${art}`,()=>{
    const map=canvasMap(1024,640,c=>{
      const rng=random(203+art.length)
      function outline(color:string,points:number[][],fill=true) {
        c.beginPath()
        c.moveTo(...points[0] as [number,number])
        for(const [x,y] of points.slice(1)) c.lineTo(x,y)
        if(fill) {c.fillStyle=color;c.fill()}
        else {c.strokeStyle=color;c.stroke()}
      }
      function dot(x:number,y:number,r:number,color:string) {
        c.fillStyle=color
        c.beginPath();c.arc(x,y,r,0,tau);c.fill()
      }
      c.fillStyle='#ebd9ac'
      c.fillRect(0,0,1024,640)
      if(art==='chart') {
        c.fillStyle='#aec7bd';c.fillRect(13,13,998,614)
        c.fillStyle='#e9d5a0';c.lineWidth=2.6
        const lands=[
          [[35,94],[210,51],[350,92],[269,159],[231,243],[210,200],[183,252],[231,306],[139,229],[110,119]],
          [[207,287],[266,301],[357,351],[267,478],[243,558],[214,412],[184,356]],
          [[438,260],[484,218],[578,244],[612,304],[645,293],[579,394],[545,472],[509,455],[494,346],[438,325]],
          [[447,200],[483,153],[516,81],[574,143],[787,54],[978,92],[929,162],[847,184],[864,245],[783,255],
            [771,308],[736,243],[666,307],[617,219],[556,208],[504,233],[497,183]],
          [[832,399],[899,366],[928,407],[936,467],[891,481],[879,446],[829,460]],
          [[302,74],[425,68],[376,165],[332,133]],
        ]
        for (const points of lands) {
          outline('#dbc692',points)
          outline('#715935',[...points,points[0]],false)
        }
        c.lineWidth=1
        for(let i=1;i<20;i++) {
          outline('#315f617d',[[i*51,14],[i*51,624]],false)
          outline('#315f617d',[[14,i*52],[1008,i*52]],false)
        }
        c.lineWidth=3.6
        const cruise=[[281,161],[318,294],[230,534],[138,312],[76,159],[18,213]]
        const sequel=[[1004,213],[964,332],[769,293],[692,307],[614,295],[594,245],[478,218],[367,308],
          [412,542],[356,601],[294,503],[369,339],[269,242],[432,156],[507,92]]
        for(const course of [cruise,sequel]){
          outline('#99372e',course,false)
          for(const [x,y] of course) dot(x,y,5,'#68241a')
        }
        c.fillStyle='#42271e';c.font='italic 34px Georgia'
        c.fillText('Planisphère',42,585)
        for(let i=0;i<16;i++) {
          const a=tau*i/16, r=i%2?31:54
          outline(i%2?'#985737':'#1d3c3f',[[737,488],[742+r*sin(a),493+r*cos(a)],[747,498]])
        }
      } else if(art==='family') {
        const g=c.createRadialGradient(510,321,50,523,326,568)
        g.addColorStop(0,'#ce9b59');g.addColorStop(1,'#2b1a1e')
        c.fillStyle=g;c.fillRect(0,0,1024,640)
        for(const [x,y,r] of [[520,209,92],[335,382,63],[691,375,69]]) {
          dot(x-15,y-11,r*1.12,'#2f201d')
          dot(x+5,y+7,r*.91,'#c88956')
          dot(x-17,y-42,r*.71,'#362425')
          outline('#cf9059',[[x+36,y-46],[x+r*1.13,y+14],[x+45,y+24]])
          outline('#2f2730',[[x-2*r,666],[x-1.5*r,y+r*1.54],[x-19,y+r*.61],[x+r*1.13,y+r*1.46],[x+1.6*r,666]])
          outline('#d4b782',[[x-r,y+r*.98],[x+12,y+r*1.68],[x+r*.64,y+r*.96],[x+7,y+r*1.22]])
          dot(x+.62*r,y+6,6,'#4e311f')
        }
      } else if(art==='paper') {
        c.fillStyle='#382918';c.textAlign='center';c.font='bold 67px Georgia'
        c.fillText('NEW YORK HERALD',512,96)
        c.fillRect(44,113,926,5)
        c.font='bold 47px Georgia';c.fillText('THE MYSTERY AT SEA',512,184)
        for(let j=0;j<5;j++)for(let i=0;i<39;i++) c.fillRect(45+j*188,215+i*9,101+71*rng(),2+rng()*2)
      } else {
        const snow=art==='snow', early=art==='dawn'
        const sky=c.createLinearGradient(0,0,0,610)
        sky.addColorStop(0,snow?'#445273':early?'#456887':'#563f56')
        sky.addColorStop(.54,snow?'#f8dfca':early?'#ffc376':'#dd7342')
        sky.addColorStop(.55,'#597b82');sky.addColorStop(1,'#152d40')
        c.fillStyle=sky;c.fillRect(0,0,1024,640)
        dot(317,266,64,'#ffe3a2')
        for(let j=0;j<4;j++) outline(snow?'#dfe6ecb5':'#17333792',
          [[0,328],...sequence(62,i=>[i*17,315-(80+65*rng())*Math.max(0,sin(i*.085+j*3.4)+.34)]),[1024,342]])
        for(let j=0;j<960;j++){
          c.fillStyle=j%3?'#e6d6b548':'#1d2c3372'
          c.fillRect(rng()*1024,343+rng()*289,17+105*rng(),1+rng()*3)
        }
        outline('#15161c',[[488,421],[808,401],[753,467],[534,475]])
        for(const x of [595,686]){
          c.fillStyle='#32212a';c.fillRect(x,108,6,327)
          for(let i=0;i<3;i++) outline('#ffcda3e8',[[x-35,116+i*85],[x+42,116+i*85],[x+62,191+i*85],[x-45,186+i*85]])
        }
      }
      for(let i=0;i<2000;i++){
        c.fillStyle=i%2?'#fce19820':'#34200f19';c.fillRect(1024*rng(),640*rng(),2+18*rng(),rng()*5)
      }
    })
    map.name='Saloon plate · '+art
    return new MeshStandardMaterial({map,roughness:.69})
  })
}

export function picture(s: Stage, art: Plate, x: number, y: number, z: number, yaw=0, w=1.429) {
  const h=w*.625
  const g=fixture(s,form(`Gilt surround · ${art} ${w}`,m=>{
    m.block(sable,zero,[w+.169,h+.169,.06],.012)
    moulding(m,brass,[0,0,.03],w,h,.074,true)
    moulding(m,gilt,[0,0,.033],w-.015,h-.015,.016)
    for(const k of signs) for(const j of signs) rosette(m,[k*(w+.07)/2,j*(h+.07)/2,.091],.054)
    shell(m,[0,h*.5+.039,.067],.181,gilt)
    garland(m,[0,-h*.5-.054,.07],w*.71,brass)
  }),x,y,z,yaw)
  plane(g,plate(art),w,h,0,0,.041)
}

export function specimen(n: number) {
  return form('Copper-riveted specimen case '+n,m=>{
    m.block(rosewood,[0,.44,0],[1.396,.729,.63],.038,.061)
    for(const k of signs) {
      for(const j of signs) {
        m.disc(bronze,[k*.621,.071,j*.239],.061,.142)
        m.turn(brass,[k*.657,.792,.268*j],[[0,.044],[.071,.033],[.353,.021],[.41,.039]],18)
        m.bead(gilt,[k*.657,1.221,.268*j],.028)
      }
      m.block(sable,[.333*k,.424,.313],[.603,.486,.059],.008)
      moulding(m,brass,[.333*k,.424,.344],.476,.375,.025,true)
      stud(m,gilt,[.333*k,.421,.361],.036)
    }
    m.block(paint('damask',n%2?0x223647:0x634030),[0,.807,0],[1.374,.024,.576],.006)
    m.block(pane,[0,1.001,0],[1.319,.386,.524],.012)
    m.outline(gilt,[0,1.199,0],oval(1.357,.569,.042),.013,9)
    for(let i=0;i<14;i++) stud(m,copper,[-.598+i*.092,.793,.309],.008)
    if(n===0) {
      clam(m,[-.27,.833,0],.204,.874,true)
      spiral(m,[.317,.944,0],.142,true)
    } else if(n===1) {
      for(let j=0;j<3;j++) radial(33,a=>m.bead(j===1?gilt:ivory,[j*.425-.425+.173*sin(a),
        .844,.172*cos(a)],.013+(1+cos(a))*.005,13,8))
    } else {
      for(let i=-2;i<=2;i++) shell(m,[i*.221,.844,-.092+i*.026],.152,i%2?copper:ivory)
      m.at([0,.845,.101],[-half,0,0],()=>rosette(m,zero,.107))
    }
  })
}

export function dials() {
  return form('Manometer, thermometers and ship’s clock',m=>{
    m.block(sable,zero,[2.231,1.301,.137],.024,.094)
    moulding(m,copper,[0,0,.069],2.13,1.197,.041)
    gauge(m,[0,.053,.197],.464,1.2,1)
    for(const k of signs) {
      for(const j of signs) gauge(m,[.729*k,.31*j,.133],.241,k+j*.57,k>0?2:0)
      m.block(brass,[1.019*k,0,.081],[.046,.94,.044],.011)
      m.disc(pane,[1.018*k,0,.122],.023,.914)
      m.disc(paint('lacquer',0x842332),[1.018*k,-.134,.121],.013,.61)
      for(let i=0;i<17;i++) m.block(ivory,[1.018*k,.419-i*.05,.149],[.031,.004,.003])
    }
  })
}

export function machine(s: Stage, x: number, z: number, hot=false) {
  fixture(s,form('Copper still and pipes '+hot,m=>{
    m.block(iron,[0,.113,0],[2.62,.221,1.142],.023)
    for (const k of signs) {
      m.at([k*.866,.192,0],zero,()=>{
        m.turn(copper,zero,[[0,.41],[.281,.419],[.371,.372],[1.636,.372],[1.751,.341],
          [1.823,.297],[1.901,.186],[1.933,.061]],38)
        for(const y of [.142,.42,1.121,1.627]) {
          m.disc(iron,[0,y,0],y<.3?.442:.393,.066,42)
          radial(22,a=>m.bead(brass,[.397*sin(a),y,.397*cos(a)],.014))
        }
        gauge(m,[0,1.384,.411],.181,k*.67)
        m.at([0,.764,.453],zero,()=>wheel(m,.192,false))
        m.tube(steel,[[0,1.889,0],[0,2.224,0],[-.431*k,2.342,0],[-.773*k,2.265,0],[-.832*k,1.793,0]],
          .063,14,28)
      })
    }
    if(hot) {
      m.turn(silver,[0,.195,0],[[0,.34],[.042,.36],[1.101,.313],[1.769,.096],[1.777,.086]],36)
      m.tube(brass,sequence(351,i=>[.362*sin(i*.164),.328+.0031*i,.362*cos(i*.164)]),.021,11)
    } else {
      for(const x of [-.22,.22]) m.block(bronze,[x,.471,.143],[.087,.712,.166],.021)
      m.disc(iron,[0,1.474,0],.147,1.049)
      m.rod(bronze,[0,.888,.016],[0,.888,.442],.11)
    }
  }),x,0,z,0,2.66,1.481)
  if(!hot){
    const fly=group(s.live,x,.888,z+.429)
    fly.add(form('Drive wheel',m=>wheel(m,.566,false)))
    fly.name=`Coupling · ${x}`
    action(s,p=>fly.rotation.z=2.13*p)
  }
}

export function rack(m: Workshop) {
  m.block(walnut,[0,1.314,-.33],[2.38,2.608,.095],.025)
  for(const y of [.082,.973,1.986,2.51]) m.block(sable,[0,y,0],[2.379,.087,.74],.016)
  for(const k of signs) {
    m.block(iron,[1.118*k,1.311,0],[.094,2.611,.722],.012)
    for(const j of [0,1]) {
      const x=k*(.283+j*.481)
      m.at([x,1.213,0],zero,()=>helmet(m))
      m.turn(ink,[x,.128,0],[[0,.161],[.093,.151],[.153,.118],[.561,.132],[.625,.16]],20)
      m.bead(iron,[x,.188,.123],[.155,.069,.191],20,9)
      m.hoop(copper,[x,.72,0],.164,.011)
      m.bead(steel,[x,2.236,0],[.19,.17,.214],16,8)
    }
  }
}

export function sideboard(m: Workshop) {
  m.block(rosewood,[0,.478,0],[2.54,.811,.512],.017)
  for(const k of signs) {
    m.block(walnut,[k*1.234,1.333,0],[.091,2.651,.55],.012)
    m.at([k*.617,0,0],zero,()=>{
      moulding(m,sable,[0,.441,.263],.92,.457,.06)
      shell(m,[0,.354,.283],.228)
    })
  }
  m.block(sable,[0,1.664,-.249],[2.402,1.62,.051])
  for(const y of [.871,1.476,2.026,2.526]) {
    m.block(walnut,[0,y,0],[2.574,.06,.539],.01)
    m.block(brass,[0,y,.271],[2.55,.009,.008])
  }
  for(let i=-4;i<=4;i++) {
    const x=i*.249
    m.turn(i%2?ivory:green,[x,.904,0],[[0,.086],[.016,.096],[.027,.072],[.133,.117],[.223,.107],
      [.309,.048],[.345,.042],[.364,.061],[.387,.052]],23)
    m.hoop(gilt,[x,1.235,0],.046,.006)
    ring(m,brass,[x,1.226,.047],.023,.004)
    for(const h of [1.512,2.059]){
      m.turn(h>2?pane:silver,[x,h,0],[[0,.072],[.012,.071],[.037,.014],[.147,.014],[.177,.071],
        [.264,.086],[.267,.08],[.186,.053],[.175,0]],21)
      m.hoop(gilt,[x,h+.263,0],.08,.005)
    }
  }
}

export function surgery(m: Workshop) {
  m.block(ivory,[0,.76,0],[1.32,.061,.651],.012)
  for(const x of signs)for(const z of signs) m.disc(steel,[x*.57,.372,z*.268],.026,.744)
  m.at([-.338,.793,0],[0,.14,0],()=>book(m,ink,true))
  for(let i=0;i<6;i++) {
    const x=.124+.181*(i%3), z=i>2?.081:-.144
    m.turn(i%2?green:bronze,[x,.798,z],[[0,.051],[.017,.064],[.156,.065],[.179,.031],[.201,.026]],21)
    m.disc(oak,[x,1.013,z],.027,.044)
    m.block(ivory,[x,.879,z+.064],[.083,.057,.004])
    for(let j=-1;j<=1;j++) m.block(ink,[x,.879+.009*j,z+.067],[.044,.003,.002])
  }
}

export function stairs() {
  return form('Cage of the central stair',m=>{
    for(const k of signs) {
      m.rod(iron,[k*.496,0,.877],[k*.496,3.554,-.786],.055)
      m.rod(brass,[k*.523,.984,.877],[k*.523,3.519,-.287],.04)
      for(let i=0;i<8;i++) {
        m.rod(iron,[k*.518,.312*i,.877-i*.143],[k*.518,.312*i+.965,.877-i*.143],.021)
        m.bead(gilt,[k*.518,.312*i+.965,.877-i*.143],.044)
      }
    }
    for(let i=0;i<15;i++){
      m.block(i%2?steel:iron,[0,.22+i*.221,.771-i*.103],[1.026,.051,.227],.006)
      m.block(copper,[0,.233+i*.221,.893-i*.103],[1.013,.029,.019])
    }
    m.disc(iron,[0,3.478,-.472],.751,.09)
    m.hoop(silver,[0,3.429,-.472],.68,.026,49)
  })
}

export function camera() {
  return form('Wet plate camera',m=>{
    radial(3,a=>m.rod(rosewood,[.44*sin(a),0,.44*cos(a)],[0,1.296,0],.028,.058))
    m.block(brass,[0,1.281,0],[.55,.03,.641],.007)
    for(let i=0;i<11;i++)m.block(i%2?ink:ebony,[0,1.482,-.176+i*.033],[.381,.36,.044],.009)
    for(const k of signs)m.block(oak,[0,1.481,k*.21],[.474,.391,.05],.011)
    m.at([0,1.488,-.233],front,()=>m.turn(brass,zero,[[-.254,.101],[-.226,.104],[-.193,.073],[0,.094]]))
    stud(m,ebony,[0,1.487,-.492],.09)
    for(const k of signs) m.block(satinwood,[k*.199,1.449,.244],[.013,.289,.031],.004)
  })
}
