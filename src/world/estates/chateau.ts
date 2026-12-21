import { half, PI } from '../workshop'
import { balconette, handrail } from './balustrade'
import { climber } from './climbers'
import { ashlar, brass, buff, iron, ivory, limestone, paint, verdigris } from './finishes'
import { archStones, entrance, panelled, roundel, Wall, windowBay } from './joinery'
import { both, Mason, oval, rect, seq, tau, type XY } from './mason'
import { cornice, cyma, flower, frieze, pendant, pinnacle, quoins, spiral, steps } from './ornament'
import { basement, chimney, dormer, drain, facets, gable, hip } from './roof'

const eave = 7.99
const blue = paint('bronze',0x283c4a)

/** Openwork parapet. The four-lobed lights are cut all the way through,
 * with a bevel and a deep, dark return on the inside of each aperture. */
function parapet(m: Mason, w: number) {
  const n=Math.round(w/.514), spacing=w/n
  const holes: XY[][]=[]
  const path = rect(w,.574,0,.391)
  for (let i=0;i<n;i++) {
    const x=(i+.5)*spacing-w/2
    const cut = seq<XY>(m.fine ? 32 : 16,j => {
      const a=tau*j/(m.fine ? 32 : 16), r=spacing*(.31+.074*Math.cos(a*4))
      return [x+r*Math.cos(a),.391+r*Math.sin(a)]
    })
    m.rim(limestone,cut,[[.035,-.088],[.018,-.101],[.004,-.094],[0,-.074,.54],
      [0,.049,.49],[.007,.073],[.014,.075,.76],[.018,.091],[.024,.102],[.031,.102],
      [.037,.094],[.046,.069]])
    if (i>0) {
      const gap=m.at(x-spacing*.5,.391,.069)
      for (const s of both) {
        gap.rim(ivory,oval(.036,.072,14).map(([u,v])=>[u,v+.119*s]),
          [[0,0],[.006,.018],[.014,.023],[.021,-.006]])
      }
      flower(gap,limestone,0,0,.004,.056,6)
    }
    holes.push(cut)
  }
  m.face(limestone,path,.067,holes)
  m.face(buff,path,-.086,holes,undefined,true)
  m.block(buff,0,.08,0,w,.154,.251,.02)
  m.block(limestone,0,.713,0,w,.143,.258,.017)
  cyma(m,ivory,w+.058,.834,.147)
  handrail(m.at(0,.834),limestone,w,.128)
}

function cartouche(m: Mason) {
  const shield: XY[]=[[-.236,.273],[-.21,-.061],[-.159,-.18],[0,-.289],
    [.159,-.18],[.21,-.061],[.236,.273],[.097,.238],[0,.301],[-.097,.238]]
  m.panel(blue,shield,-.114,.012,.022)
  m.rim(limestone,shield,[[0,.008],[.019,.044],[.04,.046],[.058,.021],[.067,-.018]])
  for (let j=0;j<8;j++) {
    const g=m.at(0,.028,.013,0,j*PI/4)
    const length=j%2 ? .128 : .188
    g.quad(brass,[-.031,.038,0],[0,0,.062],[0,length,0])
    g.quad(brass,[0,0,.062],[.031,.038,0],[0,length,0])
  }
  m.bead(brass,0,.028,.063,.029)
  for (const s of both) {
    spiral(m,limestone,.346*s,.147,-.018,.113,s)
    m.tube(limestone,[[.396*s,.077,-.028],[.268*s,-.202,-.036],[0,-.351,-.034]],.039,.031,9,17)
  }
}

