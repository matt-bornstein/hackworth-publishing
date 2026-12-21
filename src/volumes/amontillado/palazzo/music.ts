import { brass, bronze, ebony, gilt, ivory, paint, rosewood, satinwood, silver, walnut } from '../../../furniture/finishes'
import { cabriole, garland, leaf, rosette, screw } from '../../../furniture/ornament'
import { front, mix, pi, radial, ring, sequence, signs, tau, type Workshop, type XY } from '../../../furniture/workshop'
import { group, plane, random } from '../../../world/workshop'
import { at, peak } from '../phrasing'
import { silkPanel } from './effects'
import { bureau, chair, table } from './joinery'
import { pigments } from './painting'
import { carve, claret, iron, origin, petrol, vellum, type Palace } from './shop'

const { sin,cos } = Math
const soundboard = paint('veneer',0xe9b961), green = paint('lacquer',0x25504d)

/** A short octave at the bass end. The plucked string is visible right
 * back to the hitch pin on the bent side. The raised lid pivots at the
 * spine, so the gilding underneath can be read from the player's bench. */
function cembalo(m:Workshop) {
  const shoulder=(u:number)=>-.26-.226*sin(pi*u*.7)-.594*u**2.5
  const box=(t:number):XY[] => [
    [.556-t,.791-t], ...sequence<XY>(23,j=>[.556-t-j*(1.094-2*t)/22,shoulder(j/22)+t]),
    [-.569+t,-1.069+t],[-.569+t,.791-t],
  ]
  m.mould(green,[0,.75,0],[[0,box(.011)],[.024,box(0)],[.057,box(.002)]])
  m.mould(soundboard,[0,.807,0],[[0,box(.03)],[.022,box(.03)]])
  m.mould(green,[0,.809,0],[[0,box(0)],[.146,box(0)]],false)
  m.mould(petrol,[0,.809,0],[[.146,box(.032)],[0,box(.032)]],false)
  m.face(rosewood,[0,.955,0],box(0),false,undefined,[box(.032)])
  for(const h of [.761,.933,.961]) m.outline(gilt,[0,h,0],box(.006),.005,7)
  for(const [x,z,a] of [[-.444,-.868,-2.61],[.412,-.176,2.391],[-.434,.79,-.68],[.429,.79,.64]])
    cabriole(m,walnut,[x,.76,z],a,.092,.041)
  m.block(rosewood,[0,.723,.902],[1.134,.064,.347],.011)
  for (const side of signs) {
    m.block(green,[side*.537,.81,.926],[.06,.156,.283],.006)
    m.tube(brass,[[side*.537,.949,.762],[side*.537,.911,.896],[side*.537,.883,1.056]],.007)
    rosette(m,[side*.537,.809,1.077],.029)
  }
  m.block(ebony,[0,.761,.944],[1.003,.021,.274],.005)
  m.block(walnut,[0,.914,.821],[1.112,.115,.055],.009)
  garland(m,[0,.918,.851],.72,gilt)
  rosette(m,[0,.919,.859],.037)
  const tuning: number[] = []
  for(let i=0;i<32;i++) {
    const x=.0305*(i-15.5)
    m.block(ivory,[x,.794,.954],[.0294,.045,.245],.003)
    m.rod(ebony,[x-.011,.817,1.048],[x+.011,.817,1.048],.0009)
    m.bead(satinwood,[x,.791,1.077],[.009,.009,.003])
    tuning.push(x)
    if(i<31 && ![0,2,6].includes(i%7)) {
      m.block(ebony,[x+.01525,.831,.911],[.018,.043,.146],.003)
      tuning.push(x+.01525)
    }
  }
  // Pierced rose and parchment ribs on the soundboard, below the wire.
  m.disc(ebony,[-.24,.831,.081],.107,.004,45)
  for(const a of [.087,.092,.106]) m.hoop(gilt,[-.24,.836,.081],a,.002,44)
  radial(16,a=>m.at([-.24,.837,.081],[0,a,0],()=>{
    m.outline(ivory,[0,0,.051],ring(.014,14,.046),.0019)
  }))
  m.at([-.24,.843,.081],[-pi/2,0,0],()=>rosette(m,origin,.024))
  for (let i=0;i<tuning.length;i++) {
    const t=i/(tuning.length-1), x=mix(-.495,.494,t), end=shoulder(1-t)+.095
    m.turn(brass,[x,.829,.712-.028*(i%2)],[[0,.004],[.056,.004],[.064,.003]],9)
    m.rod(iron,[x,.879,.71-.028*(i%2)],[x,.878,end],.0007,.0007,5)
    m.rod(bronze,[x,.829,end],[x,.885,end],.0025)
    m.block(rosewood,[x,.859,.561],[.012,.058,.019])
    m.rod(ivory,[x,.875,.56],[x+.009,.875,.541],.001)
  }
  m.tube(walnut,sequence(25,i=>[.501-i*1.002/24,.85,shoulder(i/24)+.146]),.023,11)
  m.block(ebony,[0,.913,.561],[1.061,.038,.071],.006)
  m.at([-.569,.956,0],[0,0,1.024],()=>{
    m.at([.569,0,0],origin,()=>{
      m.mould(green,origin,[[0,box(.012)],[.01,box(0)],[.034,box(.005)]])
      for(const t of [.044,.064,.103]) m.outline(gilt,[0,-.002,0],box(t),.0042,7)
      m.outline(satinwood,origin,ring(.283,47,.427),.01)
      m.at(origin,front,()=>{
        rosette(m,origin,.114)
        radial(17,a=>m.at(origin,[0,0,a],()=>{
          leaf(m,gilt,[0,.117,0],.142,.019,.042)
          m.bead(rosewood,[0,.193,.017],[.006,.026,.007])
        }))
      })
    })
  })
  m.rod(walnut,[.489,.874,.412],[-.082,1.747,.412],.011,.015,12)
  m.block(brass,[0,.963,.781],[.683,.036,.08],.007)
  m.at([0,.976,.76],[-.26,0,0],()=>{
    m.block(walnut,[0,.159,-.012],[.649,.338,.022],.009)
    m.block(rosewood,[0,.013,.028],[.653,.026,.071],.004)
  })
}

