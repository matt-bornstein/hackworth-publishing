import { bell, blend, ease, fade, sides, tau } from '../fitting/pattern'
import {
  band, belt, button, buttons, crossover, cuffs, inset, knotted, piping, placket,
  pocket, revers, roll, tie, welt, type Edge,
} from '../fitting/seams'
import type { PortraitFit } from '../portrait'
import {
  braid, brass, broadcloth, claret, cord, cut, epaulettes, gilt, indigo,
  lacing, linen, nacre, pewter, seal, seams, stock,
} from './loft'
import { cards, watch, type Identity } from './watches'

const { abs, sin, cos } = Math

// Historical cutaways have a narrower back seam, a vent behind each hip
// and lace falling from a broad cravat. The two earlier centuries are not
// the Lincoln's officers transplanted to a previous wooden deck.
export function command(f: PortraitFit, id: Identity) {
  const grand = id==='Renaud'||id==='Vigo', sail = id==='Perouse'||id==='Langle'
  const lace = grand||sail, dillon=id==='Dillon', watch = id==='Watch'||id==='Higginson'
  const shade = cards[id].coat
  const turn = id==='Vigo'?0x254457:id==='Langle'?0x77332d:grand?0x89634d:
    id==='Perouse'?0xd3cbaf:id==='Urville'?0x793637:fade(shade,.51)
  const metal = id==='Langle'||id==='Anderson'||watch?pewter:gilt
  const s=cut(f,id,grand?'Vigo · justaucorps':sail?'Corvette · cutaway':
    id==='Urville'?'Restoration coatee':dillon?'Storm serge':watch?'Service reefer':'Mail packet broadcloth',{
    pad:grand?13:watch?4:9,
    dye:broadcloth(shade,grand?0xb47045:0x798392,grand?.89:.453),
    crumple:grand?.55:dillon?1.17:.72,
    length:grand?281:sail?240:id==='Urville'?183:dillon?125:watch?65:174,
    hemline:a=>(sail?167:grand?91:id==='Urville'?141:watch?17:44)*cos(a)+
      (lace?35:11)*cos(a*3)+(dillon?8*sin(5*a):0),
    relief:(a,h)=>lace ? (cos(a*19)+4.23*cos(7*a))*ease(.24,-.261,h)*7:2.1*sin(7*a+9*h),
    armRelief:(a,h)=>bell(h,.86,.088)*((grand?28:sail?17:4)+4.1*cos(5*a)),
    leg:{dye:lace?(a,h)=>h<.417?fade(linen,.91+.089*cos(23*a)):grand?0x5b3b3b:0xcdb487:
      id==='Urville'?0xd9c8ac:dillon?0x5c5449:0x2e3445,
      width:lace?[44,57,62,90]:dillon?[64,72,75,96]:[75,67,63,90],
      boot:dillon?[.311,seal,cord]:undefined,crease:lace?.4:3.12},
    last:grand?'rosette':sail?'court':dillon?'buskin':watch?'derby':'chelsea',
    upper:dillon?0x533323:0x272228,edge:lace?gilt:0x755440,
  })
  const {body, coat, metal:wire} = s
  const gap = grand?.277:sail?.436:watch?.619:.492
  revers(s,lace?0xb49159:linen,turn,gap,grand?1.33:watch?.69:1.02,metal)
  for(const k of sides) {
    buttons(s,k*(lace?.438:.334),.122,grand?.73:sail?.684:watch?.562:.637,grand?8:sail?7:5,metal,grand?9:7.2,11)
    const a=k*(lace?.91:.835)
    pocket(s,a,.157,lace?.727:.569,lace?.228:.159,shade,turn,metal,k*.014)
  }
  cuffs(s,turn,metal,grand?.206:sail?.137:.112)
  braid(s,grand?.779:sail?.824:.884,metal,grand?3:watch?1:2)
  seams(s,fade(shade,.67),lace?brass:0x665550)
  if (lace) {
    stock(s,linen,gilt,grand?1.21:.951)
    // Jabot, pleated with a narrow scalloped selvage.
    for (let j=0;j<(grand?4:3);j++) {
      const h=.812-j*.076
      coat.patch(24,8,(u,t)=>{
        const a=(u-.5)*(.189+.321*t+(grand?.091:0))
        const fold=sin(49*u+j)
        return [body(a,h-.097*t+.011*fold*t,12+7*t+7*t*fold+2*j),fade(linen,.883+.113*fold)]
      })
    }
    for(const k of sides) {
      const edge:Edge=[[k*.39,s.hem+.02],[k*.17,.139],[k*.306,.672],[k*.81,.853]]
      welt(coat,body,metal,edge,3.8,4,40)
      welt(coat,body,metal,edge.map(([a,h])=>[a+.061*k,h]),1.51,2,40)
      const at=s.legs[k>0?1:0].at
      band(s.trousers,at,.396,.453,turn,5,32)
      for(const h of [.423,.47,.517]) button(wire,at,1.58,h,metal,5.1,8)
    }
    if (sail) epaulettes(s,turn,metal,.067,id==='Langle'?1:2)
    else {
      // A diagonal silk baldric instead of Victorian shoulder boards.
      const sash=(d:number):Edge=>[[1.21+d*.201,.063],[.27+d*.22,.37],[-1.276+d*.221,.921]]
      inset(coat,body,id==='Renaud'?0x866451:0x803631,sash(-1),sash(1),14,9,34,5)
      for(const k of sides)welt(coat,body,metal,sash(k),1.67,14,44)
    }
  } else {
    stock(s,dillon?0x953f31:indigo,nacre,watch?.68:.87)
    epaulettes(s,turn,metal,watch?.024:dillon?.039:.086,id==='Urville'?3:watch?1:2)
    if(dillon) knotted(s,.18,0x72332d,cord,-.711,.291)
    if(id==='Baker') {
      button(wire,body,-.661,.673,gilt,16,7)
      for(const j of [-1,1]) welt(wire,body,brass,[[-.59,.67],[-.37,.539+j*.018],[-.169,.679]],1.29,12)
    }
    if(id==='Anderson') for(const {at} of s.arms) band(coat,at,.781,.846,0x7f342d,3,32)
  }
  return s
}

