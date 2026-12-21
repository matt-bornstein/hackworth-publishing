import type { Group } from 'three'
import { brass, bronze, gilt, paint, type Paint } from '../../../furniture/finishes'
import { rosette } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { carve, claret, ground, iron, origin, petrol, scan, vellum, type Palace } from './shop'
import type { Opening } from './stone'

const { sin, cos, ceil, exp } = Math
const glass = paint('glass',0xb7d1c9), putty=paint('satin',0xf6d59e)
const hem = paint('batiste',0xdca252)
type Light = Required<Opening>

/** Drawn glass: the crown, its thickened centre, bubbles and a lead
 * came. The low grazing reflections change across each individual pane. */
function rondel(m: Workshop) {
  m.at(origin,front,()=>{
    m.turn(glass,origin,[[-.006,.094],[-.003,.081],[0,.066],[.003,.029],[.007,.014],
      [.008,.008],[.007,0]],24,1,false)
    m.hoop(iron,[0,-.003,0],.096,.004,24,5)
    m.hoop(glass,[0,.006,0],.011,.002,16)
    for (const [x,z,r] of [[.034,.011,.0023],[.053,-.041,.003],[-.011,.04,.0017]])
      m.bead(glass,[x,.002,z],[r,.001,r*.78],6,3)
  })
}

function window(p: Palace, g: Group, { r,sill,rise,spring }: Light, open: boolean) {
  const height=spring-sill, blind=scan('timber',0xe5c096,.96,.075)
  carve(g,m=>{
    m.block(ground(),[0,sill-.041,.016],[2*r+.518,.089,.58],.014)
    m.block(ground(0xc2b19c),[0,sill-.121,.016],[2*r+.384,.078,.467],.011)
    m.block(brass,[0,sill-.054,.305],[2*r+.487,.014,.012],.004)
    for (const k of signs) {
      m.block(ground(),[k*.69*r,sill-.218,.195],[.127,.204,.102],.02)
      m.tube(bronze,[[k*.69*r,sill-.122,.286],[k*.69*r,sill-.188,.29],
        [k*.69*r,sill-.301,.223],[k*.69*r,sill-.325,.201]],.013,8,12)
    }
  }, scan('marble',0xfff5dc,1.18,.15))
  carve(g,m=>{
    m.block(putty,[0,spring,0],[2*r,.083,.11],.008)
    m.patch(glass,60,9,(u,v)=>{
      const a=(1-u)*pi,d=.004+.996*v
      return [r*d*cos(a),spring+rise*d*sin(a),-.018+.007*cos(a*7)*sin(d*pi),1,u,v]
    })
    for(const [frac,size] of [[.984,.042],[.927,.014],[.38,.017]]) {
      m.tube(putty,sequence(51,i=>[r*frac*cos(pi*i/50),spring+rise*frac*sin(pi*i/50),0]),size,9)
    }
    for(let j=1;j<12;j++) {
      const a=j*pi/12
      m.rod(j%2?iron:brass,[0,spring,0],[r*cos(a),spring+rise*sin(a),0],.009,.013)
    }
    rosette(m,[0,spring,.039],.105)
    for(const k of signs) {
      m.block(putty,[k*(r-.028),sill+height/2,0],[.056,height,.115],.008)
      const w=r-.063, h=height-.046
      const angle=open?-k*(k>0?1.28:1.07):0
      m.at([k*(r-.06),sill,0],[0,angle,0],()=>{
        const n=ceil((w-.12)/.206), l=ceil((h-.13)/.214), a=(w-.109)/n,b=(h-.124)/l
        for(const x of [-.026,.026-w]) m.block(putty,[k*x,h*.5,0],[.056,h,.068],.007)
        for(const y of [.028,h-.031]) m.block(putty,[-k*w*.5,y,0],[w,.062,.068],.007)
        m.patch(glass,n,l,(u,v)=>[-k*(.055+u*(w-.109)),.062+v*(h-.124),-.008,1,u,v],false,k>0)
        for(let i=1;i<l;i++) m.block(i%3?iron:putty,[-k*w*.5,.062+i*b,0],[w-.09,i%3?.008:.021,.014])
        for(let i=1;i<n;i++) m.block(iron,[-k*(.055+i*a),h*.5,0],[.008,h-.11,.014])
        for(let i=0;i<n;i++) for(let j=0;j<l;j++) {
          const t=-k*(.055+(i+.5)*a)
          p.stamp(g,'Crown glass · spun rondel',[k*(r-.06)+cos(angle)*t,sill+.062+(j+.5)*b,-sin(angle)*t],
            [0,angle,0],rondel,[5*a,5*b,1])
        }
        for(const y of [.164,h-.142]) {
          m.turn(iron,[0,y,0],[[-.066,.012],[-.051,.016],[.051,.016],[.072,.011]],14)
          m.block(bronze,[-.05*k,y,.031],[.105,.032,.008],.003)
        }
        m.turn(brass,[-k*(w-.028),.018,.046],[[0,.008],[h-.04,.008]],9)
        m.tube(bronze,[[-k*(w-.028),.786,.04],[-k*(w-.028),.785,.103],
          [-k*(w-.039),.665,.122],[-k*(w-.028),.642,.097]],.012,10,12)
      })
    }
  },blind)
}

