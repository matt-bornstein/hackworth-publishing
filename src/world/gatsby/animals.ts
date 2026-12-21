import { brass, ebony, ivory, paint, tone } from '../../furniture/finishes'
import { radial, sequence, signs, type P } from '../../furniture/workshop'
import { craft } from '../interiors/studio'
import { group } from '../workshop'
import { abs, cos, PI, sin, type Play } from './score'
import { prop } from './props'

export function trot(r:Play,id:string,distance:(p:number)=>number) {
  const horse=r.object(id)
  const legs=['Fore right leg','Fore left leg','Hind right leg','Hind left leg'].map(name=>horse.getObjectByName(name)!)
  r.before(p=>{
    const stride=distance(p)*2*PI/2.118
    for(const [i,leg] of legs.entries()){
      const step=stride+(i===1||i===2?PI:0)
      leg.rotation.x=.344*sin(step)
      leg.position.y=1.33+.093*Math.max(0,-cos(step))
    }
  })
}

/** Separate skull, tail and four paws: the terrier changes hands, then
 * walks under his own steam. The long-backed cat pads rather than bounds. */
export function animal(r:Play,kind:'cat'|'dog'|'puppy') {
  const cat=kind==='cat', pup=kind==='puppy'
  const body=prop(r,cat?'A cat in the moonlight':pup?'Myrtle’s puppy':'Nick’s dog')
  body.scale.setScalar(cat?1.1:pup?.855:1.56)
  const fur=paint('batiste',cat?0x272635:pup?0x57351e:0xcba47e)
  const chest=paint('batiste',cat?0xaeb3bf:pup?0xb98247:0xfff0c2)
  const mask=paint('batiste',cat?0x404355:pup?0x92633c:0x634638)
  const ribs=group(body,0,.164)
  craft(ribs,'Ribs, haunches and rolled collar',m=>{
    m.bead(fur,[0,0,0],[.08,.083,cat?.211:.174],26,15)
    m.bead(fur,[0,.006,-.097],[.083,.09,.099],23,18)
    m.bead(chest,[0,-.004,.093],[.074,.079,.083],24,15)
    m.bead(fur,[0,.047,.106],[.079,.092,.091],23,13)
    if(!cat) {
      const leather=paint('veneer',pup?0x9c302d:0x3e352b)
      m.at([0,.066,.121],[-.678,0,0],()=>{
        m.turn(leather,[0,0,0],[[-.012,.081],[.012,.081]],28)
        radial(16,a=>m.bead(brass,[.081*cos(a),0,.081*sin(a)],.003))
        m.at([0,-.018,.082],[PI/2,0,0],()=>m.disc(brass,[0,0,0],.014,.003,18))
      })
    }
    for(let j=0;j<40;j++){
      const a=.63*j
      m.rod(tone(fur,.77+.25*sin(3*j)),[.074*sin(a),.083*cos(a),.09-.032*(j%7)],
        [.08*sin(a),.089*cos(a)-.006,.049-.032*(j%7)],.003,.0005,5)
    }
  })
  const skull=group(ribs,0,.125,.159)
  craft(skull,cat?'Pale whiskers and green irises':'Tawny muzzle and folded ears',m=>{
    m.bead(fur,[0,.013,-.014],[.087,.087,.083],24,17)
    m.bead(mask,[0,-.009,.024],[.081,.064,.065],22,14)
    const nose=cat?.093:.136
    for(const k of signs) {
      m.bead(chest,[.02*k,-.023,nose-.042],[.039,.036,.05],20,12)
      m.bead(ebony,[.036*k,.015,.079],[.015,.015,.011],16,10)
      m.bead(paint('lacquer',cat?0x99b774:0x642708),[.036*k,.016,.087],.009,14,9)
      m.bead(ebony,[.036*k,.016,.094],[cat?.0018:.005,.007,.002],14,8)
      m.bead(ivory,[.036*k-.003,.019,.095],.002,10,6)
      if(cat) {
        m.at([.055*k,.055,-.023],[.1,0,-.29*k],()=>{
          m.rod(fur,[0,0,0],[0,.085,0],.042,.002)
          m.rod(mask,[0,0,.015],[0,.074,.004],.029,.001)
        })
        for(let i=-2;i<=2;i++) m.tube(ivory,[[.041*k,-.023,.077],[.078*k,-.031+.006*i,.083],
          [.128*k,-.042+.014*i,.093]],.0007,5,8)
      } else {
        m.bead(chest,[.044*k,.039,.062],[.02,.011,.02])
        m.at([.083*k,.035,-.012],[.43,0,.313*k],()=>m.bead(fur,[0,-.021,0],[.038,.082,.053],20,11))
        for(let i=-5;i<=5;i++)
          m.rod(chest,[.031*k,-.034,.081+.004*i],[.042*k,-.076+.003*cos(i),.08+.006*i],.003,.001,5)
      }
    }
    m.bead(ebony,[0,-.009,nose],[.022,.015,.014],20,12)
    m.tube(ebony,[[-.03,-.034,nose-.006],[0,-.042,nose+.001],[.03,-.034,nose-.006]],.002,6,12)
  })
  const tail=group(ribs,0,.04,-.156)
  craft(tail,'Curving brush',m=>{
    const curve=sequence<P>(12,i=>[.024*sin(i*.7),i*(cat?.028:.014),-.131*sin(i*.238)])
    m.tube(fur,curve,[.018,.023,.013],12,28)
    m.bead(tone(fur,1.27),curve.at(-1)!,[.014,.021,.015])
  })
  const legs=signs.flatMap(k=>signs.map(side=>{
    const leg=group(ribs,k*.051,-.004,side*.101)
    craft(leg,'Bent hock and four toes',m=>{
      m.bead(fur,[0,-.033,0],[.036,.067,.045],16,10)
      m.rod(mask,[0,-.036,0],[0,-.103,-.018*side],.028,.019)
      m.rod(chest,[0,-.098,-.018*side],[0,-.147,.009],.019,.014)
      for(let i=-1.5;i<2;i++) m.bead(chest,[.01*i,-.145,.019],[.008,.011,.023],12,7)
    })
    return {leg,k,side}
  }))
  return {
    body,
    animate(distance:number,attention:number,dip=0,wag=0) {
      const step=distance*2*PI/(body.scale.y*.458)
      skull.rotation.set(dip,attention,.11*sin(attention*3))
      tail.rotation.z=.26*sin(step)+wag
      ribs.position.y=.164+.014*abs(sin(step))
      for(const {leg,k,side} of legs) {
        const swing=sin(step)*k*(cat?side:-side)
        leg.rotation.x=.54*swing
        leg.position.y=-.004+.024*Math.max(0,cos(step)*side*k)
      }
    },
  }
}
