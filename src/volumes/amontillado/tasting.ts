import { Quaternion } from 'three'
import { brass, bronze, gilt, ivory, paint, tone } from '../../furniture/finishes'
import { model, radial, sequence, type P } from '../../furniture/workshop'
import { type Duet, path } from './direction'
import { ease, hold, peak } from './phrasing'
import { point, vec } from './players'
import { goblet } from './props'

const { sin, cos, PI } = Math

// A merchant's velvet sample pad. The gems and the painted portrait are
// staging for the two arts in which Fortunato pretends to expertise.
function sampleBox() {
  return model('Gemmary · a garnet and a doublet', m=>{
    const lining = paint('damask',0x451e22), hide = paint('satin',0x351618)
    m.block(hide,[0,.012,0],[.211,.024,.149],.004,.016)
    m.block(lining,[0,.024,0],[.202,.014,.142],.004,.014)
    for(const side of [-1,1]) {
      const x = side*.045
      const jewel = paint('prism',side>0 ? 0xa42833 : 0x456e69)
      m.turn(bronze,[x,.03,0],[[0,.022],[.005,.025],[.008,.022],[.012,.024]],48)
      m.hoop(gilt,[x,.041,0],.024,.0013,48,9)
      // A cushion cut with a faceted crown and individual claw settings.
      radial(16,(a,i)=>{
        const gem = (angle:number,r:number,h:number):P=>[x+r*sin(angle),h,r*cos(angle)]
        const b = a+PI/8, mid = (a+b)/2
        const cut = (p:P,q:P,apex:P)=>{
          // The two vertices on the upper row must coincide exactly.
          // Even a rounding-sized edge can normalize to a false tangent.
          m.patch(tone(jewel,.55+.43*cos(7*a)),1,1,(u,w)=>w ? apex : u ? q : p)
        }
        cut(gem(a,.023,.042),gem(b,.023,.042),gem(mid,.014,.055))
        cut(gem(mid-PI/8,.014,.055),gem(a,.023,.042),gem(mid,.014,.055))
        if(i%4===0) m.bead(gilt,gem(a,.022,.043),[.002,.005,.002],13,8)
        m.bead(ivory,gem(a,.028,.035),.002,10,6)
      })
      m.disc(jewel,[x,.0548,0],.014,.0008,16)
    }
    // Two halves, stitched independently around the corner radii.
    for (const k of [-1,1]) for (let j=0;j<21;j++) {
      const x = -.083+j*.008
      m.tube(brass,sequence(5,i=>[x+.0015*i,.028+sin(i*PI/4)*.0007,.071*k]),.00042,5)
    }
  })
}

