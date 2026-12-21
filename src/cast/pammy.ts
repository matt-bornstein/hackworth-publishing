import { ebony, ivory, paint, tone } from '../furniture/finishes'
import { model, radial, sequence, signs, tau, type P, type Workshop } from '../furniture/workshop'
import { actor } from '../world/acting'
import type { Stage } from '../world/stage'
import { contact, group, half } from '../world/workshop'
import { headpiece } from './ensemble'

const { cos, sin } = Math
const muslin = paint('batiste',0xfffcf2), lace = paint('satin',0xfff9e5)
const sash = paint('damask',0xb8d4dd), tie = paint('satin',0x6895ad)
const skin = paint('satin',0xffc7a0), blush = paint('satin',0xeead8b)
const honey = paint('satin',0xe7ab52), light = paint('satin',0xffdf87)
const origin: P = [0,0,0]

// A child's proportions, small patent button shoes, starched scallops and
// flyaway ringlets. The hem moves independently of the two bent knees.
function dress(m: Workshop) {
  m.turn(muslin,origin,[[-.034,.082],[.02,.083],[.082,.093],[.158,.089],
    [.185,.103],[.206,.092],[.219,.055]],40,.782)
  m.turn(skin,[0,.202,0],[[0,.036],[.072,.043]],22)
  for (const k of signs) {
    m.bead(muslin,[k*.096,.17,0],[.054,.061,.063],28,12)
    m.bead(lace,[k*.043,.2,.048],[.045,.009,.048],32,9)
    m.at([k*.052,.018,-.063],[.223,0,k*.51],()=>{
      m.bead(sash,origin,[.074,.038,.023],30,10)
      m.block(sash,[0,-.053,-.011],[.04,.133,.014],.005)
    })
  }
  for (let j=0;j<4;j++) {
    m.bead(ivory,[0,.161-.031*j,.073],.0054,11,6)
    m.bead(tie,[.001,.161-.031*j,.078],.0016)
  }
  m.turn(sash,origin,[[-.006,.092],[.017,.089],[.041,.089]],38,.786)
}

function skirt(m: Workshop) {
  const flute = (a: number, t: number): P => {
    const r = .089 + .081*t + t*(.014*sin(21*a)+.005*cos(36*a+.5))
    return [r*sin(a),-.319*t + .006*t*cos(a*13),r*.84*cos(a)]
  }
  m.patch(muslin,168,20,(u,v)=>[...flute(u*tau,1-v),.918+.082*sin(21*u*tau),u,v])
  for (const t of [.073,.77,.809,.936,.993]) {
    m.tube(t<.9 ? lace : sash,sequence(168,i=>flute(tau*i/168,t)),.0022,6,0,true)
  }
  radial(51,a=>{
    const [x,y,z] = flute(a,.995)
    m.bead(lace,[x,y-.003,z],.0067)
  })
}

function face(m: Workshop) {
  m.bead(skin,[0,.02,.011],[.095,.113,.099],56,28)
  m.bead(skin,[0,-.022,.046],[.079,.079,.066],46,26)
  for (const k of signs) {
    m.bead(skin,[k*.092,.012,.012],[.016,.027,.014],20,11)
    m.bead(blush,[k*.102,.012,.015],[.008,.019,.01],13,8)
    m.bead(skin,[k*.043,-.021,.087],[.031,.029,.016],25,14)
    m.tube(tone(honey,.54),[[k*.012,.042,.107],[k*.032,.047,.106],[k*.055,.041,.095]],
      [.0016,.0028,.001],6,14)
    for(let i=0;i<7;i++) m.bead(blush,[k*(.03+.004*i),-.014+.003*sin(i*7),.102-.00059*i],.0011)
  }
  m.bead(skin,[0,-.003,.108],[.014,.019,.01],22,11)
  m.bead(skin,[0,-.015,.113],[.011,.009,.01],24,10)
  m.tube(paint('satin',0xa84e49),[[-.021,-.039,.106],[0,-.043,.11],[.021,-.039,.106]],.0024,9,18)
  m.bead(honey,[0,.062,-.013],[.106,.109,.114],41,23)
  radial(38,(a,i)=>{
    const back = .5-.5*cos(a)
    const ring = sequence<P>(17,j=>{
      const t=j/16, r=.105*sin(t*1.53)+.007*t*cos(i)
      const curl = t*t*.009
      return [r*sin(a)+curl*cos(t*18), .164-(.101+.169*back)*t+.009*cos(8*t+i),
        1.133*r*cos(a)-.011+curl*sin(t*18)]
    })
    m.tube(i%4 ? honey : light,ring,[.007,.014,.012,.002],8,27)
    m.tube(light,ring.map(([x,y,z])=>[x+.012*sin(a),y+.002,z+.012*cos(a)]),.0012,5,27)
  })
  for (const k of signs) m.at([.048*k,.159,-.01],[0,0,k*.33],()=>{
    m.bead(sash,origin,[.055,.027,.018],25,10)
  })
  m.bead(tie,[0,.148,0],.016)
}

