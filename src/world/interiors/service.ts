import { brass, bronze, ebony, gilt, ivory, paint, silver, tone } from '../../furniture/finishes'
import { front, oval, pi, radial, ring, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import { random } from '../workshop'
import { atlas, enamel, fabric, flat, papers, porcelain, print } from './studio'

const { sin, cos, sqrt } = Math
const crystal = paint('prism',0xd0e0d6)
const ice = paint('prism',0xe1f7f8)
const tea = enamel(0x8c3b12)
const honey = enamel(0xbe6b1e)
const glaze = enamel(0x284873)
const sage = flat(0x547544)

/** Glazed, flared porcelain with the blue transfer carried round the body. */
function transfer(m:Workshop,p:P,profile:[number,number][],n=24) {
  const [x,y,z]=p
  m.patch(papers,n,profile.length-1,(u,v,_i,j)=>{
    const [h,r]=profile[j],a=tau*u
    return [x+r*sin(a),y+h,z+r*cos(a),1,...atlas(print.china,u,v)]
  },true)
}

export function bottleGlass(m:Workshop,p:P,label:number,small=false) {
  const wine=label===print.champagne||label===print.sauterne
  const r=wine ? .043 : .039
  const glass=enamel(wine ? label===print.champagne ? 0x1b3626 : 0x747439 : label===print.ale ? 0x642812 : 0x893911)
  const n=small ? 10 : 24
  m.at(p,[0,0,0],()=>{
    m.turn(glass,[0,0,0],[[0,r*.88],[.006,r],[.018,r],[.167,r],[.188,r*.96],[.2,r*.82],[.217,.022],
      [.231,.015],[.285,.014],[.289,.017],[.301,.017],[.304,.012],[.296,.009,.26]],n)
    m.patch(papers,n,1,(u,v)=>{
      const a=(u-.5)*2.67
      return [sin(a)*(r+.0006),.055+v*.102,cos(a)*(r+.0006),1,...atlas(label,u,v)]
    })
    m.turn(wine ? gilt : bronze,[0,0,0],[[.258,.015],[.262,.016],[.278,.016],[.283,.015]],n)
    m.disc(wine ? gilt : brass,[0,.308,0],.017,.011,n)
    if (small) return
    for (const h of [.021,.178]) m.hoop(glass,[0,h,0],r,.0019,20)
    m.hoop(gilt,[0,.268,0],.016,.0017,18)
    m.at([0,.122,r+.001],front,()=>m.disc(brass,[0,0,0],.009,.001,12))
  })
}

export function tumblerGlass(m:Workshop,p:P,ale=false) {
  m.at(p,[0,0,0],()=>{
    const h=ale ? .156 : .105
    m.turn(crystal,[0,0,0],[[0,.036],[.007,.039],[.023,.038],[h-.006,.044],[h,.044],
      [h,.041],[.018,.036],[.014,.035]],14)
    m.turn(honey,[0,0,0],[[.014,.034],[h*.64,.038],[h*.67,.039]],24)
    m.hoop(silver,[0,h,0],.043,.0012,24,4)
    if(ale) {
      m.turn(ivory,[0,0,0],[[h*.66,.039],[h*.78,.04],[h*.804,.038]],20)
    } else {
      for(let i=0;i<3;i++) m.at([.019*cos(i*2),.068,.018*sin(i*2)],[i*.181,i,i*.107],
        ()=>m.block(ice,[0,0,0],[.025,.024,.028],.003))
    }
    radial(12,a=>{
      const x=.038*sin(a),z=.038*cos(a)
      m.rod(crystal,[x,.012,z],[x*1.05,.054,z],.0026,.001,5)
    })
  })
}

export function bucket(m:Workshop,center:P) {
  m.at(center,[0,0,0],()=>{
    m.turn(silver,[0,0,0],[[0,.089],[.009,.091],[.022,.084],[.196,.114],
      [.206,.119],[.212,.113],[.201,.108],[.127,.093]],26)
    for(const k of signs) {
      m.at([k*.108,.151,0],[0,0,-k*pi/2],()=>{
        m.disc(gilt,[0,0,0],.024,.011,16)
        m.bead(brass,[0,.015,0],.012)
      })
      m.at([k*.125,.121,0],[0,pi/2,0],()=>m.tube(brass,ring(.039,22)
        .map(([x,z])=>[x,z,0]),.004,6,0,true))
    }
    m.hoop(brass,[0,.206,0],.116,.005)
    const rng=random(57)
    for(let j=0;j<24;j++) {
      const a=j*2.4, r=.085*sqrt(j/24)
      m.at([r*sin(a),.204+.041*rng()-r*.353,r*cos(a)],[rng(),rng(),rng()],()=>{
        m.block(j%3 ? ice : flat(0xacc2bd),[0,0,0],[.041,.034,.043],.004)
      })
    }
    m.at([0,.106,.013],[.398,0,-.22],()=>{
      for(const k of signs) m.tube(silver,[[0,.186,0],[.014*k,.179,0],[.023*k,.023,0],[.018*k,.015,0]],.004)
    })
  })
}

export function lemon(m:Workshop,p:P,green=false) {
  const peel=flat(green ? 0x95a542 : 0xeeb146)
  m.at(p,[.43,p[0]*25,.8],()=>{
    m.turn(peel,[0,0,0],[[-.051,0],[-.044,.009],[-.033,.026],[-.019,.034],[0,.037],
      [.025,.031],[.04,.014],[.048,.009],[.051,0]],12)
    m.bead(sage,[0,.049,0],.006,6,3)
  })
}

export function citrus(m:Workshop,p:P) {
  m.at(p,[0,0,0],()=>{
    m.turn(silver,[0,0,0],[[0,.093],[.013,.098],[.023,.073],[.045,.053],[.052,.093],
      [.112,.168],[.122,.161],[.079,.092]],32)
    m.hoop(gilt,[0,.118,0],.166,.0044,32)
    for (let j=0;j<11;j++) {
      const r=.117*(j<7 ? 1 : j===10 ? 0 : .49),a=j*2.69
      lemon(m,[r*sin(a),.122+(j<7?0:.057)+.011*cos(j*3.8),r*cos(a)],j%4===0)
    }
  })
}

/** The waiter’s sterling salver, including the pierced loop handles. */
function tray(m:Workshop,w:number,d:number) {
  m.block(silver,[0,.006,0],[w,.012,d],.005,.093)
  m.outline(gilt,[0,.015,0],oval(w-.025,d-.025,.081),.004)
  m.outline(silver,[0,.009,0],oval(w,d,.088),.011)
  for(const k of signs) m.tube(silver,[[k*w/2,.016,-.081],[k*(w/2+.042),.041,-.058],
    [k*(w/2+.043),.04,.056],[k*w/2,.016,.082]],.008,7,13)
}

export function plate(m:Workshop,p:P,r:number,full=true) {
  const n=full ? 30 : 18
  m.turn(porcelain,p,[[0,.58*r],[.005,.61*r],[.008,.72*r],[.012,.87*r],[.021,r],
    [.027,r],[.024,.89*r],[.017,.71*r],[.014,.61*r]],n)
  m.hoop(gilt,[p[0],p[1]+.027,p[2]],r*.988,.0019,n,4)
  if(full) {
    m.hoop(glaze,[p[0],p[1]+.017,p[2]],r*.708,.0027,n,4)
    m.patch(papers,n,1,(u,v)=>{
      const a=tau*u,rad=r*(.974-.212*v)
      return [p[0]+sin(a)*rad,p[1]+.027-.007*v,p[2]+cos(a)*rad,1,...atlas(print.china,u,v)]
    },true)
  }
}

function spoon(m:Workshop, p:P) {
  m.tube(silver,[p,[p[0],p[1]-.005,p[2]+.053],[p[0],p[1]-.003,p[2]+.112]],[.004,.0028,.007],6)
  m.bead(silver,[p[0],p[1],p[2]-.013],[.013,.004,.022],9,4)
}

export function cup(m:Workshop,p:P,coffee=false) {
  m.at(p,[0,0,0],()=>{
    plate(m,[0,0,0],.085,false)
    transfer(m,[0,.014,0],[[0,.025],[.006,.029],[.017,.037],[.033,.045],[.059,.049],[.063,.051]])
    m.turn(porcelain,[0,.014,0],[[.063,.051],[.064,.046],[.047,.045],[.028,.037],[.011,.027]],18)
    m.disc(coffee ? enamel(0x372018) : tea,[0,.069,0],.045,.003,18)
    m.hoop(gilt,[0,.078,0],.05,.0016,22,5)
    m.tube(porcelain,[[.04,.032,0],[.059,.038,0],[.074,.061,0],[.071,.075,0],[.049,.07,0]],
      [.006,.004,.005,.005,.006],7,16)
    m.tube(gilt,[[.073,.05,0],[.078,.064,0],[.071,.08,0],[.049,.074,0]],.0019,4,10)
    spoon(m,[-.059,.028,-.054])
  })
}

function teapot(m:Workshop,p:P) {
  m.at(p,[0,0,0],()=>{
    m.turn(porcelain,[0,0,0],[[0,.064],[.012,.071],[.022,.063],[.037,.083]],30)
    transfer(m,[0,0,0],[[.031,.078],[.056,.097],[.093,.108],[.127,.105],[.153,.091],[.166,.073],[.186,.061]],36)
    m.turn(porcelain,[0,0,0],[[.182,.059],[.189,.063],[.193,.074],[.197,.075],[.205,.057],[.219,.024]],28)
    m.turn(gilt,[0,0,0],[[.217,.016],[.228,.012],[.234,.019],[.241,.016],[.246,0]],14)
    for(const [y,r] of [[.013,.067],[.172,.071],[.19,.071],[.215,.038]]) m.hoop(gilt,[0,y,0],r,.0024,26)
    m.tube(porcelain,[[-.081,.057,0],[-.122,.088,0],[-.144,.15,0],[-.179,.176,0]],
      [.037,.029,.012,.017],14,23)
    m.rod(gilt,[-.179,.176,0],[-.184,.179,0],.017,.019,14)
    m.rod(ebony,[-.184,.179,0],[-.185,.18,0],.014,.014,14)
    m.tube(glaze,[[.074,.045,0],[.111,.047,0],[.157,.11,0],[.164,.164,0],[.136,.184,0],[.082,.159,0]],
      [.012,.008,.009,.011,.014,.012],9,22)
    m.tube(gilt,[[.089,.038,0],[.119,.041,0],[.165,.105,0],[.171,.17,0],[.141,.195,0],[.084,.17,0]],.004,6,22)
  })
}

function lemonCake(m:Workshop,p:P,i:number) {
  const fondant=flat(0xffeabc)
  m.at(p,[0,2.42*i,0],()=>{
    m.turn(flat(i%2?0xc17736:0xd99b4c),[0,0,0],[[0,.031],[.006,.035],[.022,.034],
      [.029,.035],[.035,.029]],14)
    m.turn(fondant,[0,0,0],[[.029,.034],[.036,.032],[.039,.026]],14)
    m.hoop(ivory,[0,.016,0],.034,.0021,14,4)
    m.bead(honey,[.003,.04,-.005],[.013,.006,.011],8)
    m.tube(flat(0xe1ac31),[[-.01,.04,.011],[-.004,.048,.014],[.012,.045,.008]],.0027,4,8)
  })
}

/** Nick actually bought twelve lemon cakes. Seven on the bottom, five
 * on the top. The Plaza uses a smaller stand that fits its round tables. */
function cakes(m:Workshop,p:P,small=false) {
  m.at(p,[0,0,0],()=>{
    m.turn(silver,[0,0,0],[[0,.071],[.011,.076],[.016,.041],[.039,.017],[.058,.027],[.064,.04]],18)
    m.turn(gilt,[0,0,0],[[.061,.013],[.09,.009],[.191,.009],[.221,.019],[.232,.009],[.302,.008]],14)
    m.at([0,.319,0],front,()=>m.hoop(gilt,[0,0,0],.026,.005,18))
    for (let i=0;i<2;i++) {
      const y=.064+.146*i,n=small ? 3 : i ? 5 : 7
      const r=small ? .056 : i ? .078 : .093
      plate(m,[0,y,0],r+.058,!small)
      radial(n,(a,j)=>lemonCake(m,[r*sin(a),y+.017,r*cos(a)],i+j))
    }
  })
}

export function teaThings(m:Workshop,small:boolean) {
  if(small) {
    teapot(m,[-.107,0,-.055])
    cakes(m,[.135,0,.112],true)
    for(const k of signs) cup(m,[.255*k,0,-k*.188])
    return
  }
  tray(m,1.274,.608)
  const h=.014
  teapot(m,[.024,h,-.061])
  cakes(m,[-.426,h,-.039])
  for (const [x,z,a] of [[.279,.136,-.87],[-.086,.171,.53],[.43,-.134,.69]])
    m.at([x,h,z],[0,a,0],()=>cup(m,[0,0,0]))
  m.turn(silver,[.243,h,-.152],[[0,.045],[.006,.05],[.019,.038],[.056,.063],[.075,.068],[.071,.061],[.048,.048]],22)
  for (let j=0;j<11;j++) {
    const a=j*2.38,r=.046*Math.sqrt(j/11)
    m.at([.243+r*sin(a),.09-r*.38,-.152+r*cos(a)],[.27*j,j,0],()=>m.block(ivory,[0,0,0],[.022,.024,.021],.002))
  }
  lemon(m,[.497,.054,.129])
}

/** Worked silver, with four separate tines, bowl and a rolled-edge knife. */
function cutlery(m:Workshop,x:number,z:number) {
  m.at([x,.012,z],[0,0,0],()=>{
    m.tube(silver,[[0,.002,.102],[0,0,.068],[0,.006,-.036],[0,.008,-.054]],
      [.009,.006,.0037,.0061],7)
    if(x<0) {
      for(let i=0;i<4;i++) {
        const a=(i-1.5)*.006
        m.tube(silver,[[0,.006,-.041],[a,.005,-.061],[a,.011,-.093]],[.003,.002,.0008],5)
      }
    } else m.tube(silver,[[0,.007,-.032],[.001,.007,-.074],[.006,.008,-.101]],[.006,.008,.002],7)
    m.bead(silver,[0,.001,.094],[.011,.003,.015],7,3)
  })
}

export function setting(m:Workshop,meal:'greens'|'hash'|'supper') {
  plate(m,[0,0,0],.137)
  for (const k of signs) cutlery(m,.164*k,0)
  if(meal!=='hash') {
    spoon(m,[.202,.009,-.058])
    m.at([-.206,.009,-.007],[0,.052,0],()=>{
      m.block(fabric(0xf4e5c5),[0,0,0],[.051,.016,.183],.006)
      m.block(gilt,[0,.006,0],[.06,.021,.024],.006)
    })
  }
  if(meal==='hash') {
    const rng=random(39)
    for (let j=0;j<61;j++) {
      const a=j*2.399, r=.091*sqrt(j/61)
      m.at([r*sin(a),.039-.126*r,r*cos(a)],[rng(),a,rng()],()=>{
        m.block(flat([0xc18540,0x944329,0x9a562c,0xd7a565,0x6d793c][j%5]),[0,0,0],
          [.018+rng()*.008,.013,.023],.002)
      })
    }
    m.bead(flat(0xffebc8),[0,.056,0],[.064,.009,.053],14)
    m.bead(enamel(0xe9a217),[.008,.065,0],[.026,.014,.026],12,6)
    return
  }
  radial(11,(a,i)=>{
    const x=.071*sin(a), z=.043*cos(a)
    m.at([x,.023,z],[0,a,.18*cos(i)],()=>{
      m.patch(flat([0x809443,0x9aaf65,0x547033][i%3]),4,5,(u,v)=>[
        .069*(u-.5)*sin(pi*v)**.42,.012*sin(u*7)+.017*v+.004*sin(v*12),.05*(1-v),
        .81+.19*sin(pi*u)])
    })
    if(i%3===0) m.bead(enamel(0xbb3b24),[x,.039,z],[.017,.014,.017],7,4)
  })
  for (let i=0;i<3;i++) {
    m.at([-.029+i*.017,.043+i*.009,-.009+i*.011],[0,-.43,-.174],()=>{
      m.bead(flat(meal==='greens' ? 0xd8a85a : 0xb46047),[0,0,0],[.059,.008,.023],13)
    })
  }
}

/** Fried drumsticks have narrow bone ends, irregular ridged crust and a
 * warmer inner cut. The centre of this platter is shared by Tom and Daisy. */
export function chicken(m:Workshop) {
  plate(m,[0,0,0],.302)
  radial(6,(a,i)=>{
    m.at([0,.054+(i%2)*.022,0],[0,a,0],()=>{
      const crust=flat(i%2 ? 0xbb6327 : 0xc57830)
      m.patch(crust,22,15,(u,v)=>{
        const theta=tau*u
        const r=.058*sin(pi*v)**.45*(.82+.29*sin(tau*v))*(1+.054*sin(6*theta+14*v)+.06*sin(18*v+theta))
        return [sin(theta)*r,.83*cos(theta)*r,.057+.15*v, .77+.13*sin(8*theta+14*v)+.131*sin(29*v)]
      },true,true)
      m.rod(ivory,[0,0,.177],[0,.007,.238],.016,.012)
      for(const k of signs) m.bead(ivory,[k*.009,.007,.236],[.011,.013,.013])
      for(let j=0;j<9;j++) m.bead(tone(crust,1+j*.023),[.036*sin(j*2.7),.041,.089+j*.009],[.009,.008,.014],7,3)
    })
  })
  for(let i=0;i<3;i++) m.bead(flat(0x6d8a37),[.022*sin(i*2),.104,.022*cos(i*2)],[.05,.013,.035])
}

export function ashtray(m:Workshop,p:P,spent=true) {
  m.at(p,[0,0,0],()=>{
    m.turn(crystal,[0,0,0],[[0,.066],[.021,.078],[.033,.073],[.027,.054],[.008,.046]],16)
    m.hoop(brass,[0,.028,0],.069,.0025,16)
    if(!spent) return
    for(let j=0;j<3;j++) {
      const x=-.024+j*.024,z=j%2 ? .023 : -.017
      m.rod(ivory,[x,.014,z],[x+.017,.014,z-.019],.004)
    }
    m.rod(ivory,[.021,.018,0],[.097,.05,-.006],.0044)
    m.rod(ebony,[.014,.015,0],[.021,.018,0],.0044)
    m.block(flat(0x8e231c),[-.089,.006,.062],[.051,.013,.041],.001)
    m.block(ivory,[-.089,.013,.062],[.046,.002,.026])
  })
}

export function shaker(m:Workshop,p:P) {
  m.turn(silver,p,[[0,.034],[.011,.039],[.149,.054],[.159,.052],[.17,.056],[.188,.053],
    [.21,.038],[.217,.023],[.22,.026],[.246,.024],[.248,.02]],20)
  for(const [h,r] of [[.014,.039],[.163,.054],[.224,.026]]) m.hoop(gilt,[p[0],p[1]+h,p[2]],r,.0026,20,4)
}
