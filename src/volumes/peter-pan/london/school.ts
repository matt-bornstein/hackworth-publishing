import { brass, ebony, gilt, ivory, tone } from '../../../furniture/finishes'
import { garland, screw } from '../../../furniture/ornament'
import { front, pi, radial, signs, type P, type Workshop } from '../../../furniture/workshop'
import { specimens } from '../../../world/interiors/collections/keepsakes'
import { bentwoodRack, floor, mounted } from '../../../world/interiors/collections/shop'
import { stove } from '../../../world/interiors/collections/wardrobe'
import { umbrella } from '../../../world/interiors/curios'
import { dial } from '../../../world/interiors/heirlooms/bench'
import { armillary } from '../../../world/interiors/heirlooms/collections'
import { moulding } from '../../../world/interiors/studio'
import type { Stage } from '../../../world/stage'
import { half } from '../../../world/workshop'
import type { Visit } from '../story'
import { ash, bronze, build, cornice, frame, glass, iron, letters, oak, origin,
  panel, putty, slate, station, stone, stoneware, stucco } from './atelier'
import { wall, type Opening } from './courses'
import { arch, sashes } from './joinery'
import { boards, dado, pendant } from './rooms'
import { roof } from './terrace'

/** The nurses all sit on forms, not individual classroom chairs. */
function form(m:Workshop) {
  for (const k of signs) {
    const x=.619*k
    m.at([x,0,0],[0,k*half,0],()=>{
      panel(m,oak,[[-.207,0],[-.092,0],[-.073,.074],[.073,.074],[.092,0],[.207,0],
        [.164,.187],[.188,.401],[-.188,.401],[-.164,.187]],-.033,.033,.006)
      m.block(ash,[0,.167,0],[.116,.061,.107],.008)
      m.at([0,.177,.059],front,()=>screw(m,origin,.013,bronze))
    })
    m.block(oak,[0,.372,.15*k],[1.552,.052,.034],.004)
  }
  m.block(oak,[0,.169,0],[1.396,.069,.073],.006)
  m.block(ash,[0,.427,0],[1.699,.046,.404],.009,.029)
  for (const k of signs) for (const j of signs) screw(m,[.619*k,.45,.111*j],.006)
}

function basement(s:Stage) {
  const g=station(s.fixed,'The nurses’ room below stairs')
  boards(g,[13.82,18.35,-13.733,-9],-.9)
  build(g,'Six nosed treads, iron cleats and brass rail',m=>{
    for (let i=0;i<6;i++) {
      const y=-.15*(i+1), z=-7-(i+.5)/3
      m.block(stone,[16,y-.09,z],[1.922,.18,1/3],.004)
      m.block(brass,[16,y+.001,z-.154],[1.882,.004,.019],.001)
      for (const k of signs) screw(m,[16+.852*k,y+.003,z-.154],.005,iron)
    }
    for (const k of signs) {
      m.block(stoneware,[16+1.036*k,.735,-8.019],[.162,3.343,2.05])
      const x=16+.876*k
      m.rod(brass,[x,.897,-7.014],[x,.016,-8.976],.026,.026,14)
      for (let j=0;j<3;j++) {
        const y=.781-.331*j, z=-7.284-.729*j
        m.rod(iron,[x,y,z],[x+.103*k,y-.047,z],.011)
      }
      s.block(16+1.18*k,-8.018,.634,2.053)
    }
    m.block(stucco,[16.085,2.018,-11.319],[4.53,.112,4.679])
    m.block(stucco,[16,2.486,-7.99],[2.134,.151,2.079])
    m.block(stucco,[13.826,.988,-10.299],[.172,3.849,6.591])
    m.block(stucco,[16.093,.603,-13.618],[4.521,3.013,.231])
    m.block(stucco,[18.274,.531,-10.299],[.153,2.946,6.73])
    for (const k of signs) {
      m.block(stucco,[16.065+1.524*k,.53,-8.978],[1.398,3.011,.176])
      m.at([16.063+k*2.121,-.9,-11.212],[0,-k*half,0],()=>dado(m,4.43,0x586960))
    }
    m.at([16.081,-.9,-13.462],origin,()=>dado(m,4.336,0x586960))
  })
  s.block(13.828,-10.363,.302,6.683)
  s.block(16.085,-13.577,4.531,.481)
  s.block(18.21,-10.368,.287,6.686)
  // Only the stair opens onto the depressed floor. There is no second
  // walkable level at the same X/Z to fool the guide's collision map.
  s.block(14.32,-8.081,1.448,2.038)
  s.block(17.668,-8.081,1.441,2.038)
  build(g,'The nurses’ two forms',form,[frame(14.8,-.9,-12.45),frame(16.8,-.9,-12.45)])
  for (const x of [14.8,16.8]) s.block(x,-12.45,1.701,.418)
  floor(s,'A wet woollen muffler',17.52,-9.618,.715,.709,-.671,bentwoodRack).position.y=-.9
  floor(s,'Hot water for the nurses',14.409,-9.662,.746,.825,pi,stove).position.y=-.9
  mounted(s,'Polished pegs, lace and a stray umbrella',[16.148,.441,-13.42],0,m=>{
    m.block(oak,origin,[2.98,.133,.044],.004)
    for (let i=-4;i<=4;i++) {
      const x=.334*i
      m.rod(brass,[x,0,0],[x,.047,.127],.011)
      m.bead(gilt,[x,.047,.127],.019)
    }
    umbrella(m,[-.327,-.982,.143],.364)
    garland(m,[0,.143,0],.536,brass)
  })
  pendant(s,16.027,-10.806,1.954,1.498,9.2)
}