function arm(m: Workshop) {
  m.turn(muslin,origin,[[-.223,.026],[-.208,.03],[-.165,.034],[-.058,.041],[.007,.036]],24)
  m.hoop(sash,[0,-.211,0],.028,.0031)
  m.bead(skin,[0,-.244,0],[.019,.031,.021],22,13)
  for (let i=0;i<4;i++) m.bead(skin,[.008*i-.012,-.265,.005],[.0047,.014,.007],12,7)
  m.bead(skin,[-.017,-.245,.014],[.008,.018,.009])
}

function boot(m: Workshop) {
  m.turn(lace,origin,[[.052,.032],[.099,.028],[.153,.037],[.211,.036],[.245,.034]],24)
  m.hoop(lace,[0,.194,0],.037,.004)
  m.bead(ebony,[0,.037,.027],[.039,.034,.078],32,12)
  m.bead(tone(ebony,.63),[0,.015,.027],[.041,.014,.079],28,10)
  m.rod(ebony,[-.035,.061,.044],[.035,.061,.044],.007)
  m.bead(ivory,[.035,.064,.044],.0058)
}

export function nurseryVisit(s: Stage) {
  actor(s,'lady',-2.005,-.335,half,'listen',
    { name:'The nurse', color:'#fffdee', fit:person=>headpiece(s,person,'nurse',0,true) })
  const child = group(s.live)
  child.name = 'Pammy Buchanan'
  contact(child,0,.005,0,.58,.353)
  const waist = group(child,0,.501)
  waist.name='Pammy waist'
  waist.add(model('Sunday frock · pearl buttons',dress))
  const hem = group(waist)
  hem.name='Pammy hem'
  hem.add(model('Pin-tucked skirt',skirt))
  const head = group(waist,0,.322,.015)
  head.name='Pammy head'
  head.add(model('Pammy · honey-coloured curls',face))
  const eyes = group(head,0,.02,.103)
  eyes.name='Pammy eyes'
  eyes.add(model('Pammy · eyes',m=>{
    for (const k of signs) {
      m.bead(ivory,[k*.032,0,0],[.017,.009,.007],20,9)
      m.bead(tie,[k*.032,0,.006],.0073,16,9)
      m.bead(ebony,[k*.032,0,.011],.004,13,7)
      m.bead(lace,[k*.032+.002,.003,.014],.0017)
    }
  }))
  for(const k of signs){
    const foot = group(child,k*.053)
    foot.name=k<0?'Right shoe':'Left shoe'
    foot.add(model('Button shoes and ribbed stockings',boot))
    const sleeve = group(waist,k*.1,.166,0)
    sleeve.name=k<0?'Right sleeve':'Left sleeve'
    group(sleeve,0,-.25,0).name=k<0?'rightHand':'leftHand'
    sleeve.add(model('Gathered muslin sleeves',arm))
  }
  s.follow(4029,child.name,child,1.17)
  s.follow(4064,'Daisy Buchanan',s.live.getObjectByName('Daisy Buchanan')!)
}