export function scholar(f: PortraitFit, id: Identity) {
  const reporter=id==='Journalist', savant=id==='Naturalist'
  const shade=cards[id].coat
  const velvet = reporter ? 0x61402d : savant ? 0x342333 : fade(shade,.711)
  const vest = reporter?0x9a6934:savant?0x6e3946:id==='Clerk'?0x795546:0x406169
  const s=cut(f,id,reporter?'Pressman’s writing frock':savant?'Satin and mulberry':'Town morning coat',{
    dye:(a,h)=>blend(shade,0xb6a280,(reporter?.065:.032)*(1+cos(31*a+9*h))),
    length:reporter?124:savant?209:156,hemline:a=>(savant?56:88)*cos(a)-12*cos(3*a),
    crumple:reporter?1.17:.763,
    leg:{ dye:a=>blend(0x3e3836,0x736151,.409*cos(13*a)**4),crease:savant?2.13:3.9 },
    last:reporter?'derby':savant?'spat':'oxford', upper:0x493028, edge:0x735547,
  })
  const {coat,body} = s
  inset(coat,body,broadcloth(vest,0xe1b75f,.62),[[-.432,.203],[-.326,.652],[-.725,.986]],
    [[.421,.218],[.319,.631],[.681,.981]],4,14,19)
  buttons(s,.004,.24,.499,5,brass,5.29,9)
  revers(s,linen,velvet,.541,savant?1.23:.953)
  if(reporter)tie(s,0x65393a,.537,.161,-.066)
  else stock(s,id==='Clerk'?indigo:0x3a333d,nacre,savant?1.24:.811)
  seams(s,velvet,0x98624a)
  cuffs(s,linen,nacre,reporter?.112:.056)
  for(const k of sides) {
    pocket(s,.813*k,.137,.572,.201,shade,velvet,undefined,k*.031)
    // Loop over the vest; account for seated lift at the button end.
    const l:Edge=[[k*.702,.432],[k*.524,.341],[k*.239,.309],[k*.044,.366]]
    if(k===-1||savant) {
      welt(coat,body,gilt,l,1.7,9,28)
      button(s.metal,body,k*.689,.442,brass,11,8)
    }
  }
  if(reporter) {
    const sleeve=s.arms[0].at
    for(let j=0;j<9;j++) button(coat,sleeve,.34*sin(7*j),.911+.067*cos(j),0x263342,1.7+j%4,7)
    inset(coat,body,nacre,[[.617,.569],[.538,.684]],[[.864,.607],[.784,.732]],8,6,6)
    pocket(s,.692,.631,.463,.151,shade,velvet)
  }
  if(savant) for(const k of sides) {
    for(let j=0;j<7;j++) {
      const y=.231+.049*j
      welt(coat,body,cord,[[.128*k,y],[.213*k,y+.021],[.306*k,y]],1.25,9,8)
    }
  }
  return s
}

