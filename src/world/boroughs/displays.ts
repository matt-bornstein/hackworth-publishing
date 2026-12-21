import * as T from 'three'
import { paint, tone, type Paint } from '../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../furniture/workshop'
import { half, PI, random } from '../workshop'
import { boater, gladstone, parasol, teacup } from './belongings'
import { coffeeUrn, paperbacks, seltzer } from './counters'
import { black, brass, Detail, glass, matte, nickel, plates } from './detail'

const { sin, cos } = Math
const silk=paint('batiste',0xe8d2a1), garnet=paint('lacquer',0x84162f)
const rose=paint('batiste',0xc56c6e), jade=paint('lacquer',0x22877a)
const ebony=paint('lacquer',0x241c1e), ivory=paint('lacquer',0xffedca)
const walnut=paint('veneer',0x743625)

function bust(m: Detail,p: Paint) {
  m.turn(p,[0,0,0],[
    [0,.136],[.04,.159],[.14,.183],[.29,.246],[.376,.292],
    [.408,.283],[.479,.143],[.534,.109],[.621,.107],[.647,.092],
  ],32,.61)
  m.disc(brass,[0,.008,0],.163,.025,24)
  for (const row of [0,1]) {
    const pt=(t:number):P => [.22*cos(t),.436-(.152+row*.046)*sin(t),.063+.094*sin(t)+.009*row]
    m.tube(brass,sequence(20,i=>pt(PI*i/19)),.006,5)
    for (let i=0;i<29;i++) m.bead(row ? ivory : brass,pt(PI*i/28),.014,7,4)
  }
  m.at([0,.197,.174],[half,0,0],()=>{
    m.disc(brass,[0,0,0],.052,.022,17)
    m.turn(jade,[0,.012,0],[[0,.042],[.023,.036],[.038,.012]],7,1.2)
    for (let i=0;i<11;i++) m.bead(nickel,[.047*sin(i*tau/11),.014,.047*cos(i*tau/11)],.008,5,3)
  })
}

function watches(m: Detail) {
  for (let i=0;i<3;i++) {
    const x=(i-1)*.69, y=i===1 ? .62 : .403
    m.block(ebony,[x,y/2,0],[.522,y,.417],.009)
    m.block(brass,[x,y-.02,0],[.53,.024,.421])
    m.at([x,y+.243,0],[0,-.17*x,0],()=>{
      m.at([0,0,0],[half,0,0],()=>{
        m.disc(ebony,[0,0,0],.233,.166,22)
        m.turn(brass,[0,.08,0],[[0,.234],[.024,.227],[.032,.204]],28)
      })
      m.dial(plates.clock,[0,0,.115],.205)
      m.rod(black,[0,0,.12],[.104,.065,.12],.009,.004)
      m.rod(black,[0,0,.121],[-.088,.097,.121],.008,.004)
      m.bead(brass,[0,.253,0],.033)
      for (const k of signs) {
        m.rod(brass,[k*.136,-.25,0],[k*.11,-.159,0],.036,.019)
        m.bead(brass,[k*.123,-.222,0],.036)
      }
    })
  }
}

