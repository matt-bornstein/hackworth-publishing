import { clamp, ease, hold, mix, peak, ramp, turn, vec, type Direction } from '../direction'
import { prop } from '../props'
import { cos, face, focus, half, inBasket, join, knock, occupied, pi, places, rock, row, sin,
  sit, work, yaw, type House } from './house'
import { crosscut, holdSaw, sewing } from './needlework'
import { service } from './tea'

// Keep the apron in front of the door clear of the swing of the leaf.
// Only the two pullers go through after it has come to rest.
export const doorLine = [
  [2.36,-.82],[2.63,-2.21],[1.91,-1.5],[3.87,-2.586],
  [3.11,-2.98],[3.86,-2.071],[3.26,-1.48],
]

export function returning(d: Direction, h: House) {
  const { w,c,serve } = service(d,h)
  const { nibs,tootles,curly,michael,john }=c
  const peter=d.actor('peter',4.78,-2.35,-half)
  const stitch=sewing(d,w), saw=crosscut(d)
  const ball=prop(d.s,'ball')
  const above = vec(4.78,3.58,-2.35)
  d.cue(41,'Wendy gives the order. Turn the little cups into their keepers, the handles all the same way.')
  const clear = d.word(41,'clear away','Hoist the old door with its china; clear the mushrooms for the two sawyers.')
  const sitAt = d.word(41,'sat down','Turn for the low seat opposite the fire. Let the last cap go into the ground.')
  const workAt = d.word(41,'work-basket','Up comes the first patch. Nibs and Tootles take their old places low down.')
  const heavy = d.word(41,'heavy load','Begin to draw the thread as the two boys pull the blade in opposite directions.')
  const knee = d.word(41,'every knee','The cut closes. The blade and the first needle go through together.')
  const big = d.word(42,'too big','Michael pushes both hands against the wicker to show how small it is.')
  const need = d.word(43,'must have somebody','Pin the work with the thumb and give him a look over one shoulder.')
  const tiniest = d.word(43,'the littlest','A very small measure between finger and thumb.')
  const homely = d.word(43,'homely thing','Lay a hand over her own heart. Michael lets the basket take him back.')
  const play = d.word(44,'played around her','The two twins clasp, turn and part on the outside of a half-wheel of children.')
  const faces = d.word(44,'happy faces','A bright red ball goes clean over John’s head to Curly.')
  const limbs = d.word(44,'dancing limbs','Leap across its shadow and send it back, passing on the inside.')
  const flame = d.word(44,'romantic fire','Throw up the firelight as the ball comes down into Nibs’s palm.')
  const familiar = d.word(44,'very familiar scene','Peter’s empty place stands outside the turning wheel.')
  const last = d.word(44,'last time','End the half-wheel on the same foot. Leave Wendy in the middle of a stitch.')
  const step = d.word(45,'step above','Only Wendy lifts her eyes. The needle stops in the air.')
  const first = d.word(45,'first to recognize','Smile without giving away the secret until the children look round.')
  const call = d.word(46,'Children','Lift a hand from the heel and turn it towards the shaft.')
  const father = d.word(46,'father’s step','The children follow her eyes; Nibs pockets the ball.')
  const meet = d.word(46,'meet him','Race for the tall door. John gets his fingers behind the oak bar.')
  const door = d.word(46,'the door','Slide it away. Step back with the leaf.')
  const aboveThem = d.cue(47,'Wait beneath the unseen sentries; a narrow shaft of light as the door opens.')
  const crouch = d.word(47,'crouched','All heads tip back after the retreating door.')
  const watch = d.word(48,'Watch well','Overhead, just his voice. The first twin cups an ear.')
  const spoken = d.word(48,'spoken','At last the first feet in the shaft. Two boys step forward to take his hands.')

  d.s.view(.06,3.92,-1.19,-.06,.98)
  focus(d,'The work-basket',p=>face(p<need?w:p<homely?michael:w))
  focus(d,'A footstep',p=>face(p<father?w:john),true)
  const tackle=(p:number)=>1-ease(p,clear,sitAt)
  const cut=(p:number)=>ramp(p,workAt,knee)
  const bar=(p:number)=>ease(p,meet,door)
  const leaf=(p:number)=>ease(p,door,aboveThem)
  const cover=(p:number)=>hold(p,big,need,tiniest,homely)
  const bounce=(p:number)=>ramp(p,play,faces)
  const back=(p:number)=>ramp(p,limbs,flame)
  const swing=(p:number,t:number)=>.078*sin(2.29*(t-d.phase(big)))*hold(p,knee,big,homely,44)
  d.block((p,t)=>{
    const caps=1-ease(p,clear,sitAt), rise=ease(p,41,clear)
    h.tea(1-ease(p,heavy,knee),tackle(p),caps)
    h.lamp(1-.14*peak(p,faces,flame,last),.061*peak(p,last,step,first))
    h.fire(.62+.38*peak(p,play,flame,last))
    h.peter(leaf(p),bar(p))
    if (p<clear) occupied(w,h,8,1-rise)
    else if (p<sitAt) w.route(p,[clear,-1.59,0,-.92],[sitAt,-2.91,.46,half])
    else sit(w,work,turn(half,-2.88,cover(p)),ease(p,sitAt,workAt))
    w.watch(p<workAt?nibs:p<big?vec(-2.64,.68,.47):p<homely?michael:p<play?vec(-2.61,.66,.47):
      p<flame?curly:p<step?vec(-2.62,.69,.47):above)
    w.mood.tilt=.16*peak(p,big,need,tiniest)-.14*peak(p,step,first,call)
    w.mood.brow=.53*peak(p,big,need,homely)+.29*peak(p,last,step,first)
    w.mood.smile=.12+.33*peak(p,tiniest,homely,play)+.47*ease(p,step,first)
    w.mood.bend=.17*hold(p,sitAt,workAt,last,step)
    rock(h,michael,swing(p,t))
    michael.watch(p<father?w:above)
    michael.mood.bend=.21*peak(p,knee,big,need)-.18*peak(p,tiniest,homely,play)
    michael.mood.brow=-.38*peak(p,knee,big,need)
    michael.mood.jaw=.23*peak(p,last,call,door)
    const wheel=ease(p,homely,familiar)
    row.forEach((name,i)=>{
      const a=c[name], place=places.indexOf(name), [x,,z]=h.seats[place]
      const sawyer=a===nibs||a===tootles, dir=a===nibs?1:-1
      const angle=(i-3)*.426+wheel*.54-.27
      const r=1.83+.35*(i%2)
      const X=work[0]+r*cos(angle), Z=work[2]+r*sin(angle)
      const [endX,endZ]=doorLine[i]
      if (p<clear) occupied(a,h,place,1-rise)
      else if (p<homely) {
        const off=sawyer?workAt:sitAt
        const x0=sawyer?dir*.665:x+.49*(i%2?1:-1), z0=sawyer?dir*.106:z*1.59
        a.route(p,[clear,x,z,yaw(place)],[off,x0,z0,sawyer?-dir*half:[-2.91,.46]],
          [knee,x0,z0,sawyer?-dir*half:[-2.91,.46]],[homely,X,Z,-half-angle])
        if (sawyer) {
          const u=holdSaw(cut(p))
          a.pose('kneel',u)
          a.mood.bend=u*(.47+.07*dir*sin(8*pi*cut(p)))
        }
      } else if (p<father) {
        const hop= i===3?peak(p,play,faces,limbs):i===0?peak(p,faces,limbs,flame):0
        a.place(X,Z,-half-angle+peak(p,play,limbs,familiar)*.26,.225*hop)
        a.stride(r*.54*wheel,sin(pi*wheel))
        a.pose('dance',hold(p,homely,play,flame,last)*.86)
        a.pose('jump',hop)
      } else if (a===john) {
        a.route(p,[father,X,Z,1.91],[meet,3.86,-2.29,half],[door,3.76,-1.86,2.14],
          [aboveThem,3.1,-2.07,half],[watch,endX,endZ,half])
      } else {
        a.route(p,[father,X,Z,half],[door,endX-(a===nibs?.81:.19),endZ,[4.4,-2.35]],
          [watch,endX,endZ,[4.53,-2.35]])
      }
      a.watch(p<knee&&sawyer?vec(0,.18,0):p<play?w:p<flame?curly:p<call?w:above)
      a.mood.nod=-.23*hold(p,call,father,watch,spoken)
      a.mood.smile=.15+.34*peak(p,play,flame,last)+.29*ease(p,first,meet)
      a.mood.twist=(a===c.twin1?.62:a===c.twin2?-.62:0)*peak(p,homely,play,limbs)
    })
    peter.visible=p>=watch
    peter.place(4.78,-2.35,-half,mix(2.87,.265,ease(p,watch,49)))
    peter.watch(john)
  })
  d.contact(p=>{
    serve({},ease(p,41,clear),2.89*(1-clamp(tackle(p)/.9)))
    inBasket(michael)
    saw(tootles,nibs,cut(p))
    const stitchCount=1.5*ramp(p,workAt,knee)+2.5*d.u(p,knee,need)+
      2*d.u(p,homely,play)+5.56*ramp(p,play,step)
    stitch(stitchCount,ease(p,sitAt,workAt),peak(p,homely,play,faces),peak(p,last,step,call))
    for (const s of [-1,1]) michael.hand(s<0?'right':'left',vec(-3.123,.876,-1.9-.156*s),peak(p,knee,big,need),.38)
    w.hand('right',vec(-2.91,1.03,.151),peak(p,need,tiniest,homely),.73,.42)
    w.hand('right',w.at('chest',-.064,.071,.153),peak(p,tiniest,homely,play),.17)
    join(c.twin1,'left',c.twin2,'right',peak(p,homely,play,faces),-.096)
    const out=bounce(p), home=back(p)
    ball.visible=p>=homely && p<father
    const palm=nibs.hand('right',nibs.at('chest',-.152,.074,.28),hold(p,homely,play,flame,last),.61)
    const other=curly.hand('left',curly.at('chest',.141,.057,.28),hold(p,play,faces,limbs,flame),.59)
    ball.position.copy(palm).lerp(other,out-home)
    ball.position.y+=1.16*sin(pi*out)+.84*sin(pi*home)
    ball.rotation.z=7*(out+home)
    w.hand('right',vec(-2.68,1.037,.22),peak(p,first,call,meet),.68,.015)
    const grip = knock.clone()
    grip.z-=.19*bar(p)
    john.hand('right',grip,hold(p,father,meet,door,aboveThem))
    c.twin1.hand('left',c.twin1.at('head',.148,.09,.012),peak(p,crouch,watch,spoken),.13)
  })
}