function arcade(m: Mason) {
  steps(m)
  for (const s of both) {
    const pier=m.at(s*2.277,0,1.405)
    pier.block(limestone,0,.288,0,.832,.359,.832,.037)
    pier.block(buff,0,.485,0,.735,.122,.735,.026)
    for (let j=0;j<8;j++) {
      pier.block(j%4===1 ? buff : limestone,0,.627+j*.258,0,.581,.254,.591,.018)
    }
    pier.block(limestone,0,2.63,0,.927,.21,.896,.023)
    for (const i of both) for (const j of both) {
      pier.turn(limestone,i*.226,.497,j*.233,[
        [.154,0],[.162,.058],[.138,.078],[.141,.12],[.12,.14,.56],[.124,.172],[.099,.2],
        [.099,1.704],[.109,1.72,.56],[.124,1.735],[.124,1.767],[.108,1.779,.76],
        [.121,1.908],[.168,1.967],[.156,1.991],[.183,2.044],
      ],m.fine ? 18 : 12)
    }
    for (let j=0;j<4;j++) {
      const side=pier.at(0,0,0,j*half).at(0,0,.299)
      panelled(side,limestone,0,1.526,.232,1.46,0)
      if (m.fine) {
        flower(side,ivory,0,2.383,.063,.129,6)
        frieze(side,0,2.635,.155,.864,.155,0)
      }
      cyma(side,limestone,.899,2.771,.184)
    }
    pier.block(ashlar,0,3.343,0,.687,1.279,.616,.017)
    pier.block(ashlar,0,3.596,-.807,.601,.717,1.41,.018)
    const side=pier.at(s*.312,0,-.527,s*half)
    cyma(side,limestone,1.824,3.996,.175)
    frieze(side,0,3.714,.013,1.714,.244,3)
  }

  // Segmental carriage arch and its individually dressed voussoirs.
  const arch=m.at(0,2.662,1.733), r=1.941, rise=1.024
  const curve=seq<XY>(29,i => [r*Math.cos(PI*i/28),rise*Math.sin(PI*i/28)])
  arch.panel(ashlar,[[-2.628,0],...curve.slice().reverse(),[2.628,0],[2.628,1.37],[-2.628,1.37]],-.568,0)
  arch.rim(limestone,curve,[[0,-.133,.39],[0,.052],[.023,.089],[.062,.089],[.076,.055]],false)
  archStones(arch,limestone,r+.069,rise+.069,.244,.11,23)
  arch.rim(irish,curve,[[.315,.021],[.326,.099],[.368,.092],[.39,-.011]],false)
  for (const s of both) {
    const g=arch.at(s*1.904,1.014,.024)
    g.rim(limestone,oval(.208),[[0,0],[.025,.063],[.062,.063],[.081,-.034]])
    flower(g,ivory,0,0,.036,.203)
  }
  m.block(buff,0,4.068,.956,5.689,.237,2.048,.019)
  m.block(limestone,0,4.215,.951,5.831,.111,2.164,.022)
  cyma(m,ivory,5.774,4.178,.184,1.857)
  frieze(m,0,4.003,1.985,5.616,.092,2)
  for (const x of [-1.31,-.66,0,.66,1.31]) {
    m.block(limestone,x,3.937,.673,.068,.066,1.15)
  }
  pendant(m.at(0,0,.739),3.941,.944,.843)
  parapet(m.at(0,4.267,1.783),5.023)
  cartouche(m.at(0,4.661,1.931))
  for (const s of both) {
    parapet(m.at(2.572*s,4.267,.854,s*half),1.816)
    const post=m.at(s*2.572,4.267,1.783)
    post.block(ashlar,0,.413,0,.378,.843,.366,.027)
    for (const face of [0,s*half]) {
      const g=post.at(0,0,0,face).at(0,0,.191)
      panelled(g,limestone,0,.432,.256,.611,0)
      flower(g,ivory,0,.427,.048,.109)
    }
    post.block(ivory,0,.876,0,.468,.119,.455,.021)
    pinnacle(post,0,.935,0,.826,limestone)
  }
}
const irish = paint('cut',0xc5b89f)

/** A public clock on the single square belfry, after a Norman hôtel de
 * ville. The silvered dial sits inside three cast, gilded bronze rings. */
function clock(m: Mason) {
  m.panel(blue,oval(1.019,1.019,52),-.047,.139,.017)
  m.rim(limestone,oval(1.016,1.016,52),[[0,.087],[.044,.21],[.092,.225],[.162,.072],[.18,0]])
  m.face(m.bright ? paint('lamp',0xffcf89,1,.82) : buff,oval(.709,.709,48),.155)
  for (const r of [.597,.716,.971]) {
    m.rim(brass,oval(r,r,48),[[-.012,.131],[-.012,.166],[.006,.178],[.017,.165],[.017,.121]])
  }
  const numbers=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI']
  for (let i=0;i<60;i++) {
    const g=m.at(0,0,0,0,-tau*i/60)
    g.block(iron,0,.654,.161,i%5 ? .009 : .024,i%5 ? .043 : .092,.01)
    if (i%5 || !m.fine) continue
    const text = numbers[i/5]
    for (let j=0;j<text.length;j++) {
      const h=g.at((j-(text.length-1)/2)*.086,.832,.169)
      if (text[j]==='I') h.block(brass,0,0,0,.017,.126,.019)
      else for (const s of both) h.beam(brass,[text[j]==='V' ? 0 : -s*.041,-.066],[s*.041,.066],0,.016,.017)
    }
  }
  for (const [a,h] of [[-1.25,.389],[.774,.565]]) {
    const g=m.at(0,0,.207,0,a)
    g.panel(iron,[[-.017,-.144],[.017,-.144],[.024,h*.61],[.065,h*.74],[0,h],[-.065,h*.74],[-.024,h*.61]],-.033,0)
  }
  m.bead(brass,0,0,.217,.07,.07,.042)
}

