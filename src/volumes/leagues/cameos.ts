import { brass, bronze, ebony, gilt, ivory, paint, rosewood, silver, tone, walnut } from '../../furniture/finishes'
import { front, oval, pi, radial, sequence, signs, tau } from '../../furniture/workshop'
import { leaf, rosette, screw } from '../../furniture/ornament'
import { eye } from './life'
import { copper, form, green, ink, iron, oak, pane, ring, rope, steel, stud, zero } from './yard'

const {sin,cos}=Math
const vermilion=paint('lacquer',0xd9472a), mint=paint('satin',0x90c5b4)

export const cameos={
  patch:()=>form('The Liverpool patch',m=>{
    m.at(zero,front,()=>{
      const edge=(dy:number)=>oval(.672+dy,.539+dy,.051)
      const hole:[number,number][]=[[-.192,.134],[.192,.134],[0,-.197]]
      for(const s of signs)m.face(steel,[0,.035*s,0],edge(0),s<0,undefined,[hole])
      m.outline(bronze,zero,edge(0),.038)
      m.outline(ink,zero,hole,.037)
      for(const s of signs)for(let j=-2;j<=2;j++)screw(m,[j*.139,.037,s*.217],.022)
    })
  }),
  cliffs:()=>form('Pocket cape',m=>{
    for(let j=-3;j<=3;j++) {
      const h=.237+.207*cos(j*1.262)
      m.at([.104*j,.066,0],[0,j,.053*j],()=>{
        m.turn(iron,zero,[[0,.137],[h*.53,.097],[h+.121,.078]],7)
        m.turn(ivory,zero,[[h+.042,.118],[h+.129,.092],[h+.179,.023]],8)
      })
    }
    m.bead(mint,zero,[.542,.081,.337],34,9)
  }),
  soles:()=>form('Two leaden soles',m=>{
    for(const s of signs)m.at([s*.164,0,0],[0,.021,-s*.114],()=>{
      m.block(iron,zero,[.213,.472,.074],.024,.094)
      m.block(steel,[0,.014,.043],[.22,.312,.046],.012,.082)
      for(let j=0;j<5;j++)m.block(ink,[0,-.104+j*.054,.076],[.188,.016,.018],.004)
      for(const k of signs)stud(m,brass,[k*.053,-.197,.044],.017)
    })
  }),
  tin:()=>form('Embossed tin',m=>{
    m.block(steel,zero,[.732,.32,.399],.024)
    m.block(silver,[0,.149,0],[.733,.091,.416],.017)
    m.outline(gilt,[0,.121,0],oval(.744,.423,.023),.009)
    rosette(m,[0,0,.206],.089)
    for(const k of signs) {
      m.block(brass,[.267*k,.014,0],[.024,.341,.451],.004)
      stud(m,gilt,[.267*k,.015,.23],.026)
    }
  }),
  breadfruit:()=>form('Breadfruit',m=>{
    m.bead(green,zero,[.264,.298,.253],32,20)
    for(let j=-4;j<=4;j++)radial(21,(a,i)=>{
      const f=cos(j*.287), t=a+j*.151
      m.bead(tone(oak,.9+.22*sin(i*40+j)),[.263*f*sin(t),.298*sin(j*.287),.253*f*cos(t)],.049,8,4)
    })
    m.rod(walnut,[0,.3,0],[.1,.431,0],.024)
    for(const k of signs)m.at([.038,.336,0],[.136,0,k*1.334],()=>leaf(m,mint,zero,.229,.066))
  }),
  joey:()=>form('Wallaby in a pouch',m=>{
    m.turn(rosewood,zero,[[0,.163],[.071,.227],[.316,.266],[.337,.271]],26,.74)
    m.block(rope,[0,.155,.182],[.293,.223,.068],.031,.071)
    m.bead(oak,[0,.446,0],[.17,.162,.147],24,14)
    m.bead(ebony,[0,.409,.142],[.047,.033,.051],18,9)
    for(const k of signs) {
      m.at([k*.09,.61,0],[0,0,-k*.294],()=>m.bead(oak,zero,[.046,.127,.046],17,10))
      eye(m,[k*.079,.479,.125],.033)
      m.bead(oak,[k*.155,.326,.112],[.043,.057,.046],14,8)
    }
    for(let i=-3;i<=3;i++)m.bead(ivory,[i*.031,.197,.218],.008)
  }),
  brush:()=>form('Red sable',m=>{
    m.turn(green,zero,[[-.451,.03],[-.384,.039],[.043,.04],[.211,.056]])
    m.turn(silver,zero,[[.121,.066],[.184,.071],[.237,.092]])
    for(let j=-3;j<=3;j++) m.tube(vermilion,[[0,.217,0],[.024*j,.306,0],[.046*j,.436,.031*sin(j)]],
      [.026,.023,.009],9,7)
    for(const y of [.124,.207,.231])m.hoop(gilt,[0,y,0],.078,.012)
  }),
  polyp:()=>form('Polyp',m=>{
    m.turn(vermilion,zero,[[0,.236],[.146,.127],[.267,.192],[.31,.142],[.213,.073]],29)
    radial(32,a=>{
      const q=.541+.133*sin(14*a)
      m.tube(mint,[[.154*sin(a),.257,.154*cos(a)],[.287*sin(a),.391,.287*cos(a)],
        [.332*sin(a+.15),q,.332*cos(a+.15)]],[.021,.011,.016],7,9)
      m.bead(gilt,[.332*sin(a+.15),q,.332*cos(a+.15)],.029)
    })
  }),
  hourglass:()=>form('Sand glass',m=>{
    for (const k of signs) {
      m.disc(walnut,[0,.357*k,0],.242,.061,32)
      m.hoop(brass,[0,.361*k,0],.244,.01,32)
      m.at(zero,[0,0,k>0?0:pi],()=>{
        m.turn(pane,zero,[[0,.023],[.069,.056],[.194,.152],[.254,.155],[.316,.113],[.326,.073]],34)
        if(k===1)m.turn(gilt,zero,[[0,.017],[.189,.136],[.231,.136]],28)
        else m.turn(gilt,zero,[[.169,.013],[.301,.122],[.324,.072]],23)
      })
    }
    m.disc(gilt,[0,-.114,0],.007,.263)
    radial(3,a=>m.disc(brass,[.214*sin(a),0,.214*cos(a)],.019,.67))
  }),
  wagon:()=>form('The miners’ train',m=>{
    m.block(iron,[0,.126,0],[.77,.082,.431],.013)
    m.block(walnut,[0,.319,0],[.694,.314,.352],.009)
    for(let i=0;i<21;i++)m.bead(ebony,[.221*sin(2*i),.462+.079*cos(5*i),.143*cos(i)],.087,7,4)
    for(const k of signs)for(const j of signs) {
      m.block(bronze,[k*.256,.346,j*.184],[.061,.32,.023])
      ring(m,steel,[k*.237,.107,j*.207],.093,.021)
      stud(m,copper,[k*.237,.107,j*.207],.026)
      radial(7,a=>m.rod(brass,[k*.237,.107,j*.207],[k*.237+.095*sin(a),.107+.095*cos(a),j*.207],.008))
    }
  }),
  pencil:()=>form('Pencil in the margin',m=>{
    m.at(zero,[0,0,-.421],()=>{
      m.turn(vermilion,zero,[[-.483,.056],[.349,.056]],6)
      m.turn(oak,zero,[[.349,.056],[.469,.014]],6)
      m.turn(ink,zero,[[.469,.014],[.518,0]],9)
      m.disc(silver,[0,-.43,0],.061,.087)
      for(let j=0;j<5;j++)m.hoop(brass,[0,-.466+j*.017,0],.062,.004)
    })
  }),
  bellows:()=>form('Concertina bellows',m=>{
    for(let j=-4;j<=4;j++){
      m.block(j%2?vermilion:ink,[0,j*.062,0],[.529-.067*(j%2),.076,.331],.009)
      m.outline(gilt,[0,j*.062,0],oval(.528-.067*(j%2),.331,.014),.006)
    }
    for(const k of signs)m.block(oak,[0,k*.28,0],[.749,.061,.387],.011)
    m.rod(brass,[.203,0,0],[.501,.077,0],.091,.028,18)
  }),
  bunk:()=>form('The steady bed',m=>{
    for(const k of signs) for(const j of signs){
      m.disc(walnut,[k*.394,.173,j*.239],.033,.346)
      m.bead(gilt,[k*.394,.364,j*.239],.041)
    }
    m.block(ivory,[0,.197,0],[.78,.111,.411],.024,.046)
    m.block(green,[.109,.263,0],[.562,.029,.418],.011)
    m.bead(creamPillow,[-.264,.285,0],[.104,.053,.179],21,9)
  }),
  roof:()=>form('Roof and chimney',m=>{
    m.block(ivory,zero,[.733,.383,.362],.019)
    for (const k of signs)m.at([.202*k,.291,0],[0,0,-k*.459],()=>{
      for(let j=-4;j<=4;j++)m.block(vermilion,[0,0,j*.053],[.501,.049,.051],.006)
    })
    m.block(walnut,[.206,.335,-.062],[.086,.27,.089])
    m.block(ink,[0,-.04,.182],[.148,.29,.026])
    for(const k of signs)stud(m,gilt,[k*.219,.037,.19],.061)
  }),
  bolt:()=>form('Noisy bolt',m=>{
    m.turn(brass,zero,[[-.284,.131],[-.237,.124],[.207,.124],[.22,.151]],23)
    m.tube(silver,sequence(161,i=>[.129*sin(i*tau/23),-.233+.00251*i,.129*cos(i*tau/23)]),.019,7)
    m.disc(iron,[0,.336,0],.221,.221,6)
    m.block(ebony,[0,.446,0],[.344,.016,.047])
  }),
}
const creamPillow=paint('damask',0xffedc4)
