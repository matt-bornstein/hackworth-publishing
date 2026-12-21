import type * as T from 'three'
import { paint, tone, type Paint } from '../../furniture/finishes'
import { oval, sequence, signs, tau } from '../../furniture/workshop'
import { half, PI } from '../workshop'
import { black, brass, Detail, iron, nickel } from './detail'
import { bolt, hinge, panel, rosette, scroll, surround } from './relief'

const {sin,cos}=Math
const bronze=iron(0x453726), green=iron(0x263e36), gold=paint('metal',0xd19e4d)

export function theatreMetal(g:T.Object3D, m:Detail, lacquer:Paint) {
  // Repeated sunburst coffers return into the underside of the marquee.
  const cast=new Detail()
  for(let j=0;j<5;j++) {
    cast.at([0,2.642,2.333-.49*j],[half,0,0],()=>{
      if(j>0) {
        surround(cast,bronze,[0,0,0],.573,.391,.048)
        surround(cast,gold,[0,0,.008],.467,.297,.021,true)
      }
      for(let k=0;k<12;k++) {
        const a=k*PI/6
        cast.rod(gold,[.079*sin(a),.061*cos(a),.008],[.201*sin(a),.12*cos(a),.009],.008,.005,5)
      }
      cast.at([0,0,.009],[half,0,0],()=>cast.hoop(brass,[0,0,0],.079,.009,20))
    })
  }
  cast.mount(g,'theatre marquee soffit',{},sequence(11,i=>[(i-5)*.692,0,0]))
  surround(m,brass,[0,3.243,2.484],6.444,.541,.071)
  surround(m,gold,[0,4.126,.554],7.451,.919,.072)
  for (const y of [2.719,2.917,3.585]) m.block(brass,[0,y,2.48],[7.211,.039,.048],.011)
  for(const k of signs) {
    const x=k*2.873
    surround(m,bronze,[x,1.428,.207],1.288,2.082,.079)
    surround(m,gold,[x,1.428,.246],1.331,2.121,.019,true)
    for (const d of signs) {
      const u=1.414*k+d*.389
      surround(m,gold,[u,1.436,-.519],.609,1.913,.037)
      panel(m,lacquer,gold,[u,.314,-.552],.615,.216,.036)
      hinge(m,brass,[u+.331*d,.621,-.519],.125)
      hinge(m,brass,[u+.331*d,2.211,-.519],.125)
      m.tube(brass,[[u-.237*d,1.013,-.519],[u-.237*d,1.073,-.408],
        [u-.237*d,1.395,-.406],[u-.237*d,1.437,-.519]],.019,9,11)
    }
    rosette(m,gold,[3.578*k,3.237,2.55],.17,10)
    for (const y of [.129,2.582]) m.block(gold,[x,y,.253],[1.629,.079,.126],.017)
  }
  // The pressed faces follow the ticket cage, rather than a flat sign
  // clipping the curve. Only the outward-facing panels need the ornament.
  m.flutes(lacquer,[0,0,-.151],32,[[.179,.599,0],[.236,.604,.013],[.799,.604,.013],[.871,.599,0]])
  for (let j=-4;j<=4;j++) {
    m.at([0,0,-.151],[0,j*PI/9,0],()=>{
      m.block(bronze,[0,.524,.609],[.184,.604,.023],.009)
      surround(m,brass,[0,.524,.614],.144,.556,.022,true)
      rosette(m,gold,[0,.684,.633],.067,6)
      for(const k of signs) m.beam(gold,[k*.047,.527,.632],[0,.297,.632],.011)
      m.block(brass,[0,1.168,.629],[.049,.323,.032],.011)
    })
  }
  m.at([0,1.599,.467],[half,0,0],()=>{
    for(const r of [.122,.169]) m.hoop(gold,[0,0,0],r,.008,32)
  })
  for(let j=-4;j<=4;j++) {
    const x=.024*j, h=Math.sqrt(.0139-x*x)
    m.rod(bronze,[x,1.599-h,.467],[x,1.599+h,.467],.004)
  }
}

export function shadeBrackets(m:Detail) {
  for(const k of signs) {
    m.at([3.568*k,0,0],[0,half*k,0],()=>{
      m.beam(bronze,[-.16*k,2.518,0],[-1.387*k,2.832,0],.044,.044,.009)
      m.beam(bronze,[-.19*k,3.152,0],[-.782*k,2.658,0],.039,.044,.008)
      for(const [u,y] of [[.19,2.526],[.772,2.673],[1.368,2.833]]) {
        m.at([-k*u,y,0],[half,0,0],()=>m.disc(bronze,[0,0,0],.067,.059,16))
        bolt(m,brass,[-k*u,y,.03],.024)
      }
    })
  }
  for(let j=-10;j<=10;j++) {
    const x=.347*j
    m.tube(brass,sequence(10,i=>{
      const v=i/9
      return [x-.173,2.855+v*.453+.094*sin(PI*v),1.393-1.252*v]
    }),.009,5)
  }
}