function desk(m:Workshop) {
  // Ink wells are down in the stationary shelf; the scored writing lid
  // lifts separately and the slate rests against the low front stop.
  for (const k of signs) {
    const x=.437*k
    m.tube(iron,[[x,.022,.314],[x,.018,.221],[x,.043,.062],[x,.593,-.053]],.031,11)
    m.tube(iron,[[x,.019,-.641],[x,.021,-.419],[x,.461,-.36],[x,.607,-.191]],.027,11)
    m.tube(iron,[[x,.353,-.519],[x,.36,-.301],[x,.267,.03],[x,.493,.166],[x,.581,.155]],
      [.042,.029,.031,.023,.02],10,21)
    m.block(oak,[x,.577,0],[.036,.098,.522],.006)
  }
  m.block(oak,[0,.356,-.438],[1.086,.048,.278],.009)
  m.block(ash,[0,.524,-.577],[1.096,.118,.041],.011)
  m.block(oak,[0,.627,.212],[1.138,.064,.109],.005)
  for (const k of signs) {
    m.turn(ebony,[k*.359,.65,.207],[[0,.023],[.003,.031],[.012,.031],[.014,.022],[.009,.016]],16)
    m.hoop(brass,[k*.359,.667,.207],.028,.002,16)
  }
  m.at([0,.603,-.051],[0,0,0],()=>{
    m.at(origin,[-.157,0,0],()=>{
      m.block(ash,origin,[1.133,.049,.418],.007)
      m.block(oak,[0,.029,-.191],[1.109,.023,.022],.004)
      m.block(ebony,[.191,.037,-.002],[.293,.018,.211],.008)
      m.at([.191,.043,0],[-half,0,0],()=>moulding(m,oak,origin,.278,.197,.016))
      m.rod(ivory,[-.138,.034,.093],[-.221,.034,.065],.007)
      for (let j=0;j<5;j++) {
        m.rod(tone(ivory,.68),[.129,.047,-.054+j*.027],[.236,.047,-.054+j*.027],.00081)
      }
    })
  })
}

function schoolroom(s:Stage) {
  const g=station(s.fixed,'Kindergarten · the schoolroom above the forms')
  boards(g,[4.8,13.82,-13.733,-7])
  build(g,'School panelling and gallery',m=>{
    m.block(stucco,[11.575,3.607,-10.368],[13.52,.136,6.721])
    m.block(stucco,[11.56,4.379,-13.631],[13.562,8.757,.224])
    m.block(stucco,[18.23,4.379,-10.354],[.236,8.757,6.681])
    for (const j of [-1,0,1]) {
      m.block(oak,[9.32,3.472,-10.353+1.836*j],[8.789,.21,.146],.009)
    }
    m.at([9.363,0,-13.477],origin,()=>dado(m,8.57,0x36534e))
    m.at([5.091,0,-10.327],[0,half,0],()=>dado(m,6.194,0x36534e))
  })
  s.block(11.545,-16.919,13.564,7.163)
  const places=[]
  for (const x of [6.137,7.9,9.663]) for (const z of [-9.073,-10.779]) {
    places.push(frame(x,0,z,pi))
    s.block(x,z+.178,1.147,.983)
  }
  build(g,'Oak desks · slate, lifts and ink wells',desk,places)
  mounted(s,'A slate and its spotted sponge',[8.733,1.762,-13.432],0,m=>{
    m.block(ebony,origin,[3.222,1.325,.061],.012)
    moulding(m,oak,[0,0,.029],3.203,1.329,.074,true)
    m.block(ash,[0,-.716,.112],[3.281,.04,.21],.007)
    m.block(stoneware,[1.227,-.662,.124],[.171,.068,.108],.021)
    for (let j=0;j<3;j++) m.rod(ivory,[.433+j*.167,-.684,.13],[.53+j*.167,-.684,.118],.009)
  })
  letters(g,'A   B   C   D   E   F   G',[8.733,1.965,-13.393],2.94,.399,'#243536','#ddd9bf')
  letters(g,'I     II     III     IV     V',[8.733,1.487,-13.393],2.381,.366,'#243536','#ddd9bf')
  floor(s,'A model of the heavens',5.862,-12.595,1.012,1.019,.452,armillary)
  floor(s,'Cabinet of butterflies',10.383,-12.81,.986,.589,-.106,specimens)
  pendant(s,8.71,-9.983,3.539,2.871,14)
}