function jewels(m: Detail,d: number) {
  // Stepped onyx fan, with brass inlay and an articulated pendant swinging
  // in each of the two flanking arches behind the velvet forms.
  for (let i=-8;i<=8;i++) {
    const x=i*.14,h=1.889-.058*Math.abs(i)
    m.block(ebony,[x,h/2,-.483],[.136,h,.071],.009)
    m.block(brass,[x,h-.024,-.444],[.111,.012,.013])
    m.beam(brass,[x,.317,-.439],[x,h-.088,-.439],.009)
  }
  for (const k of signs) {
    const x=.772*k
    m.tube(brass,sequence(24,i=>[x+.334*cos(i*PI/23),1.129+.518*sin(i*PI/23),-.171]),.021,8)
    for(const j of signs) m.rod(brass,[x+j*.333,.073,-.171],[x+j*.333,1.131,-.171],.019)
    for(const j of signs) {
      const u=x+j*.098
      m.rod(nickel,[u,1.624,-.168],[u,1.315,-.168],.006)
      m.at([u,1.311,-.168],[half,0,0],()=>m.hoop(brass,[0,0,0],.067,.012,16))
      m.turn(d>0 ? ivory : jade,[u,1.184,-.16],[[0,.009],[.04,.032],[.091,.011]],9)
    }
    m.turn(brass,[k*1.214,0,.191],[[0,.084],[.029,.094],[.129,.035],[.539,.027],[.556,.091]],14)
    m.bead(garnet,[k*1.214,.624,.191],[.091,.072,.069],12,7)
    for(let i=0;i<3;i++) m.hoop(i===1 ? nickel : brass,[k*1.214,.603+.026*i,.191],.091,.008,16)
  }
  m.at([0,1.484,-.307],[half,0,0],()=>{
    for(let i=0;i<3;i++) m.hoop(brass,[0,0,0],.129+.037*i,.009,28)
  })
  for(let i=0;i<8;i++) {
    const a=i*PI/4
    m.bead(jade,[.156*sin(a),1.484+.156*cos(a),-.284],.029)
  }
  if (d>0) watches(m)
  else {
    for (let i=-1;i<=1;i++) {
      const h=i ? .27 : .435
      m.block(ebony,[i*.736,h/2,0],[.637,h,.485],.014)
      m.block(brass,[i*.736,h-.014,0],[.647,.017,.497])
      m.at([i*.736,h,0],[0,i*-.25,0],()=>bust(m,i ? silk : ebony))
    }
  }
  for (let i=-2;i<=2;i++) {
    const x=i*.436
    m.block(garnet,[x,.083,.335],[.309,.142,.151],.009)
    m.at([x,.213,.335],[half,0,0],()=>{
      m.hoop(brass,[0,0,0],.059,.009,18)
      m.bead(i%2 ? jade : nickel,[0,.008,-.063],[.018,.017,.029])
    })
  }
}

function cloche(m: Detail, x: number, y: number, color: Paint, large: boolean) {
  m.turn(brass,[x,0,0],[[0,.14],[.029,.141],[.071,.048],[.088,.018],[y,.018]],12)
  const r=large ? .263 : .187
  m.at([x,y,0],[.118,.158,x*.128],()=>{
    m.turn(color,[0,0,0],[
      [-.03,r],[0,r],[.019,.164],[.07,.154],[.158,.15],[.209,.134],[.249,.097],[.265,.025],
    ],22,.89)
    m.disc(tone(color,.43),[0,.065,0],.163,.068,22)
    m.hoop(brass,[0,.034,0],.162,.005,19,4)
    if (large) {
      m.tube(silk,[[.076,.112,.128],[.185,.225,.115],[.227,.401,.168],[.303,.436,.164]],[.021,.041,.022,.003],6,12)
      for (let j=0;j<6;j++) m.bead(rose,[.1+.037*cos(j),.071+.035*sin(j),.149],[.028,.029,.022],7)
    }
  })
}

function outfit(m: Detail,p: Paint,tailor:boolean) {
  const profile = [[.19,.318],[.269,.317],[.634,.248],[.78,.215],[.946,.168],[1.063,.199],[1.167,.226],
    [1.216,.267],[1.277,.261],[1.35,.119],[1.36,.078]]
  m.turn(walnut,[0,0,0],[[0,.18],[.056,.089],[.087,.033],[1.43,.033],[1.46,.081],[1.515,.059]],14)
  m.patch(p,48,profile.length-1,(u,_v,_i,j)=>{
    const [y,w]=profile[j]
    const tuck=sin(tau*u*12)
    const radius=w+(j<4 ? .016 : .004)*tuck
    return [radius*sin(u*tau),y,radius*cos(u*tau)*.65,.89+.11*tuck,2*u,y]
  },true)
  if (tailor) {
    for (const k of signs) {
      m.tube(p,[[.21*k,1.238,0],[.285*k,.997,0],[.27*k,.733,.105]],[.083,.067,.051],10,7)
      m.beam(silk,[.105*k,1.324,.08],[0,1.049,.132],.041,.032)
    }
    for (let i=0;i<4;i++) m.bead(brass,[0,.714+i*.088,.148],.014)
  } else {
    m.turn(brass,[0,0,0],[[.784,.229],[.83,.213]],20,.664)
    for (let i=0;i<18;i++) m.bead(ivory,[.117*cos(i*PI/17),1.319-.116*sin(i*PI/17),.153],.012,6,3)
  }
}

