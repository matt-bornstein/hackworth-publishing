import { Mesh, type Group } from 'three'
import { paint } from '../../../furniture/finishes'
import { Detail } from '../../../world/boroughs/detail'
import { clamp, ease, hold, mix, peak, point, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { animal } from '../fauna'
import { prop } from '../props'
import { ask, boys, face, focus, half, hostess, pi, places, reach, seatY, sin, yaw, type House } from './house'

// Coordinates in a 4 by 6 copybook grid, 00 at top left. These are
// individual raised chalk strokes; writing remains legible at the grazing
// angle of the lamp. A pen lift is a space in the pattern.
const strokes: Record<string,string> = {
  A:'06102036 0434',B:'06002031322303 2334352606',C:'301001051636',
  D:'06002031352606',E:'30000636 0323',F:'060030 0323',G:'3010010516363323',
  H:'0006 3036 0333',I:'0020 1016 0626',J:'0030351605',K:'0006 300336',
  L:'000636',M:'0600133036',N:'06003630',O:'102031352616050110',P:'06002031322303',
  Q:'102031352616050110 2436',R:'06002031322303 1336',S:'301001021324352606',
  T:'0030 1016',U:'000516263530',V:'001630',W:'0005133530',X:'0036 3006',
  Y:'001330 1316',Z:'00300636','?':'01102031321314 1516','’':'2012',',':'2517',
  '.':'1516',';':'1213 1517','(':'20010526',')':'00313506',
  '1':'021016 0626','2':'01102031320636','3':'00301334351606','4':'000434 2026',
  '0':'102031352616050110 0630',
}
const paper = [
  'WHAT WAS THE COLOUR OF MOTHER’S EYES?',
  'WHICH WAS TALLER, FATHER OR MOTHER?',
  'WAS MOTHER BLONDE OR BRUNETTE?',
  'ANSWER ALL THREE QUESTIONS IF POSSIBLE.',
  '(A) WRITE AN ESSAY OF NOT LESS THAN 40',
  'WORDS ON HOW I SPENT MY LAST HOLIDAYS,',
  'OR THE CHARACTERS OF FATHER AND MOTHER',
  'COMPARED. ONLY ONE OF THESE TO BE',
  'ATTEMPTED. (1) DESCRIBE MOTHER’S LAUGH;',
  '(2) DESCRIBE FATHER’S LAUGH;',
  '(3) DESCRIBE MOTHER’S PARTY DRESS;',
  '(4) DESCRIBE THE KENNEL AND ITS INMATE.',
]
type Stroke = [number,number,number,number]
function lettering(lines: string[]) {
  const out: Stroke[] = []
  lines.forEach((line,j)=>[...line].forEach((letter,i)=>{
    if (letter===' ') return
    const x = -.111+.00557*i, y = .073-.0124*j+.0004*sin(i*1.71+j)
    for (const trail of strokes[letter].split(' ')) {
      for (let n=2; n<trail.length; n+=2) out.push([
        x+.00121*Number(trail[n-2]), y-.00132*Number(trail[n-1]),
        x+.00121*Number(trail[n]), y-.00132*Number(trail[n+1]),
      ])
    }
  }))
  return out
}

// Slightly's "answers": suns for eyes, a three-legged man, a fish in
// the kennel. Everyone else leaves gaps; John has the most refusals.
function marks(i: number) {
  const out: Stroke[] = []
  const count = [4,6,9,10,3,5,6,4][i]
  for (let j=0; j<count; j++) {
    const x = -.089+.044*(j%5), y = .044-.065*Math.floor(j/5)
    if (i===2) {
      const path = ['03203406 1025 0424','000616263530 0333 1624','0030131636 1606 132616',
        '0020361600 1606','2031352606161000 1115','3006033630 0026','0610303606 0524',
        '000330363003 0416','0301350332 1316 0322'][j]
      for (const trail of path.split(' ')) for (let k=2; k<trail.length; k+=2) out.push([
        x+.008*Number(trail[k-2]), y-.006*Number(trail[k-1]),
        x+.008*Number(trail[k]), y-.006*Number(trail[k+1]),
      ])
    } else {
      const v=.015+.003*sin(i+j)
      out.push([x-v,y+v,x+v,y-v],[x+v,y+v,x-v,y-v])
    }
  }
  return out
}

/** All strokes of one hand go into one indexed mesh. Reveal that very
 * mesh behind the point, in order, including the return over each X. */
function chalk(board: Group, name: string, lines: Stroke[], r=.00114) {
  const m = new Detail(), p = paint('satin',0xf1edce)
  for (const [x,y,u,v] of lines) m.rod(p,[x,y,.0057],[u,v,.0057],r*.83,r,6)
  m.mount(board,name)
  const writing = board.children.at(-1) as Mesh
  writing.name = name
  return (progress: number)=>{
    const n = clamp(progress)*lines.length
    const [x,y,u,v] = lines[Math.min(lines.length-1,Math.floor(n))]
    const t = n===lines.length?1:n%1
    writing.geometry.setDrawRange(0,Math.floor(n)*36)
    writing.visible = n>=1
    return point(board,mix(x,u,t),mix(y,v,t),.0066)
  }
}

function write(a: Performer, pencil: Group, target: ReturnType<typeof vec>, weight: number) {
  const rest = reach(a,-.176,.6845,.39)
  const nib = rest.clone().lerp(target,weight)
  const aim = reach(a,-.045*weight,.036*weight,mix(-.19,-.024,weight)).sub(vec(a.x,0,a.z)).normalize()
  const near = nib.clone().addScaledVector(aim,.048)
  const fingers = a.hand('right',near,weight,.93,.59)
  pencil.position.copy(near).lerp(fingers,weight)
  pencil.quaternion.setFromUnitVectors(vec(0,1,0),nib.sub(pencil.position).normalize())
}

export function slates(d: Direction, h: House) {
  const w = hostess(d), c = boys(d), peter = d.actor('peter',1.98,-1.69,-1.17)
  const { john, michael, slightly } = c
  const wolf = animal(d.s,'whelp')
  const exam = prop(d.s,'slate'), pencil = prop(d.s,'pencil')
  exam.name = 'The questions'
  const text = chalk(exam,'Wendy’s round hand',lettering(paper),.00042)
  const tense = chalk(exam,'The past tense',[[-.084,.062,-.067,.062]],.00077)
  const desk = places.map((boy,i)=>{
    const board = prop(d.s,'slate'), pen = prop(d.s,'pencil')
    board.name = `${boy} · slate`
    pen.name = `${boy} · slate pencil`
    const blank=board.getObjectByName('Slate · rubbed writing surface')!
    const staples=board.getObjectByName('Slate · hanging ring and corner staples')!
    return { board, blank, staples, pen, draft:chalk(board,`${boy} · answer`,marks(i)) }
  })
  d.cue(11,'Wendy reconstructs a London window between her palms, looking up through the hollow.')
  const parents = d.word(11,'beloved parents','Hold the imagined sill just above her eyes; look along it for two faces.')
  const moons = d.word(11,'moons and suns','Pass two changes of light through the eyes of the waiting children.')
  const window = d.word(11,'window open','Throw the shutters wide with the certainty of being let in.')
  const easeOfMind = d.word(11,'ease of mind','Drop both hands, let the shoulders fall and turn to John.')
  const vague = d.word(11,'vaguely','John takes a long time to make up his mind and cannot supply the missing detail.')
  const mother = d.word(11,'really his mother','Michael takes her hand as his answer. She looks at the hand.')
  const scared = d.word(11,'scared her','Close both hands on his in alarm before pulling herself together.')
  const papers = d.word(11,'examination papers','Wendy takes up a slate to preserve the old life. John peers over it.')
  const school = d.word(11,'at school','Produce the first line in her very best school hand.')
  const join = d.word(11,'insisted on joining','Nibs gets his hand in first and the rest converge.')
  const frames = d.word(11,'made slates','Rub the little boards clean, sight along the frames, test for squareness.')
  const seated = d.word(11,'sat round','Eight independent movements to eight caps. No examination place for Peter.')
  const writeAt = d.word(11,'writing and thinking','Ready the slate pencils. Finish the last of the questions.')
  const pass = d.word(11,'passed round','Wendy sends the master copy by way of the north side of the table.')
  const eyes = d.word(11,'colour of Mother’s eyes','Nibs squints into the First Twin’s face for inspiration.')
  const taller = d.word(11,'Which was taller','Slightly compares the heights of two imaginary parents.')
  const hair = d.word(11,'blonde or brunette','John considers a strand of his own hair and comes up short.')
  const all = d.word(11,'Answer all three','Slide it lengthwise across the table; the Second Twin turns it about.')
  const essay = d.word(11,'Write an essay','The two twins consult each other behind raised boards.')
  const words = d.word(11,'40 words','Count to five on one hand, five again, and give it up.')
  const holiday = d.word(11,'last Holidays','Curly looks to the hollow as though the answer might be there.')
  const compare = d.word(11,'compared','Michael turns the slate upside down to see whether it helps.')
  const laugh = d.word(11,'Mother’s laugh','Wendy takes the copy back from him; one unspoken smile and then another.')
  const party = d.word(11,'Party Dress','Draw the width of the skirt. John looks down at his empty board.')
  const kennel = d.word(11,'Kennel','Michael points to the little wolf; even this one eludes John.')
  const stumped = d.word(12,'could not answer','A single hovering pencil, extreme concentration.')
  const cross = d.word(12,'a cross','Two strokes in contrary directions. The others take the hint.')
  const many = d.word(12,'number of crosses','Follow John’s chalk the length of the first rank and back to the beginning of the next.')
  const johnAt = d.word(12,'even John','Ten crosses. Turn it down before anyone can see.')
  const perfect = d.word(12,'every question','Slightly flourishes his jam-packed slate for inspection.')
  const first = d.word(12,'coming out first','Lean forward for first place with the chin lifted.')
  const silly = d.word(12,'perfectly ridiculous','Wendy takes a second look. Nibs gives his neighbour a sidelong glance.')
  const last = d.word(12,'came out last','Slightly folds down onto his elbows and hides the offending work.')
  d.cue(13,'Peter, conspicuously free of writing materials, stands out of the competition.')
  const except = d.word(13,'except Wendy','A sweeping dismissal arrested as his gaze reaches Wendy.')
  const spell = d.word(13,'neither write nor spell','John offers him the blunt end of a pencil. His hand goes behind his back.')
  const word = d.word(13,'smallest word','A long look at the first little word without sounding it.')
  const above = d.word(13,'above all that','Lift clear of the company with both hands behind the back.')
  const past = d.word(14,'past tense','Return to the very first line. An involuntary underline below WAS.')
  const was = d.word(14,'was the colour','Let the pencil stop against the final downstroke.')
  const forgotten = d.word(14,'forgetting','Wendy lays the pencil beside the board and looks towards the open shaft again.')

  d.s.view(.24,3.76,-.91,.17,1.02)
  focus(d,'The examination',p=>face(p<vague?w:p<mother?john:p<scared?michael:w))
  focus(d,'Crosses and answers',p=>face(p<perfect?john:p<13?slightly:p<14?peter:w),true)

  // At each local stop the receiving edge of the board is within reach.
  // Across the long gap (John → Twin 2) it slides between the two rows.
  const relay = [w,c.tootles,c.nibs,slightly,john,c.twin2,c.twin1,c.curly,michael,w]
  const stops = [pass,d.at(11,'ordinary questions'),eyes,taller,hair,all,essay,holiday,compare,laugh]
  const passAt = (p: number)=>{
    for (let i=0; i<stops.length-1; i++) if (p<stops[i+1]) return i+ease(ramp(p,stops[i],stops[i+1]),.41,.95)
    return stops.length-1
  }
  const working = (p:number,i:number) => {
    const who=relay.indexOf(c[places[i]])
    return hold(p,seated,writeAt,perfect,first)*(1-hold(passAt(p),who-.85,who-.44,who+.34,who+.69))
  }
  d.block((p,t)=>{
    const days = clamp(ramp(p,parents,window))
    const sun = sin(2*pi*days)**2
    h.tea(ease(p,school,frames),ease(p,join,seated),ease(p,join,seated))
    h.lamp(.66+.34*sun)
    h.fire(.43+.49*peak(p,parents,moons,window))
    d.s.exposure=.94+.18*sun
    w.route(p,[11,-1.41,.5,-.23],[parents,-1.41,.5,-.23],[window,-1.41,.5,1.46],
      [easeOfMind,-1.41,.5,1.84],[mother,-1.41,.5,1.28],[scared,-1.41,.5,1.28],
      [papers,-1.59,0,half])
    if (p>=papers) occupiedForWork(w,8,ease(p,seated,writeAt))
    const own = hold(p,papers,school,pass,eyes)+ease(p,compare,laugh)
    w.watch(p<easeOfMind?vec(4.77,3.1,1.12):p<mother?john:p<papers?michael:p<pass?exam:
      p<taller?c.nibs:p<perfect?john:p<13?slightly:p<14?peter:p<forgotten?exam:vec(4.77,3.1,1.12))
    w.mood.brow = .79*peak(p,mother,scared,papers)+.52*peak(p,first,silly,last)
    w.mood.grief=.41*ease(p,was,forgotten)
    w.mood.smile = .15+.33*peak(p,moons,window,vague)+.22*peak(p,compare,laugh,party)
    w.mood.bend=.12*own+.22*peak(p,first,silly,last)
    peter.route(p,[11,2.35,-1.61,-1.74],[window,2.87,-.73,-1.34],[papers,2.3,1.36,-1.76],
      [seated,2.67,1.56,-1.89],[taller,2.65,-.73,-1.88],[compare,1.72,-2.35,-.57],
      [last,1.44,-1.53,-.58],[except,1.6,-.96,-1.28],[spell,1.51,-.81,-half],
      [word,1.51,-.81,-half],[above,1.82,-.63,-1.54,.69],[14,2.52,-.47,-1.75,.77],[15,2.84,-.32,-1.8])
    peter.watch(p<except?w:p<above?desk[3].board:w)
    peter.fly(hold(p,word,above,14,15))
    peter.mood.tilt=.21*peak(p,13,except,spell)
    peter.mood.nod=-.21*peak(p,word,above,14)
    peter.mood.shake=.32*peak(p,except,spell,word)
    peter.mood.smile=.31*ease(p,word,above)

    function occupiedForWork(a: Performer,i: number,amount: number) {
      const [x,,z] = h.seats[i]
      a.place(x,z,yaw(i),amount*seatY(a))
      a.pose('sit',amount)
    }
    places.forEach((name,i)=>{
      const a = c[name], [x,,z] = h.seats[i], [x0,z0]=[
        [-2.11,-1.62],[.25,-1.87],[1.62,-1.21],[-.74,-.17],[-.92,.76],[-.21,2.07],[1.21,2.66],[1.73,2.08],
      ][i]
      const seatedBy = mix(seated,writeAt,.64+.04*i)
      if (p<seated) a.route(p,[11,x0,z0,[-1.41,.5]],[scared,x0,z0,[-1.41,.5]],
        [school,x0,z0,[-1.59,0]],[frames,x,z*1.34,yaw(i)],[seated,x,z,yaw(i)])
      else occupiedForWork(a,i,ease(p,seated,seatedBy))
      const { board, blank, staples } = desk[i]
      board.visible=p>=frames
      const show = i===2?hold(p,johnAt,perfect,silly,last):i===3?peak(p,many,johnAt,perfect):
        (i===6||i===7)?peak(p,all,essay,words):0
      const mark = ease(p,mix(frames,seated,.31),seated)
      const press=ease(p,mix(frames,seated,i*.027),mix(frames,seated,.47+i*.03))
      blank.position.z=.066*(1-press)
      staples.position.z=.051*(1-ease(press,.63,1))
      board.position.copy(reach(a,.032,.709+.18*(1-mark)+.166*show,.369-.169*(1-mark)-.14*show))
      board.rotation.set(-1.36+1.09*(1-mark)+.72*show,a.yaw+pi+(i===2?show*1.11:0),
        name==='michael'?pi*peak(p,holiday,compare,laugh):.11*show,'YXZ')
      a.watch(p<frames?w:p<pass?board:p<kennel&&Math.abs(passAt(p)-[1,2,3,4,8,7,6,5][i])<.87?exam:
        p<perfect?board:p<last?slightly:p<13?w:p<14?peter:w)
      a.mood.bend=.16*working(p,i)+.16*show
      a.mood.tilt=(i%2?.17:-.21)*peak(p,frames,seated,pass)
      a.mood.smile=.17+.43*peak(p,papers,join,seated)
    })
    john.mood.brow=.48*peak(p,easeOfMind,vague,mother)+.72*peak(p,stumped,many,johnAt)
    john.mood.grief=.44*peak(p,many,johnAt,perfect)
    john.mood.shake=.35*peak(p,easeOfMind,vague,mother)
    michael.mood.smile=.74*peak(p,vague,mother,papers)
    michael.watch(wolf.root,peak(p,party,kennel,12))
    c.nibs.watch(c.twin1,peak(p,pass,eyes,taller))
    c.nibs.mood.lids=.41*peak(p,pass,eyes,taller)
    c.curly.watch(vec(-1.95,1.63,6.35),peak(p,words,holiday,compare))
    slightly.mood.nod=-.21*peak(p,perfect,first,silly)+.38*ease(p,silly,last)
    slightly.mood.grief=.82*hold(p,silly,last,13,above)
    slightly.mood.smile=.72*peak(p,johnAt,first,silly)
    slightly.watch(w,hold(p,johnAt,perfect,silly,last))
    wolf.root.position.set(-2.16,0,.76)
    wolf.root.rotation.y=1.88
    wolf.sample({phase:t,sleep:1-peak(p,party,kennel,12),turn:-.34*peak(p,party,kennel,12)})

    const pos = passAt(p), n=Math.min(relay.length-2,Math.floor(pos)), travel=pos-n
    const held = (a: Performer)=>reach(a,-.039,a.y+.814+.144*(1-ease(p,frames,writeAt)),.284)
    exam.position.copy(held(relay[n])).lerp(held(relay[n+1]),travel)
    if (n===4) exam.position.y-=.127*sin(pi*travel)
    exam.rotation.set(-.74-.76*sin(pi*travel),turn(relay[n].yaw,relay[n+1].yaw,travel)+pi,0,'YXZ')
    exam.visible=p>=papers
  })

  d.contact(p=>{
    const certainty = hold(p,11,parents,window,easeOfMind)
    for (const s of [-1,1]) {
      const open=ease(p,moons,window)
      w.hand(s<0?'right':'left',reach(w,s*(.06+.321*open),1.236,.215),certainty,.24)
      slightly.hand(s<0?'right':'left',reach(slightly,s*.21,.936+.138*s,.22),peak(p,eyes,taller,hair),.15)
      w.hand(s<0?'right':'left',reach(w,s*.328,.65,.14),peak(p,laugh,party,kennel),.07)
      peter.hand(s<0?'right':'left',peter.at('waist',s*.074,.01,-.138),hold(p,except,spell,above,14),.41)
    }
    const trust = hold(p,vague,mother,scared,papers)
    const fingers = michael.hand('right',vec(-1.177,.692,.61),trust,.49)
    w.hand('left',fingers,trust,.59)
    w.hand('right',fingers.clone().add(vec(0,.03,0)),peak(p,mother,scared,papers),.32)
    const end = text(ramp(p,papers,writeAt))
    const under = tense(ease(p,past,was))
    pencil.visible=p>=papers
    const pos=passAt(p)
    if (p>=papers) {
      const ink = p<pass?end:under
      write(w,pencil,ink,1-ease(p,writeAt,pass)+hold(p,14,past,was,forgotten))
      w.hand('left',point(exam,-.118,0,0),1-hold(pos,0,.77,8.28,9))
    }
    places.forEach((name,i)=>{
      const a=c[name], { board, blank, pen, draft }=desk[i]
      const fill = i===3?ease(p,cross,johnAt):i===2?ramp(p,writeAt,perfect):ramp(p,stumped,many)
      const tip = draft(fill)
      pen.visible=p>=seated
      if (p<frames) {
        ask(a,peak(p,school,join,frames)*(i===1?1:.44+i*.052))
        return
      }
      a.hand('left',point(board,-.115,.007,.002),1,.59)
      if (p<seated) {
        a.hand('right',point(blank,.103,.012,.01),1,.28)
        return
      }
      const u = working(p,i)
      const above = .039*(1-ease(fill,0,.05))+ .044*ease(fill,.95,1)
      write(a,pen,tip.add(vec(0,above,0)),u)
      const index=relay.indexOf(a)
      a.hand('right',point(exam,.114,.003,0),hold(pos,index-.41,index-.13,index+.13,index+.46),.68)
      a.hand('left',point(exam,-.114,.003,0),hold(pos,index-.16,index,index+.43,index+.79),.68)
    })
    const offer=hold(p,except,spell,word,above)
    const grip=john.hand('left',reach(john,.262,.83,.057),offer,.79)
    const his = desk[3].pen
    his.position.lerp(grip,offer)
    his.rotation.z+=offer*half
    c.twin1.hand('left',reach(c.twin1,.21,.97,.19),peak(p,essay,words,holiday),.04)
    michael.hand('left',reach(michael,.31,.72,.08),peak(p,party,kennel,12),.57,.03)
  })
}