function tower(m: Mason) {
  const height=11.438
  for (let i=0;i<4;i++) {
    const g=m.at(0,0,0,i*half).at(0,0,2.18)
    const wall=new Wall(g,4.36,height)
    if (i===0 || i===3) {
      for (const s of both) {
        windowBay(wall,s*.776,.889,.984,2.58,{arch:.48,stone:true,view:s===1 ? 2 : 1})
        windowBay(wall,s*.776,4.69,.961,2.363,{stone:true})
      }
    } else if (i===1) {
      for (const y of [.922,4.705]) windowBay(wall,-1.181,y,.612,2.238,{arch:.287,stone:true})
    }
    if (i===0) clock(g.at(0,9.255,.029))
    else for (const s of both) windowBay(wall,s*.76,8.284,.909,1.951,{arch:.436,stone:true})
    wall.close(ashlar)
    basement(g,4.36,buff,limestone,.573)
    quoins(g,limestone,4.36,10.67,.329)
    for (const y of [4.132,7.82,10.667]) cyma(g,limestone,4.64,y,.237)
    for (let j=-4;j<=4;j++) {
      const x=j*.473
      g.block(buff,x,10.748,.103,.217,.259,.362,.019)
      g.beam(limestone,[x,10.432],[x,10.804],.165,.136,.171,.018)
      g.block(limestone,x,10.884,.094,.278,.084,.444,.012)
    }
    cornice(g,limestone,4.93,height,.353,1)
  }
  for (const i of both) for (const j of both) {
    const g=m.at(i*2.106,0,j*2.106)
    g.block(limestone,0,10.91,0,.516,.822,.527,.029)
    g.block(ivory,0,11.426,0,.612,.238,.617,.025)
    pinnacle(g,0,11.512,0,1.71)
  }
  const roof=m.at(0,height)
  hip(roof,[[5.123,5.123,0],[4.553,4.553,.374],[1.25,1.25,3.362],[.934,.934,3.544]])
  for (let i=0;i<4;i++) {
    const g=roof.at(0,.212,0,i*half).at(0,0,2.258)
    dormer(g,true,1.286,.782)
    for (const s of both) g.tube(verdigris,[[1.389*s,-.165,.287],[.213*s,3.188,-1.65]],.033)
  }
  const lantern=roof.at(0,3.58)
  lantern.turn(verdigris,0,0,0,[[.513,0],[.56,.073],[.427,.187],[.424,.233]],8)
  lantern.turn(m.bright ? paint('lamp',0xffbd69,1,2.01) : blue,0,0,0,[[.305,.228],[.303,.892]],8)
  for (let i=0;i<8;i++) {
    const post=lantern.at(0,0,0,tau*i/8)
    post.turn(verdigris,0,.229,.371,[[.055,0],[.037,.097],[.032,.538],[.063,.648]],8)
  }
  lantern.turn(verdigris,0,0,0,[[.477,.868],[.513,.953],[.36,1.08],[.212,1.36],[.048,1.736]],16)
  pinnacle(lantern,0,1.527,0,1.061,brass)
  lantern.panel(brass,[[-.025,2.251],[-.683,2.348],[-.404,2.036],[-.01,1.981]],-.021,.021)
}