function bell(m:Workshop) {
  m.block(stone,origin,[1.238,.168,1.238],.018)
  for (const k of signs) for (const j of signs) {
    m.turn(stone,[k*.459,0,j*.459],[[.08,.11],[.139,.111],[.169,.083],[1.17,.062],
      [1.21,.096],[1.296,.111]],12)
  }
  m.rod(iron,[0,1.3,0],[0,.933,0],.027)
  m.turn(bronze,origin,[[.467,.376],[.52,.373],[.576,.282],[.714,.236],
    [.917,.198],[.976,.139],[.996,.039]],30)
  m.bead(iron,[0,.422,0],.058)
  m.block(stone,[0,1.363,0],[1.319,.143,1.318],.019)
  m.turn(slate,origin,[[1.402,.917],[1.68,.537],[2.04,.114],[2.216,.077]],4)
  m.bead(brass,[0,2.284,0],.086)
  radial(4,a=>m.at([0,0,0],[0,a,0],()=>m.rod(gilt,[0,1.407,.92],[0,2.213,.081],.014)))
}

export function school(s:Stage,v:Visit,smoke:P[]) {
  const centre=11.575, width=13.55
  const windows:Opening[]=[[-5.47,.721,1.353,2.067],[-3.675,.721,1.353,2.067],[-1.924,.721,1.353,2.067]]
  for (const x of [-5.404,-3.588,-1.81,2.698,4.641]) windows.push([x,4.928,1.332,2.572])
  const g=wall(s,'Miss Fulsom’s · red brick and Portland stone',centre,-7,0,width,8.757,
    [[.425,0,2.4,3.283],[4.425,0,1.9,2.432],...windows],0xeeaa9a)
  wall(s,'School · flank to the mews',4.8,-10.366,-half,6.733,8.757,[],0xd7a281)
  sashes(g,windows,s.late,'clear')
  build(g,'Flemish gable, school arch and date stone',m=>{
    m.at([.425,0,0],origin,()=>{
      arch(m,2.381,1.2,.902)
      for (const k of signs) {
        m.block(stone,[k*1.348,1.198,.019],[.282,2.402,.336],.006)
        m.block(stone,[k*1.347,2.391,.019],[.379,.128,.431],.011)
      }
      m.patch(glass,32,4,(u,v)=>[1.2*Math.cos(pi*u),2.428+.857*v*Math.sin(pi*u),-.032])
      m.block(putty,[0,2.385,0],[2.41,.086,.103],.008)
      for (let i=-3;i<=3;i++) m.rod(putty,[i*.28,2.411,0],[i*.28,2.41+.87*Math.sqrt(1-(.28*i/1.2)**2),0],.014)
      m.block(oak,[0,3.912,.086],[6.664,.679,.209],.025)
      moulding(m,brass,[0,3.912,.193],6.486,.561,.036)
      dial(m,[0,6.67,.177],.79,s.late?7:8,v.beat==='practice'?54:43)
      for (const k of signs) m.block(stone,[1.425*k,6.628,.063],[.307,3.961,.222],.012)
      panel(m,stoneware,[[-1.879,8.128],[1.879,8.128],[0,10.726]],-.824,.083)
      for (const k of signs) m.rod(stone,[1.918*k,8.081,.104],[0,10.791,.104],.098,.098,12)
    })
    for (const y of [3.536,4.511,8.534]) cornice(m,stone,width,y,.004,.193)
    for (const k of signs) m.block(stone,[4.425+1.017*k,1.216,.026],[.149,2.433,.27],.008)
    m.block(stone,[4.425,2.597,.026],[2.338,.347,.294],.012)
    for (const x of [9,12,15]) m.block(oak,[x-centre,4.621,.16],[1.962,.348,.102],.011)
  })
  letters(g,'MISS  FULSOM’S    ·    KINDERGARTEN',[.425,3.912,.195],6.465,.55)
  letters(g,'NURSES',[4.425,2.596,.177],1.617,.266)
  for (const [i,n] of ['III','IV','V'].entries()) {
    letters(g,`CLASS  ${n}`,[9+3*i-centre,4.621,.213],1.864,.293,'#503529')
  }
  roof(g,width,8.757,6.733,smoke,s.late)
  build(g,'Brass school bell',bell,[frame(.425,10.301,-3.44)])
  basement(s)
  schoolroom(s)
}
