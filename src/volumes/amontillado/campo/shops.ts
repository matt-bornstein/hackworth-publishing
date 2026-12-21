import { brass, bronze, ebony, gilt, ivory, paint, silver, tone, type Paint } from '../../../furniture/finishes'
import { cabriole, garland, rosette, shell } from '../../../furniture/ornament'
import { front, pi, sequence, signs, tau, type Workshop, type XY } from '../../../furniture/workshop'
import { grille, scroll } from '../../../world/grounds/forge'
import { half } from '../../../world/workshop'
import { volto } from './market'
import { candlelight, chestnut, dye, face, glass, indigo, iron, istria, linen, oak, panel, piercing, rectangle, rim,
  rosso, stone, vault, velvet, verde, zero } from './stonework'

const { cos,sin } = Math

export type Trade = 'inks'|'porcelain'|'masks'|'books'|'silk'|'chandler'

// Project the transom over the left and right casements. The warm wall
// and curtains are well behind the actual lead and glass, so a sidelong
// view reveals the depth of each room and the individual objects for sale.
function transom(m: Workshop, r: number, y: number, z: number) {
  m.rod(chestnut,[-r,y,z],[r,y,z],.028)
  const curve = (size: number) => sequence<[number,number,number]>(31,i=>
    [size*cos(pi*i/30),y+size*sin(pi*i/30),z])
  m.tube(oak,curve(r),.031,9)
  m.tube(brass,curve(.44*r),.013,7)
  m.tube(brass,curve(.18*r),.018,7)
  for (let j=1;j<10;j++) {
    const x=cos(pi*j/10), h=sin(pi*j/10)
    m.rod(iron,[.19*r*x,y+.19*r*h,z],[r*x,y+r*h,z],.008)
    m.bead(gilt,[.44*r*x,y+.44*r*h,z+.008],.016)
  }
}

function lightwell(m: Workshop,w: number,h: number, lit: boolean) {
  const p = lit ? candlelight : paint('filament',0x8592a1)
  m.patch(p,10,10,(u,v)=>{
    const light = .057+.49*sin(u*pi)**.7*(.41+.59*sin(pi*v))
    return [(u-.5)*w,v*h,-.893,light]
  })
  for (const k of signs) {
    m.block(tone(chestnut,.71),[k*w/2,h/2,-.61],[.057,h,.581])
    m.patch(lit?velvet:indigo,18,12,(u,v)=>{
      const tuck = .15+.124*cos(v*2*pi)
      const fold = cos(19*u+3*v)
      return [k*(w*.5-.038-tuck*u),h*v,-.599+.039*fold,.86+.13*fold,u*.61,v*h]
    })
  }
}

export function foldingShutter(m: Workshop, p: Paint) {
  for (const k of signs) {
    m.block(p,[k*.209,.746,0],[.066,1.485,.062],.005)
    m.block(p,[0,.742+k*.683,0],[.421,.116,.068],.005)
    for (const h of [.227,1.244]) {
      m.block(iron,[0,h,.048],[.48,.036,.016],.004)
      m.bead(iron,[k*.18,h,.063],.011)
    }
  }
  for (let i=0;i<19;i++) {
    const y = .139+i*.067
    m.at([0,y,0],[-.656,0,0],()=>{
      m.block(tone(p,.88+.094*sin(i*1.24)),zero,[.357,.061,.018])
    })
  }
}

export function upperWindow(m: Workshop, lit: boolean) {
  const shape = vault(0,0,1.52,.52)
  lightwell(m,1.09,2.06,lit)
  face(m,glass,-.164,shape)
  rim(m,istria,shape,[[-.017,-.211,.54],[-.017,.039],[.004,.086],[.069,.086],[.082,.04],[.122,.041],[.122,-.008]])
  m.block(istria,[0,-.054,.065],[1.393,.123,.289],.013)
  transom(m,.506,1.52,-.136)
  for (const k of [-1,0,1]) {
    m.block(oak,[k*.486,.753,-.122],[.048,1.489,.053],.004)
    const y = .76+.464*k
    m.block(chestnut,[0,y,-.146],[.948,.025,.033])
  }
  m.at([0,2.077,.084],[0,0,0],()=>shell(m,zero,.144,stone))
}