function tassel(m: Workshop) {
  m.turn(brass,origin,[[-.088,.036],[-.075,.032],[-.068,.024],[-.052,.032],[-.023,.016],[0,.01]],18)
  m.hoop(gilt,[0,-.068,0],.029,.004)
  radial(27,(a,i)=>{
    const r=.033+.015*sin(13*a), len=.183+.024*cos(a)+.009*sin(8*a)
    m.tube(i%3?hem:claret,[[.029*sin(a),-.08,.029*cos(a)],
      [.036*sin(a+.31),-.116,.036*cos(a+.31)],[r*sin(a+.57),-len,r*cos(a+.57)]],
    [.0051,.0041,.0021],7,8,false,.013)
  })
}

function swag(m:Workshop,r:number,h:number,fabric:Paint) {
  const point=(u:number,v:number):P=>[
    (r+.326)*(u*2-1),h-.051-(.132+.203*v)*sin(pi*u)-.213*v,
    .404+.06*sin(u*pi)+.025*sin(6*pi*v),
  ]
  for(const k of signs) m.patch(fabric,62,22,(u,v)=>{
    const [x,y,z]=point(u,v)
    return [x,y,z+.003*k,.73+.22*sin(6*pi*v),x,y]
  },false,k===1)
  for(const t of [.934,1]) m.tube(hem,sequence(63,i=>point(i/62,t)),.009,8,0,false,.031)
  for(let i=0;i<=56;++i) {
    const [x,y,z]=point(i/56,1)
    m.bead(brass,[x,y-.014,z],[.008,.012,.008])
  }
}

function portiere(p:Palace, g:Group, r:number, height:number, fabric:Paint) {
  const knot=1.283, t=knot/height
  carve(g,m=>{
    swag(m,r,height,fabric)
    m.rod(brass,[-r-.45,height,.324],[r+.45,height,.324],.029,.029,20)
    for(const k of signs) {
      m.bead(gilt,[k*(r+.481),height,.324],[.084,.049,.049],18,9)
      const fold=(u:number,v:number):P=>{
        const pull=exp(-62*(v-t)**2)
        const curve=sin(pi*v)
        const x=(r+.064+.138*curve)+(.66-.47*pull)*(u-.5)
        const pleat=sin(13*pi*u+v*.78)+.21*cos(21*pi*u+3*v)
        return [k*x,.041+v*(height-.041)+.03*(1-v)*cos(14*pi*u),.344+(.077-.051*pull)*pleat+.063*(1-v)**6]
      }
      for(const side of signs) m.patch(fabric,68,36,(u,v)=>{
        const [x,y,z]=fold(u,v)
        return [x,y,z+side*.003,.78+.18*sin(13*pi*u+v*.78),u*1.16,y]
      },false,k!==side)
      for(const u of [0,.027,.986]) m.tube(hem,sequence(51,i=>fold(u,i/50)),.006,8,0,false,.022)
      for(const v of [0,.018]) m.tube(hem,sequence(85,i=>fold(i/84,v)),.005,7)
      for(const h of [-.021,.003,.023]) m.tube(hem,sequence(37,i=>{
        const a=i*pi/36
        return [k*(r+.177+.162*cos(a)),knot+h+.052*cos(a),.314+.122*sin(a)]
      }),.012,12,0,false,.069)
      for(let j=0;j<7;j++) m.at(fold((j+.5)/7,1),[0,0,pi/2],()=>m.hoop(brass,origin,.048,.006))
    }
  })
  for (const k of signs) {
    const pos:P=[k*(r+.177),knot-.014,.433]
    p.stamp(g,'Silk fringe · spun gold tassels',pos,origin,tassel)
  }
}