function apothecary(m: Detail) {
  const palette=[paint('lacquer',0xa96425),jade,paint('lacquer',0x424d8a),garnet,ivory]
  const rand=random(22)
  for (let j=0;j<3;j++) {
    m.block(walnut,[0,.04+j*.396,-.096],[2.25,.069,.423])
    m.block(brass,[0,.059+j*.396,.114],[2.248,.022,.023])
    for (let i=-4;i<=4;i++) {
      if (j===2 && Math.abs(i)<=1) continue
      const x=i*.23, h=.187+rand()*.136
      m.at([x,.076+j*.396,-.043],[0,.1*cos(i),0],()=>{
        m.turn(palette[(i+j*3+5)%5],[0,0,0],[[0,.069],[.033,.072],[h*.7,.072],[h*.82,.03],[h,.028]],10)
        m.disc(brass,[0,h,0],.034,.043,10)
        m.disc(silk,[0,h*.39,0],.073,h*.309,10)
      })
    }
  }
  m.turn(jade,[0,.866,0],[[0,.108],[.104,.181],[.176,.188],[.344,.069],[.419,.041]],16)
  m.bead(brass,[0,1.33,0],.062)
}

function bakery(m: Detail) {
  for (let i=-1;i<=1;i++) {
    m.at([i*.68,0,0],[0,0,0],()=>{
      m.turn(brass,[0,0,0],[[0,.124],[.021,.127],[.054,.034],[.493,.02]],12)
      for (const [h,r] of [[.209,.24],[.481,.19]]) {
        m.disc(ivory,[0,h,0],r,.024,16)
        m.disc(garnet,[0,h+.067,0],r*.86,.096,16)
        m.disc(silk,[0,h+.122,0],r*.87,.029,16)
        for (let j=0;j<8;j++) m.bead(garnet,[.67*r*sin(j*PI/4),h+.144,.67*r*cos(j*PI/4)],.029,6,3)
      }
      m.turn(glass,[0,.491,0],[[0,.196],[.19,.196],[.25,.154],[.295,.055],[.304,0]],16,1,false)
      m.bead(brass,[0,.812,0],.032)
    })
  }
}

function music(m: Detail,d:number) {
  m.block(walnut,[0,.201,0],[.729,.402,.606],.021)
  m.block(brass,[0,.377,0],[.756,.023,.616])
  m.disc(ebony,[0,.428,0],.267,.034)
  m.disc(garnet,[0,.447,0],.071,.012)
  m.tube(brass,[[-.298*d,.398,0],[-.392*d,.637,-.196],[-.199*d,.763,-.127],[0,.769,0]],.051,9,14)
  m.at([-.102*d,.769,-.071],[.717,.521*d,0],()=>{
    m.patch(brass,60,12,(u,v)=>{
      const r=.04+(.337+.027*cos(u*tau*10))*v**2
      return [r*sin(u*tau),.452*v,r*cos(u*tau),.83+.16*cos(u*tau*10)]
    },true,true)
    m.hoop(brass,[0,.451,0],.377,.012,30)
  })
  for (const k of signs) {
    m.disc(ebony,[k*.79,.063,0],.212,.126,16)
    m.disc(garnet,[k*.79,.129,0],.074,.01,12)
    m.at([k*.892,.474,-.114],[half,-.148*k,0],()=>{
      m.disc(black,[0,0,0],.266,.023,32)
      m.disc(k>0 ? jade : garnet,[0,.014,0],.104,.013,22)
      m.disc(brass,[0,.022,0],.014,.009,12)
      for(let j=0;j<6;j++) m.hoop(matte(0x38302d),[0,.012,0],.126+j*.024,.003,29,4)
    })
    m.block(walnut,[k*.895,.173,-.143],[.237,.119,.103],.011)
    m.print(k===1 ? plates.hour : plates.follies,[k*.936,1.264,-.45],.544,.804)
  }
}