/** Bow-front balcony with bent flat-iron scrolls and actual open gaps. */
export function balcony(m: Workshop) {
  m.block(stone,[0,-.156,.281],[1.691,.137,.621],.019)
  for (const k of signs) {
    m.at([k*.535,0,0],[0,-half,0],()=>{
      scroll(m,iron,[[0,-.542],[.144,-.469],[.37,-.257],[.468,-.279],[.463,-.383],[.389,-.366]],0,.044,.071)
    })
    m.at([k*.771,0,.277],[0,half,0],()=>{
      for (const y of [.053,.818]) m.block(iron,[0,y,0],[.57,.035,.041],.004)
      m.at([0,.423,0],zero,()=>grille(m,.51,.711,iron))
    })
  }
  for (const y of [.054,.786,.833]) {
    m.block(y>.8?brass:iron,[0,y,.564],[1.578,.032,.046],.005)
  }
  for (let j=-2;j<=2;j++) {
    const x = j*.386
    m.rod(iron,[x,-.079,.562],[x,.859,.562],.017)
    m.bead(brass,[x,.873,.562],.032)
    if (j!==2) m.at([x+.193,.414,.555],zero,()=>grille(m,.35,.694,iron))
  }
}

// A carved door can be reused with a different scale. Its actual width is
// 1.36 m; the quoin, voussoir and wall aperture are cut around that width.
export function door(m: Workshop, polished: boolean) {
  const timber = polished?chestnut:dye(oak,0x497069)
  const shape = vault(0,.008,2.255,.68)
  rim(m,stone,shape,[[0,-.311,.55],[0,.031],[.028,.062],[.055,.052],
    [.055,.035],[.15,.035],[.17,.074],[.187,.055],[.187,-.008]])
  const lunette = vault(0,2.233,2.255,.669)
  face(m,tone(candlelight,.416),-.32,lunette)
  face(m,glass,-.193,lunette)
  transom(m,.647,2.255,-.143)
  m.block(istria,[0,.045,-.061],[1.417,.09,.355],.014)
  for (const k of signs) {
    m.block(timber,[.338*k,1.149,-.216],[.669,2.184,.134],.01)
    for (const [h,height] of [[.497,.581],[1.153,.426],[1.798,.605]]) {
      const path = rectangle(.339*k,h,.398,height)
      panel(m,tone(timber,1.23),path,-.155,-.128)
      rim(m,chestnut,path,[[0,-.12],[.023,-.09],[.037,-.094],[.044,-.134],[.066,-.129],[.073,-.152]])
      if (h>1.3) {
        shell(m,[.339*k,h-.088,-.113],.19,brass)
        garland(m,[.339*k,h-.166,-.111],.328,gilt)
      }
    }
    for (const j of [0,1,2]) {
      const y = .197+.954*j
      m.block(iron,[k*.611,y,-.103],[.142,.049,.025],.006)
      m.rod(bronze,[.672*k,y-.057,-.077],[.672*k,y+.057,-.077],.019)
    }
    for (let j=0;j<11;j++) {
      const y = .128+.197*j
      m.bead(brass,[k*.047,y,-.139],[.012,.012,.012])
    }
    rosette(m,[.354*k,1.226,-.119],.079)
    m.at([.354*k,1.142,-.068],front,()=>m.hoop(bronze,zero,.088,.014,27,7))
    m.bead(gilt,[.354*k,1.228,-.075],[.026,.03,.036])
  }
  const lock: XY[] = [[-.041,-.063],[.04,-.063],[.056,0],[.017,.035],[0,.077],[-.02,.032],[-.057,0]]
  m.at([.104,1.217,0],zero,()=>{
    panel(m,brass,lock,-.143,-.129,.003)
    m.bead(ebony,[0,.015,-.127],[.009,.012,.004])
    m.block(ebony,[0,-.009,-.127],[.011,.034,.004])
  })
}

