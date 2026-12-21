import { MeshStandardMaterial, PlaneGeometry, SpotLight } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, rosewood, silver, walnut } from '../../furniture/finishes'
import { front, oval, pi, radial, signs, tau, type P } from '../../furniture/workshop'
import { garland, rosette, screw } from '../../furniture/ornament'
import { moulding } from '../../world/interiors/studio'
import type { Stage } from '../../world/stage'
import { ball, canvasMap, group, half, lit, material, mesh, put, random, sign, spark } from '../../world/workshop'
import { clam, spiral } from './life'
import { action } from './log'
import type { Motif, Visit } from './story'
import { book, copper, fixture, form, green, ink, iron, oak, sable, steel, zero } from './yard'

const {sin,cos}=Math

// Fourteen small oils on either side of the two large seascapes. Each is
// an original painting for the stage, with its own horizon, weather and
// study in the foreground. No reproduction of an illustration or film set.
function pictures() {
  return material('Atlas of the twenty-eight small oils',()=>{
    const study=(c:CanvasRenderingContext2D,n:number)=>{
      const rng=random(12273*n+4316)
      const sky=['#31453c','#815039','#443953','#244551','#677077','#a77665'][n%6]
      const horizon=124+49*rng()
      const light=rng()*232+76
      const g=c.createLinearGradient(0,0,0,256)
      g.addColorStop(0,sky);g.addColorStop(horizon/256,'#e0b774')
      g.addColorStop((horizon+.5)/256,sky);g.addColorStop(1,'#122833')
      c.fillStyle=g;c.fillRect(0,0,384,256)
      const disk=(x:number,y:number,r:number,color:string)=>{
        c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()
      }
      disk(light,horizon-38*rng(),11+rng()*12,'#fff2b0')
      for(let j=0;j<2;j++) {
        c.beginPath()
        c.moveTo(0,horizon)
        for(let i=0;i<=60;i++)c.lineTo(i*6.4,horizon-(16+rng()*17)*(1+sin(i*.136+j+n)))
        c.lineTo(384,horizon);c.fillStyle=j?'#16302bcb':'#33211b7a';c.fill()
      }
      for(let i=0;i<571;i++) {
        const x=rng()*384
        c.fillStyle=Math.abs(x-light)<24?'#f6cc768b':'#fce7ad3a'
        c.fillRect(x,horizon+rng()*114,rng()*18,1.1)
      }
      if (n%4===0) {
        const x=165+60*rng()
        disk(x,251,102,'#2d1b19')
        disk(x,126,48,'#bb7650')
        disk(x-19,111,42,'#291916')
        disk(x+26,118,4,'#351d18')
        c.fillStyle='#e1c394';c.fillRect(x-31,161,75,16)
        c.beginPath();c.moveTo(x+24,107);c.lineTo(x+56,135);c.lineTo(x+16,137);c.fillStyle='#bb7650';c.fill()
      } else if(n%4===1) {
        for(let i=0;i<7;i++){
          const x=28+i*56,h=61+rng()*70
          c.fillStyle='#d6b072';c.fillRect(x,horizon-h,14,h)
          c.fillRect(x-4,horizon-h-11,22,12)
          c.fillStyle='#512a1c';c.fillRect(x+11,horizon-h,3,h)
        }
      } else {
        for(let j=0;j<n%5+1;j++){
          const x=46+282*rng(),y=horizon+rng()*55,q=.4+.51*rng()
          c.fillStyle=sky;c.fillRect(x-39*q,y,78*q,9*q)
          c.fillStyle='#301811';c.fillRect(x,y-80*q,3*q,81*q)
          for(let i=0;i<3;i++){
            c.fillStyle=i%2?'#c49368':'#eee1bd'
            c.fillRect(x-(14+i*4)*q,y-(75-i*25)*q,(28+i*8)*q,21*q)
          }
        }
      }
      for(let i=0;i<925;i++){
        c.fillStyle=i%2?'#f5d09032':'#21140f29'
        c.fillRect(rng()*384,rng()*256,1+7*rng(),.4+1.2*rng())
      }
    }
    const map=canvasMap(384*7,256*4,c=>{
      for(let n=0;n<28;n++) {
        c.save()
        c.translate((n%7)*384,Math.floor(n/7)*256)
        c.beginPath();c.rect(0,0,384,256);c.clip()
        study(c,n)
        c.restore()
      }
    })
    map.name='The small oils of the saloon'
    return new MeshStandardMaterial({map,roughness:.61})
  })
}

