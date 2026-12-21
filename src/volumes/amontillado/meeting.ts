import { elbow, path, type Duet } from './direction'
import { at, ease, hold, peak, phase } from './phrasing'
import { point, vec } from './players'

const { sin, cos, PI } = Math

export function meeting(r:Duet) {
  const {s,m,f} = r
  s.view(-.375,2.451,.083,-.08,1.375)
  s.music = true
  r.follow(f,m)
  const dusk = r.cue(4,'Montresor waits at the edge of the procession.')
  const revels = r.word(4,'supreme madness','Fortunato breaks from the masquerade.')
  const meet = r.word(4,'encountered','Recognise the dark cloak. Come up too quickly, arms wide.')
  const hail = r.word(4,'accosted','Clap Montresor on the shoulder.')
  const drunk = r.word(4,'drinking much','Recover the balance a little late.')
  const suit = r.word(4,'motley','Look down at the stripes.')
  const brim = r.word(4,'conical','Tip the cone without quite losing it.')
  const bells = r.word(4,'bells','The suspended bells answer the tip of the head.')
  const grin = r.word(4,'pleased','Offer the right hand with both dimples showing.')
  const wring = r.word(4,'wringing','Montresor pumps the other hand past the point of courtesy.')
  const dear = r.cue(5,'Hang on to the last downward stroke through the salutation.')
  const appraise = r.word(5,'remarkably','Stand back to admire the flushed face.')
  const pipe = r.word(5,'pipe','Sketch the swell of a wine butt between the two hands.')
  const doubt = r.word(5,'my doubts','Take the palms away as if uncertain of the measure.')
  const how = r.cue(6,'Draw in a breath and forget the carnival for a moment.')
  const impossible = r.word(6,'Impossible','Cut the proposed bargain in half with the edge of a hand.')
  const crowd = r.word(6,'middle','Turn out to include the whole square in the objection.')
  const price = r.cue(7,'Montresor examines his own indiscretion.')
  const paid = r.word(7,'pay the full','Rub thumb against forefinger at the price.')
  const consult = r.word(7,'consulting','Offer the expert a belated, very low bow.')
  const loss = r.word(7,'losing','Draw the empty palm back to the breast.')
  const first = r.cue(8,'Fortunato mouths the name softly, eyes half closed.')
  const again = r.cue(9,'A small negative movement, almost an invitation.')
  const second = r.cue(10,'He savours the long middle syllables and leans closer.')
  const satisfy = r.cue(11,'Montresor glances towards the outgoing street.')
  const third = r.cue(12,'The third interruption stops him mid-step.')
  const rival = r.cue(13,'Turn away as though the consultation were over.')
  const name = r.word(13,'Luchesi','Name a rival without looking round.')
  const listen = r.word(13,'critical turn','One ear cocks in anticipation of the interruption.')
  const sherry = r.cue(14,'Fortunato waves Luchesi aside with disdain.')
  const bait = r.cue(15,'Turn the comparison back upon him, one eyebrow lifted.')
  const match = r.word(15,'match','Raise level palms in the balance.')
  const come = r.cue(16,'Fortunato beckons once and starts for the arcade.')
  const where = r.cue(17,'Montresor does not follow.')
  const vaults = r.cue(18,'Point down at the stones beneath their feet.')
  const no = r.cue(19,'Raise a palm to decline.')
  const busy = r.word(19,'engagement','Begin to slip away again.')
  const stop = r.cue(20,'Block the retreat with an outstretched arm.')
  const chill = r.cue(21,'Montresor looks from the eyes to the throat.')
  const cold = r.word(21,'severe cold','Fortunato rubs his throat through the collar.')
  const damp = r.word(21,'insufferably','Montresor pinches the damp hem between two fingers.')
  const salt = r.word(21,'nitre','Inspect the fingers; lower the hem.')
  const insist = r.cue(22,'Fortunato pushes his concern away.')
  const imposed = r.word(22,'imposed','Move into step with the victim of the supposed fraud.')
  const liar = r.word(22,'cannot distinguish','Dismiss the rival with a sweep toward the canal.')
  const seize = r.cue(23,'Catch the crook of Montresor’s right elbow.')
  const silk = r.word(23,'Putting on','Lift the black silk by its near edge.')
  const draw = r.word(23,'drawing','Settle the cutwork over both eyes. Draw the cloak shut.')
  const cloak = r.word(23,'closely','Tighten the fold under the chin.')
  const leave = r.word(23,'hurry','Fortunato hurries him across the flagstones, arm in arm.')
  const arcade = r.word(23,'palazzo','Pass under the first arcade.')

  r.block((p,t)=>{
    m.route(p,[dusk,-.55,.085,.84],[meet,-.55,.085,1.39],[hail,-.498,.08,1.29],
      [drunk,-.517,.21,1.444],[grin,-.49,.085,1.37],[appraise,-.49,.085,1.37],
      [pipe,-.727,.014,1.232],[first,-.727,.014,1.241],[satisfy,-.64,.047,1.52],
      [third,-.692,.049,2.4],[name,-.955,-.26,3.35],[listen,-.941,-.28,2.52],
      [bait,-.941,-.28,1.29],[come,-.831,-.17,1.474],[where,-.83,-.154,2.057],
      [no,-.823,-.154,1.76],[busy,-.916,-.193,1.64],[stop,-.997,.134,.802],
      [cold,-.763,.044,1.62],[insist,-.63,.04,1.42],[imposed,-.523,-.23,2.164],
      [seize,-.344,-.466,2.87],[silk,-.348,-.54,3.09],[cloak,-.342,-.603,3.17],
      [leave,-.33,-.781,PI],[arcade,-.334,-4.62,PI],[24,-.324,-5.776,PI])
    f.route(p,[dusk,1.32,-.84,-.753],[revels,1.263,-.81,-1.02],[meet,.808,-.521,-.94],
      [hail,.32,-.025,-1.246],[drunk,.425,.016,-1.16],[grin,.477,.032,-1.35],
      [impossible,.477,.032,-1.35],[crowd,.599,.074,-.21],[paid,.581,.054,-1.23],
      [second,.548,.022,-1.369],[satisfy,.436,.054,-1.27],[third,.238,-.017,-1.336],
      [sherry,.234,.074,-1.513],[match,.269,.117,-1.53],
      [come,.269,.117,-1.997],[where,.312,-.574,-2.02],[vaults,.325,-.634,-1.176],
      [busy,.295,-.528,-1.19],[stop,.028,-.19,-1.114],[chill,.04,-.181,-1.291],
      [salt,.179,-.212,-1.37],[imposed,.368,-.41,-2.404],[liar,.369,-.643,-2.631],
      [seize,.315,-.721,-2.614],[silk,.294,-.795,-2.853],[cloak,.319,-.893,-3.11],
      [leave,.341,-1.044,-PI],[arcade,.327,-4.927,-PI],[24,.33,-6.081,-PI])

    const grinAt = hold(p,bells,grin,dear,pipe)
    m.mood.smile = .11+.612*grinAt+.159*peak(p,name,bait,come)
    m.mood.lids = .081+.21*peak(p,drunk,grin,appraise)
    m.mood.brow = .314*peak(p,appraise,pipe,doubt)-.26*peak(p,pipe,doubt,how)
      +.592*peak(p,sherry,bait,come)+.414*peak(p,come,where,vaults)
    m.mood.nod = .31*peak(p,drunk,suit,brim)-.164*peak(p,suit,brim,grin)
      +.203*peak(p,price,consult,first)+.211*peak(p,chill,cold,damp)+.238*peak(p,silk,draw,leave)
    m.mood.shake = .082*sin((t-phase(again))*4)*peak(p,again,9.46,second)+.253*peak(p,third,name,listen)
    m.mood.bend = .19*peak(p,paid,consult,loss)-.098*peak(p,second,third,rival)
      -.119*peak(p,busy,stop,chill)+.12*peak(p,cloak,arcade,24)
    m.mood.tilt = .117*peak(p,pipe,doubt,how)+.123*peak(p,imposed,liar,seize)
    const masked = ease(p,silk,draw)
    m.mood.mask = masked
    m.mood.cloak = .67*ease(p,draw,cloak)+.33*ease(p,cloak,leave)
    m.mood.swing = -.68*peak(p,seize,draw,cloak)+.32*sin(t*8.7)*ease(p,leave,arcade)
    m.watch(drunk,brim,f.local(0,1.18,.21))
    m.watch(brim,grin,f.local(0,1.96,.21))
    m.watch(satisfy,listen,vec(-.42,1.574,-9))
    m.watch(cold,damp,f.local(0,1.365,.085))
    m.watch(damp,insist,m.local(.32,.951,.303))
    m.watch(leave,Infinity,vec(-.42,1.574,-9))

    f.mood.flush = .71+.21*peak(p,first,sherry,come)
    f.mood.smile += .396*peak(p,revels,hail,drunk)-.51*hold(p,pipe,how,crowd,paid)
      -.36*hold(p,third,name,sherry,match)-.24*peak(p,no,busy,chill)
    f.mood.brow = .69*peak(p,doubt,how,crowd)-.43*peak(p,name,sherry,bait)+.246*peak(p,bait,match,where)
    f.mood.bend = .035+.249*peak(p,meet,hail,drunk)+.177*peak(p,again,second,satisfy)
      +.295*peak(p,satisfy,third,name)-.118*peak(p,name,sherry,bait)
    f.mood.nod = -.11*peak(p,meet,hail,drunk)-.15*peak(p,impossible,crowd,paid)
      +.214*peak(p,where,vaults,no)-.09*peak(p,imposed,liar,seize)
    f.mood.tilt = .253*peak(p,hail,drunk,suit)-.226*peak(p,suit,bells,grin)+.156*peak(p,paid,consult,first)
    f.mood.swing = .67*peak(p,meet,hail,drunk)-.73*peak(p,brim,bells,wring)+.19*sin(4*t)
    f.mood.lids += .487*peak(p,first,8.67,again)-.163*peak(p,again,second,satisfy)
    f.mood.shake = .16*peak(p,rival,name,listen)+.13*sin((t-phase(sherry))*5.2)*peak(p,sherry,14.51,bait)
    f.mood.jaw = .25*peak(p,revels,hail,drunk)
    f.watch(crowd,paid,vec(7.2,1.46,-3.92))
    f.watch(come,where,vec(.26,1.44,-9))
    f.watch(vaults,no,vec(-.4,0,-1.32))
    f.watch(liar,seize,vec(7.2,1.46,-3.92))
    f.watch(cloak,Infinity,vec(.26,1.44,-9))
  })
  r.contact((p,t)=>{
    f.hand('left',m.at('armR',.044,.017,.016),hold(p,meet,hail,hail+.064,drunk),.27)
    f.hand('right',f.local(-.11,1.754,.076),peak(p,suit,brim,bells),.54)
    const join = hold(p,grin,wring,dear+.173,appraise)
    if (join>0) {
      const pulse = (t-phase(wring))*10.9
      const grip = vec(-.012+.022*sin(pulse*.5),1.074+.074*cos(pulse),.169+.023*sin(pulse))
      const hand = m.hand('right',grip,join,.82,.76,vec(0,.22,-1))
      f.hand('right',hand.add(vec(.029,0,-.027)),join,.74,.66,vec(0,.12,1))
    }
    for(const side of ['left','right'] as const) {
      const k = side==='left'?1:-1
      f.hand(side,f.local(k*.501,1.391,.255),peak(p,revels,meet,hail),.149)
      m.hand(side,m.local(k*.35,1.139,.453),peak(p,appraise,pipe,doubt),.33)
      m.hand(side,m.local(k*.376,1.143,.393),peak(p,bait,match,come),.114,.11,vec(0,1,0))
    }
    f.hand('right',f.local(-.21,1.11,.56),peak(p,how,impossible,crowd),.14)
    f.hand('left',f.local(.616,1.246,.15),peak(p,impossible,crowd,price),.097)
    m.hand('right',m.local(-.117,1.254,.316),peak(p,price,paid,consult),.717,.41)
    m.hand('right',m.local(-.052,1.352,.196),peak(p,consult,loss,first),.116)
    f.hand('left',f.local(.194,1.318,.392),peak(p,again,second,satisfy),.47)
    f.hand('right',f.local(-.224,1.427,.432),peak(p,satisfy,third,name),.398)
    m.hand('right',m.local(-.134,1.334,.581),peak(p,rival,name,sherry),.79,.013)
    f.hand('right',path(p,[sherry,f.local(.092,1.337,.269)],[14.636,f.local(-.591,1.425,.241)]),
      hold(p,sherry,14.145,14.733,bait),.16)
    f.hand('right',f.local(-.29,1.239,.437),peak(p,match,come,where),.5)
    f.hand('left',vec(-.16,.809,-.789),peak(p,where,vaults,no),.78,.012)
    m.hand('right',m.local(-.164,1.279,.429),peak(p,no,19.352,busy),.045)
    f.hand('left',m.at('elbowR'),peak(p,busy,stop,chill),.38)
    f.hand('right',f.local(-.036,1.386,.161),peak(p,chill,cold,damp),.239)
    m.hand('left',m.local(.245,.965,.215),peak(p,cold,damp,salt),.58)
    f.hand('right',f.local(-.443,1.225,.342),peak(p,imposed,liar,seize),.093)
    const arm = ease(p,seize,at(23,'my arm'))
    m.hand('right',m.local(-.261,1.062,.279),arm,.54)
    f.hand('left',elbow(m,'R'),arm,.78)
    const pull = hold(p,seize,silk,draw,leave)
    if (pull) {
      const mask = m.part('Silk mask')
      const hand = point(mask,.071,.013,.018)
      hand.lerp(m.local(.082,1.347,.227),ease(p,draw,cloak))
      m.hand('left',hand,pull,.532,.243)
    }
  })
}