export function dress(f: PortraitFit, id: Identity, old: boolean) {
  const silk=cards[id].coat, trim=fade(silk,.538), widow=id==='Widow', mother=id==='Mother'
  const lace=widow?0x6a5352:nacre
  const s=cut(f,id,old?'Sea voyage mantua':mother?'Travelling dress':'Day dress and pelerine',{
    dye:(a,h)=>blend(silk,lace,(id==='Shawl'?.167:.077)*cos(23*a+2*sin(17*h))**6),
    arm:[74,72,56,widow?71:62,38],armRelief:(a,h)=>bell(h,.32,.13)*(old?8:18)*(1+.337*cos(7*a)),
    fall:mother?[123,294,203,16,9]:old?[116,367,221,17,13]:[126,widow?315:352,236,19,12],
    hemline:a=>6*sin(6*a)-13*cos(a), neck:[71,69,19],
    finish:[.627,.36,.409],leg:{dye:0x59433d,width:[45,56,62,78],boot:[.27,seal,trim.getHex()]},
    last:'chelsea',upper:seal,edge:0x88654c,
  })
  const {coat,body,hem}=s
  crossover(s,trim,lace,.327,old?.37:.271)
  knotted(s,.231,trim,lace,-.738,.44)
  cuffs(s,lace,trim,.106)
  for(let j=0;j<(widow?2:3);j++) {
    const y=hem+.056+j*.126
    piping(s,trim,y,3)
    coat.patch(96,5,(u,t)=>{
      const a=tau*u, ruffle=cos(37*a)
      return [body(a,y+.092*t+.021*ruffle*(1-t),2+11*(1-t)+3*ruffle),
        fade(t<.08?lace:silk,.91+.132*ruffle)]
    })
  }
  button(s.metal,body,.016,.85,gilt,mother?9:16,15)
  if (id==='Shawl'||mother) {
    for (const k of sides) {
      const wrap:Edge=[[k*.197,.568],[k*.938,.767],[k*1.81,.878]]
      welt(coat,body,nacre,wrap,3.4,10,30)
      for(let j=0;j<11;j++) {
        const x=j/10
        welt(coat,body,nacre,[[k*(.297+1.3*x),.6+.251*x],[k*(.325+1.46*x),.504+.28*x]],1.44,10,7)
      }
    }
  }
  return s
}

// Work stations on the Nautilus. Keep the facial silhouette, piping and
// individual cut of a sailor recognizable from trawling to the boarding axe.
type Duty = [trade: 'tow' | 'tools' | 'watch' | 'mess' | 'steam' | 'deck', edge: number,
  opening: number, length: number]
const duties: Record<keyof typeof watch | 'Steward' | 'Hercules' | 'Pilot', Duty> = {
  Steward:['mess',0x417666,.77,98], Hercules:['tow',0xa0764d,.51,37], Pilot:['watch',0x81927e,.72,82],
  Frenchman:['deck',0xd79d56,.568,61], Coxswain:['watch',0x979c85,.67,34],
  Splicer:['tow',0x9f7348,.621,79], Caulker:['tools',0x7a4229,.721,42], Boatswain:['watch',0xb3a479,.68,92],
  Oiler:['steam',0x864337,.577,37], Bow:['deck',0xd4c299,.48,27], Stern:['tow',0xc69969,.56,47],
  Galley:['mess',0x825943,.65,66], Cable:['steam',0xa68f7b,.61,42], Joiner:['tools',0x86532e,.698,51],
  Sounder:['tools',0x576d63,.523,48], Signal:['deck',0xbda479,.729,88], Chain:['tow',0x9a6d43,.465,51],
  Relief:['watch',0x8f7c5f,.72,62],
}

function station(id: Identity): Duty {
  if (id==='Pilot'||id==='Hercules'||id==='Steward') return duties[id]
  if (Object.hasOwn(watch,id)) return duties[id as keyof typeof watch]
  switch(id) {
    case 'Engineer': return ['steam',0x82392d,.603,81]
    case 'Moravian': return ['steam',0x87623a,.679,52]
    case 'Stoker': case 'Coalman': return ['steam',0x5d3a2a,.544,38]
    case 'Inspector': return ['watch',0x89765c,.753,144]
    case 'Carpenter': return ['tools',0x8e4b32,.671,76]
    case 'Quarterdeck': return ['watch',0x796c51,.536,122]
    case 'Porter': case 'Carrier': case 'Wain': case 'Carver': return ['tools',0x775039,.71,108]
    case 'OldSalt': return ['tow',0x827055,.59,49]
    case 'Wheel': case 'Helm': return ['watch',0x49667c,.562,94]
    case 'Lookout': case 'Rigger': case 'Reef': return ['tow',0x80603e,.51,78]
    case 'Line': case 'Yard': return ['deck',0xb48760,.633,39]
    default: return ['deck',0x9f9e91,.579,57]
  }
}

