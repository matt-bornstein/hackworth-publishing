import { SkinnedMesh, Vector3, type Group } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../../world/stage'
import { group, put } from '../../world/workshop'
import type { Visit } from '../../volumes/leagues/story'
import { form, oak, ring, rope, wheel, zero } from '../../volumes/leagues/yard'
import { makeActor, type Pose } from '../index'
import { appearance } from './company'
import { cards, type florida } from './watches'

const { PI, sin, cos, sqrt }=Math

// The baby's free arms come out of the swaddling and go behind the
// mother's neck. Coordinates in her frame, with the same scale as her rig.
function child(m:Workshop) {
  const wool=paint('batiste',0xcdc09f), stripe=paint('damask',0x47747a), skin=paint('satin',0xd99b72)
  const hair=paint('batiste',0x55382d)
  m.bead(wool,[0,1.623,.244],[.119,.238,.113],36,18)
  for(let i=0;i<6;i++) {
    const a=i%2?1:-1
    m.tube(i===3?stripe:wool,sequence(41,j=>{
      const u=tau*j/40,y=1.473+.047*i+.028*sin(u)*a
      const r=sqrt(1-((y-1.623)/.239)**2)
      return [.115*r*sin(u),y,.245+.111*r*cos(u)]
    }),.013,8)
  }
  m.bead(skin,[0,1.836,.229],[.093,.095,.09],30,17)
  m.bead(hair,[0,1.874,.24],[.097,.072,.093],28,14)
  m.bead(skin,[0,1.813,.144],[.012,.011,.013],13,7)
  for(let j=-5;j<=5;j++) {
    const x=j*.013
    m.tube(tone(hair,.83+.17*cos(j)),[[x,1.857,.328],[x+.01,1.917,.298],
      [x,1.945-.00146*j*j,.234],[x-.009,1.908,.184]],[.004,.009,.004,.001],6,12)
  }
  for(const k of signs) {
    m.bead(skin,[k*.089,1.829,.219],[.014,.018,.009],12,7)
    m.tube(ebony,[[k*.015,1.836,.141],[k*.032,1.832,.145],[k*.042,1.836,.15]],.0019,6,8)
    m.tube(stripe,[[.063*k,1.736,.213],[.152*k,1.675,.16],[.125*k,1.569,.069],
      [.087*k,1.521,.018]],[.044,.033,.026,.024],12,21)
    m.bead(skin,[.076*k,1.515,.01],[.028,.016,.025],14,9)
    for(let j=-2;j<2;j++)m.rod(skin,[.074*k,1.516+j*.006,.004],[.044*k,1.51+j*.006,-.008],.004,.003)
  }
}

// 17:29 is a still composition seen through the saloon window. Do not
// give the people on the Florida a breathing, talking or blinking loop.
function wreck(s:Stage) {
  const hull=s.fixed.getObjectByName('Nautilus · Coaster false true')
  if(!hull)return
  const deck=group(s.live)
  deck.name='Florida · at the wheel and rail'
  deck.position.copy(hull.position)
  deck.quaternion.copy(hull.quaternion)
  deck.scale.copy(hull.scale)
  const details=s.script?.details??s.ticks
  details.push((_,line)=>{deck.visible=line>=170029.434})
  const hold=(id:keyof typeof florida, at:P, yaw:number, pose:Pose, left:P, right:P)=>{
    const mount=group(deck,...at,yaw)
    mount.scale.setScalar(cards[id].scale)
    mount.name=cards[id].name
    s.cast.push(makeActor(appearance(id)).then(person=>{
      mount.add(person.root)
      person.act(pose,0,0,{snap:true,stroke:0,steps:0,left:new Vector3(...left),right:new Vector3(...right)})
      const face=person.root.getObjectByName('Face') as SkinnedMesh
      face.morphTargetInfluences![face.morphTargetDictionary!.blink]=1
      s.cleanup.push(person.dispose)
    }))
    return mount
  }
  const helmsman=hold('Helm',[3.056,.009,.791],-.145,'idle',[.18,1.041,.363],[-.18,1.041,.363])
  put(helmsman,form('Florida · held wheel',m=>{
    wheel(m,.244)
    m.rod(oak,[0,-1.042,.074],[0,.026,.074],.035)
    m.rod(brass,zero,[0,0,.128],.027)
  }),0,1.041,.363)
  const mother=hold('Mother',[-3.025,.008,.832],.619,'idle',[.087,1.637,.223],[-.08,1.601,.244])
  mother.add(form('Florida · child in a striped shawl',child))
  const line:[keyof typeof florida,number,number,number][]=[
    ['Tops',-2.124,-.341,.18], ['Yard',.065,.20,-.23], ['Reef',2.18,-.145,.26],
  ]
  for(const [id,x,yaw,lean] of line) {
    const seated=id==='Yard'
    const mount=hold(id,[x,.014,1.526],yaw,seated?'crouch':'idle',
      [.127,seated?.65:1.064,.204],[-.264,seated?.621:1.427,.214])
    lash(mount,id,seated?.652:1.151,lean)
  }
  lash(helmsman,'Helm',1.231,0)
  lash(mother,'Mother',1.124,0)
}