/** Keep all the moving clearances measured from the inner wall face. */
export function casement(p: Palace, x:number, z:number, yaw:number, light:Light, open=false, hang=false) {
  const g = p.place(open?'Casement · sun on the wine':'Casement · blown glass',[x,0,z],yaw)
  window(p,g,light,open)
  if(hang) {
    portiere(p,g,light.r,light.spring+light.rise+.198,p.s.late?petrol:claret)
    for(const k of signs) {
      const u=k*(light.r+.141)
      const worldX=x+cos(yaw)*u+sin(yaw)*.328, worldZ=z-sin(yaw)*u+cos(yaw)*.328
      p.s.block(worldX,worldZ,yaw?.33:.718,yaw?.718:.33)
    }
  }
}

function balcony(m: Workshop) {
  m.block(ground(),[0,-.106,.154],[1.46,.13,.61],.017)
  m.block(iron,[0,.64,.452],[1.43,.041,.052],.006)
  for(const side of signs) {
    m.block(iron,[side*.687,.64,.21],[.04,.041,.493])
    for(const z of [.12,.28,.45]) m.rod(iron,[side*.687,-.05,z],[side*.687,.64,z],.012)
  }
  for(let i=-3;i<=3;i++) {
    const x=.184*i
    m.rod(iron,[x,-.049,.46],[x,.64,.46],.011)
    for(const k of signs) {
      m.tube(iron,[[x,.023,.461],[x+k*.072,.263,.49],[x,.507,.46],
        [x+k*.056,.571,.46],[x+k*.063,.517,.46]],.008,5,14)
    }
  }
}

function shutter(m: Workshop) {
  const blue=ground(0x548375)
  for(const side of signs) {
    m.block(blue,[side*.195,.79,0],[.051,1.58,.063],.003)
    m.block(blue,[0,.79+side*.744,0],[.39,.092,.061],.004)
  }
  for(let j=0;j<17;j++) m.at([0,.121+j*.083,0],[.58,0,0],()=>m.block(blue,origin,[.344,.091,.023]))
  for(const h of [.162,1.407]) m.block(iron,[.046,h,.037],[.28,.039,.009])
}

function chimney(m:Workshop) {
  m.turn(ground(),origin,[[0,.21],[.76,.21],[.835,.256],[.856,.282],[1.474,.434],[1.512,.41]],10)
  m.hoop(ground(0xb77b5b),[0,1.482,0],.438,.021,10)
  radial(10,a=>m.at(origin,[0,a,0],()=>m.rod(iron,[0,.865,.279],[0,1.43,.432],.016)))
}