export function working(f: PortraitFit, id: Identity, period=false) {
  const [trade,edge,opening,length]=station(id)
  const shade=cards[id].coat, hot=trade==='steam', service=trade==='mess'
  const facing=fade(shade,.571), skin=hot||trade==='tools'
  const s=cut(f,id,period?'Sailcloth and breeches':service?'Pleated service coat':hot?'Furnace canvas':
    trade==='tow'?'Tarred trawl gear':trade==='tools'?'Tool keeper’s drill':trade==='watch'?'Watch jacket':'Seaman’s jumper',{
    pad:hot?7:service?5:9,length:period?68:length,crumple:service?.63:hot?1.27:.886,
    dye:(a,h)=>blend(shade,hot?0x1c1a1f:edge,hot?
      .4*bell(abs(a),.47,.74)*bell(h,.337,.23)+.066*cos(14*a+9*h):.059+.058*sin(19*a-6*h)),
    sleeve:(a,t)=>blend(service?nacre:shade,hot?0x211c1a:edge,(hot?.53:.19)*bell(t,.812,.177)+.042*cos(a*14)),
    hemline:a=>(service?25:trade==='watch'?33:8)*cos(a)+5*sin(5*a),
    leg:{dye:period?(a,h)=>h<.367?fade(linen,.76+.17*cos(12*a)):0x554536:
      hot?0x473937:service?0x304247:trade==='tow'?0x4d4340:0x363f47,
      width:period?[54,63,68,93]:[skin?72:64,68,65,cards[id].build[8]],
      boot:period||service?undefined:[trade==='tow'?.298:.184,seal,edge],crease:service?3.6:1.07,ripple:skin?1.31:.97},
    last:period?'deck':service?'oxford':skin?'tread':'buskin',upper:seal,edge,mud:hot?.43:0,
  })
  const {body,coat,metal} = s
  seams(s,facing,edge)
  if (period) {
    crossover(s,facing,edge,.216,.283)
    knotted(s,.116,id==='Runner'?claret:indigo,linen,.654,.267)
    for(const {at} of s.legs) band(s.trousers,at,.402,.439,edge,3,32)
    cuffs(s,edge,linen,.095)
    return s
  }
  if(service) {
    for(let j=-4;j<=4;j++) {
      const x=j*.063
      welt(coat,body,j%2?0xc4bca4:linen,[[x,.376],[x*.942,.79],[x*.753,.925]],2.36)
    }
    band(coat,body,.903,.989,facing,4)
    placket(s,edge,-.37,s.hem,.923,.062)
    buttons(s,-.371,.104,.886,7,brass,5)
    cuffs(s,linen,edge,.117)
    if (id==='Steward') {
      stock(s,edge,nacre,.63)
      pocket(s,.745,.681,.434,.175,shade,facing,brass)
      for(const {at} of s.arms) band(coat,at,.918,.948,edge,4,32)
    } else {
      inset(coat,body,linen,[[-1.22,-.264],[-1.27,.26],[-.391,.744]],
        [[1.22,-.264],[1.27,.26],[.391,.744]],9,21,23,4)
      belt(s,.214,.066,edge,cord)
    }
  } else if (trade==='watch') {
    revers(s,linen,facing,opening,.985,edge)
    stock(s,edge,nacre,.836)
    for(const k of sides) buttons(s,k*.317,.139,opening-.046,4,brass)
    cuffs(s,facing,edge,.129)
    braid(s,.882,edge,id==='Pilot'?2:1)
    if(id==='Pilot') {
      // A three-part twisted lanyard and brass whistle at the helmsman's breast.
      for(let j=0;j<3;j++) coat.cord(cord,2,t=>body(-1.14+.531*t+.014*cos(t*53+j*tau/3),
        .914-.459*t,8+2*sin(t*53+j*tau/3)),46,5)
      welt(metal,body,brass,[[-.61,.48],[-.534,.399]],5,8)
    }
  } else if(skin) {
    if (hot) {
      roll(s,facing,8,5,2)
      stock(s,edge,brass,.731)
      placket(s,facing,-.174,.129,.748,.057)
      buttons(s,-.173,.23,.683,5,pewter,7,9)
      for(const {at} of s.arms) {
        inset(coat,at,0x4a3427,[[2.36,.469],[2.51,.577],[2.351,.727]],
          [[4.128,.467],[4.014,.571],[4.137,.711]],4,12,11)
      }
    } else {
      revers(s,linen,edge,opening,.927)
      lacing(s,body,0,.471,.116,.18,4,cord)
      // Crossed carrying braces and an open tool apron.
      for(const k of sides) {
        const line=(d:number):Edge=>[[k*.873+d*.097,.098],[k*.784+d*.133,.624],[k*1.58+d*.206,.917],
          [k*2.18+d*.105,.761],[k*3.916+d*.104,.145]]
        inset(coat,body,edge,line(-1),line(1),7,8,39,2)
        button(metal,body,.763*k,.58,brass,9.3,12)
      }
      pocket(s,-.861,.167,.513,.214,0x724932,edge,brass)
    }
    if(id==='Carpenter'||id==='Engineer'||id==='Cable') {
      const rule=id==='Carpenter'
      for(let i=0;i<(rule?2:4);i++) {
        const a=.431+.127*i
        welt(metal,body,rule?cord:pewter,[[a,.514],[a+.031,.699-.024*i]],6,8)
        if(rule) for(let j=0;j<7;j++) welt(coat,body,seal,[[a-.011,.61+j*.01],[a+.049,.61+j*.01]],1,15,2)
      }
      pocket(s,.635,.606,.603,.189,shade,edge,brass,.014)
    }
    belt(s,.104,.086,seal,brass)
    cuffs(s,facing,cord,.08)
  } else {
    roll(s,facing,13,8,3)
    const bib = trade==='deck'
    const flap = (k:number):Edge=>[[k*.051,opening],[k*.407,.816],[k*1.231,.95]]
    inset(coat,body,bib?linen:edge,flap(-1),flap(1),5,16,11)
    for(const k of sides) {
      welt(coat,body,facing,flap(k),6.21,8)
      welt(coat,body,bib?edge:nacre,flap(k),2.15,13)
    }
    cuffs(s,facing,bib?edge:cord,.116)
    if (id==='Frenchman') {
      for(const j of [0,1]) piping(s,edge,s.hem+.041+j*.021,3)
      stock(s,edge,nacre,.731)
    } else if(bib) {
      for(const y of [.69,.728,.766]) button(metal,body,0,y,pewter,5,8)
      pocket(s,.721,.473,.462,.181,shade,facing,brass)
    } else {
      const arm = id==='OldSalt'?s.arms[0]:s.arms[1]
      inset(coat,arm.at,edge,[[-1.53,.123],[-1.16,.334]],[[1.46,.128],[1.017,.362]],6,19,11,5)
      for(let j=0;j<7;j++) {
        const x=-1.17+j*.347
        welt(coat,arm.at,cord,[[x,.154],[x+.17,.322]],2.2,13,9)
      }
      if (id==='Hercules') {
        for(const {at} of s.arms) band(coat,at,.373,.427,seal,5,32)
        lacing(s,body,0,.295,.103,.207,5,cord)
      }
      belt(s,.162,.083,0x503a2d,brass)
    }
  }
  return s
}