export function tasting(r: Duet) {
  const {s,m,f} = r
  // Near enough to read the two mouths, leaving the stem and the
  // hand at the cuff in frame. The centre line runs between the actors.
  s.view(-.287,2.169,-.229,-.083,1.339)
  r.follow(m,f)
  const samples = sampleBox()
  samples.position.set(0,.82,-.669)
  samples.rotation.y = -.184
  s.fixed.add(samples)
  const mine = goblet(s), his = goblet(s)
  mine.root.name = 'Montresor’s sample'
  his.root.name = 'Fortunato’s sample'
  const begin = r.cue(1,'Let the guest finish his judgment. Leave the other glass untouched.')
  const bore = r.word(1,'borne','Montresor straightens one cuff to occupy his hands.')
  const insult = r.word(1,'insult','Fortunato dismisses the first vintage with the flat of his hand.')
  const vow = r.word(1,'vowed','The hand on the cuff closes involuntarily.')
  const soul = r.word(1,'nature of my soul','Meet his eye without answering him.')
  const threat = r.word(1,'a threat','Open the fingers; offer the second sample.')
  const decide = r.word(1,'definitely','Stop just short of the stem.')
  const risk = r.word(1,'risk','Step away from the table and turn back to him.')
  const punish = r.word(1,'punish','Brush the second and third fingers against the palm.')
  const free = r.word(1,'impunity','Set the heel down. Make room at the table.')
  const justice = r.word(1,'retribution','Fortunato turns his back a little to judge the colour.')
  const sees = r.word(1,'make himself felt','Follow the tilt of the other glass.')
  const words = r.cue(2,'Montresor leads with an open hand.')
  const welcome = r.word(2,'good will','Close the last step between them.')
  const good = r.word(2,'smile in his face','A formal smile. The eyes stay quite still.')
  const unseen = r.word(2,'did not perceive','The guest replies with a brief incline of the head.')
  const turn = r.word(2,'now','The smile persists after Fortunato has looked away.')
  const end = r.word(2,'immolation','Drop the chin, then take the corners of the mouth back in.')
  const weakness = r.cue(3,'Follow Fortunato’s attention down to the wine.')
  const fear = r.word(3,'respected','He sets both feet, claiming the table.')
  const pride = r.word(3,'prided','Turn the stem between two fingers.')
  const wine = r.word(3,'in wine','Hold the bowl against the window.')
  const display = r.word(3,'virtuoso','Splay the other hand in a grand gesture.')
  const show = r.word(3,'enthusiasm','A courtesy to an imaginary buyer; Montresor watches the performance.')
  const money = r.word(3,'millionaires','The guest gestures down towards the velvet.')
  const art = r.word(3,'painting','A cursory glance at the wall.')
  const stones = r.word(3,'gemmary','Indicate a jewel without even picking it up.')
  const feint = r.word(3,'quack','Montresor suppresses a laugh.')
  const real = r.word(3,'old wines','Now the wrist stills. He takes the bouquet with real concentration.')
  const taste = r.word(3,'sincere','Let the rim meet his lower lip.')
  const same = r.word(3,'this respect','Montresor leans in for the other glass.')
  const mineAt = r.word(3,'myself','Balance its weight. Both men judge the same wine.')
  const buy = r.word(3,'bought largely','Montresor inclines his glass; the bargain is made.')
  r.block((p,t)=>{
    m.route(p,[begin,-1.137,.13,1.325],[threat,-1.137,.13,1.44],[decide,-1.087,-.159,2.09],
      [risk,-1.083,-.159,2.09],[free,-.954,.114,1.42],[words,-.954,.114,1.42],
      [welcome,-.537,.086,1.323],[same,-.537,.086,1.323],[mineAt,-.626,-.173,2.353],[3.98,-.642,-.073,1.49])
    f.route(p,[begin,.57,.05,-1.16],[punish,.57,.05,-1.163],[justice,.57,-.142,-2.382],
      [sees,.566,-.131,-2.236],[welcome,.543,.064,-1.389],[turn,.543,.064,-1.389],
      [fear,.546,-.151,-2.72],[wine,.546,-.151,-1.747],[display,.524,-.073,-1.216],
      [money,.524,-.073,-1.21],[stones,.44,-.139,-2.275],[real,.44,-.139,-1.78],[3.98,.511,.044,-1.35])
    const smile = hold(p,welcome,good,turn,end+.1)
    m.mood.smile = .047+.64*smile+.11*peak(p,stones,feint,taste)
    m.mood.brow = -.36*peak(p,bore,vow,soul)-.13*smile+.14*peak(p,feint,real,same)
    m.mood.nod = .139*peak(p,turn,end,weakness)+.126*peak(p,art,stones,feint)+.164*peak(p,mineAt,buy,4)
    m.mood.lids = .117*smile+.17*peak(p,bore,vow,soul)
    m.mood.bend = .18*peak(p,threat,decide,risk)+.185*peak(p,same,mineAt,3.99)
    m.mood.lean = -.071*peak(p,threat,decide,risk)
    f.mood.smile = .16+.189*peak(p,begin,insult,soul)+.3*peak(p,good,unseen,end)-.15*ease(p,feint,real)
    f.mood.nod = .134*peak(p,good,unseen,turn)-.129*peak(p,pride,wine,display)-.302*peak(p,real,taste,same)
    f.mood.tilt = -.13*peak(p,pride,display,show)+.114*peak(p,feint,real,taste)
    f.mood.brow = .36*peak(p,pride,wine,display)-.21*peak(p,feint,real,same)
    f.mood.bend = .109*peak(p,show,stones,real)
    f.mood.lids = .17*peak(p,pride,wine,display)+.47*peak(p,feint,real,same)
    f.mood.blink = peak(p,real,taste,same)
    f.mood.jaw = .091*peak(p,real,taste,same)
    f.mood.round = .184*peak(p,real,taste,same)
    const left = vec(-.65,.916,-.594), right = vec(.519,.952,-.653)
    m.watch(bore,soul,left)
    m.watch(threat,risk,left)
    m.watch(same,buy,left)
    m.watch(justice,words,vec(.36,1.32,-.32))
    m.watch(turn,art,vec(.36,1.32,-.32))
    f.watch(punish,sees,right)
    f.watch(turn,wine,right)
    f.watch(wine,show,vec(.09,1.64,-.322))
    f.watch(art,stones,vec(-3,2.72,-1.38))
    f.watch(stones,real,point(samples))
    f.watch(real,same,f.local(-.128,1.596,.42))
    // The suppressed shiver only reaches the lower jaw.
    m.mood.jaw = .022*(1+sin(t*11))*peak(p,insult,vow,threat)
  })
  r.contact((p,t)=>{
    m.hand('left',m.local(.087,1.053,.304),hold(p,begin-.1,bore,soul,threat),.45)
    m.hand('right',m.at('handL',.018,.032,0),hold(p,begin-.06,bore,vow,soul),.51+.53*peak(p,insult,vow,soul))
    m.hand('left',vec(-.666,.937,-.614),peak(p,threat,decide,risk),.47)
    m.hand('right',m.local(-.064,1.114,.38),peak(p,risk,punish,justice),.93)
    m.hand('right',m.local(-.26,1.175,.363),peak(p,words,welcome,unseen),.21,.03,vec(0,1,0))
    f.hand('left',path(p,[bore,f.local(.073,1.34,.276)],[insult,f.local(.456,1.212,.29)],
      [vow,f.local(.451,1.077,.202)]),hold(p,begin-.14,bore,vow,soul),.13,.067,vec(0,-1,0))
    f.hand('left',f.local(.42,1.48+.03*sin(t*1.26),.326),peak(p,wine,display,show),.08)
    f.hand('left',vec(-.012,.964,-.51),peak(p,money,stones,feint),.72,.044)
    const grip = ease(p,weakness,pride)
    const swirl = hold(p,pride,wine,display,show)
    const tasting = peak(p,real,taste,same)
    his.root.rotation.set(.062*swirl*sin(t*6),f.yaw+.27*swirl*sin(3*t),
      .131*swirl*cos(t*6),'YXZ')
    // The lip meets the *lower edge* of the 68 mm bowl; the higher
    // opposite rim has to pass in front of the nose, not through it.
    const tipped = f.part('head').getWorldQuaternion(new Quaternion())
      .multiply(new Quaternion().setFromAxisAngle(vec(1,0,0),-.967))
    his.root.quaternion.slerp(tipped,tasting)
    const stem = vec(.516,.9,-.608)
    const lip = f.at('lips',0,-.005,.003).sub(vec(0,.108,-.03383).applyQuaternion(tipped))
    const up = path(p,[pride,stem],[wine,f.local(-.196,1.585,.431)],[display,f.local(-.277,1.264,.37)],
      [feint,f.local(-.29,1.22,.326)],[real,f.at('lips',-.074,-.053,.193)],
      [taste,lip],[same,f.local(-.184,1.197,.294)],[3.986,f.local(-.15,1.271,.335)])
    if(p<weakness) f.hand('right',stem,peak(p,punish,justice,words),.26)
    const right = f.hand('right',up,grip,.78)
    his.root.position.copy(p<pride ? stem : right)
    his.fill(.394-.14*ease(p,taste-.014,taste+.024))
    const placed = vec(-.673,.9,-.603)
    const other = placed.clone().lerp(m.local(.13,1.36,.353),ease(p,mineAt,3.987))
    const left = m.hand('left',other,ease(p,same,mineAt),.761)
    mine.root.position.copy(p<mineAt ? placed : left)
    mine.root.rotation.set(-.14*peak(p,mineAt,buy,4),-PI/3,0)
    mine.fill(.386)
  })
}