export function collection(s:Stage,x:number) {
  const centres:P[]=[]
  for(const k of signs) {
    for(let i=-2;i<=2;i++) centres.push([.659*i,1.64+k*1.037,.074])
    for(const j of signs) centres.push([k*1.329,1.629+j*.327,.074])
  }
  const drapery=paint('damask',0x8c3142)
  const surround=form('Folded tapestry and small frames',m=>{
    m.patch(drapery,143,9,(u,v)=>[
      (u-.5)*3.678,.143+3.068*v,.028*(.971+sin(u*143*pi*.25+.31*v)),
      .818+.21*cos(u*143*pi*.25+.31*v),u*4,v*3,
    ])
    for(const y of [.189,3.19]){
      m.rod(rosewood,[-1.929,y,.057],[1.929,y,.057],.057)
      for(const k of signs)m.bead(gilt,[1.899*k,y,.057],.079,18,8)
    }
    for(const pos of centres)m.at(pos,zero,()=>{
      m.block(sable,zero,[.586,.421,.047],.012)
      moulding(m,brass,[0,0,.024],.505,.342,.036,true)
      for(const k of signs)for(const j of signs)rosette(m,[k*.27,j*.189,.052],.019)
      m.block(gilt,[0,-.229,.021],[.18,.041,.012],.004)
      for(let i=-4;i<=4;i++)m.block(bronze,[i*.013,-.228,.028],[.006,.013+.006*sin(i),.002])
    })
  })
  const atlas=pictures()
  for(const k of signs) {
    const wall=fixture(s,surround.clone(),x+4.674*k,0,-1.342,-half*k)
    centres.forEach(([dx,y,z],i)=>{
      const n=i+(k<0?0:14)
      const face=new PlaneGeometry(.504,.342),uv=face.attributes.uv
      for(let j=0;j<uv.count;j++) uv.setXY(j,
        (n%7+.02+.96*uv.getX(j))/7,(3-Math.floor(n/7)+.02+.96*uv.getY(j))/4)
      mesh(wall,face,atlas,dx,y,z+.029).castShadow=false
    })
  }
}

export function stool() {
  return form('Low iron stool',m=>{
    m.turn(walnut,zero,[[.391,.192],[.404,.222],[.447,.224],[.457,.208]],38)
    m.hoop(copper,[0,.421,0],.223,.004)
    m.hoop(iron,[0,.157,0],.179,.013)
    radial(4,a=>m.at(zero,[0,a+.786,0],()=>{
      m.rod(iron,[0,.012,.214],[0,.414,.157],.018,.026,14)
      m.bead(ebony,[0,.017,.215],[.031,.017,.031])
      screw(m,[0,.454,.166],.014)
    }))
  })
}

export function cell(s:Stage,v:Visit,x:number) {
  // The first room is almost bare: one wooden table and five stools.
  // In the two supper passages three stools and the table are in play.
  if(!x&&v.beat==='meal') {
    for(const k of signs)fixture(s,stool(),k*2.641,0,-2.729,0,.472,.472)
    return
  }
  fixture(s,form('Table of the prisoners',m=>{
    for(const k of signs)for(const j of signs){
      m.turn(walnut,[k*.854,0,j*.341],[[0,.069],[.033,.054],[.177,.039],[.581,.056],[.69,.068]])
      m.hoop(bronze,[k*.854,.075,j*.341],.052,.007)
    }
    m.block(oak,[0,.737,0],[2.061,.097,.923],.017,.064)
    m.block(sable,[0,.666,0],[1.866,.124,.792],.013)
    m.outline(iron,[0,.726,0],oval(2.061,.923,.064),.007)
    for(let i=-2;i<=2;i++)m.block(sable,[0,.785,i*.153],[2.034,.001,.003])
  }),x+2.177,0,-2.564,0,2.064,.931)
  for(const [u,z] of [[.721,-2.561],[3.683,-2.599],[1.665,-1.64],[2.779,-1.709],[2.122,-3.381]]) {
    fixture(s,stool(),x+u,0,z,0,.486,.486)
  }
}