function lash(mount:Group,id:string,height:number,lean:number) {
  const end=id==='Mother'||id==='Helm'?.95:.279
  mount.add(form(`Florida · lifeline ${id}`,m=>{
    for(let j=0;j<2;j++) {
      const h=height+j*.025
      m.tube(rope,sequence(40,i=>{
        const a=tau*i/40
        return [.208*sin(a),h+.021*cos(a)+lean*.25*sin(a),.018+.177*cos(a)]
      }),.011,7,0,true)
      m.tube(rope,[[.185,h,.088],[.219,h-.029,.111],[.307,.688,.667*end],[.326,.502,end]],.011,7,13)
    }
  }))
}

// 44:53. Polychrome low relief over the three heads in the existing print.
// Keep the original field and drapery. The different eyelids, braids,
// buttons and pleats should catch the slanting light in Nemo's cabin.
function cameo(m:Workshop, sitter:'woman'|'elder child'|'younger child', r:number) {
  const adult=sitter==='woman', young=sitter==='younger child'
  const face=paint('enamel',adult?0xc88a55:young?0xde9e64:0xb97746)
  const hair=paint('damask',adult?0x231621:young?0x54302a:0x2c2019)
  const coat=paint('damask',adult?0x482637:young?0x624234:0x233b45)
  const w=r*(young?.91:adult?.8:.831)
  const point=(x:number,y:number,z:number):P=>[x*w,y*r,z*r]
  const relief=(x:number,y:number)=>.13+.153*sqrt(Math.max(0,1-x*x-y*y))
  m.bead(coat,point(0,-1.53,.059),[r*1.183,r*.592,r*.071],42,16)
  m.bead(face,point(0,-.826,.11),[w*.367,r*.461,r*.061],32,14)
  m.bead(hair,point(-.092,.144,.096),[r*1.102,r*1.149,r*.079],40,20)
  m.bead(face,point(0,0,.13),[w,r,r*.153],40,22)
  for(const k of signs) {
    m.bead(face,point(k*.962,-.038,.156),[.112*w,.164*r,.047*r],18,9)
    const cx=k*(young?.393:adult?.449:.366), y=adult?.052:young?-.076:.004
    m.bead(ivory,point(cx,y,relief(cx,y)),[w*.174,r*(adult?.056:.077),.014*r],23,12)
    m.bead(ebony,point(cx+.035,y,relief(cx,y)+.014),[w*.079,r*.064,.019*r],16,8)
    m.bead(ivory,point(cx+.009,y+.034,relief(cx,y)+.029),r*.015)
    for(const a of [0,.091])m.tube(hair,sequence(9,i=>{
      const x=cx+k*(i-4)*.054,h=y+.021+.064*sin(PI*i/8)+a
      return point(x,h,relief(x,h)+.023)
    }),r*(a?.024:.009),7)
    if(adult)m.bead(gilt,point(k,-.192,.203),[.038*r,.094*r,.04*r],14,8)
    for(let j=0;j<3;j++) {
      m.tube(j===2?gilt:ivory,[point(.847*k,-1.143-.07*j,.124),
        point(.567*k,-1.274-.07*j,.155),point(.041*k,-1.416-.07*j,.149)],r*.024,6,13)
    }
  }
  m.tube(tone(face,.91),[point(.011,.123,.276),point(.076,-.119,.318),point(.058,-.212,.292)],
    [r*.033,r*(young?.066:.061),r*.023],9,13)
  m.tube(paint('satin',0x8f3f34),[point(-.28,-.37,.267),point(0,-.429,.281),point(.28,-.394,.268)],
    [r*.009,r*(young?.046:.033),r*.009],9,16)
  const n=adult?22:young?14:17
  for(let i=0;i<n;i++) {
    const a=PI*(i/(n-1)-.5), x=sin(a), y=cos(a)
    m.tube(tone(hair,.81+.45*cos(i*9)),[point(x*.79,y+.173,.19),point(x*1.016,y+.11,.224),
      point(x*.893+.096*cos(i),y*.665+.04*cos(i*.914),.274)],
      [r*.08,r*(adult?.119:.153),r*(young?.107:.035)],9,13)
  }
  if(adult)for(const k of signs)for(let j=0;j<3;j++){
    m.tube(tone(hair,.86+.18*j),sequence(18,i=>point(k*(1.066+.061*cos(i+j*2.1)),.326-i*.076,
      .209+.04*sin(i+j*2.1))),r*.061,8)
  }
  for(let j=0;j<3;j++){
    ring(m,bronze,point(0,-1.703-.142*j,.148),r*.054,r*.015,16)
    m.bead(j===1?brass:gilt,point(0,-1.703-.142*j,.166),r*.04)
  }
}

function portrait(s:Stage) {
  const frame=s.fixed.getObjectByName('Nautilus · Gilt surround · family 2.616')
  if(!frame)return
  const scale=2.616/1024
  for(const [person,x,y,r] of [['woman',520,209,92],['elder child',691,375,69],['younger child',335,382,63]] as const) {
    put(frame,form('Family portrait · '+person,m=>cameo(m,person,r*scale)),(x-512)*scale,(320-y)*scale,.044)
  }
}

export function tableaux(s:Stage,v:Visit,id:string) {
  if (v.motif==='florida'&&id==='Conseil')s.company.push(()=>wreck(s))
  if (v.motif==='portrait'&&id==='Nemo')portrait(s)
}
