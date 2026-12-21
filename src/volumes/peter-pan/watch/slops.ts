import { Quaternion } from 'three'
import { brass, gilt, paint, tone } from '../../../furniture/finishes'
import { front, oval, pi, signs } from '../../../furniture/workshop'
import { ease, hold, peak, point, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { carve, hemp, joint, linen, zero } from '../ship/yard'
import { boys, east, type Boy, type Boys, type Mark } from './company'

const {sin,cos}=Math
// Same tiers, sides and bolsters as the end of XV. Only the bo'sun is
// out of his berth when the bell rings. The kits stay on the beds.
const berths: Record<Boy, readonly [side:number, tier:number, z:number]> = {
  johnIsland:[1,1.48,-12.45], michaelIsland:[1,.46,-10.05], tootles:[-1,.46,-12.45],
  nibs:[-1,1.48,-12.45], slightly:[1,1.48,-10.05], curly:[-1,.46,-10.05],
  twin1:[-1,1.48,-10.05], twin2:[1,.46,-12.45],
}
export const sailor = {
  johnIsland:'johnSailor', michaelIsland:'michaelSailor', tootles:'tootlesSailor',
  slightly:'slightlySailor', curly:'curlySailor', nibs:'nibsSailor', twin1:'twin1Sailor', twin2:'twin2Sailor',
} as const
export const stations:Record<Boy,Mark>={
  nibs:[-3.676,4.28], johnIsland:[-1.33,4.352], tootles:[-.643,3.663], slightly:[-1.486,3.346],
  curly:[-2.53,2.224], michaelIsland:[-.081,2.857], twin1:[-1.785,2.19], twin2:[-.86,2.337],
}
const dyes=[0x769090,0x8d3538,0x304254,0x907346,0x48666b,0x944530,0x2d5351,0x426152]

export function deckhands(d:Direction) {
  const lads={} as Boys
  for (const boy of boys) {
    const [x,z]=stations[boy]
    lads[boy]=d.start===1 ? d.actor(boy,x,z).look(sailor[boy]) : d.actor(sailor[boy],x,z)
  }
  return lads
}

/** A folded jumper over a pair of cut-down breeches. Crossed lanyards
 * and the rolled stockings show even from the aisle below the bunk. */
export function kit(d:Direction,who:Boy) {
  const pile=joint(d.s,`Slops · ${who}`,0,0,0)
  const dye=paint('damask',dyes[boys.indexOf(who)])
  carve(pile,'Folded sailor kit',m=>{
    const dark=tone(dye,.63)
    for (let i=0;i<3;i++) {
      const w=.271-i*.006
      const h=.027*i-.036
      m.block(i===0?dark:i===1?linen:dye,[0,h,0],[w,.029,.187],.008,.018)
      m.outline(i===1?dye:linen,[0,h+.004,0],oval(w,.187,.021),.0012)
    }
    for(const k of signs) {
      m.at([.079*k,.033,-.04],[0,-k*.426,0],()=>{
        m.block(linen,zero,[.037,.005,.097],.001)
        m.block(dye,[.009*k,.003,0],[.003,.001,.082])
      })
      m.at([k*.094,.065,.04],[0,0,pi/2],()=>{
        m.disc(linen,zero,.031,.067)
        for(let i=-1;i<=1;i++) m.hoop(dye,[0,.012*i,0],.031,.0014)
        for(let i=1;i<=5;i++) m.hoop(tone(linen,.74),[0,.034,0],.0055*i,.0012)
      })
      m.at([k*.039,.006,0],[0,.227*k,pi/2],()=>{
        m.outline(hemp,zero,oval(.116,.21,.021,8),.0031,9)
      })
    }
    for(let i=0;i<4;i++) m.disc(brass,[0,.034,-.041+.032*i],.006,.002)
    m.tube(hemp,[[0,.065,-.011],[.041,.082,.016],[.056,.064,.042],[.044,.039,.07],
      [.016,.04,.036],[-.032,.083,.018],[-.056,.053,-.028],[-.034,.043,-.046],[0,.071,.018]],.0033,9,53)
    m.at([0,.066,.015],front,()=>m.hoop(gilt,zero,.008,.003))
  })
  return pile
}

function brush(d:Direction,who:Boy) {
  const brush=joint(d.s,`Morning toilet · ${who}`,0,0,0)
  carve(brush,'Boxwood and soft bristles',m=>{
    m.turn(paint('veneer',0xeabb81),zero,[[-.05,.006],[-.041,.018],[-.028,.022],[-.021,.016],
      [0,.012],[.018,.016],[.022,.021],[.029,.021]],18)
    m.disc(brass,[0,.029,0],.023,.016)
    for(let i=0;i<64;i++) {
      const a=i*2.4, r=.0024*Math.sqrt(i)
      const x=r*cos(a),z=r*sin(a)
      m.rod(i%3?linen:hemp,[x,.035,z],[1.45*x,.075-.011*i/64,1.45*z],.0026,.003,5)
    }
  })
  return brush
}

export function reveille(d:Direction,lads:Boys,peter:Performer) {
  d.cue(1,'The captain already at his post; seven in their old bunks, one bo’sun at the bell.')
  const ring=d.word(1,'three bells','The bo’sun rings two close together, then the last on its own.')
  const rise=d.word(1,'stirring','Seven untidy heads rise, the near pair first.')
  const sea=d.word(1,'big sea','Catch at the bed rail against a roll. Up on deck Wendy steadies herself.')
  const boss=d.word(1,'bo’sun','Tootles takes the roll of the ship as if born to it.')
  const cord=d.word(1,'rope’s end','Show his badge of office to the boys coming out of the bunks.')
  const chew=d.word(1,'chewing','A very grown-up movement of one cheek; the younger boys try it on.')
  const change=d.word(1,'donned','Jackets up in front of the old clothes. Eight very different fits, the same service.')
  const knee=d.word(1,'knee','Each pulls at the new hem, the better to see the short breeches.')
  const shave=d.word(1,'shaved','An imitation shave with soft brushes: one cheek, chin, other cheek.')
  const up=d.word(1,'tumbled up','Brushes away, down from the top bunks, through the fo’c’sle door in pairs.')
  const roll=d.word(1,'nautical roll','Their first crossing as sailors, the two mates trying to outdo each other.')
  const hitch=d.word(1,'hitching','Thumbs into the waistbands and a very deliberate hitch.')
  const bell=d.s.live.getObjectByName('Bell rope · wind off the river')!
  const beat=d.phase(ring)
  boys.forEach((key,i)=>{
    const [k,y,z]=berths[key], boy=lads[key]
    const folded=kit(d,key), soap=brush(d,key)
    const leader=key==='tootles'
    const wait=.004*i, suit=change+wait
    const low=y<1, berth=low ? k*1.45 : k*1.165
    const home=leader ? vec(.84,.054,-8.008) : vec(2.126*k,y+.064,z+.621)
    const bed=leader ? [1.087,-7.741] as const : [berth,z+(low?.358:-.289)] as const
    const first=key==='nibs'||key==='johnIsland'
    const off=leader?up-.032:up+.005*i
    const out=leader?1.823:first?1.946:2.015+.007*i
    const [x1,z1]=stations[key]
    const aft=first?2.182:2.23+.013*i
    const z0=z-.748+boy.scale*(key==='johnIsland'?1.54:key==='michaelIsland'?1.51:1.49)
    d.block((p,t)=>{
      const open=ease(p,rise-.08+wait,sea+.047+wait)
      const falls=hold(p,rise,sea,cord,chew)
      const arms=hold(p,chew-.021,suit-.014,suit+.013,knee)
      if(p>=suit) boy.wear(sailor[key])
      if(leader) {
        const target=1.388+.222*ease(p,sea,boss)
        boy.route(p,[1,1.444,-7.994,pi],[sea,1.444,-7.994,pi],
          [boss,.81,-7.641,pi],[cord,...bed,[0,-9]],[shave,...bed,[0,-9]],
          [off,1.235,-6.997,0],[1.962,1.32,-3.787,0],[2.101,.825,.324,-.14],
          [2.228,x1,z1,[-2.45,5.96]])
        const u=t-beat
        const pull=(a:number)=>peak(u,a-.199,a+.064,a+.264)
        bell.rotation.z=(.19*pull(0)-.187*pull(.47)+.209*pull(1.84))+.014*sin(t*3.14)
        boy.mood.nod=-.111*hold(p,ring,rise,sea,boss)
        boy.mood.jaw=(.094+.082*sin(t*8.6))*hold(p,cord,chew,shave,up)
        boy.mood.brow=-.322*peak(p,sea,boss,cord)
        boy.watch(vec(1.51,target,-8.25),1-ease(p,sea,boss))
        boy.watch(lads.curly,hold(p,sea,boss,knee,up))
      } else {
        boy.route(p,[1,2.14*k,z0,0,y+.068,-1.499],
          [rise-.072+wait,2.14*k,z0,0,y+.068,-1.499],
          [sea+.036+wait,1.81*k,z,-east*k,y-.429*boy.scale,-.257],
          [boss+wait,...bed,-east*k,0],[off-.063,...bed,-east*k,0],
          [off,.94*k,bed[1]+.37,0],[out,.34*k,-8.31,0],
          [out+.078,1.128*k,-4.908,0],[out+.133,1.202*k,-2.07,0],
          [aft-.046,first&&k<0?-1.83:1.27*k,1.146,[x1,z1]],
          [aft,x1,z1,[-2.45,5.96]])
        boy.rest(1-open)
        boy.mood.lids=1-open
        boy.pose('sit',peak(p,rise-.06+wait,sea+.036+wait,boss+.017+wait))
        boy.pose('crouch',.316*peak(p,boss-.084,boss+.057,cord))
        boy.mood.brow=.376*falls
        boy.mood.tilt=-.148*falls*k
        boy.mood.jaw=(.065+.034*sin(t*8.083))*peak(p,chew,suit,knee)
        boy.watch(lads.tootles,open*(1-ease(p,cord,chew)))
      }
      const bend=peak(p,change,knee,shave+.027)
      boy.mood.bend+=.187*arms+.342*bend
      boy.mood.lean+=k*(.127*falls+.198*hold(p,up,roll,hitch,2.072)*sin(t*3.24))
      boy.mood.twist+=.219*hold(p,shave-.013,shave,shave+.049,up)*sin((p-shave)*59)
      boy.mood.smile=.147+.178*peak(p,change,knee,up)
      boy.watch(boy.local(0,.61,.126),hold(p,chew,suit,knee,shave))
      boy.watch(peter,hold(p,out,aft,2.32,2.361))
    })
    const start=new Quaternion()
    const rest=vec(home.x+.123,home.y-.01,home.z-.064)
    d.contact((p,t)=>{
      const handle=leader ? 1-ease(p,1.135,sea) : 0
      if(handle) boy.hand('left',point(bell,0,-.658,0),handle,1)
      const open=hold(p,chew-.036,suit-.029,suit+.012,knee)
      const reach=hold(p,chew-.052,suit-.074,suit+.017,knee+.004)
      const target=boy.local(0,1.212,.274)
      folded.position.copy(home).lerp(target,open)
      folded.rotation.set(0,.11*i,0)
      start.setFromAxisAngle(vec(1,0,0),-1.306)
      folded.quaternion.slerp(start.premultiply(boy.pivot.quaternion),open)
      const draw=peak(p,knee-.047,knee,knee+.017)
      for(const side of signs) {
        const hand=side>0?'left':'right'
        if(!leader||side>0) {
          boy.hand(hand,point(folded,.113*side),reach,.61)
          boy.hand(hand,boy.local(.123*side,.54,.106),draw,.623)
        }
        const tuck=peak(p,roll+.021*wait,hitch,2.032)
        boy.hand(hand,boy.local(.157*side,.843+.083*tuck,.103),tuck,.712)
      }
      const cycle=ease(p,shave-.019+wait*.36,up)
      const shaveAt=hold(p,knee,shave+.014,shave+.043,up)
      const gesture=boy.at('lips',.062*cos(pi*cycle),-.029+.012*sin(19*t),.024)
      soap.rotation.set(.89,boy.yaw,1.165*cos(pi*cycle),'YXZ')
      const aim=gesture.sub(vec(0,.07,0).applyQuaternion(soap.quaternion))
      const hand=leader?'left':'right'
      const held=boy.hand(hand,aim,shaveAt,1.054)
      soap.position.copy(rest).lerp(held,shaveAt)
    })
  })
}

export function boSun(d:Direction,tootles:Performer) {
  const end=prop(d.s,'rope')
  end.name='Tootles · rope’s end'
  end.scale.set(.76,.632,.76)
  d.contact((p,t)=>{
    const showing=d.start===1?hold(p,1.294,1.411,1.527,1.625):0
    const tug=d.start===1?peak(p,1.91,1.95,2.034):0
    const y=.974+.364*showing
    const at=tootles.local(-.25,y,.329)
    tootles.hand('right',at,1-tug,.923)
    end.position.copy(tootles.grip('right'))
    end.rotation.set(.171*sin(3.87*t)-showing*.74,tootles.yaw,.172*sin(t*2.35),'YXZ')
  })
  return end
}