const exhibits: Partial<Record<Motif,string>> = {
  conch:'Conchifera',definition:'Meleagrina',slip:'Perle fine',tin:'La Perouse',
  legend:'St. Malo',journal:'P. Aronnax',masters:'Weber · Mozart',
  farewell:'Mobilis in mobili',alector:'Ténériffe',battery:'Électricité',
}
function reliquary(s:Stage,v:Visit) {
  const label=exhibits[v.motif]
  if(!label)return
  const cab=form('Study tray '+v.motif,m=>{
    m.turn(sable,zero,[[0,.374],[.038,.378],[.087,.28],[.13,.15],[.62,.119],[.77,.241],[.86,.254]],33)
    m.flutes(walnut,zero,24,[[.148,.139,.017],[.35,.14,.021],[.634,.138,.012]],.2)
    for(const y of [.202,.605])m.hoop(gilt,[0,y,0],.138,.009)
    m.block(rosewood,[0,.87,0],[.948,.072,.603],.016,.036)
    m.outline(gilt,[0,.897,0],oval(.931,.585,.042),.007)
    if(v.motif==='conch') {
      spiral(m,[-.219,1.046,0],.213,true)
      spiral(m,[.161,.991,.075],.111)
    } else if(v.motif==='definition'||v.motif==='slip') {
      clam(m,[-.094,.915,0],.266,1.084,true)
      m.hoop(brass,[.27,.91,.116],.031,.008)
      radial(23,a=>m.bead(ivory,[.184*sin(a)+.154,.922,.101*cos(a)+.145],.021,15,9))
    } else if(v.motif==='tin'){
      m.block(steel,[0,1.002,0],[.616,.183,.344],.029)
      for(let j=-2;j<=2;j++)m.rod(ivory,[-.231,1.103,j*.059],[.237,1.129,j*.049],.036)
    } else if(v.motif==='battery') {
      for(let j=-3;j<=3;j++){
        m.turn(j%2?copper:steel,[j*.113,.913,0],[[0,.053],[.26,.054],[.287,.031]],21)
        m.tube(brass,[[j*.113,1.196,0],[j*.113+.056,1.252,.017],[j*.113+.121,1.152,0]],.009,9,10)
      }
    } else {
      m.at([0,.912,0],[0,.118,0],()=>book(m,green,true))
      for(const k of signs)m.at([k*.306,.912,0],[0,k*.084,0],()=>book(m,ink))
      if(v.motif==='masters') for(let i=0;i<4;i++) m.tube(brass,[[.16,1.113,.084],[0,1.22+i*.016,.13],[-.16,1.113,.084]],.004,6,24)
    }
  })
  const g=fixture(s,cab,0,0,-2.796,0,.975,.636)
  sign(g,label,.517,.09,0,.833,.331,'#4e3623','#ffd982')
  if(v.motif==='tin')put(s.live,form('Tin dispatch lid',m=>{
    m.block(silver,[0,.176,0],[.613,.352,.021],.008)
    rosette(m,[0,.176,.021],.102,gilt)
    garland(m,[0,.077,.023],.467,gilt)
  }),0,1.146,-2.963)
}

/** A private floating case and the long paper roll which is to outlive
 * its author. Only the outside of the seal is visible. */
function folio(s:Stage) {
  const g=group(s.live,-.303,.787,-.049,-half)
  g.name='Dispatch case'
  g.add(form('The captain’s seal and dispatch case',m=>{
    m.at([0,.049,0],front,()=>{
      m.turn(copper,zero,[[-.201,.043],[-.181,.054],[.178,.054],[.193,.049]],31)
      for(const j of signs)m.hoop(brass,[0,j*.138,0],.055,.006)
      m.hoop(ebony,[0,-.181,0],.055,.004)
    })
    for(let i=0;i<3;i++)m.rod(ivory,[.086+i*.044,.024,-.086],[.086+i*.044,.024,.114],.024)
    m.at([.126,.051,0],[-half,0,0],()=>rosette(m,zero,.03,copper))
  }))
}

export function roomBusiness(s:Stage,v:Visit) {
  reliquary(s,v)
  if(['manuscript','baggage','ink','revision'].includes(v.motif))folio(s)
  if(v.motif==='list') {
    const wire=group(s.live,1.9,3.322,-2.367)
    wire.add(form('The plumb line',m=>{
      m.rod(brass,zero,[0,-1.333,0],.003)
      m.turn(copper,[0,-1.508,0],[[0,0],[.113,.054],[.139,.055],[.174,.016]],21)
    }))
    wire.name='Plumb bob'
  }
  if(v.motif==='camera') {
    const lamp=s.lightAt(1.339,1.631,-2.882,0xd5feff,0,12)
    const flash=spark(s.live,1.339,1.598,-2.771,0xc5ffff,1.121)
    lamp.name='Magnesium exposure'
    flash.name='Shutter flash'
  }
  if(v.motif==='dream'||v.motif==='blind'||v.motif==='palace'||v.motif==='enough') {
    const key=s.scene.children.find(o=>o instanceof SpotLight)
    if(!key)return
    const room=key.intensity
    const bulb=ball(s.live,lit(0xfce3b4),.124,.147,.124,-.68,2.81,1.23)
    action(s,p=>{
      const dark=v.motif==='dream'?p>=44:v.motif==='blind'?p<10.135:v.motif==='palace'?p>=25:true
      bulb.visible=!dark
      key.intensity=room*(dark?.16:1)
    })
  }
}
