import { Vector3, type Object3D } from 'three'
import { brass, ivory, paint, silver, walnut } from '../../furniture/finishes'
import { radial, signs, type P } from '../../furniture/workshop'
import { ball, glass, group, put } from '../../world/workshop'
import { arc, ease, mix, ramp, type Log } from './log'
import type { Player } from './story'
import type { Held } from './wardrobe'
import { form, ink, iron, oak, rope, zero } from './yard'

const {sin,cos}=Math
type Flight=[p:number,x:number,y:number,z:number,yaw?:number,roll?:number,pitch?:number]

/** Paths for scenery, creatures and flying objects, in the parent's frame. */
export function track(r:Log,node:Object3D,...keys:Flight[]) {
  r.frame(p=>{
    const i=Math.max(0,keys.findLastIndex(([at])=>p>=at))
    const a=keys[i],b=keys[i+1]??a,u=ramp(p,a[0],b[0])
    node.position.set(mix(a[1],b[1],u),mix(a[2],b[2],u),mix(a[3],b[3],u))
    node.rotation.set(mix(a[6]??0,b[6]??0,u),mix(a[4]??0,b[4]??0,u),mix(a[5]??0,b[5]??0,u),'YXZ')
  })
  return node
}

export function show(r:Log,node:Object3D,from:number,to=r.end+1) {
  r.frame(p=>node.visible=p>=from&&p<to)
}

export function property(r:Log,id:Player,kind:Held,from:number,to=r.end+1) {
  r.frame(p=>r.part(id,'Nautilus · Property · '+kind).visible=p>=from&&p<to)
}

export function socket(r:Log,id:Player,side='rightHand',offset:P=zero) {
  return r.part(id,side).localToWorld(new Vector3(...offset))
}

/** Keep the object in the live scene rather than under a hidden actor.
 * The hand and item use the *current* sampled rig, including on rewind. */
export function hold(r:Log,node:Object3D,who:Player,from=r.start,to=r.end+1,side='rightHand',offset:P=zero) {
  r.loose(node)
  r.frame(p=>{
    if(p<from||p>=to)return
    node.visible=r.pivot(who).visible
    node.position.copy(socket(r,who,side,offset))
    r.part(who,side).getWorldQuaternion(node.quaternion)
  })
}

export function join(r:Log,first:Player,second:Player,at:P,from:number,to:number,left=false) {
  const grip=(p:number)=>p>=from&&p<to?at:undefined
  r.reach(first,'right',grip)
  r.reach(second,left?'left':'right',grip)
}

const axis=new Vector3(0,1,0)
export function cable(r:Log,name:string,a:()=>Vector3,b:()=>Vector3,radius=.012) {
  const wire=put(r.s.live,form(`Line · ${name}`,m=>m.rod(rope,[0,0,0],[0,1,0],radius)),0,0,0)
  r.frame(()=>{
    wire.position.copy(a())
    const delta=b().sub(wire.position)
    wire.scale.y=Math.max(.001,delta.length())
    wire.quaternion.setFromUnitVectors(axis,delta.normalize())
  })
  return wire
}

export function splash(r:Log,at:P,from:number,to:number,size:number,color=0xb6e5f1) {
  const g=group(r.s.live,...at)
  g.name='Breaking spray'
  const drops=Array.from({length:23},()=>ball(g,glass(color,.64),.032,.102,.035,0,0,0))
  r.frame(p=>{
    g.visible=p>=from&&p<to
    const f=ramp(p,from,to)
    drops.forEach((d,i)=>{
      const a=i*2.4,h=arc(f,0,1)
      d.position.set(sin(a)*f*size,.025+size*h*(.28+.16*(i%5)),cos(a)*f*size)
      d.scale.setScalar(size*(1.13-f))
      d.rotation.z=.37*cos(a)
    })
  })
  return g
}

