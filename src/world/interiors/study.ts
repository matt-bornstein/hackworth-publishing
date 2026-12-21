import type * as T from 'three'
import { bookcase, clock } from '../../furniture'
import { brass, ebony, gilt, ivory, mahogany, paint, rosewood, silver, tone, walnut } from '../../furniture/finishes'
import { garland } from '../../furniture/ornament'
import { front, pi, radial, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { group, half, put, random, sign } from '../workshop'
import { book, commode, envelope, paper, place } from './curios'
import { buttHinge, cabinetPull, panel } from './joinery'
import { ashtray, bottleGlass, cup, tumblerGlass } from './service'
import { atlas, craft, darkWood, enamel, fabric, field, flat, frame, iron, papers, print } from './studio'

const { cos, sin, min } = Math
const ledger=flat(0xd8bf91)

function atlasGlobe(m:Workshop) {
  const h=1.107,r=.378
  for(const k of signs) for(const d of signs) {
    const x=.284*k,z=.284*d
    m.turn(rosewood,[x,0,z],[[0,.041],[.039,.058],[.071,.048],[.131,.042],[.192,.056],[.246,.038],
      [.299,.046],[.352,.042],[.415,.028],[.718,.021],[.752,.037],[.764,.028],[.957,.035],[1.022,.057]],16)
    for(const [y,r] of [[.236,.041],[.354,.042],[.753,.038]]) m.hoop(brass,[x,y,z],r,.005,16)
    m.tube(rosewood,[[0,.146,0],[x*.58,.192,z*.58],[x,.306,z]],.018,7,7)
  }
  m.turn(brass,[0,0,0],[[.048,.061],[.087,.076],[.139,.037],[.198,.062],[.244,0]])
  m.turn(mahogany,[0,0,0],[[.986,.414],[1.026,.455],[1.069,.471],[1.083,.469],[1.083,.408],[.986,.414]],60,1,false)
  m.hoop(gilt,[0,1.063,0],.471,.009,50)
  radial(120,(a,i)=>{
    const len=i%5 ? .018 : .046
    m.rod(brass,[.46*sin(a),1.084,.46*cos(a)],[(.46-len)*sin(a),1.084,(.46-len)*cos(a)],.0016,.0016,4)
  })
  m.at([0,h,0],[0,0,-.385],()=>{
    m.patch(papers,56,28,(u,v)=>{
      const a=tau*u+.91,b=pi*v
      return [r*sin(a)*sin(b),-r*cos(b),r*cos(a)*sin(b),1,...atlas(print.world,u,v)]
    },true)
    m.at([0,0,0],front,()=>{
      m.hoop(brass,[0,0,0],r+.021,.016,60,7)
      m.hoop(gilt,[0,.013,0],r+.021,.003,60,5)
    })
    m.hoop(brass,[0,0,0],r,.003,60)
    m.rod(brass,[0,-r-.056,0],[0,r+.056,0],.014)
    m.bead(gilt,[0,r+.059,0],.023,12)
  })
}

/** Narrow upper stacks behind the gallery. Each band has its own edition,
 * depth, faded head and binder's label, even at the far end of the hall. */
function upperStacks(m:Workshop,seed:number) {
  const rng=random(seed)
  const colors=[0x57291d,0x794030,0x2b4f48,0xa86437,0x71393e,0x36221d,0x283544,0x6f251a]
  for(let i=-2;i<=2;i++) {
    m.at([i*1.49,2.809,0],[0,0,0],()=>{
      m.block(tone(darkWood,.36),[0,.674,-.129],[1.475,1.376,.08])
      for(const k of signs) {
        m.block(rosewood,[k*.711,.666,0],[.083,1.361,.299],.007)
        m.block(walnut,[k*.711,.666,.162],[.121,1.347,.047],.009)
      }
      for(let j=0;j<4;j++) {
        const y=.021+j*.326
        m.block(rosewood,[0,y,0],[1.443,.037,.315])
        let x=-.657
        const series=Math.floor(rng()*8)
        while(x<.611) {
          const set=x>-.31&&x<.14
          const w=min(.635-x,set ? .058 : .034+.049*rng())
          const p=tone(flat(colors[set ? series : Math.floor(rng()*8)]),.81+.3*rng())
          const h=set ? .281 : .246+.058*rng(), d=.078+.037*rng()
          m.block(p,[x+w*.5,y+.021+h/2,d-.082],[w,h,.164])
          for(const [v,b] of [[.073,.005],[.788,.007],[.887,.003]]) {
            m.patch(brass,1,1,(u,t)=>[x+w*u,y+.024+h*v+b*t,d+.001])
          }
          m.patch(tone(ledger, .66),1,1,(u,t)=>[x+w*(.15+.71*u),y+.024+h*(.616+t*.09),d+.002])
          x+=w+.002
        }
      }
      m.block(mahogany,[0,1.34,0],[1.478,.083,.399],.009)
      m.block(brass,[0,1.299,.154],[1.456,.015,.116])
      garland(m,[0,1.342,.21],.813,brass)
    })
  }
}

function ladder(m:Workshop) {
  m.at([0,.068,.389],[-.287,0,0],()=>{
    for(const k of signs) {
      m.block(walnut,[k*.268,1.581,0],[.058,3.177,.101],.009)
      m.at([k*.297,.016,.018],[0,0,half],()=>{
        m.disc(iron,[0,0,0],.074,.037,16)
        m.disc(brass,[0,-k*.019,0],.046,.041,16)
      })
      m.tube(brass,[[k*.268,3.149,.016],[k*.268,3.244,-.046],[k*.268,3.226,-.147],[k*.268,3.171,-.152]],.018,7,12)
      m.tube(gilt,[[k*.268,1.321,.05],[k*.268,1.578,.141],[k*.268,2.909,.141],[k*.268,3.062,.05]],.015,7,14)
    }
    for(let j=0;j<11;j++) {
      m.at([0,.179+j*.273,0],[.287,0,0],()=>{
        m.block(rosewood,[0,0,0],[.52,.042,.128],.005)
        m.block(brass,[0,.012,.061],[.5,.019,.011])
      })
    }
  })
}

export function gothicLibrary(s:Stage) {
  for(const k of signs) {
    for(let j=-2;j<=2;j++) {
      if(k===1&&j===0) continue // passage to the north reading room
      const shelves=place(s,5.47*k,j*1.49,1.45,.407,-k*half)
      shelves.add(bookcase())
    }
    const top=craft(s.fixed,'Upper stacks · leather, vellum, cloth',m=>upperStacks(m,169+k))
    top.position.set(k*5.56,0,0)
    top.rotation.y=-k*half
  }
  const steps=place(s,-4.709,1.321,.683,1.046,half)
  craft(steps,'Rolling library steps',ladder)
  craft(s.fixed,'Brass ladder rail',m=>m.rod(brass,[-5.318,3.137,-3.845],[-5.318,3.137,3.845],.024))
  const globe=place(s,3.448,-1.483,.83,.83,-.274)
  craft(globe,'Celestial meridian · polished terrestrial globe',atlasGlobe)
  const table=place(s,-2.83,-2.71,1.813,.717,.174)
  craft(table,'Stoddard volumes, uncut',m=>{
    commode(m,1.737,false)
    for(let i=0;i<5;i++) book(m,[-.356,.877+.043*i,-.023],print.lectures,i*.11)
    book(m,[-.013,.877,.064],s.id==='schedule' ? print.cassidy : print.lectures,-.144)
    if(s.id==='library') {
      tumblerGlass(m,[.39,.877,.044])
      bottleGlass(m,[.61,.877,-.074],print.rye)
    } else frame(m,[.46,1.046,-.163],.241,.269,print.cody)
  })
  // When Nick makes his calls the full writing desk occupies this spot.
  if(s.id==='calls') return
  const stand=place(s,-.841,-1.417,.658,.537,.092)
  craft(stand,'The reader’s stand',m=>{
    m.turn(rosewood,[0,0,0],[[0,.255],[.025,.274],[.052,.201],[.087,.088],[.154,.065],
      [.232,.103],[.327,.062],[.585,.041],[.673,.076],[.716,.187]],18)
    m.hoop(brass,[0,.222,0],.102,.005)
    m.block(mahogany,[0,.727,0],[.639,.052,.51],.006,.032)
    const journal=s.id==='schedule'
    book(m,[.141,.754,.033],journal ? print.cassidy : print.lectures,-.217)
    paper(m,[-.12,.756,.014],journal ? print.schedule : print.tribune,.13)
    if(!journal) tumblerGlass(m,[.005,.754,-.178])
    // Gold, round-rimmed spectacles, folded across the book.
    for(const k of signs) {
      m.hoop(gilt,[.141+k*.033,.807,.024],.029,.0016,20)
      m.rod(brass,[.141+k*.063,.807,.024],[.157-k*.038,.813,.078],.0015)
    }
    m.rod(gilt,[.129,.807,.024],[.151,.807,.024],.002)
  })
}

export function typewriter(m:Workshop) {
  m.block(ebony,[0,.021,0],[.405,.042,.322],.007,.026)
  m.block(ebony,[0,.089,-.083],[.364,.127,.147],.011,.026)
  m.rod(ebony,[-.214,.177,-.12],[.214,.177,-.12],.033,.033,16)
  m.rod(brass,[-.203,.188,-.072],[.203,.188,-.072],.009)
  for (const k of signs) {
    m.rod(ebony,[k*.196,.177,-.121],[k*.238,.177,-.121],.026)
    m.turn(iron,[k*.111,.14,-.039],[[0,.055],[.006,.056],[.026,.049],[.028,.057],[.034,.056]],20)
    m.disc(gilt,[k*.111,.176,-.039],.009,.008,12)
  }
  m.at([0,.18,-.138],[-.242,0,0],()=>{
    m.block(ivory,[0,.079,0],[.283,.199,.002])
    for(let j=0;j<14;j++) m.block(iron,[-.027+.014*sin(j),.011*j,.002],[.197-.024*cos(j),.001,.0005])
  })
  for(let j=0;j<4;j++) for(let i=0;i<10;i++) {
    const x=(i-4.5)*.032+.009*(j%2), y=.061+.014*j, z=.127-j*.031
    m.rod(brass,[x,.043,z-.013],[x,y,z],.003)
    m.disc(ebony,[x,y,z],.013,.009,10)
    m.hoop(silver,[x,y+.004,z],.012,.0013,10,4)
    m.disc(ivory,[x,y+.005,z],.006,.001,7)
    m.block(ebony,[x,y+.006,z],[.002,.001,.006])
  }
  m.block(brass,[0,.06,.152],[.192,.008,.007])
  m.tube(brass,[[-.208,.176,-.121],[-.242,.204,-.08],[-.247,.219,-.019]],.005,7)
}

export function ticker(m:Workshop,p:P) {
  m.at(p,[0,0,0],()=>{
    m.turn(mahogany,[0,0,0],[[0,.141],[.016,.149],[.034,.129],[.051,.12]],24)
    m.hoop(gilt,[0,.036,0],.129,.007)
    m.turn(paint('prism',0xe0d4ae),[0,0,0],[[.051,.124],[.219,.123],[.264,.101],
      [.297,.071],[.306,.029],[.334,.017],[.338,0]],20)
    for(const k of signs) {
      m.rod(brass,[.062*k,.057,0],[.062*k,.204,0],.019)
      m.at([.062*k,.216,.024],front,()=>{
        m.disc(brass,[0,0,0],.048,.024,18)
        m.hoop(iron,[0,.01,0],.037,.004,16)
        radial(8,a=>m.bead(ebony,[.024*sin(a),.016,.024*cos(a)],.005,6))
      })
    }
    for(const k of signs) m.patch(ivory,1,30,(u,v)=>{
      const a=v*3*pi
      return [u*.026+.026+.203*v+.037*sin(a),.124-.103*v+.035*sin(a),.106+.12*v+.054*cos(a)]
    },false,k<0)
  })
}

function files(m:Workshop,seed:number) {
  const rng=random(seed)
  for(let i=-2;i<=2;i++) {
    const x=i*.713
    const enamelled=enamel(i%2 ? 0x55635a : 0x4c5b53)
    m.block(tone(enamelled,.67),[x,.804,0],[.705,1.584,.518],.016)
    m.block(enamelled,[x,1.609,0],[.71,.059,.542],.009)
    for(let j=0;j<4;j++) {
      const y=.252+j*.369
      const open=(i+1===j && rng()>.46) ? .23 : 0
      m.block(enamelled,[x,y,.265+open],[.657,.352,.029],.007)
      m.block(brass,[x,y+.066,.292+open],[.173,.067,.013],.004)
      m.block(ledger,[x,y+.067,.299+open],[.141,.046,.004])
      m.block(ebony,[x,y+.068,.301+open],[.087+.036*rng(),.006,.002])
      m.tube(brass,[[x-.077,y-.033,.25+open],[x-.077,y-.033,.313+open],[x-.064,y-.033,.326+open],
        [x+.073,y-.033,.326+open],[x+.081,y-.033,.299+open],[x+.081,y-.033,.25+open]],.009)
      if(open) {
        m.block(ebony,[x,y-.05,.365],[.626,.22,.237])
        for(let k=0;k<12;k++) {
          const z=.264+.016*k, h=y+.093+.058*rng()
          m.block(tone(ledger,.71+.36*rng()),[x,h,z],[.587,.109,.013])
          m.block(ledger,[x+.34*(rng()-.5),h+.065,z],[.13,.042,.012])
        }
      }
    }
  }
}

export function office(s:Stage) {
  const wolf=s.id==='office'
  for(const k of signs) {
    const bank=place(s,k*5.408,-.09,3.55,.916,-k*half)
    craft(bank,'Steel filing bank',m=>files(m,k*81))
    for(const j of signs) {
      if(k===-1&&j===-1) continue // door beside the steel files
      place(s,k*5.466,j*2.63,1.45,.415,-k*half).add(bookcase())
    }
  }
  if(!wolf) {
    craft(s.fixed,'Bond board · opening and closing prices',m=>{
      frame(m,[0,2.192,-4.557],2.793,1.895,print.bonds)
      m.block(rosewood,[0,1.126,-4.371],[2.93,.054,.428],.008)
      for(let i=0;i<5;i++) m.rod(ivory,[.69+i*.103,1.167,-4.298],[.774+i*.103,1.168,-4.254],.009)
    })
    put(s.fixed,clock(),0,1.153,-4.328)
  } else {
    const partition=group(s.fixed,3.601,0,2.806,pi)
    const swing=group(s.live,3.601,0,2.806,pi)
    swing.name='The private office door'
    for(let i=-1;i<=1;i++) {
      if(i)s.block(3.601+i*1.05,2.806,1.036,.221)
      craft(i?partition:swing,'The Broadway private office',m=>{
        const x=i*1.05
        m.block(darkWood,[x,1.375,0],[1.036,2.749,.089])
        for (const k of signs) {
          m.at([x,0,k*.046],[0,k>0?0:pi,0],()=>{
            panel(m,walnut,mahogany,[0,.558,.002],.817,.746,.068,brass)
            field(m,flat(0x8f9e87),darkWood,[0,1.899,.01],.84,1.374,.057)
            m.patch(flat(0xb5bbaa),27*8,1,(u,v)=>{
              const ridge=sin(pi*u*27)**2
              return [(u-.5)*.797,1.231+1.337*v,.012+.007*ridge,.69+.208*ridge]
            })
            if (!i) {
              cabinetPull(m,[k*.387,1.078,.002])
              for(const y of [.231,1.46,2.477]) buttHinge(m,brass,[-k*.503,y,.003],k,.127)
            }
          })
        }
        if(!i)return
        if(i===-1)m.block(mahogany,[0,2.786,0],[3.276,.125,.17])
      })
    }
    sign(swing,'PRIVATE',.716,.151,0,1.96,.081)
  }
  const bench=place(s,-3.09,-2.84,1.979,.704,.27)
  craft(bench,'Tickertape and correspondence',m=>{
    commode(m,1.932,false)
    m.at([.378,.876,0],[0,-.086,0],()=>typewriter(m))
    ticker(m,[-.651,.875,-.068])
    paper(m,[-.11,.875,.087],print.certificate,-.17,.254,.167)
    if (wolf) ashtray(m,[.798,.875,.121])
  })
}

export function correspondence(g:T.Object3D,stage:Stage,secondary:boolean) {
  craft(g,'Calls, correspondence, pen and ink',m=>{
    const letter=stage.id==='calls'
    if (secondary) {
      m.at([-.103,.782,-.026],[0,-.045,0],()=>typewriter(m))
      cup(m,[.302,.782,.202],true)
    } else {
      for(let i=0;i<3;i++) paper(m,[-.005+i*.023,.782+.005*i,.194],
        letter && i===2 ? print.tribune : print.certificate,-.236+i*.077,.211,.256)
      envelope(m,[.251,.787,.163],.212)
      if(letter) {
        // Directly under the guide's mark, angled towards the reader.
        paper(m,[-.228,.786,.169],print.letter,pi-.157,.201,.256)
      }
      if(stage.id==='office') {
        ashtray(m,[-.298,.783,.169])
        for(let j=0;j<3;j++) m.rod(darkWood,[.157+j*.026,.79,-.228],[.21+j*.026,.79,-.101],.009)
      }
    }
    const glass=enamel(0x192b33)
    m.block(ebony,[.245,.799,-.215],[.271,.032,.131],.006,.023)
    for(const k of signs) {
      const x=.239+k*.074
      m.turn(glass,[x,.814,-.218],[[0,.042],[.041,.044],[.052,.031],[.061,.02]],12)
      m.disc(gilt,[x,.882,-.218],.028,.016,16)
    }
    m.rod(ebony,[.333,.783,-.036],[.368,.787,.134],.007)
    m.rod(gilt,[.334,.783,-.035],[.329,.783,-.063],.007,.001)
    m.tube(fabric(0x261715),[[.54,.806,.012],[.574,.791,-.113],[.706,.787,-.131],[.785,.789,-.262],
      [.848,.785,-.308],[.869,.724,-.326],[.874,.144,-.352],[.912,.018,-.374],[1.052,.021,-.471]],.005,6,29)
  })
}