function canalHouse(p:Palace,g:Group,x:number,depth:number,width:number,h:number,seed:number) {
  const rng=random(seed)
  const facade=ground([0xc56849,0xefbb77,0xdf9972,0xecd2b5,0xb9ac89][seed%5])
  const stone=ground(0xe7d3a8), tile=ground(0x914128)
  const bays=3, stories=h>7?4:3, step=(h+2.4)/stories
  carve(g,m=>{
    m.block(facade,[x,h/2-1.35,depth-2.4],[width,h+2.7,4.8])
    m.block(stone,[x,h-.12,depth],[width+.17,.187,.32],.028)
    m.block(stone,[x,-.23,depth],[width,.19,.166])
    m.at([x,h+.395,depth-1.31],[.329,0,0],()=>{
      m.block(tile,origin,[width+.282,.156,3.24])
      for(let i=0;i<ceil(width/.171);i++) {
        const left=i*.17-width/2
        m.rod(tile,[left,.08,-1.62],[left,.08,1.62],.061,.08,8)
      }
    })
    for(let row=0;row<stories;row++) for(let i=0;i<bays;i++) {
      const u=x+(i-1)*width/3, v=-2.08+row*step
      const lit=rng()<(p.s.late?.52:.114), closed=!lit&&rng()<.19
      const pane=lit?paint('filament',0xffb970):paint('lacquer',0x273331)
      m.block(pane,[u,v+.795,depth+.014],[.876,1.59,.044])
      for(const k of signs) {
        m.block(stone,[u+k*.488,v+.786,depth+.049],[.104,1.67,.146],.008)
        m.block(stone,[u,v+.79+k*.851,depth+.072],[1.221,.107,.205],.01)
        m.block(iron,[u,v+.79+k*.354,depth+.044],[.876,.036,.033])
        const a=closed?0:k*(rng()-.5)*.65
        p.stamp(g,'Opposite bank · louvered shutter',[u+k*(closed?.222:.721),v,depth+(closed?.078:.181)],
          [0,a,0],shutter,undefined,.73+rng()*.29,scan('timber'))
      }
      m.block(iron,[u,v+.79,depth+.045],[.041,1.59,.04])
      if(row===1||row===2&&i===1) p.stamp(g,'Opposite bank · iron balconies',[u,v,depth+.033],
        origin,balcony,undefined,1,scan('limestone'))
    }
  },scan('plaster',0xfff4df,2.6,.16))
  for(const k of signs) p.stamp(g,'Bell mouthed chimneys',[x+k*1.58,h+.364,depth-1.178],origin,chimney,
    [1,.85+rng()*.41,1],1,scan('brick'))
}

/** The houses opposite are real recessed windows, tiled roof ridges,
 * flared chimney pots and iron galleries, not the city's distant plate.
 * The cut between the façades leaves the morning sun on the table. */
export function canal(p:Palace, at:P, yaw:number) {
  const g=p.place('Beyond the casements · opposite fondamenta',at,yaw)
  const rng=random(5701)
  for(let i=-4;i<=4;i++) {
    if(i===-1 && !p.s.late) continue
    canalHouse(p,g,i*5.89+(p.s.late?-1.05:1.45),-13.28+1.62*rng(),5.94,5.67+3.62*rng(),162+i)
  }
  carve(g,m=>{
    if (p.s.late) {
      m.block(ground(0x826e56),[.28,-1.793,.548],[10.06,3.292,1.124])
      for(let i=0;i<21;i++) {
        const x=-4.51+i*.479
        m.block(ground(0xbfad8b),[x,-.087,.503],[.476,.177,1.16],.014)
        if(i%4===1) m.at([x,-.36,-.031],[pi/2,0,0],()=>{
          m.disc(bronze,origin,.086,.057,15)
          m.hoop(iron,[0,-.067,.084],.092,.016,21,7)
        })
      }
    }
    m.patch(paint('lacquer',0x46625e),159,81,(u,v)=>{
      const x=(u-.5)*56,z=-15*v,wave=sin(z*8+sin(12*u))+cos(4*x+7*v)
      return [x,-3.246+.018*wave,z,.81+.15*wave,x,z]
    })
    m.block(ground(0xb9ac8b),[0,-3.17,-13.2],[57,.98,5.06])
    for(let i=-40;i<41;i++) {
      m.block(ground(0xd2c197),[i*.706,-2.711,-10.663],[.702,.226,.407],.024)
    }
    for (let i=-6;i<=6;i++) {
      const x=i*2.62+.224, z=-3.1-3.3*rng()
      m.turn(ground(0x8b6c4b),[x,-3.63,z],[[0,.14],[.819,.131],[1.61,.114],[1.62,.112]],13)
      for (const h of [-2.126,-2.83]) m.hoop(iron,[x,h,z],.126,.015,16)
      if(i%2) m.tube(vellum,[[x,-2.84,z],[x-.355,-3.028,z+.61],[x-1.085,-3.275,z+.97]],.016,9,14,false,.086)
    }
  },scan('limestone',0xc7b596,1.58,.6))
}