function musicLeaf() {
  return pigments('Partitura · corrente',1024,1088,c=>{
    const rng=random(17)
    c.fillStyle='#e6d2a0';c.fillRect(0,0,1024,1088)
    c.font='italic 64px Georgia, serif';c.fillStyle='#402824';c.fillText('Corrente',329,89)
    for(let j=0;j<9;j++) {
      const y=143+j*104
      for(let i=0;i<5;i++) c.fillRect(66,y+12*i,891,2)
      for(let i=0;i<6;i++) c.fillRect(67+i*177,y,2,49)
      for(let i=0;i<23;i++) {
        const x=94+i*37, b=y+Math.round(rng()*8)*6
        c.beginPath();c.ellipse(x,b,9,6,-.36,0,tau);c.fill()
        c.fillRect(x+7,b-37,2.1,37)
        if(rng()>.54) {
          c.beginPath();c.moveTo(x+8,b-37);c.quadraticCurveTo(x+28,b-29,x+15,b-11);c.fill()
        }
      }
    }
  })
}

function viola(m:Workshop) {
  // Carved waist and padded ribs of a little viola, resting on its back.
  const edge=(inset:number)=>sequence<XY>(116,i=>{
    const a=tau*i/116, x=sin(a),z=cos(a)
    const c=1-.382*Math.exp(-31*(z+.104)**2)+.141*Math.exp(-111*(z-.119)**2)
    return [x*(.116-inset)*c*(1+.113*z),z*(.197-inset)]
  })
  m.mould(walnut,origin,[[0,edge(.008)],[.027,edge(.003)],[.033,edge(.006)],[.061,edge(.006)]])
  m.mould(rosewood,origin,[[.061,edge(0)],[.068,edge(0)],[.076,edge(.009)]])
  m.outline(ebony,[0,.077,0],edge(.012),.0013,6)
  for(const k of signs) {
    const x=k*.054
    m.tube(ebony,[[x,.077,-.054],[k*.041,.077,-.035],[k*.059,.077,.024],
      [k*.064,.077,.047],[k*.054,.077,.053]],.0023,6,24)
    for(const z of [-.054,.053]) m.disc(ebony,[x,.078,z],.004,.002,14)
  }
  m.rod(rosewood,[0,.057,-.167],[0,.092,-.433],.022,.009)
  m.block(ebony,[0,.089,-.254],[.039,.014,.273],.003)
  m.block(ebony,[0,.089,.136],[.042,.016,.092],.003)
  m.block(satinwood,[0,.097,.027],[.049,.039,.007],.003)
  for(let j=0;j<4;j++) {
    const x=.006*(j-1.5),z=-.384-j*.015
    m.rod(silver,[x,.101,-.388],[x,.118,.024],.00067)
    m.rod(silver,[x,.118,.024],[x,.097,.121],.00067)
    m.rod(ebony,[-.022,.092,z],[.022,.092,z],.004)
    m.bead(ebony,[j%2?.03:-.03,.092,z],[.01,.014,.007])
  }
  m.at([0,.102,-.461],[0,0,pi/2],()=>{
    m.turn(rosewood,origin,[[-.021,.009],[-.012,.021],[0,.024],[.012,.021],[.021,.009]],16)
    screw(m,[0,.021,0],.008)
  })
  m.rod(rosewood,[.213,.012,.208],[.219,.012,-.516],.005)
  m.rod(vellum,[.204,.027,.208],[.21,.027,-.516],.003)
  for(const z of [.197,-.514]) m.block(ebony,[.211,.018,z],[.016,.025,.021],.002)
}

export function musicRoom(p: Palace) {
  const g=p.place('Spinetta · a score left open',[3.57,0,-2.724],-pi/2,1.268,2.236)
  carve(g,cembalo)
  const hinge=p.live('A breath under the score',[2.802,1.005,-2.724],-pi/2)
  const paper=group(hinge)
  const manuscript=musicLeaf()
  for(const k of signs) {
    const page=plane(paper,manuscript,.262,.292,k*.132,.145,.014)
    page.rotation.y=.046*k
  }
  const passing=at(25,'several'), rooms=at(25,'rooms'), still=at(25,'archway')
  p.s.script!.details.push((_t,line)=>{
    const p=line-10000
    paper.rotation.x=-.26+.127*peak(p,passing,rooms,still)
  })
  chair(p,1.86,-2.727,pi/2-.151,false)
  const bench=table(p,'Viola and bow · folded cloth',-3.151,-3.891,0,1.659,.837,.753)
  carve(bench,m=>{
    m.block(claret,[0,.762,0],[1.218,.018,.674],.005)
    m.at([.096,.772,.042],[0,pi/2-.073,0],()=>viola(m))
    m.turn(brass,[.55,.756,-.166],[[0,.041],[.019,.043],[.024,.039]],21)
    m.bead(paint('lacquer',0xb9813b),[.549,.778,-.166],[.031,.011,.029])
  })
  chair(p,-3.391,-2.879,pi-.184)
  bureau(p,-4.784,-2.871,pi/2,true)
  silkPanel(p,3.207,-4.531,0,2.554,2.194,true)
  silkPanel(p,-3.071,-1.114,pi,2.16,2.203)
}