export function weapon(r:Log,kind:'harpoon'|'axe'|'pick'|'knife'|'gun'|'staff') {
  return put(r.s.live,form('Tool · '+kind,m=>{
    if(kind==='knife') {
      m.rod(walnut,[0,-.08,0],[0,.078,0],.022,.015)
      m.rod(brass,[-.052,.071,0],[.052,.071,0],.009)
      m.bead(silver,[0,.194,0],[.019,.151,.005],24,12)
    } else if(kind==='axe'||kind==='pick') {
      m.rod(oak,[0,-.231,0],[0,.654,0],.02,.026)
      m.block(iron,[0,.621,.02],[.074,.083,.151],.019)
      if(kind==='axe') {
        m.block(iron,[0,.604,.134],[.044,.141,.122],.019)
        m.bead(silver,[0,.586,.186],[.018,.114,.046])
      }else m.tube(iron,[[0,.573,-.257],[0,.62,0],[0,.57,.263]],[.007,.038,.006],13,20)
    } else if(kind==='gun') {
      m.block(walnut,[0,.01,.112],[.061,.081,.66],.021)
      m.block(walnut,[0,-.023,-.249],[.062,.132,.239],.019)
      m.rod(iron,[0,.083,-.042],[0,.083,.793],.029,.023)
      m.rod(brass,[0,.125,.506],[0,.125,.676],.017)
      m.tube(brass,[[0,-.012,.037],[0,-.103,.059],[0,-.021,.124]],.006,8,12)
    } else {
      m.rod(oak,[0,-.728,0],[0,.872,0],.018,.016)
      for(let j=0;j<11;j++)m.hoop(rope,[0,-.041+.009*j,0],.019,.004)
      if(kind==='harpoon') {
        m.rod(iron,[0,.73,0],[0,1.227,0],.023,.002)
        for(const k of signs)m.rod(silver,[0,1.151,0],[k*.063,.988,0],.018,.003)
        for(let i=0;i<8;i++)m.hoop(brass,[0,.772+.008*i,0],.021,.003)
      }
    }
  }),0,0,0)
}

/** Released missiles have an authored world-space departure. A direct
 * seek never has to read the thrower's arm from a previous frame. */
export function castOff(r:Log,item:Object3D,from:number,to:number,launch:P,target:P,height=.4) {
  r.loose(item)
  r.frame(p=>{
    if(p<from)return
    const t=ramp(p,from,to)
    item.position.set(mix(launch[0],target[0],t),mix(launch[1],target[1],t)+height*arc(t,0,1),mix(launch[2],target[2],t))
    const path=new Vector3(...target).sub(new Vector3(...launch))
    path.y+=4*height*(1-2*t)
    item.quaternion.setFromUnitVectors(axis,path.normalize())
  })
}

export function fog(r:Log,at:P,rise:number,clear:number,shade=0xbfcbd5) {
  const bank=group(r.s.live,...at)
  bank.name='Fog bank'
  radial(19,(a,i)=>ball(bank,glass(shade,.28),4.3,1.3+.8*sin(i),1.29,i*1.12-10,cos(a),sin(i*3)))
  r.frame(p=>{
    bank.visible=p<clear
    bank.position.y=at[1]+ease(p,rise,clear)*7
    bank.scale.y=1.4-ease(p,rise,clear)
  })
  return bank
}

export function parcel(r:Log,kind:'bundle'|'pages'|'bar'|'fruit'|'coin'|'pearl'|'stone') {
  return put(r.s.live,form('Cargo · '+kind,m=>{
    switch(kind) {
      case 'bundle':
        m.block(paint('damask',0xbdc5ab),zero,[.37,.17,.229],.06)
        for(const k of signs)m.rod(rope,[k*.112,.09,-.113],[k*.112,.09,.113],.008)
        break
      case 'pages':
        for(let i=0;i<5;i++)m.block(ivory,[0,.003*i,0],[.166,.0028,.234])
        for(let i=0;i<9;i++)m.block(ink,[0,.015,.081-.019*i],[.112,.001,.002])
        break
      case 'bar':
        m.block(brass,zero,[.203,.059,.101],.009)
        m.hoop(brass,[0,.03,0],.018,.003)
        break
      case 'fruit':
        m.bead(oak,zero,[.111,.132,.113],26,15)
        for(let i=0;i<3;i++)m.bead(walnut,[sin(i*2.1)*.03,.126,cos(i*2.1)*.03],.011)
        break
      case 'coin':
        m.disc(brass,zero,.038,.008,28)
        m.hoop(brass,[0,.006,0],.034,.002)
        break
      case 'pearl':m.bead(ivory,zero,.043,32,16);break
      case 'stone':m.bead(iron,zero,[.057,.042,.062],11,7);break
    }
  }),0,0,0)
}
