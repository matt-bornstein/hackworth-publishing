import { brass, gilt, ivory, paint, silver, tone, walnut } from '../../../furniture/finishes'
import { oval, pi, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { build } from '../london/atelier'
import { blueSteel, hinge, leather, obstacle, origin } from './joinery'
import { runningGear } from './wheels'

const {sin,cos} = Math
const chintz = paint('batiste',0xfdf0d2), piping = paint('damask',0x953e4b)

export function pram(s: Stage) {
  const root = hinge(s.live,'The Kensington perambulator')
  const ivoryWire = paint('lacquer',0xffedc5)
  const wheels = runningGear(root,'wire',ivoryWire,.327,[-.335,.257],[.364,.238])
  build(root,'A cane body on C-springs',m=>{
    for (const k of signs) {
      const x=k*.239
      m.rod(blueSteel,[x,.256,-.337],[x,.237,.366],.014)
      for (const side of signs) m.tube(blueSteel,[[x,.256,0],[x,.304,.347*side],
        [x,.442,.432*side],[x,.543,.369*side],[x,.561,.267*side]],
        [.017,.009,.015],9,18)
      m.tube(silver,[[x,.353,-.397],[x,.698,-.646],[x,.974,-.827],[x,.948,-.954]],.0127,11,17)
      m.bead(brass,[x,.948,-.954],.022)
    }
    m.rod(walnut,[-.264,.948,-.954],[.264,.948,-.954],.023,.023,16)
    m.mould(walnut,origin,[[.48,oval(.392,.785,.13)],[.52,oval(.467,.869,.177)]])
    const cane = paint('veneer',0xe0af6b)
    for (let i=0;i<72;++i) {
      const a=tau*i/72
      m.rod(cane,[.212*sin(a),.492,.432*cos(a)],[.263*sin(a),.782,.523*cos(a)],.0062)
    }
    for (let j=0;j<22;++j) {
      const f=j/22
      m.tube(tone(cane,.94+.16*sin(7*j)),sequence(144,i=>{
        const a=i*tau/144, interlace=.0057*cos(a*36+j*pi)
        return [(.22+.049*f+interlace)*sin(a),.515+.246*f,(.442+.089*f+interlace)*cos(a)]
      }),.0069,6,0,true)
    }
    m.turn(chintz,origin,[[.512,.208],[.746,.248],[.769,.27],[.789,.263],[.778,.237],[.562,.207]],44,1.98)
    m.bead(chintz,[0,.663,.009],[.237,.099,.422],26,14)
    for (let j=0;j<3;++j) m.tube(piping,sequence(23,i=>{
      const t=(i-11)/11
      return [.201*t,.756-.047*t*t,.034*j-.095]
    }),.0026,6)
    m.bead(chintz,[0,.77,-.218],[.152,.036,.113],19,9)
    for (const k of signs) {
      m.at([k*.264,.788,-.078],[0,0,pi/2],()=>{
        m.disc(blueSteel,origin,.035,.034)
        m.hoop(brass,[0,k*.016,0],.029,.004)
      })
    }
  })
  // Eight ribs, each with its own broad scalloped gore, gather on the
  // same two trunnions. The last gore can be tipped back for inspection.
  const ribs = sequence(8,j=>hinge(root,'Folding hood',[0,.787,-.078],m=>{
    const seam = (u:number,t:number):P => {
      const a=pi*(u-.5), angle=t*.247, bulge=.415*cos(a)+.016
      return [.268*sin(a),bulge*sin(angle),-bulge*cos(angle)]
    }
    m.patch(chintz,30,7,(u,t)=>[...seam(u,t),.84+.14*sin(t*pi)+.067*cos(31*u)])
    m.tube(j===7?piping:ivoryWire,sequence(29,i=>seam(i/28,.986)),.0055,7)
    for (const k of signs) {
      m.rod(leather,[.268*k,0,0],[.268*k,.004,-.021],.005)
      m.bead(gilt,[k*.271,0,-.012],.005)
    }
    if (j===7) m.tube(piping,sequence(148,i=>{
      const u=i/147,[x,y,z]=seam(u,1)
      return [x,y-.019*(1+cos(50*pi*u)),z+.002]
    }),.0022,6)
  }))
  const footprint = obstacle(s,root,.73,1.43,0,-.155)
  function place(x:number,z:number,yaw:number,distance:number,back:number) {
    root.position.set(x,0,z)
    root.rotation.y=yaw
    wheels(distance)
    ribs.forEach((rib,i)=>rib.rotation.x=(.238-.153*back)*i)
    footprint()
  }
  return {root,place}
}

export function nurseBag(s:Stage) {
  const wet = paint('batiste',0xe7e2d7)
  const cloth = hinge(s.live,'A bath flannel',origin,m=>{
    const hem = (u:number,t:number):P=>[(u-.5)*(.04+.19*t),-.26*t+.011*cos(12*u)*t,.019*sin(23*u-2*t)*t]
    m.patch(wet,36,12,(u,t)=>[...hem(u,t),.89+.1*sin(23*u-2*t)])
    for (const i of [.88,.92,.976]) m.tube(piping,sequence(36,j=>hem(j/35,i)),.00136,5)
  })
  const wool = paint('damask',0x9a4a35)
  const stocking = hinge(s.live,'A stocking for a cough',origin,m=>{
    m.tube(wool,sequence(37,i=>{
      const a=(i-18)*pi/17
      return [.087*sin(a),.009*cos(a),.104*cos(a)]
    }),.021,10)
    m.tube(wool,[[-.016,.02,.091],[.01,-.177,.121],[.071,-.203,.138]],.027,12,14)
    for (let i=0;i<7;++i) m.hoop(ivory,[.007,-.086-i*.008,.12],.027,.0015,16)
  })
  const leaf = hinge(s.live,'Forced rhubarb',origin,m=>{
    m.tube(paint('satin',0xb5473d),[[0,-.02,0],[0,.059,.012],[0,.112,0],[0,.192,.017]],
      [.007,.005,.0025],9,10)
    for (const k of signs) {
      const blade=(u:number,t:number):P=>[k*.082*u*(.025+sin(pi*t)**.527)*(.956+.074*sin(38*t)),
        .082+.128*t+.009*u*cos(38*t),.026*u*u+.009*sin(u*7+t*12)]
      m.patch(paint('batiste',0x617838),12,30,blade,false,k<0)
      for (let j=0;j<5;++j) m.tube(paint('satin',0xa5ad68),sequence(14,i=>
        blade(i/13,j*.173+.013*i)),[.0019,.0005],5)
    }
  })
  const bib = hinge(s.live,'The plain pinafore',origin,m=>{
    const cloth = (u:number,t:number):P=>[(u-.5)*(.144+.165*t),-.364*t,
      .011+.015*cos((u-.5)*pi)+.012*t*sin(28*u)+.043*t]
    m.patch(chintz,38,16,cloth)
    for (const k of signs) {
      m.tube(chintz,[[k*.059,-.014,.009],[k*.068,.061,-.046],[k*.07,.039,-.153]],.012,7,10)
      m.bead(gilt,[k*.054,-.021,.025],.0052)
    }
    m.tube(ivory,sequence(37,i=>cloth(i/36,.95)),.003,7)
  })
  return {cloth,stocking,leaf,bib}
}