export function standardBase(m:Detail) {
  m.flutes(green,[0,0,0],16,[[.229,.187,0],[.269,.198,.019],[.514,.198,.019],[.553,.179,0]])
  for(const y of [.206,.624,.77,.938,3.649]) {
    const r=y<.62 ? .197 : y<.74 ? .167 : y<.91 ? .148 : .103
    m.hoop(bronze,[0,y,0],r,.012,24)
  }
  for(let i=0;i<8;i++) {
    const a=tau*i/8
    m.at([0,0,0],[0,a,0],()=>{
      m.disc(black,[0,.064,.218],.024,.056,7)
      m.disc(bronze,[0,.101,.218],.017,.031,6)
      m.tube(green,[[0,.976,.094],[0,.879,.156],[0,.769,.152],[0,.71,.159]],.017,6,9)
    })
  }
  for(const d of signs) {
    scroll(m,bronze,[.583*d,3.661,0],.079,half,d)
    m.disc(bronze,[.831*d,3.319,0],.261,.029,20)
  }
}

export function hydrantHead(m:Detail,p:Paint) {
  m.flutes(p,[0,0,0],12,[[.123,.13,0],[.143,.139,.014],[.38,.139,.014],[.419,.131,0]])
  for(const y of [.063,.538,.713]) {
    const r=y<.1 ? .171 : .159
    m.hoop(tone(p,.74),[0,y,0],r,.019,22)
    for(let i=0;i<10;i++) {
      const a=tau*i/10
      m.disc(bronze,[r*cos(a),y+.009,r*sin(a)],.012,.044,6)
    }
  }
  for (const k of signs) for(let i=0;i<13;i++) {
    const t=i/12
    const x=k*(.223-.195*t),y=.573-.258*t-.107*sin(PI*t)
    m.at([x,y,.156*sin(half*t)],[half,0,-.604*k],()=>{
      m.at([0,0,0],[0,i%2 ? half : 0,0],()=>m.outline(nickel,[0,0,0],oval(.022,.047,.009,2),.004,5))
    })
  }
}

export function pillarBox(m:Detail) {
  surround(m,bronze,[0,.693,.247],.486,.453,.049)
  surround(m,brass,[0,.784,.271],.226,.142,.014,true)
  for (const k of signs) {
    hinge(m,black,[.264,.693+.138*k,.257],.083)
    bolt(m,bronze,[k*.094,.782,.269],.009,true)
    m.block(green,[k*.26,1.152,.213],[.076,.112,.113],.016)
  }
  m.at([0,1.149,.25],[.548,0,0],()=>m.block(green,[0,0,0],[.554,.038,.174],.011))
  for(let i=-2;i<=2;i++) m.block(black,[0,.779+.026*i,.267],[i%2 ? .153 : .098,.006,.006])
  for(let j=-3;j<=3;j++) m.block(black,[j*.071,.557,.248],[.039,.105,.021],.006)
}

export function cover(m:Detail,x:number) {
  // Cast tread, segmented rim and lifting sockets on an existing manhole.
  m.at([x,.012,.22],[0,.323,0],()=>{
    m.disc(iron(0x4f463a),[0,.004,0],.339,.008,48)
    m.hoop(bronze,[0,.011,0],.291,.009,40)
    for(let i=0;i<24;i++) {
      const a=tau*i/24
      m.at([0,0,0],[0,a,0],()=>{
        m.block(bronze,[0,.011,.316],[.057,.009,.031],.002)
        if(!(i%4)) m.disc(black,[0,.016,.317],.014,.009,8)
      })
    }
    for(let i=-4;i<=4;i++) for(let j=-4;j<=4;j++) {
      if(i*i+j*j>17) continue
      m.at([.058*i,.011,.058*j],[0,PI/4,0],()=>{
        m.block(bronze,[0,0,0],[.034,.012,.034],.005)
      })
    }
    for(const d of signs) m.block(black,[0,.019,d*.258],[.082,.011,.031],.005)
  })
}

export function kioskTrim(m:Detail) {
  panel(m,green,bronze,[0,.432,.381],2.053,.631,.049)
  for(let i=-5;i<=5;i++) {
    m.block(green,[i*.157,.426,.437],[.123,.389,.043],.014)
    m.block(gold,[i*.157,.438,.462],[.029,.256,.011],.004)
  }
  for (const k of signs) {
    m.flutes(green,[k*1.058,.863,.344],10,[[0,.059,0],[.097,.054,.008],[1.203,.047,.006],[1.327,.059,0]])
    for (const y of [.963,1.94,2.037]) m.hoop(brass,[k*1.058,y,.344],.054,.009,14)
    m.at([k*1.077,.498,0],[0,half*k,0],()=>panel(m,green,bronze,[0,0,.026],.62,.472,.042))
  }
  surround(m,gold,[0,2.187,.404],2.176,.273,.032,true)
  for(let j=-9;j<=9;j++) {
    const x=j*.128
    m.beam(bronze,[x,2.311,.594],[x*.624,2.627,.192],.023)
  }
}
