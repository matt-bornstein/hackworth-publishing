import { paint, tone, type Paint } from '../../../furniture/finishes'
import { front, mix, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { copper, daisy, gold, half, honey, ink, iron, knot, madder, milk, oak, origin, pewter } from './bench'

const { cos, sin } = Math
export const tea = paint('lacquer', 0xe38e21)
const sky = paint('lacquer', 0x6098ae)

/** Pink lustre, with a crescent of paler slip inside the rim. Workshop.turn
 * circles up the outside, over the lip, and all the way down the inside. */
export function basin(m: Workshop, pos: P, r: number, h: number, trim = madder) {
  m.at(pos,origin,()=>{
    m.turn(milk,origin,[[0,.46*r],[.041*h,.46*r],[.063*h,.43*r],[.084*h,.51*r],
      [.141*h,.593*r],[.31*h,.743*r],[.53*h,.859*r],[.74*h,.94*r],[.91*h,.985*r],
      [.982*h,1.004*r],[h,.991*r],[.993*h,.961*r],[.96*h,.957*r],[.91*h,.951*r],
      [.734*h,.899*r],[.51*h,.81*r],[.306*h,.67*r],[.159*h,.47*r],[.127*h,.36*r],[.12*h,0]],56)
    for (const [y,a,b] of [[.949,.996,.014],[.81,.958,.007],[.886,.941,.006],[.052,.449,.011]])
      m.hoop(trim,[0,y*h,0],a*r,b*r,56,7)
    m.turn(tone(trim,1.38),origin,[[.84*h,.968*r],[.89*h,.982*r]],56,1,false)
  })
}

export function flowerPlate(m: Workshop, pos: P, r: number, trim=sky) {
  m.at(pos,origin,()=>{
    m.turn(milk,origin,[[0,.512*r],[.028*r,.52*r],[.041*r,.69*r],[.128*r,.974*r],
      [.168*r,r],[.178*r,.985*r],[.163*r,.863*r],[.125*r,.749*r],[.062*r,.628*r],[.057*r,0]],46)
    m.hoop(trim,[0,.167*r,0],.976*r,.018*r,46,7)
    m.hoop(trim,[0,.063*r,0],.627*r,.009*r,44)
    radial(24,(a,i)=>m.bead(i%3 ? trim : madder,[.824*r*sin(a),.152*r,.824*r*cos(a)],.024*r,9))
    m.at([0,.063*r,0],[-half,0,0],()=>daisy(m,origin,.33*r,trim,honey))
  })
}

/** The straight-sided white milk jug from plate 58. The opening bulges to
 * form the actual pouring lip. The handle joins the body at two rosettes. */
export function pitcher(m: Workshop, pos: P, yaw=0) {
  m.at(pos,[0,yaw,0],()=>{
    const profile=[[.003,.116],[.01,.134],[.026,.136],[.046,.134],[.086,.132],[.19,.121],
      [.32,.103],[.411,.105],[.426,.109],[.434,.106],[.435,.103],[.428,.097],[.42,.094],
      [.402,.094],[.32,.09],[.19,.109],[.069,.119],[.032,.114],[.023,0]]
    m.patch(milk,72,profile.length-1,(u,_v,_i,j)=>{
      const [y,r]=profile[j], a=tau*u, lip=Math.max(0,-sin(a))**18*Math.max(0,(y-.372)/.063)
      return [r*sin(a)-.046*lip,y+.014*lip,r*cos(a),.86+.34*y,u*.88,y]
    },true)
    m.face(milk,[0,.003,0],ring(.116),true)
    for (const h of [.023,.333,.362]) m.hoop(madder,[0,h,0],h<.1?.136:.1038,h===.333?.002:.004,49,8)
    m.turn(tone(madder,1.26),origin,[[.343,.104],[.354,.1046]],49,1,false)
    m.disc(tone(milk,.78),[0,.368,0],.093,.003,56)
    m.tube(madder,[[.097,.32,0],[.154,.347,0],[.189,.322,0],[.198,.213,0],
      [.178,.17,0],[.11,.132,0]],[.018,.014,.017,.016,.014,.022],13,32)
    for (const y of [.323,.135]) m.bead(madder,[y>.2?.102:.126,y,0],[.013,.025,.021],16,8)
    m.tube(milk,[[.14,.349,.012],[.192,.316,.012],[.196,.237,.012],[.17,.176,.012]],
      [.001,.003,.003,.0008],6,21)
  })
}

export const cupGrip: P = [.133,.087,0]
export function cup(m: Workshop) {
  basin(m,origin,.104,.142)
  m.tube(milk,[[.093,.108,0],[.12,.127,0],[.143,.119,0],[.143,.083,0],[.113,.053,0],[.071,.043,0]],
    [.011,.008,.01,.011,.008,.011],13,29)
  m.bead(madder,[.132,.123,0],[.011,.004,.01])
  for (const x of signs) m.at([x*.026,.062,.073],[0,x*.33,0],()=>daisy(m,origin,.014,sky))
}

// The origin of each spoon is the centre of the mouthful. The paw grips
// the narrow shank, leaving the scalloped shell poking out on the far side.
export const spoonGrip: P = [0,.047,-.184]
export function spoon(m: Workshop, p: Paint=pewter) {
  m.patch(p,40,9,(u,v)=>{
    const a=tau*u
    return [.038*v*sin(a),-.014*(1-v*v),.056*v*cos(a),.92+.12*v,u*.36,.06*v]
  },true,true)
  m.patch(tone(p,.79),40,9,(u,v)=>{
    const a=tau*u
    return [.038*v*sin(a),-.017+.014*v*v,.056*v*cos(a),1,u*.36,.06*v]
  },true)
  m.outline(p,[0,-.0015,0],ring(.038,40,.056),.0019,7)
  m.tube(p,[[0,-.003,-.047],[0,.004,-.058],[0,.012,-.074],spoonGrip,[0,.053,-.236]],
    [.011,.007,.007,.01,.009],11,31)
  m.at([0,.052,-.222],[.17,0,0],()=>{
    m.bead(p,origin,[.02,.006,.037],18,7)
    for (const x of signs) m.tube(gold,[[0,.006,-.028],[x*.012,.004,-.013],[x*.01,.006,.01],
      [0,.005,.023]],[.001,.0016,.0008],6,13)
    m.bead(gold,[0,.006,-.011],[.004,.001,.005],10,5)
  })
}

/** Rolled, riveted seams and a bail which actually reaches both ears. */
export function pan(m: Workshop, bail=true) {
  m.turn(copper,origin,[[0,.137],[.007,.163],[.026,.176],[.066,.181],[.177,.19],[.206,.19],
    [.211,.196],[.221,.196],[.225,.187],[.218,.182],[.187,.182],[.063,.173],
    [.026,.159],[.018,.124],[.017,0]],50)
  for (const [y,r] of [[.032,.178],[.061,.182],[.184,.19],[.215,.195]])
    m.hoop(y===.215?gold:iron,[0,y,0],r,.0031,49,7)
  for (const k of signs) {
    m.at([k*.187,.182,0],[0,0,-k*half],()=>{
      m.disc(iron,origin,.029,.007)
      m.bead(gold,[0,.011,0],[.013,.011,.013],16,7)
      for (const j of signs) m.bead(copper,[0,.005,j*.021],.005)
    })
    if (!bail) m.tube(iron,[[k*.191,.189,-.057],[k*.229,.218,-.047],
      [k*.23,.218,.047],[k*.191,.189,.057]],.008,9,18)
  }
  if (bail) {
    m.tube(iron,[[-.2,.183,0],[-.186,.329,0],[-.117,.419,0],[0,.437,0],
      [.117,.419,0],[.186,.329,0],[.2,.183,0]],.0085,10,36)
    m.at([0,.436,0],[0,0,half],()=>{
      m.turn(knot,origin,[[-.069,.012],[-.063,.018],[-.052,.013],[0,.017],[.052,.013],[.063,.018],[.069,.012]],18)
    })
  }
  // A few sharp, slanting strokes of reflected light off the pan rack.
  for(let i=0;i<4;++i) m.tube(i%2 ? gold : tone(copper,1.39), sequence(14,j=>{
    const a=(j/13)*.85-.77+i*.039, y=.088+i*.021+sin(a)*.031, r=.177+y*.075
    return [r*sin(a),y,r*cos(a)]
  }),[.0005,.0025,.003,.001],6)
}

export const kettleGrip: P = [0,.451,0], spout: P = [.328,.244,0]
export function kettle(m: Workshop) {
  m.turn(tone(copper,.69),origin,[[0,.117],[.008,.163],[.027,.18],[.081,.187],[.126,.186],
    [.18,.166],[.193,.14],[.198,.114],[.212,.11],[.219,.12],[.224,.116],[.221,.109],[.204,.106]],58)
  m.turn(iron,origin,[[.22,.116],[.231,.121],[.251,.096],[.262,.052],[.264,.021]],44)
  m.turn(knot,origin,[[.261,.017],[.273,.011],[.279,.022],[.292,.021],[.296,.019]],24)
  for(const [y,r] of [[.034,.181],[.1,.188],[.174,.17],[.218,.121],[.232,.119]])
    m.hoop(y>.17 ? gold : iron,[0,y,0],r,.0031,49,7)
  const curve: P[]=[[.139,.091,0],[.21,.122,0],[.257,.199,0],[.295,.236,0],spout]
  m.tube(copper,curve,[.06,.044,.023,.017,.021],22,27)
  m.at(spout,[0,0,-1.32],()=>{
    m.disc(ink,origin,.017,.001,23)
    m.hoop(gold,origin,.019,.003,28,9)
  })
  for(const k of signs) {
    m.at([0,.164,k*.176],[half,0,0],()=>{
      m.disc(copper,origin,.032,.009)
      m.bead(gold,[0,.008*k,0],.013)
    })
    m.tube(iron,[[0,.164,k*.184],[0,.303,k*.174],[0,.414,k*.125],kettleGrip],
      [.012,.009,.011,.014],12,30)
  }
  m.at(kettleGrip,front,()=>m.turn(knot,origin,[[-.065,.019],[-.059,.024],[-.046,.017],
    [0,.022],[.046,.017],[.059,.024],[.065,.019]],18))
}

export function jar(m: Workshop, trim=madder) {
  m.turn(milk,origin,[[0,.082],[.019,.091],[.036,.104],[.139,.108],[.173,.098],
    [.182,.087],[.19,.087],[.203,.093],[.213,.09],[.218,.082]],32)
  m.turn(trim,origin,[[.211,.09],[.216,.098],[.229,.092],[.241,.056],[.244,.016]],32)
  m.bead(gold,[0,.252,0],[.026,.02,.026],16,7)
  for(const y of [.052,.063,.149,.161]) m.hoop(trim,[0,y,0],mix(.103,.108,y*4),.0028,32)
  radial(6, a=>m.at(origin,[0,a,0],()=>daisy(m,[0,.105,.107],.035,trim)))
}

/** The dish store hangs from turned pegs, bowl openings towards +Z. */
export function longPan(m: Workshop) {
  m.at([0,0,.015],front,()=>pan(m,false))
  m.at([0,.174,.143],origin,()=>{
    m.turn(iron,origin,[[0,.033],[.036,.027],[.062,.013],[.13,.014]],18)
    m.turn(oak,origin,[[.115,.022],[.127,.027],[.159,.023],[.294,.031],[.312,.026],[.323,.014]],22)
    m.at([0,.345,0],front,()=>m.hoop(gold,origin,.028,.005,21,7))
  })
}