function gabledCentre(m: Mason) {
  const wall = new Wall(m,6.56,eave)
  entrance(wall,'gatsby')
  windowBay(wall,0,4.482,2.051,2.937,{stone:true,arch:.903,french:true,view:0,light:m.bright ? 1.52 : 0})
  for (const s of both) {
    windowBay(wall,s*1.953,4.598,.947,2.445,{stone:true,arch:.459})
    const corner = m.at(s*3.13)
    corner.block(buff,0,4.108,.042,.401,7.807,.159,.02)
    corner.turn(limestone,0,.428,.123,[[.218,0],[.218,.219],[.165,.283],
      [.131,.34],[.131,3.402],[.208,3.572],[.209,3.772],[.132,3.881],
      [.132,7.144],[.182,7.37],[.226,7.433]],16)
    corner.block(limestone,0,7.974,.086,.531,.242,.489,.026)
    pinnacle(corner,0,8.061,.096,1.373,limestone)
    m.block(ashlar,3.209*s,3.99,-.285,.142,7.982,.574)
  }
  wall.close(ashlar,[[-3.28,-.079],[3.28,-.079],[3.28,eave],[0,11.583],[-3.28,eave]])
  basement(m,6.56,buff,limestone,.316)
  cyma(m,limestone,6.612,7.961,.174)
  m.block(limestone,0,7.681,.022,5.87,.192,.086,.011)
  frieze(m,0,7.681,.068,5.86,.147,0)
  roundel(m.at(0,8.979,.066),.653,.653,buff,m.bright,12)
  const boss=m.at(0,8.979,.119)
  for (let i=0;i<12;i++) {
    const petal=boss.at(0,0,0,0,tau*(i+.5)/12).at(0,.399)
    petal.rim(brass,oval(.089,.201,16),[[-.012,0],[0,.03],[.013,0]])
  }
  const g=m.at(0,eave,.162)
  gable(g,6.804,4.533,3.65,limestone)
  const outline: XY[]=[[3.392,0],[0,3.642],[-3.392,0]]
  g.rim(limestone,outline,[[-.152,.071],[-.132,.169],[-.081,.173],[-.043,.14],[.021,.142],
    [.054,.205],[.116,.204],[.151,.179],[.151,-.033]],false)
  for (const s of both) {
    for (let i=1;i<=5;i++) {
      const t=i/6
      const block = g.at(3.384*s*t,3.648*(1-t),.049)
      block.block(limestone,0,.06,0,.209,.337,.181,.024)
      pinnacle(block,0,.196,0,.415,limestone)
    }
    spiral(g,limestone,s*1.24,.636,0,.371,s)
    flower(g,limestone,s*1.864,.471,.047,.19)
  }
  flower(g,limestone,0,2.174,.084,.337,9)
  pinnacle(g,0,3.668,.031,1.171)
  arcade(m)
}

function gallery(m: Mason, w: number, count: number, top = eave, narrow = false) {
  const wall=new Wall(m,w,top)
  for (let i=0;i<count;i++) {
    const x=w*((i+.5)/count-.5), width=Math.min(1.768,w/count*.626)
    windowBay(wall,x,.83,width,2.582,{stone:true,french:true,arch:.622,view:(i+count)%6})
    windowBay(wall,x,4.713,width-.112,2.226,{stone:true,light:m.bright ? .51+.159*(count-i) : 0})
    if (count<3) balconette(m.at(x,4.713),width+.081)
    const g=m.at(x,.272,.127)
    g.block(iron,0,0,0,.85,.297,.057,.023)
    for (let j=-3;j<=3;j++) {
      const pane=m.bright ? paint('lamp',0xffbe78,1,.69) : blue
      g.block(pane,.107*j,0,.032,.087,.219,.014)
    }
  }
  wall.close(ashlar)
  basement(m,w,buff,limestone,.578)
  m.block(buff,0,3.917,.02,w,.314,.17,.014)
  frieze(m,0,3.914,.111,w,.18,1)
  cyma(m,limestone,w+.062,4.173,.224)
  cornice(m,limestone,w+.073,top,.341)
  if (narrow) return
  for (let i=1;i<count;i++) {
    const g=m.at(w*(i/count-.5))
    g.block(ashlar,0,3.954,.047,.246,7.118,.171,.018)
    for (const y of [.753,4.311,7.361]) cyma(g,limestone,.382,y,.198)
    for (const y of [2.981,6.269]) {
      g.turn(limestone,0,y,.142,[[.085,0],[.092,.182],[.112,.211],[.114,.698],[.137,.762]],8)
    }
  }
}