export function goods(m: Detail,kind: number,side: number) {
  if (kind===0) jewels(m,side)
  if (kind===2 || kind===6) {
    const tailoring=kind===6
    if (side<0) {
      for (let j=0;j<3;j++) cloche(m,(j-1)*.715,j===1 ? .826 : .487,[rose,silk,ebony][j],j===1)
      for (const d of signs) {
        m.at([.816*d,.018,.313],[0,-.174*d,0],()=>gladstone(m,tailoring ? 0x773f25 : 0x6f2030))
        m.disc(d===1 ? silk : rose,[.719*d,1.327,-.315],.248,.277,22)
        m.disc(ebony,[.719*d,1.466,-.315],.257,.042,22)
      }
      m.block(walnut,[0,1.166,-.318],[2.266,.049,.536])
    } else {
      outfit(m,tailoring ? matte(0x33414d) : paint('batiste',0x8d3448),tailoring)
      cloche(m,-.821,.521,silk,!tailoring)
      cloche(m,.821,.782,tailoring ? ebony : rose,false)
      m.at([1.173,.01,.198],[.069,-.188,.171],()=>parasol(m,tailoring ? 0x322725 : 0xb4475a))
      m.at([-.721,.011,.322],[0,.254,0],()=>boater(m))
    }
  }
  if (kind===3) {
    apothecary(m)
    for (const k of signs) {
      const x=1.249*k
      m.block(walnut,[x,.441,.107],[.139,.866,.346])
      m.at([x,.875,.128],[0,k*.813,0],()=>seltzer(m, k>0 ? 0x8a4623 : 0x377668))
    }
    m.print(plates.rose,[side*.713,1.494,-.47],.516,.731)
  }
  if (kind===4) {
    bakery(m)
    m.block(walnut,[0,.906,-.333],[2.289,.037,.487])
    m.block(brass,[0,.906,-.088],[2.288,.032,.008])
    for(const k of signs) {
      m.at([k*.666,.926,-.373],[0,-k*.229,0],()=>coffeeUrn(m))
      m.block(brass,[k*1.043,.443,-.347],[.068,.911,.064])
      teacup(m,[k*.313,.008,.319])
    }
    m.print(plates.menu,[0,1.353,-.397],.455,.742)
  }
  if (kind===5) {
    for (const k of signs) m.at([k*.867,0,.188],[0,.06*k,0],()=>paperbacks(m,k>0 ? 4 : 6))
    for (let j=0;j<3;j++) {
      m.block(walnut,[0,j*.39+.056,-.109*j],[2.41,.124,.202])
      for (let i=-3;i<=3;i++) m.at([.318*i,.316+j*.39,-.09*j],[-.22,0,0],()=>{
        m.print([plates.paper,plates.tattle,plates.hour,plates.advert][(i+j+3)%4],[0,0,0],.301,.417)
      })
    }
  }
  if (kind===7) music(m,side)
}

export function puppyBasket(parent:T.Object3D) {
  const m=new Detail()
  const reed=paint('veneer',0xb98242), leather=paint('veneer',0x58311b)
  m.at([.597,.782,-4.497],[0,.44,0],()=>{
    m.turn(leather,[0,0,0],[[-.172,.218],[.032,.302],[.047,.289],[-.159,.218]],32,.84,false)
    m.turn(rose,[0,0,0],[[-.148,.223],[-.028,.279]],24,.837)
    for (let i=0;i<42;i++) {
      const a=i*tau/42
      m.rod(reed,[.22*cos(a),-.171,.184*sin(a)],[.302*cos(a),.042,.255*sin(a)],.009)
    }
    for (let j=0;j<10;j++) {
      m.tube(j%2 ? reed : tone(reed,.77),sequence(84,i=>{
        const a=i*tau/84, r=.227+j*.0087+.008*cos(a*21+j*PI)
        return [r*cos(a),-.161+j*.022,r*.84*sin(a)]
      }),.012,5,0,true)
    }
    for (const k of signs)
      m.tube(leather,[[k*.291,.041,0],[k*.231,.181,-.147],[.211+.085*k,.581,-.372]],.014,7,11)
    // Leave the front place open for the jointed puppy bought by Myrtle.
    for (const [x,y,z,a] of [[-.117,.091,-.068,-.44],[.107,.103,-.113,.026]]) {
      m.at([x,y,z],[.04,a,-.08],()=>{
        const fur=matte(y>.13 ? 0x603724 : 0x352620), honey=matte(y>.13 ? 0xc2844e : 0x926643)
        m.bead(fur,[0,-.081,-.024],[.103,.118,.112],16,8)
        m.bead(honey,[0,.02,.016],[.087,.081,.079],20,12)
        m.bead(honey,[0,-.007,.079],[.056,.047,.059],16,8)
        m.bead(ebony,[0,.001,.133],[.026,.018,.018],12,6)
        m.tube(fur,[[-.024,-.024,.119],[0,-.031,.131],[.024,-.024,.119]],.003,5,6)
        for (const k of signs) {
          m.bead(black,[.039*k,.035,.081],.013,11,7)
          m.bead(ivory,[.039*k,.04,.091],.004,6,4)
          m.at([.074*k,.031,-.009],[.297,0,.29*k],()=>m.bead(fur,[0,0,0],[.034,.079,.049],15,8))
          m.bead(honey,[.073*k,-.098,.09],[.034,.028,.05],10,6)
        }
      })
    }
  })
  m.mount(parent,'basket and puppies')
}