export function shopwindow(m: Workshop) {
  m.at([0,.539,0],zero,()=>{
    const opening = vault(0,0,1.673,.844)
    lightwell(m,1.751,2.53,true)
    face(m,glass,-.092,opening)
    rim(m,istria,opening,[[-.011,-.29,.51],[-.011,.047],[.018,.083],[.029,.077],[.034,.056],
      [.052,.068],[.071,.068],[.074,.029],[.112,.028],[.112,-.008]])
    transom(m,.829,1.673,-.071)
    for (const j of [-2,-1,0,1,2]) {
      m.block(chestnut,[.409*j,.833,-.068],[j%2===0 ? .042 : .014,1.672,.049],.003)
    }
    for (const h of [.016,.579,1.129]) {
      m.block(chestnut,[0,h,-.06],[1.684,.038,.046],.004)
      m.block(oak,[0,h,-.425],[1.715,.039,.642],.005)
      m.rod(brass,[-.817,h-.003,-.033],[.817,h-.003,-.033],.008)
    }
    m.block(stone,[0,-.061,0],[1.951,.128,.447],.015)
    m.block(rosso,[0,-.064,.224],[1.831,.055,.006],.002)
  })
}

function jar(m:Workshop,p:Paint, high:boolean) {
  const top = high ? .278 : .211
  m.turn(p,zero,[[0,.056],[.012,.063],[.024,.06],[.045,.073],[top-.042,.075],[top-.029,.061],
    [top-.028,.036],[top,.036]],16)
  m.turn(verde,[0,top,0],[[0,.044],[.013,.046],[.018,.027],[.035,.022],[.047,.002]],16)
  m.disc(linen,[0,.103,0],.075,.076,20)
  for (const y of [.069,.138,top]) m.hoop(brass,[0,y,0],y===top ? .042 : .076,.002,16,4)
  m.tube(iron,[[-.024,.101,.072],[-.009,.121,.074],[.005,.094,.076],[.016,.117,.074],[.026,.101,.073]],.003)
}

function cup(m: Workshop,p: Paint) {
  m.turn(istria,zero,[[0,.066],[.011,.066],[.025,.129],[.032,.131],[.029,.109],[.023,.054]],24)
  m.turn(p,zero,[[.017,.041],[.036,.043],[.061,.067],[.125,.079],[.124,.073],[.061,.058],[.045,.014]],22)
  m.hoop(brass,[0,.123,0],.076,.002,25)
  m.tube(p,[[.069,.114,0],[.117,.111,0],[.125,.09,0],[.109,.064,0],[.061,.063,0]],.008,6,13)
}

const jackets = [dye(ebony,0x723328),dye(ebony,0x2a4943),dye(ebony,0x814926),indigo]
function book(m: Workshop,j: number) {
  const h = .212+.045*(j%3)
  const binding = jackets[j%4]
  m.block(linen,[0,h/2,0],[.059,h,.162],.003)
  for (const k of signs) m.block(binding,[k*.032,h/2,0],[.007,h+.011,.18],.002)
  m.turn(binding,[0,0,.085],[[0,.034],[h,.034]],10,.43)
  for (const y of [.02,h-.026,h*.72,h*.48]) m.rod(brass,[-.033,y,.096],[.033,y,.096],.0024)
  m.block(linen,[0,.612*h,.1],[.057,.032,.003])
}

function candlestick(m:Workshop,p:Paint) {
  m.turn(p,zero,[[0,.063],[.009,.08],[.018,.071],[.032,.041],[.045,.02],[.064,.029],
    [.086,.016],[.176,.009],[.196,.028],[.207,.026],[.218,.048],[.231,.043]],16)
  m.disc(ivory,[0,.314,0],.018,.174,16)
  m.tube(candlelight,[[0,.402,0],[.002,.419,0],[-.005,.438,.004]],[.002,.011,.0008],7)
}