export function infirmary(f: PortraitFit) {
  const s=cut(f,'Seaman','Folded sickbay linen',{
    dye:broadcloth(0xc4c7b5,0x819698),pad:3,length:91,neck:[92,76,2],
    crumple:1.79,leg:{dye:0x777575,width:[53,65,64,88],ripple:1.36,crease:.6},
    last:'carpet',upper:0x74655d,edge:0x978a77,
  })
  placket(s,linen,.032,.492,.965,.077)
  buttons(s,.023,.508,.701,3,nacre,5,8)
  cuffs(s,linen,0x928676,.096)
  return s
}

export function civilian(f: PortraitFit, id: Identity) {
  if(id==='Mother'||id==='Widow'||id==='Bonnet'||id==='Shawl'||id==='Fan') return dress(f,id,false)
  if(id==='Press') {
    const s=cut(f,id,'Newsprint apron and rolled cuffs',{
      dye:0x644535,sleeve:linen,arm:[71,64,63,71,49],length:53,
      leg:{dye:0x363539,crease:2},last:'derby',
    })
    revers(s,nacre,0x503526,.58)
    tie(s,indigo,.515,.121,.055)
    cuffs(s,0xb4a587,seal,.165)
    const canvas=(a:number,h:number)=>blend(0x927253,0x262937,.89*bell(a,.73,.39)*bell(h,.027,.126))
    inset(s.coat,s.body,canvas,[[-1.13,-.271],[-1.33,.321]],[[1.13,-.277],[1.33,.321]],6,28,16)
    knotted(s,.234,seal,cord,-1.307,.176)
    return s
  }
  if(cards[id].style==='naturalist') return scholar(f,id)
  return working(f,id)
}
