import type { Group } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, rosewood, silver, tone } from '../../../furniture/finishes'
import { leaf, rosette, shell } from '../../../furniture/ornament'
import { front, oval, pi, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { plane, random } from '../../../world/workshop'
import { pigments } from './painting'
import { carve, claret, ground, iron, lampBlack, origin, petrol, scan, vellum, type Palace } from './shop'

const { cos, sin } = Math
const cobalt=paint('lacquer',0x1f3f6a), slip=paint('lacquer',0xe7dfc9)
const stem=paint('veneer',0x70603d), laurel=paint('satin',0x415439)

/** Each fork is one casting. The pale reverse of each blade and the
 * dark waxed face part along its midrib; no cutout sprays. */
function lemonFork(m:Workshop) {
  const rng=random(18)
  m.tube(stem,[[0,0,0],[.028,.151,.049],[-.021,.189,.213],[.055,.268,.397]],
    [.013,.009,.005,.002],9,19)
  for(let i=0;i<6;i++) {
    const k=i%2?1:-1, a=i/6
    m.at([.019*sin(i+1),.138+.121*a,.039+.302*a],[.12,k*.655,-k*.438],()=>{
      m.tube(stem,[[0,0,0],[.017,.054,.115],[-.022,.066,.178]], [.005,.003,.0009],6,9)
      for(let j=0;j<6;j++) {
        const t=j/6, size=.068+rng()*.038
        m.at([.012*sin(5*t),t*.064,.169*t],[-.41+rng()*1.26,j%2?.817:-.931,rng()],()=>{
          const blade=(u:number,v:number):P=>{
            const w=sin(v*pi)**.731,r=2*u-1
            return [size*(.213*r*w+.042*v*v),size*(.166*w+.115*r*r*w-.181*v*v),size*v]
          }
          for(const side of signs) m.patch(side>0?laurel:tone(laurel,1.438),6,8,(u,v)=>{
            const [x,y,z]=blade(u,v)
            return [x,y+.00051*side,z,.65+.26*v+.11*cos(8*u),u,v]
          },false,side>0)
          m.tube(tone(laurel,1.664),sequence(8,i=>blade(.5,i/7)),[.0017,.0003],5)
        })
      }
      if(i===4) {
        const yellow=paint('satin',0xd4a034)
        m.rod(laurel,[0,.054,.129],[0,.014,.146],.003)
        m.turn(yellow,[0,.012,.146],[[-.096,.002],[-.091,.008],[-.087,.008],[-.083,.017],
          [-.06,.032],[-.039,.034],[-.019,.029],[-.006,.019],[0,.007]],17,.91)
        radial(5,b=>m.at([0,0,.146],[0,b,0],()=>leaf(m,laurel,origin,.016,.004)))
      } else if(i===1) {
        for(let j=0;j<3;j++) m.at([.019*(j-1),.054,.149],[0,.54*j,0],()=>{
          radial(5,b=>m.bead(ivory,[.007*cos(b),.006,.007*sin(b)],[.005,.005,.005],7))
          m.bead(gilt,[0,.009,0],.004)
        })
      }
    })
  }
}

function majolica(m:Workshop) {
  m.turn(slip,origin,[[0,.211],[.01,.248],[.033,.244],[.039,.212],[.048,.172],
    [.086,.152],[.117,.177],[.213,.211],[.416,.232],[.451,.253],[.47,.26],[.479,.249],
    [.476,.232],[.452,.223],[.403,.217],[.393,0]],41,1,false)
  for(const [y,r] of [[.028,.246],[.122,.179],[.192,.206],[.429,.239],[.467,.261]]) m.hoop(cobalt,[0,y,0],r,.006,44,7)
  radial(12,a=>m.at(origin,[0,a,0],()=>{
    m.tube(cobalt,[[0,.198,.209],[-.041,.243,.211],[.048,.332,.222],[0,.413,.233]],.0042,6,19)
    m.at([0,.306,.221],[.066,0,0],()=>{
      for(const k of signs) m.at(origin,[0,0,-.48*k],()=>leaf(m,cobalt,origin,.071,.016,-.02*k))
      m.bead(gilt,origin,.009)
    })
  }))
  for(const k of signs) m.tube(cobalt,[[k*.225,.408,0],[k*.27,.452,0],[k*.282,.35,0],[k*.212,.278,0]],.012,8,16)
  m.disc(ground(0x654732),[0,.416,0],.219,.027,37)
}

export function lemon(p:Palace, x:number,z:number,tall=1) {
  const g=p.place('Limonaia · fruiting citron in painted earthenware',[x,0,z],0,1.18)
  p.stamp(g,'Deruta · blue and white charger',origin,origin,majolica,undefined,1,scan('paving',0x85624f,.43,.3))
  carve(g,m=>{
    m.tube(stem,[[0,.414,0],[.013,.626,.019],[-.036,.918,.015],[.022,1.18*tall,0],[.012,1.412*tall,-.04]],
      [.047,.041,.032,.019,.009],14,28)
    radial(7,a=>m.tube(stem,[[0,.513,0],[.063*sin(a),.448,.063*cos(a)],[.173*sin(a+.3),.426,.173*cos(a+.3)]],
      [.023,.014,.003],7,13))
    m.rod(rosewood,[.112,.399,.021],[.112,1.286*tall,.021],.011)
    for(const h of [.67,.952]) m.outline(vellum,[.036,h,.017],oval(.189,.083,.036),.004)
  })
  for(let j=0;j<15;j++) {
    const a=j*2.394, scale=.923+.12*cos(j*7)-.026*j
    p.stamp(g,'Lemon bough · six whorls and a fruit',[.029*sin(j/2),.732+(1.392*tall-.732)*j/14,0],
      [.18-.032*j,a,.204*cos(j*5)],lemonFork,[scale,.821+.12*sin(j),scale],.868+.166*cos(j*9))
  }
}

export function silkPanel(p:Palace, x:number,z:number,yaw:number,w:number,h:number,red=false) {
  const g=p.place('Genoese damask · gilt fillets',[x,1.197+h/2,z],yaw)
  carve(g,m=>{
    m.block(rosewood,[0,0,-.029],[w+.132,h+.132,.054],.009)
    m.patch(red?claret:petrol,22,16,(u,v)=>{
      const f=sin(v*pi)*sin(u*pi)
      return [(u-.5)*w,(v-.5)*h,.004+.011*f*sin(27*u+.46*cos(9*v)),
        .86+.08*sin(27*u)*f+.08*sin(pi*v),u*w,v*h]
    })
    m.at(origin,front,()=>{
      for(const [d,r] of [[.006,.017],[.046,.012],[.114,.009]])
        m.outline(d===.046?brass:gilt,origin,oval(w+d,h+d,.031),r,7)
    })
    for(const i of signs) for(const j of signs)
      rosette(m,[i*(w+.03)/2,j*(h+.03)/2,.021],.058)
  })
}

export function glass(p:Palace,x:number,y:number,z:number,yaw:number) {
  const g=p.place('Silvered pier glass · foxed mercury',[x,y,z],yaw)
  carve(g,m=>{
    m.at(origin,front,()=>{
      m.turn(rosewood,origin,[[-.068,.471],[-.033,.514],[.02,.516]],66,1.43)
      m.face(paint('metal',0xbac4bf),[0,.023,0],ring(.481,72,.687))
      for(const [r,z] of [[.481,.025],[.513,.039],[.564,.014]])
        m.outline(r>.49?brass:gilt,[0,z,0],ring(r,72,r*1.43),.021,9)
    })
    radial(56,(a,i)=>{
      const u=.55*cos(a),v=.794*sin(a)
      m.at([u,v,.044],[0,0,a-pi/2],()=>{
        if(!(i%7)) shell(m,origin,.107)
        else leaf(m,brass,origin,.097,.019,i%2?.016:-.018)
      })
    })
    for(const k of signs) {
      m.tube(tone(gilt,.89),sequence(38,i=>{
        const t=i/37,a=t*pi*3.42,r=.16*(1-t*.94)
        return [k*(.196+r*cos(a)),.754+r*sin(a),.021]
      }),[.03,.013],9)
    }
    shell(m,[0,.777,.048],.211,gilt)
    const rng=random(566)
    for(let j=0;j<92;j++) {
      const a=tau*rng(),r=.459-.067*rng()**3
      m.bead(j%3?bronze:ebony,[r*cos(a),1.43*r*sin(a),.024],[.006*rng()+.001,.013*rng()+.002,.0014],6,3)
    }
  })
}

export function pitcher(m:Workshop) {
  m.turn(silver,origin,[[0,.055],[.007,.063],[.014,.06],[.017,.049],[.021,.049],
    [.036,.039],[.052,.042],[.062,.054],[.091,.078],[.127,.087],[.156,.081],
    [.197,.056],[.239,.04],[.256,.047],[.28,.049]],46,1,false)
  m.flutes(silver,origin,17,[[.072,.07,.004],[.106,.091,.009],[.153,.088,.012],[.19,.064,.006],[.199,.056,0]],.37)
  for(const [y,r] of [[.012,.059],[.046,.04],[.162,.081],[.217,.049],[.262,.047]]) m.hoop(gilt,[0,y,0],r,.0022,38,6)
  m.tube(silver,[[.076,.133,0],[.127,.191,0],[.124,.269,0],[.094,.27,0],[.048,.248,0]],
    [.009,.014,.011,.006,.009],12,29)
  m.patch(silver,48,6,(u,v)=>{
    const a=u*tau, tip=Math.max(0,-sin(a))**7
    return [sin(a)*(.049+.036*tip*v),.278+v*(.008+.04*tip),.049*cos(a),1,u,v]
  },true)
  m.disc(ebony,[0,.277,0],.047,.004)
  for(const k of signs) m.at([0,.157,k*.084],[0,k>0?0:pi,0],()=>rosette(m,origin,.024,brass))
}

export function flask(m:Workshop) {
  const bottle=paint('lacquer',0x273321), straw=paint('batiste',0xb99b5b)
  m.turn(bottle,origin,[[.002,.049],[.011,.055],[.054,.083],[.087,.088],[.136,.075],
    [.193,.034],[.203,.021],[.318,.017],[.323,.021],[.335,.019],[.34,.014]],32)
  m.turn(paint('satin',0x7c2924),origin,[[.319,.021],[.342,.019],[.346,.016]],17)
  for(const h of [.024,.032,.139,.145]) m.hoop(straw,[0,h,0],h>.1?.082:.071,.004,32)
  radial(52,(a,i)=>m.at(origin,[0,a,0],()=>{
    m.tube(i%2?straw:tone(straw,.821),[[0,.005,.051],[0,.019,.067],[0,.079,.092],[.004,.123,.084],
      [0,.149,.075],[0,.147,.067]],.0046,6,11)
  }))
  for (let j=0;j<13;j++) {
    const y=.021+j*.0088,r=.091-.021*((j-7)/7)**2
    m.tube(straw,sequence(86,i=>{
      const a=tau*i/86,b=r+.003*sin(26*a+pi*j)
      return [b*sin(a),y,b*cos(a)]
    }),.0027,5,0,true,.013)
  }
  m.tube(straw,[[0,.151,-.069],[0,.24,-.055],[0,.281,-.012],[0,.288,.016]],.004,7,14,false,.021)
}

function quill(m:Workshop) {
  m.turn(brass,origin,[[0,.041],[.004,.052],[.009,.052],[.017,.037],[.063,.032],[.072,.036]],16)
  m.disc(lampBlack,[0,.072,0],.03,.004)
  m.at([.003,.071,0],[-.28,0,-.45],()=>{
    m.rod(ivory,origin,[0,.279,0],.0026,.0006)
    for(const k of signs) for(let i=0;i<57;i++) {
      const a=i/57,r=k*.024*(.21+.79*sin(a*pi)**.61), y=.064+.201*a
      m.rod(i%8===0?vellum:ivory,[0,y,0],[r,y+.029+sin(78*a)*.004,-.001*i/8],.0021,.0007,5)
    }
  })
}

export function writings(g:Group) {
  carve(g,m=>{
    m.block(rosewood,[0,.012,0],[.637,.024,.433],.006,.012)
    for(const k of signs) {
      m.block(vellum,[.153*k,.042,0],[.297,.049,.417],.006,.014)
      for(let j=0;j<9;j++) m.rod(ivory,[k*.301,.022+j*.005,-.201],[k*.301,.022+j*.005,.201],.0008)
    }
    m.tube(claret,[[0,.063,-.162],[0,.065,.174],[.004,.052,.226],[.011,.012,.237]],.006,7,12)
    m.at([.446,0,-.046],origin,()=>quill(m))
    for (let j=0;j<3;j++) m.at([-.462,.004*j+.002,.012],[0,-.23+.13*j,0],()=>{
      m.block(vellum,origin,[.217,.002,.129])
      for(const k of signs) m.rod(tone(vellum,.65),[k*.108,.001,-.064],[0,.001,.019],.0008)
    })
    m.disc(claret,[-.462,.014,.021],.019,.005,19)
    m.at([-.462,.017,.021],[-pi/2,0,0],()=>rosette(m,origin,.012,claret))
  })
  const book=pigments('Libro dei conti',1152,812,c=>{
    c.fillStyle='#dec28e';c.fillRect(0,0,1152,812)
    const rng=random(623), grapes=['Malvasia','Aleatico','Moscato','Vernaccia','Trebbiano','Vin santo']
    for(let k=0;k<2;k++) {
      c.save();c.translate(576*k,0)
      c.strokeStyle='#75432b';c.lineWidth=1
      c.strokeRect(31,29,514,756);c.strokeRect(37,36,502,744)
      c.font='italic 42px Georgia, serif';c.fillStyle='#402718'
      c.fillText(k?'Avere':'Dare',211,97)
      c.font='italic 23px Georgia, serif'
      for(let j=0;j<17;j++) {
        const y=169+33*j
        c.fillStyle='#915b4377';c.fillRect(39,y+6,498,1.5)
        c.fillStyle='#382211'
        c.fillText(String(j+1),54,y);c.fillText(grapes[(j*7+k)%6],106,y+rng()*4)
        c.fillText(String(1+Math.floor(rng()*56)),416,y)
        c.fillText(String(1+Math.floor(rng()*12)),491,y)
      }
      for (const x of [91,393,467]) c.fillRect(x,121,1.5,614)
      c.restore()
    }
    for(let j=0;j<2608;j++) {
      c.fillStyle='#7c45152b';c.fillRect(rng()*1152,rng()*812,2,1)
    }
  })
  plane(g,book,.589,.397,0,.0677,0,true)
}

export function crockery(m:Workshop) {
  for(let j=0;j<5;j++) {
    const y=.013*j
    m.turn(slip,[0,y,0],[[0,.07],[.007,.076],[.013,.088],[.031,.139],[.035,.14],[.036,.131],
      [.023,.094],[.016,.072],[.016,0]],37)
    m.hoop(cobalt,[0,y+.035,0],.135,.002,38)
  }
  m.at([0,.072,0],[-pi/2,0,0],()=>rosette(m,origin,.053,cobalt))
}

export function balances(m:Workshop) {
  m.block(rosewood,[0,.021,0],[.566,.042,.248],.009,.043)
  m.turn(brass,[0,.04,0],[[0,.068],[.011,.068],[.028,.045],[.056,.023],[.423,.012],
    [.442,.021],[.458,.017],[.509,.011],[.529,.024],[.565,0]],22)
  m.at([0,.489,.019],front,()=>m.hoop(gilt,origin,.026,.005))
  for(const k of signs) {
    const x=k*.204,y=.17-k*.022
    m.rod(brass,[0,.488,.027],[x,y+.31,.027],.009,.006)
    m.turn(silver,[x,y,.027],[[0,.012],[.009,.061],[.025,.091],[.028,.091],[.013,.052],[.005,0]],29)
    radial(3,a=>{
      const u=x+.089*sin(a),v=.027+.089*cos(a)
      m.tube(gilt,[[u,y+.026,v],[x,y+.31,.027]],.0016,6)
      m.bead(bronze,[u,y+.028,v],.004)
    })
    m.at([x,y+.31,.027],front,()=>m.hoop(iron,origin,.008,.002))
    if(k>0) m.turn(brass,[x,y+.006,.027],[[0,.021],[.032,.021],[.039,.011],[.044,.012]],12)
  }
  m.tube(ebony,[[0,.486,.031],[.003,.424,.042],[.016,.372,.041]],.002)
}