/** Five-sided music room to the right, lower and lighter than the tower. */
function oriel(m: Mason) {
  const plan: XY[]=[[-2.07,.42],[-1.05,2.07],[1.05,2.07],[2.07,.42],[2.07,-2.019],[-2.07,-2.019]]
  for (let i=0;i<3;i++) {
    const [x,z]=plan[i], [a,b]=plan[i+1]
    const g=m.at((x+a)/2,0,(z+b)/2,-Math.atan2(b-z,a-x))
    gallery(g,Math.hypot(a-x,b-z),1,8.202,true)
  }
  for (const [x,z] of plan.slice(0,4)) {
    m.turn(limestone,x,0,z,[[.186,0],[.189,.604],[.13,.723],[.113,3.687],[.161,3.835],[.168,4.13],
      [.124,4.201],[.117,7.588],[.209,7.79],[.232,8.241]],12)
    pinnacle(m,x,8.227,z,.795,limestone)
  }
  facets(m,plan,[[1.168,8.202],[1.024,8.409],[.199,11.246],[.102,11.41]])
  pinnacle(m,0,11.374,0,1.276)
  dormer(m.at(0,8.319,2.042),true,1.413,.74)
}

export function chateau(root: Mason) {
  const m=root.closeUp()
  // The novel specifies a square tower *on one side*. Set the hall and its
  // four front bays back into the angle between the belfry and the oriel.
  gabledCentre(m)
  tower(m.at(-11.2,0,-.95))
  oriel(m.at(10.39,0,-.95))
  for (const [x,w] of [[-6.15,5.74],[5.8,5.04]]) {
    const g=m.at(x,0,-.53)
    gallery(g,w,2)
    drain(g,Math.sign(x)*(w/2-.149),eave)
    for (const s of both) dormer(g.at(s*w/4,8.074,.293),true,1.64,.814)
  }
  const east=m.at(12.46,0,-4.265,half)
  gallery(east,7.47,3)
  drain(east,3.469,eave)
  climber(east,[[-3.51,.027],[-3.34,2.111],[-2.971,3.549],[-1.373,3.934],[-1.003,5.982]])
  climber(east,[[3.261,.028],[3.346,2.741],[2.462,3.902],[.795,4.303]])
  const west=m.at(-12.46,0,-5.565,-half)
  gallery(west,4.87,2)
  drain(west,-2.153,eave)
  const back=m.at(0,0,-8,PI)
  for (const s of both) {
    gallery(back.at(s*8.01),8.9,3)
    drain(back,s*11.981,eave)
    for (const x of [4.95,7.961]) dormer(back.at(s*x,8.077,.319),true)
    back.block(ashlar,s*3.501,3.976,.21,.141,eave,.456)
    climber(back,[[s*9.408,.021],[s*9.36,1.77],[s*9.547,3.973],[s*7.317,4.2],[s*6.508,5.642]])
  }
  gallery(back.at(0,0,.429),7.12,3)
  dormer(back.at(0,8.036,.517),true,1.994,.91)
  for (const s of both) quoins(back.at(s*8.01),limestone,8.9,7.39,.372)

  hip(m.at(0,eave,-4.265),[[25.72,8.263,0],[25.14,7.813,.242],[21.331,3.219,3.249],[18.612,.191,3.783]])
  for (const x of [-7.856,6.953]) chimney(m.at(x,9.811,-3.654),1.541,3.276,4,ashlar)
  chimney(m.at(3.399,9.379,-6.06,half),1.179,2.847,3,ashlar)
  for (const s of both) {
    dormer(m.at(s*12.584,8.015,-5.402,s*half),true,1.523,.821)
    pinnacle(m,s*9.184,11.753,-4.265,1.127)
  }
  for (let i=-19;i<=19;i++) {
    const crest=m.at(i*.467,11.795,-4.262)
    crest.tube(verdigris,[[-.228,0,0],[0,.216,0],[.228,0,0]],.017)
    if (i%2===0) pinnacle(crest,0,.131,0,.368)
  }
  climber(m,[[-3.059,.025],[-3.342,1.671],[-3.058,3.665],[-2.823,4.883],[-3.19,5.717]],.209,.218)
  climber(m,[[3.012,.022],[3.112,2.238],[2.895,3.489],[1.84,4.193]],.217,.26)
  climber(m.at(-6.15,0,-.53),[[.333,.071],[-.076,1.51],[.15,3.48],[-.26,4.288],[-.08,6.527]],.25)
  climber(m.at(5.8,0,-.53),[[.237,.063],[-.153,1.166],[.173,2.872],[-.206,4.085],[1.351,4.251]],.234)
  const front=m.at(-11.2,0,1.23)
  climber(front,[[-1.664,.04],[-1.821,1.837],[-1.642,3.986],[-1.996,6.921],[-1.794,8.423]],.273)
  climber(front,[[-1.783,3.477],[-.624,3.944],[.216,4.069],[.157,6.227]],.209)
  climber(front,[[1.91,.048],[1.687,2.621],[1.896,5.832]],.219)
}