export function goods(m: Workshop,trade:Trade) {
  for (const [row,y] of [.575,1.139,1.689].entries()) {
    const many = trade==='books'?15:trade==='inks'?7:4
    for (let j=0;j<many;j++) {
      const i = j+row, x = 1.31*((j+.5)/many-.5)
      m.at([x,y,-.309+.05*cos(i*1.98)],[0,.206*sin(3.5*i),0],()=>{
        switch (trade) {
          case 'books': book(m,i);break
          case 'inks': jar(m,i%2?verde:indigo,i%3!==0);break
          case 'porcelain': cup(m,i%3?porcelain:verde);break
          case 'chandler': candlestick(m,i%2?brass:silver);break
          case 'masks':
            m.turn(chestnut,zero,[[0,.071],[.017,.068],[.028,.01],[.147,.008]],12)
            m.at([0,.16,.063],[-.11,0,.08*sin(i)],()=>volto(m,i%4))
            break
          case 'silk':
            for (let k=0;k<5;k++) m.block([velvet,linen,indigo][(k+i)%3],[0,.033+k*.066,0],
              [.284,.065,.241],.021)
            break
        }
      })
    }
  }
}

const porcelain = dye(ebony,0xf8ebca)

/** A tea table with balled feet, a serpentine apron and a sugar paring
 * dish. It remains approachable from both sides of the shop colonnade. */
export function table(m: Workshop) {
  for (const k of signs) for (const j of signs) cabriole(m,chestnut,[.322*k,.742,.219*j],Math.atan2(k,j),.063,.037)
  m.block(oak,[0,.759,0],[.861,.066,.652],.018,.076)
  for (const k of signs) {
    m.block(chestnut,[0,.681,k*.224],[.659,.094,.032],.012)
    m.at([0,.692,k*.247],[0,k<0?pi:0,0],()=>garland(m,zero,.614,brass))
    m.at([.224*k,.796,.118*k],[0,k*.97,0],()=>cup(m,porcelain))
  }
  m.at([0,.795,0],zero,()=>{
    m.turn(brass,zero,[[0,.065],[.018,.068],[.025,.049],[.04,.062],[.091,.102],
      [.102,.105],[.101,.097],[.045,.041]],23)
    for (let j=0;j<6;j++) m.bead(linen,[.051*sin(tau*j/6),.081,.052*cos(tau*j/6)],[.027,.03,.023])
  })
  m.at([.244,.792,-.161],zero,()=>candlestick(m,brass))
}

/** A pierced walnut splat and curved top rail. The back stiles continue
 * to the ground, splaying away from the upholstered seat at the heel. */
export function seat(m: Workshop) {
  for (const k of signs) {
    cabriole(m,chestnut,[k*.192,.446,.172],k*.68,.041,.026)
    m.tube(chestnut,[[k*.181,0,-.229],[k*.187,.259,-.189],[k*.192,.446,-.178],
      [k*.196,.687,-.213],[k*.207,.954,-.247]],[.016,.02,.032,.023,.024],10,18)
    m.bead(brass,[k*.18,.014,-.229],[.024,.014,.022])
    m.block(chestnut,[0,.401,k*.173],[.404,.067,.043],.006)
    m.block(chestnut,[k*.181,.403,0],[.052,.071,.363],.005)
  }
  m.block(velvet,[0,.462,0],[.457,.094,.416],.044,.063)
  for (let j=-5;j<=5;j++) m.bead(brass,[.037*j,.449,.203],.005)
  m.tube(chestnut,[[-.221,.924,-.247],[-.144,.981,-.258],[0,.996,-.265],[.144,.981,-.258],
    [.221,.924,-.247]],.032,12,21)
  m.at([0,.505,-.188],[-.15,0,0],()=>{
    const splat: XY[] = [[-.131,0],[.131,0],[.106,.049],[.065,.197],[.084,.34],[.156,.463],
      [0,.489],[-.156,.463],[-.084,.34],[-.065,.197],[-.106,.049]]
    const hole = sequence<XY>(32,i=>[.044*cos(i*pi/16),.239+.176*sin(i*pi/16)])
    piercing(m,chestnut,splat,-.014,.015,[hole])
    rim(m,brass,hole,[[0,.014],[.004,.017],[.009,.013]])
    shell(m,[0,.41,.012],.099,gilt)
  })
}
