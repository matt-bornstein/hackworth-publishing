import { Quaternion } from 'three'
import { brass, tone } from '../../../furniture/finishes'
import { pi, sequence, signs } from '../../../furniture/workshop'
import { ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { bolt, carve, heart, hemp, joint, oak, station } from '../ship/yard'
import { boys, east, glance, type Ship } from './company'
import { line } from './line'
import { boSun, deckhands, reveille, stations } from './slops'

const { sin, cos }=Math
const wheelX=-2.45, wheelZ=5.853

/** A short grating so his eyes clear the rim. The waist rope leads to
 * the turning barrel, not a fixed point somewhere behind the wheel. */
export function grating(d:Direction) {
  const foot=station(d.s,'Two hands at the helm · grating',wheelX,wheelZ,.884,.415)
  carve(foot,'Heel runners and tenoned slats',m=>{
    for(const k of signs) {
      m.block(heart,[0,.026,.153*k],[.869,.052,.082],.006)
      m.block(heart,[0,.292,.153*k],[.868,.068,.048],.007)
      for(const j of signs) m.block(heart,[.385*k,.156,.153*j],[.062,.286,.06],.005)
      m.rod(oak,[-.388,.04,.151*k],[.389,.283,.151*k],.023)
    }
    for(let i=-5;i<=5;i++) {
      m.block(oak,[.079*i,.34,0],[.071,.028,.411],.0035)
      for(const k of signs) bolt(m,[.079*i,.353,k*.151],.0045,brass)
    }
  })
}

function safety(d:Direction,peter:Performer,set:Ship) {
  const belt=joint(d.s,'Peter · storm lashing',0,0,0)
  const falls=signs.map(()=>line(d.s.live,'Rope from harness to wheel',hemp,.008,.099))
  carve(belt,'Double bight · short lashing to the helm',m=>{
    m.tube(hemp,sequence(229,i=>{
      const a=i*pi/57
      return [.146*sin(a),.017*(i/114-1),.126*cos(a)]
    }),.009,16,0,false,.061)
    for (const k of signs) {
      m.tube(tone(hemp,.77),[[.055*k,.014,.119],[.018*k,.031,.14],[-.023*k,.006,.126],
        [.03*k,-.03,.139],[.045*k,-.008,.123],[.061*k,-.092,.122]],.0082,12,41,false,.064)
    }
  })
  d.after(()=>{
    belt.position.copy(peter.at('waist',0,-.024,0))
    belt.quaternion.copy(peter.part('waist').getWorldQuaternion(new Quaternion()))
    for(const [i,k] of signs.entries()) {
      falls[i](point(belt,k*.036,0,.13),point(set.helm,k*.048,.062,.109))
    }
  })
}

/** The king spoke and its clockwise neighbour. The grip remains on
 * the same patch of polished wood as one goes down and the other rises. */
function steer(peter:Performer,set:Ship) {
  for(const k of signs) {
    const a=k<0 ? -pi/4:0
    const grip=point(set.helm,-.635*sin(a),.635*cos(a))
    const out=point(set.helm,-sin(a),cos(a)).sub(grip).normalize()
    const palm=vec(out.y,-out.x,0).multiplyScalar(-k)
    peter.hand(k>0?'left':'right',grip,1,1.047,.951,palm,vec(0,.14,-1))
  }
}

export function captain(d:Direction,set:Ship) {
  const peter=d.actor('peter',wheelX,wheelZ,pi,'idle',.354)
  const wendy=d.actor('wendyIsland',-3.951,-.136,pi)
  const lads=deckhands(d)
  grating(d)
  safety(d,peter,set)
  d.s.view(.257,-5.328,1.18,-8.388,1.32)
  d.follow(lads.tootles,peter)
  reveille(d,lads,peter)
  boSun(d,lads.tootles)
  const pipes=prop(d.s,'pipes')
  pipes.name='Peter · all hands'
  const master=d.cue(2,'The new captain leans against the lashing and takes the force of the sea on the handles.')
  const mates=d.word(2,'Nibs and John','The mates set off for their respective sides of the quarterdeck.')
  const woman=d.word(2,'woman aboard','Wendy checks the bunks, counts the children and crosses to the waist.')
  const before=d.word(2,'before the mast','The tars travel either side of the mast and form two ragged ranks.')
  const bound=d.word(2,'lashed','Peter checks his own waist rope with one glance. Both hands still steering.')
  const wheel=d.word(2,'wheel','The king spoke comes up against his palm. Let go with the right.')
  const pipe=d.word(2,'piped','The high reed meets his mouth. The nearest hand comes to attention.')
  const hail=d.word(2,'all hands','Three notes down the reed bank; Nibs checks John’s salute.')
  const address=d.word(2,'short address','Drop the pipes to their loop. Peter looks down over the spokes.')
  const duty=d.word(2,'duty','Solemnly raise the right hand to his heart.')
  const rio=d.word(2,'scum of Rio','The round mouth hardens. A private pleasure in the sudden change of tone.')
  const teeth=d.word(2,'snapped','A hand snatches at the empty air. Michael takes a half pace back.')
  const bluff=d.word(2,'bluff strident','The hand returns to the wheel. A sudden shift of weight between the two mates.')
  const cheer=d.word(2,'cheered','Tootles sets them off; the last twin nearly misses the cheer.')
  const orders=d.word(2,'sharp orders','Two small, exact inclinations. The two mates turn opposite ways.')
  const coming=d.word(2,'turned the ship','Left hand down, right up; every pair of feet takes the roll on the same beat.')
  const land=d.word(2,'mainland','Check the swing, find the bearing, let the wheel settle under his hands.')
  d.block((p,t)=>{
    const gust=hold(p,1.128,1.234,1.371,1.86)
    const air=(.074+.108*gust)*sin(t*1.44)+.024*cos(t*2.97)
    const change=hold(p,orders,coming,coming+.024,land)
    const steer=air+.241*change-.128*peak(p,coming,land,3)
    const call=hold(p,wheel,pipe,hail,address)
    set.wheel(pi/8+steer)
    peter.place(wheelX-.238*steer,wheelZ,pi,.354)
    peter.mood.bend=.134+.061*gust-.091*peak(p,address,duty,rio)
    peter.mood.lean=-.142*steer
    peter.mood.nod=.139*peak(p,before,bound,wheel)+.108*peak(p,cheer,orders,coming)
      +.122*peak(p,orders,coming,land)
    peter.mood.smile=.138+.192*peak(p,hail,address,duty)-.176*peak(p,rio,teeth,bluff)+.373*peak(p,bluff,cheer,orders)
    peter.mood.brow=.171*call-.389*peak(p,duty,rio,teeth+.064)
    peter.mood.round=.75*call+.208*peak(p,address,duty,rio)
    peter.mood.jaw=.064*call+hold(p,hail,address,teeth,bluff)*(.131+.081*sin(17*t))
    peter.mood.wind=sin(t*2.07)
    const eyes=hold(p,master,mates,woman,before)
    const turn=hold(p,hail,address,teeth,bluff)
    peter.watch(lads.nibs,eyes)
    peter.watch(lads.johnIsland,turn)
    peter.watch(lads.michaelIsland,peak(p,rio,teeth,bluff))
    peter.watch(vec(.32,1.34,-9),1-Math.max(eyes,turn))
    wendy.route(p,[1,-4.06,.028,pi],[1.295,-2.84,.761,east],[1.576,-1.334,-1.33,pi],
      [1.806,-1.278,-5.328,pi],[master,-.891,-7.187,pi],
      [woman,-.887,-7.199,.248],[before,-1.734,-3.27,0],[bound,-2.125,1.202,.389],
      [pipe,-2.967,2.051,-.63],[address,-4.29,2.826,0],[cheer,-4.129,3.487,1.264])
    wendy.mood.lean=air
    wendy.mood.wind=.49*sin(2*t)
    wendy.mood.brow=.247*peak(p,mates,woman,before)+.462*peak(p,rio,teeth,cheer)
    wendy.mood.smile=.11+.18*peak(p,bluff,cheer,orders)
    glance(wendy,lads.michaelIsland,peter,ease(p,woman,bound))
    for (const [i,key] of boys.entries()) {
      const lad=lads[key]
      const mate=key==='nibs'||key==='johnIsland'
      const small=key==='michaelIsland'
      const lag=i*.0027
      const snap=peak(p,rio,teeth,bluff)
      const joy=hold(p,cheer-.044+lag,cheer+lag,cheer+.024+lag,orders+.009)
      const salute=hold(p,pipe+lag,hail+lag,address,duty)
      if (p>=2.34) {
        const [x,z]=stations[key]
        const bearing=mate ? ease(p,orders,coming) : 0
        const out=key==='nibs'?-1:1
        lad.place(x+out*.371*bearing,z-(small?.24*snap:0),[mix(-2.45,x+out*3,bearing),mix(5.9,.84,bearing)])
        lad.stride(bearing*.371,Math.sin(bearing*pi))
        lad.watch(peter,1-bearing)
        lad.watch(vec(out*5.65,1,1.731),bearing)
      }
      lad.mood.wind=sin(2.01*t+.417*i)
      lad.mood.lean+=air*(.83+.047*i)-.15*change
      lad.mood.bend+=-.094*snap+.083*joy
      lad.mood.nod+=-.117*joy+.163*peak(p,cheer,orders+lag,coming)
      lad.mood.brow+=.32*salute+.47*snap
      lad.mood.jaw+=.517*joy
      lad.mood.smile+=.534*joy
      lad.pose('brace',.216*gust+.167*change)
      lad.pose('yearn',joy,.39)
    }
  })
  d.contact((p,t)=>{
    steer(peter,set)
    const reach=hold(p,bound,wheel,teeth,bluff)
    const blow=hold(p,wheel,pipe,hail+.011,address)
    const holdPipes=hold(p,bound,wheel,address,address+.042)
    const play=ease(p,pipe,hail+.011)
    const mouth=peter.at('lips',.015-.038*play,.004,.002)
    const angle=peter.part('head').getWorldQuaternion(new Quaternion())
    const rest=peter.at('hips',-.198,.06,.14)
    const played=mouth.sub(vec(0,.08,-.008).applyQuaternion(angle))
    pipes.position.copy(rest).lerp(played,blow)
    pipes.quaternion.copy(angle)
    const pledge=hold(p,address,duty,rio,teeth)
    const threat=peak(p,rio,teeth,bluff)
    const target=peter.local(-.339,1.26+.024*sin(t*12),.29)
      .lerp(peter.at('chest',.019,.013,.14),pledge)
      .lerp(peter.local(-.261,1.351,.474),threat)
      .lerp(point(pipes),holdPipes)
    peter.hand('right',target,reach,.821+.21*threat,.728-.63*threat)
    for (const [i,key] of boys.entries()) {
      if (key==='tootles') continue
      const lad=lads[key]
      const salute=hold(p,pipe+.0027*i,hail+.0027*i,address,duty)
      lad.hand('right',lad.at('eyeR',-.017,.026,.054),salute,.076)
    }
  })
}
