import { brass, bronze, ebony, gilt, ivory, mahogany, rosewood, satinwood, silver, walnut } from '../../../furniture/finishes'
import { rosette, shell } from '../../../furniture/ornament'
import { front, mix, oval, pi, radial, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { iron, leaf, print } from '../studio'
import { exhibit, oxblood } from './bench'

const { sin, cos } = Math

function tripod(m: Workshop, p: P, h: number, r: number) {
  m.at(p,[0,0,0],()=>{
    m.rod(iron,[0,.127,0],[0,h,0],.018,.009,10)
    m.disc(brass,[0,h*.71,0],.026,.053)
    radial(3,a=>m.at([0,0,0],[0,a,0],()=>{
      m.rod(bronze,[0,.224,0],[0,.018,r],.012)
      m.bead(ebony,[0,.014,r],[.027,.016,.029])
      m.rod(brass,[0,.111,0],[0,.099,r*.594],.009)
    }))
  })
}

/** A gilded double-action concert harp. The swan neck and string pins use
 * the same profile so each string lands on the soundboard and the neck. */
function harp(m: Workshop) {
  m.block(mahogany,[.074,.069,0],[.914,.128,.488],.028,.113)
  for(const h of [.041,.124]) m.outline(brass,[.074,h,0],oval(.906,.487,.11),.011,7)
  for(let i=0;i<7;i++) {
    const x=i*.089-.231
    m.tube(brass,[[x,.093,.163],[x,.102,.254],[x-.048,.051,.277]],.011,7)
    m.block(ebony,[x-.047,.051,.296],[.047,.034,.072],.006)
  }
  m.at([.414,.124,0],[0,0,.522],()=>{
    m.turn(satinwood,[0,0,0],[[0,.206],[.116,.193],[.348,.161],[.844,.113],[1.316,.076],
      [1.768,.043],[1.859,.037]],30,.843)
    for(const k of signs) m.tube(brass,[[-.009,.107,.159*k],[-.004,.612,.118*k],
      [0,1.411,.056*k],[0,1.788,.036*k]],.009,7,17)
  })
  m.turn(gilt,[.396,0,0],[[.097,.134],[.241,.124],[.259,.101],[.309,.083],
    [.328,.111],[.416,.074],[1.718,.061],[1.783,.092],[1.869,.094],[1.916,.152],
    [2.022,.127],[2.058,.101],[2.077,.11],[2.134,.021]],30)
  m.flutes(brass,[.396,0,0],17,[[.417,.079,0],[.459,.079,.01],[1.686,.067,.009],[1.731,.067,0]],.216)
  for(const y of [.31,.452,1.72,1.81,1.914,2.077]) m.hoop(gilt,[.396,y,0],
    y===1.914 ? .149 : y===2.077 ? .109 : .082,.01,24)
  const neck=(t:number):P=>[mix(-.529,.425,t),1.703+.163*cos(5.22*t-.72)+.194*t,0]
  const path=sequence<P>(49,i=>neck(i/48))
  m.tube(mahogany,path,[.076,.083,.087,.097,.132],18)
  for (const k of signs) m.tube(gilt,path.map(([x,y])=>[x,y+.047*k,.063]),.014,7)
  m.tube(mahogany,[[-.45,1.585,0],[-.526,1.697,0],[-.523,1.81,0]],.066,12,9)
  for(let j=0;j<40;j++) {
    const t=j/40, [x,y]=neck(.157+.66*t)
    const end=.211+(x-.346)*(-1.697)
    const ink=j%7===0 ? oxblood : j%7===3 ? ebony : ivory
    m.rod(ink,[x,y-.037,0],[x,end,0],.002,.002,6)
    m.bead(gilt,[x,y,.086],[.008,.008,.013])
    m.bead(brass,[x,y-.031,.074],[.01,.01,.012])
  }
  shell(m,[.395,1.824,.113],.184)
  rosette(m,[-.453,1.841,.089],.07,gilt)
}

/** Upright bass with carved belly/back, shaped bouts, scroll, tailpiece,
 * ebony board, bridge, purfling, strings and rib seams. */
function bass(m:Workshop) {
  m.rod(iron,[0,0,0],[0,.311,0],.011)
  m.bead(ebony,[0,.019,0],[.024,.019,.024])
  const bouts=[[.198,.011],[.21,.103],[.249,.182],[.317,.248],[.399,.282],[.511,.289],
    [.598,.252],[.653,.232],[.677,.267],[.698,.261],[.713,.218],[.746,.178],[.813,.159],
    [.858,.172],[.903,.224],[.915,.229],[.927,.207],[.979,.234],[1.046,.221],
    [1.12,.169],[1.199,.069],[1.224,.029]]
  const n=bouts.length-1
  m.patch(rosewood,4,n,(u,_v,i,j)=>{
    const [y,w]=bouts[j]
    return [w*sin(2*pi*u)-w*cos(pi*i/2), y, .097*(sin(pi*i/2)+cos(pi*i/2)),1]
  },true)
  for (const k of signs) {
    const skin=(u:number,v:number,j:number):P=>{
      const [y,w]=bouts[j]
      return [w*(u*2-1),y,k*(.099+.068*sin(pi*u)*sin(pi*v))]
    }
    m.patch(mahogany,24,n,(u,v,_i,j)=>[...skin(u,v,j),.83+.17*sin(pi*u),.62*u,v],false,k<0)
    for(const i of [0,1]) {
      const seam=sequence<P>(n+1,j=>skin(i,j/n,j))
      m.tube(satinwood,seam,.007,6)
      m.tube(ebony,seam.map(([x,y,z])=>[x*.963,y,z+.003*k]),.003,4)
    }
    // Scroll-cut f hole, with the short bridge alignment nick.
    m.tube(ebony,[[k*.116,.874,.154],[k*.084,.88,.157],[k*.092,.845,.158],
      [k*.149,.657,.158],[k*.145,.611,.159],[k*.111,.604,.16]],
      [.01,.014,.006,.011,.016,.009],7,23)
    m.rod(ebony,[k*.093,.733,.161],[k*.148,.739,.161],.004)
    m.tube(brass,[[k*.061,1.74,0],[k*.19,1.769,.006],[k*.196,1.823,.003]],.008,6,9)
  }
  m.rod(walnut,[0,1.171,.046],[0,1.789,.048],.042,.029,15)
  m.tube(ebony,[[0,.805,.186],[0,1.207,.132],[0,1.719,.094]], [.068,.046,.032],14,15)
  m.tube(mahogany,[[0,1.694,.042],[0,1.827,-.017],[0,1.916,-.036],[0,1.94,.021],
    [0,1.864,.044]], [.039,.034,.033,.041,.047],13,22)
  m.tube(ebony,[[0,.213,.089],[0,.313,.152],[0,.459,.191]],[.023,.039,.059],12)
  m.block(satinwood,[0,.579,.198],[.201,.021,.091],.006)
  for (let i=0;i<4;i++) {
    const k=i%2 ? 1:-1, x=(i-1.5)*.026
    m.tube(silver,[[x,.444,.235],[1.3*x,.581,.244],[x*.521,1.698,.126],[k*.047,1.765+.033*i,.024]],.0017,5)
    m.rod(gilt,[0,1.765+.033*i,.021],[.082*k,1.765+.033*i,.021],.009)
    m.bead(ebony,[k*.086,1.768+.033*i,.022],[.019,.027,.018],12,7)
  }
  for(const k of signs) m.rod(iron,[0,.504,-.116],[k*.234,.017,-.226],.016)
}

function saxophone(m:Workshop) {
  tripod(m,[0,0,-.077],.49,.224)
  // Bell and bore share a continuous bend with a narrowing throat.
  m.tube(brass,[[.173,.64,.081],[.106,.378,.046],[-.012,.321,.031],[-.087,.384,.02],
    [-.127,.864,.019],[-.161,1.026,.011],[-.098,1.121,.041],[.007,1.082,.07]],
    [.084,.063,.061,.047,.033,.024,.012,.011],20,57)
  m.at([.156,.573,.072],[.183,0,-.346],()=>{
    m.turn(gilt,[0,0,0],[[0,.064],[.114,.073],[.184,.112],[.21,.144],[.219,.147],
      [.221,.139],[.182,.103],[.129,.078],[.067,.052,.21],[.054,.039,.06]],40)
    m.hoop(gilt,[0,.216,0],.146,.005,42)
  })
  m.rod(ebony,[-.001,1.087,.071],[.093,1.04,.08],.019,.011)
  m.rod(rosewood,[-.176,.412,.088],[-.209,1.011,.052],.006)
  for(let j=0;j<13;j++) {
    const x=-.121-.0037*j, y=.436+.042*j, z=.067-.0013*j
    m.at([x,y,z],front,()=>{
      m.disc(gilt,[0,0,0],.02,.008,17)
      m.hoop(bronze,[0,.004,0],.018,.002,16)
      m.disc(ivory,[0,.007,0],.011,.006,14)
      m.rod(brass,[0,0,0],[.047,.01,0],.004)
    })
  }
  m.hoop(iron,[0,.489,-.028],.171,.009,26)
}

function score(m:Workshop) {
  tripod(m,[0,0,0],1.066,.297)
  m.at([0,1.143,0],[-.288,0,0],()=>{
    m.block(ebony,[0,-.18,.032],[.572,.019,.086],.003)
    for(const k of signs) {
      m.rod(iron,[k*.266,-.173,0],[k*.233,.147,0],.011)
      m.block(ivory,[k*.128,-.003,.017],[.253,.329,.006])
      leaf(m,print.music,[k*.128,-.003,.022],.238,.317,false,.014)
      m.rod(gilt,[k*.188,-.179,.066],[k*.156,-.048,.042],.005)
    }
  })
}

function drums(m:Workshop) {
  function drum(r:number,h:number) {
    m.disc(oxblood,[0,0,0],r,h,42)
    for(const k of signs) {
      m.disc(ivory,[0,k*h/2,0],r,.014,40)
      m.hoop(mahogany,[0,k*h/2,0],r,.021,40,7)
      m.hoop(gilt,[0,k*h/2,0],r+.019,.006,40)
    }
    radial(13,a=>{
      const point=(t:number):P=>[(r+.023)*sin(a),h*t,(r+.023)*cos(a)]
      m.rod(brass,point(-.51),point(.51),.005)
      for(const v of [-.442,.442]) m.disc(silver,point(v),.014,.033,10)
    })
  }
  m.at([0,.411,0],front,()=>drum(.384,.374))
  for(const k of signs) m.rod(iron,[k*.281,.216,.011],[k*.402,.013,.112],.012)
  tripod(m,[-.496,0,-.197],.659,.199)
  m.at([-.498,.739,-.193],[.071,0,.079],()=>drum(.217,.187))
  for(const k of signs) m.rod(walnut,[-.476+k*.134,.844,-.279],[-.476-k*.119,.872,-.051],.005,.011)
  tripod(m,[.501,0,.084],1.37,.236)
  m.at([.501,1.287,.084],[.184,0,.21],()=>{
    m.turn(brass,[0,0,0],[[0,.312],[.012,.289],[.047,.091],[.069,.067],[.084,.012]],44,1,false)
    for(const r of [.098,.127,.159,.228,.261,.297]) m.hoop(gilt,[0,.064-.18*r,0],r,.002,40)
    m.disc(ebony,[0,.087,0],.031,.018)
  })
  m.block(iron,[0,.039,-.296],[.084,.027,.199],.009)
  m.rod(brass,[0,.042,-.377],[0,.35,-.221],.008)
  m.bead(ivory,[0,.361,-.218],.034)
}

export function musicRoom(s:Stage) {
  if(s.id==='singing') {
    exhibit(s,'Drummer’s trap set',[-2.826,-2.893,.236],1.711,.914,drums)
    exhibit(s,'A tenor saxophone',[-.902,-2.217,.22],.668,.562,saxophone)
    exhibit(s,'The band’s double bass',[-1.329,-3.315,.18],.69,.624,bass)
    exhibit(s,'Lead sheets on a folding stand',[-.056,-1.564,-.268],.584,.614,score)
  } else {
    exhibit(s,'Swan-neck pedal harp',[-1.539,-2.981,.224],1.158,.638,harp)
    exhibit(s,'Four-string bass on its stand',[-2.641,-3.226,.387],.728,.605,bass)
    exhibit(s,'Klipspringer’s spare score',[-.69,-1.828,-.213],.607,.644,score)
  }
}
