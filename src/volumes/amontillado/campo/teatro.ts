import * as T from 'three'
import { brass, gilt, tone } from '../../../furniture/finishes'
import { garland, leaf, rosette, shell } from '../../../furniture/ornament'
import { front, pi, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { scroll } from '../../../world/grounds/forge'
import type { Stage } from '../../../world/stage'
import { canvasMap, half, material, mesh } from '../../../world/workshop'
import { arch, column, losses, roof } from './masonry'
import { volto } from './market'
import { lettering } from './pigment'
import { balcony, upperWindow } from './shops'
import { candlelight, carve, chestnut, cornice, dye, face, frame, glass, hemp, indigo, iron, istria,
  oak, panel, piercing, plaster, rectangle, rim, rosso, station, stone, vault, velvet, verde, zero } from './stonework'

const { sin,cos } = Math

/** Flanking wicket, segmented marble fan, little brass speaking grille
 * and broad writing ledge. Nothing closes the entrance between them. */
function wicket(m: Workshop) {
  const cut = vault(0,1.043,2.308,.681)
  piercing(m,dye(plaster,0xe1ba89),rectangle(0,2.549,2.4,5.107),-.312,.003,[cut])
  rim(m,stone,cut,[[-.012,-.174],[-.012,.081],[.006,.094],[.071,.109],[.077,.039],[.154,.029],[.154,0]])
  m.block(verde,[0,.493,.025],[2.296,1,.113],.011)
  m.block(istria,[0,1.014,.073],[1.897,.109,.549],.023)
  m.block(chestnut,[0,1.092,-.059],[1.376,.047,.082],.009)
  for (const k of signs) m.block(oak,[k*.637,1.634,-.083],[.066,1.16,.084],.009)
  face(m,glass,-.103,cut)
  face(m,tone(candlelight,.24),-.551,cut)
  for (let j=-5;j<=5;j++) {
    const x = .113*j
    const lo = Math.abs(j)>1?1.076:1.331, hi = 2.291+Math.sqrt(.673**2-x**2)
    m.rod(iron,[x,lo,-.058],[x,hi,-.058],.009)
    m.bead(brass,[x,2.101,-.057],.019)
  }
  m.block(iron,[0,2.101,-.068],[1.347,.031,.022],.005)
  m.tube(brass,[[-.221,1.092,-.051],[-.211,1.236,-.051],[-.153,1.311,-.051],
    [0,1.353,-.051],[.153,1.311,-.051],[.211,1.236,-.051],[.221,1.092,-.051]],.021,10,32)
  m.block(chestnut,[0,3.409,.042],[1.873,.402,.113],.016)
  rim(m,brass,rectangle(0,3.409,1.756,.318),[[0,.098],[.011,.123],[.029,.094]])
  for (const k of signs) {
    m.tube(hemp,[[.228*k,2.7,.013],[.228*k,2.824,.017],[.226*k,2.862,-.073]],.004)
    m.at([k*.667,.593,.082],front,()=>m.disc(rosso,zero,.243,.044,28))
    rosette(m,[k*.667,.593,.104],.176,stone)
  }
  m.at([0,4.419,.036],front,()=>{
    m.disc(rosso,zero,.66,.079,49)
    m.hoop(stone,[0,.045,0],.623,.058,42,9)
    m.hoop(gilt,[0,.082,0],.56,.013,40)
  })
}

function pediment(m: Workshop) {
  const tri = [[-4.41,10.26],[4.41,10.26],[0,12.331]] satisfies [number,number][]
  panel(m,rosso,tri,-.536,.256)
  rim(m,stone,tri,[[-.174,.237],[-.163,.338],[-.138,.354],[-.112,.344],[-.088,.284],
    [-.058,.284],[-.036,.423],[0,.47],[.036,.421],[.061,.267],[.066,0]])
  for (const k of signs) {
    scroll(m,istria,[[0,10.793],[.437*k,10.621],[.948*k,10.574],[1.291*k,10.737],
      [1.793*k,10.909],[2.036*k,10.782],[1.948*k,10.649],[1.806*k,10.701]],.311,.083,.104)
    for (let j=0;j<9;j++) {
      m.at([k*(.62+.113*j),10.625+.044*j,.368],[0,0,-k*(.41+.072*j)],()=>{
        leaf(m,stone,zero,.537-.029*j,.065)
      })
    }
    // A lyre in relief on the tympanum.
    m.tube(gilt,[[0,10.545,.369],[.391*k,10.635,.369],[.531*k,10.897,.369],
      [.344*k,11.377,.369],[.476*k,11.627,.369],[.604*k,11.585,.369]],.066,10,23)
    m.bead(brass,[.602*k,11.569,.369],.103)
    m.turn(istria,[4.21*k,9.991,.081],[[0,.15],[.176,.182],[.247,.168],[.437,.134],[.52,.219],
      [.72,.246],[.831,.197],[.921,.053]],22)
  }
  for (let j=-3;j<=3;j++) m.rod(brass,[j*.084,10.681,.39],[j*.084,11.466,.39],.009)
  for (const y of [10.706,11.463]) m.block(istria,[0,y,.381],[.825,.053,.063],.012)
  shell(m,[0,12.367,.291],.529,stone)
}

/** The theatre curtains are drawn into asymmetric swags. Standing inside
 * the foyer reveals the rope terminations and the reverse of the folds. */
function foyer(m: Workshop) {
  m.block(velvet,[0,2.369,-4.655],[6.842,4.74,.147])
  m.block(verde,[0,4.748,-2.348],[6.88,.259,4.765])
  for (let j=-3;j<=3;j++) {
    m.block(oak,[j,4.543,-2.333],[.122,.203,4.605],.013)
    if (j<3) for (let k=0;k<5;k++) {
      m.at([j+.5,4.594,-.616-.841*k],[half,0,0],()=>{
        m.at(zero,front,()=>m.disc(rosso,zero,.288,.059,16))
        rosette(m,[0,0,.037],.211,gilt)
      })
    }
  }
  for (const k of signs) {
    m.block(dye(plaster,0xf3cf8f),[k*3.338,2.383,-2.341],[.22,4.78,4.623])
    for (const y of [.27,1.002,3.451,4.033]) {
      m.block(tone(chestnut,1.398),[k*3.197,y,-2.368],[.14,y<.5 ? .496 : .139,4.521],.015)
      m.rod(brass,[k*3.126,y+.057,-4.64],[k*3.126,y+.057,-.131],.011)
    }
    for (let j=0;j<3;j++) {
      m.at([k*3.182,2.113,-.976-1.235*j],[0,-half*k,0],()=>{
        panel(m,indigo,rectangle(0,0,.954,1.794),-.03,.073,.01)
        rim(m,brass,rectangle(0,0,.912,1.735),[[-.033,.069],[-.024,.096],[.024,.102],[.049,.071]])
        garland(m,[0,.676,.075],.693,gilt)
        shell(m,[0,-.236,.079],.458)
        rosette(m,[0,-.544,.092],.123)
      })
    }
    m.at([k*1.894,0,-4.106],zero,()=>column(m))
    m.turn(istria,[k*1.894,2.9,-4.106],[[0,.31],[.211,.309],[.235,.257],[1.603,.269]],18)
    const curtain = (u: number,v: number): P=>{
      const pleat = sin(11*pi*u+.63*sin(3*pi*v))
      const draw = Math.exp(-((v-.607)**2)*17)
      return [k*(1.638-u*(1.631-1.31*draw)),4.119-v*(4.042-.059*cos(9*u)),
        -4.031+.071*pleat+.174*draw+.084*sin(pi*v)]
    }
    m.patch(velvet,63,25,(u,v)=>[...curtain(u,v),.81+.18*sin(11*pi*u+.63*sin(3*pi*v)),u*1.64,v*4])
    for (const u of [.952,.989]) m.tube(brass,sequence(40,j=>curtain(u,j/39)),.008)
    m.tube(hemp,[[k*1.793,1.772,-3.941],[k*1.593,1.614,-3.672],[k*1.354,1.538,-3.634],
      [k*1.247,1.732,-3.887]],.023,13,29,false,.087)
    m.tube(brass,[[k*1.359,1.562,-3.628],[k*1.383,1.194,-3.624]],.009)
    m.turn(gilt,[k*1.381,.941,-3.624],[[0,.067],[.122,.049],[.177,.026],[.184,.041],
      [.239,.032],[.254,.012]],14)
  }
  for (const z of [-1.836,-3.598]) m.block(istria,[0,4.379,z],[6.498,.126,.181],.015)
  m.rod(brass,[-1.76,4.182,-3.826],[1.76,4.182,-3.826],.061)
  for (let i=-1;i<=1;i++) {
    const swag = (u: number,v: number): P => [1.096*i+1.272*(u-.5),4.211-v*.218-(.27+.16*v)*sin(pi*u),
      -3.772+.052*sin(3*pi*v)+.086*sin(pi*u)]
    m.patch(velvet,26,17,(u,v)=>[...swag(u,v),.92+.073*sin(3*pi*v),u,v*.7])
    m.tube(gilt,sequence(21,j=>swag(j/20,1)),.015,7)
  }
}

function bills(parent: T.Group) {
  // A copperplate illustration of the house, repeated on the two bills.
  const mat = material('campo:playbill',()=>{
    const map = canvasMap(512,802,c=>{
      c.fillStyle = '#e8cf9b'
      c.fillRect(0,0,512,802)
      c.fillStyle = c.strokeStyle = '#452511'
      c.lineWidth = 3
      for (const d of [17,24]) c.strokeRect(d,d,512-2*d,802-2*d)
      c.textAlign = 'center'
      for (const [text,y,height] of [['TEATRO',103,64],['DELLA LUNA',163,48],['BALLO',532,74],
        ['IN MASCHERA',603,49],['Per il Carnevale',699,41],['✦',753,36]] as const) {
        c.font = `${height}px Georgia, serif`
        c.fillText(text,256,y,424)
      }
      for (let i=0;i<12;i++) {
        const r=i*4
        c.beginPath()
        c.moveTo(53+r,271)
        c.lineTo(256,184+r)
        c.lineTo(459-r,271)
        c.closePath()
        c.stroke()
      }
      for (let j=0;j<3;j++) {
        const x = 139+117*j
        for (let i=0;i<4;i++) {
          const d = 44+4*i
          c.beginPath()
          c.moveTo(x-d,412)
          c.lineTo(x-d,338)
          c.arc(x,338,d,pi,tau)
          c.lineTo(x+d,412)
          c.stroke()
        }
      }
      for (const y of [277,419,426,433,626,632]) c.fillRect(57,y,398,3)
    })
    map.name = 'Theatre bill'
    return new T.MeshStandardMaterial({name:'Ivory paper',map,roughness:.87})
  })
  for (const k of signs) {
    const paper = mesh(parent,new T.PlaneGeometry(.57,.914),mat,3.291*k,2.285,.018)
    paper.rotation.z = .035*k
  }
}

export function theatre(s: Stage) {
  const g = station(s.fixed,'Teatro della Luna · foyer, boxes and ticket windows',-13,-2.8,half)
  // Recess the walkable lobby in the otherwise solid west side of the street.
  s.walls.push([-17.9,-12.643,-21.6,-5.96],[-17.9,-12.643,.36,11.84],
    [-13.413,-12.598,-5.96,-4.459],[-13.413,-12.598,-1.141,.36],
    [-17.91,-16.61,-5.96,.36])
  carve(g,'Frontispiece · the gilded lyre',m=>{
    arch(m,4.2,1.825)
    cornice(m,stone,9,5.326,.063,.41)
    const windows = sequence(5,j=>vault((j-2)*1.634,6.745,8.265,.52))
    piercing(m,dye(plaster,0xb46c56),rectangle(0,7.682,9,5.177),-.33,0,windows)
    cornice(m,stone,9,10.167,0,.384)
    m.block(chestnut,[0,5.941,.134],[5.511,.821,.339],.034)
    rim(m,gilt,rectangle(0,5.941,5.324,.677),[[0,.303],[.013,.339],[.032,.348],[.059,.306]])
    for (const k of signs) {
      garland(m,[k*3.63,5.877,.119],1.594,stone)
      losses(m,k*4.173,7.716,0,.428,.994,4401+k)
      m.block(stone,[k*4.41,5.021,-2.704],[.183,10.038,5.579])
    }
    m.block(dye(plaster,0xb97248),[0,7.41,-5.338],[8.9,5.42,.312])
    pediment(m)
  })
  carve(g,'Theatre · bronze and marble columns',column,[-4.11,-2.1,2.1,4.11].map(x=>frame(x)))
  carve(g,'Theatre · box office and speaking grille',wicket,signs.map(k=>frame(3.3*k)))
  for (const [i,k] of signs.entries()) {
    const pole = frame(3.3*k,4.441,.263,0,-.008,-.233*k)
    carve(g,'Masks of comedy and tragedy',m=>volto(m,i),[pole.scale(new T.Vector3(4.19,4.19,4.19))])
  }
  const windows = sequence(5,j=>frame((j-2)*1.634,6.745))
  carve(g,'Theatre · lights above the arch',m=>upperWindow(m,true),windows)
  carve(g,'Theatre · the singers’ balconies',balcony,windows.filter((_,j)=>j%2===0))
  carve(g,'Velvet, ceiling roses and the orchestra entrance',foyer)
  lettering(g,'TEATRO DELLA LUNA',0,5.941,.308,5.311,.688,'#561619')
  lettering(g,'BIGLIETTI',-3.3,3.409,.102,1.749,.31)
  lettering(g,'PALCHI',3.3,3.409,.102,1.749,.31)
  bills(g)
  roof(g,9,10.312,5.54,601)
}
