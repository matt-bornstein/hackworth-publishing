import type { Group } from 'three'
import { neighbour } from '../../../cast/peter-rabbit/neighbours'
import { sequence } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { ball, glass, half } from '../../../world/workshop'
import { at, ease, hold, mix, pulse, u, type Play } from '../play'
import type { Visit } from '../story'
import { draw, granite } from '../wood/ink'
import { peter, route, shadow } from './motion'
import { doorZ } from './walls'

const { sin, cos, PI } = Math

export function damp(s: Stage, v: Visit): Play {
  const boy = peter(s,v,'Peter by the window')
  shadow(s,boy.root,.77,.91)
  s.follow(v.turn!,'Peter on the path',boy.head,.34)
  const tired=at(22,'breath'), tremble=at(22,'trembling'), wet=at(22,'damp')
  const move=at(23,'began'), hop=at(23,'lippity'), slow=at(23,'very fast'), around=at(23,'looking')
  const away=route([22,-1.9,12,.742],[move,-1.9,12,1.97],[hop,-1.016,11.518,2.04],
    [slow,.878,10.452,1.911],[around,1.29,10.367,1.606],[24,1.68,10.287,1.51])
  const drops=sequence(9,i=>{
    const b=ball(s.live,glass(0xa2d2df,.65),.016,.034,.019,0,0,0)
    b.name=`Drops from the water-can ${i+1}`
    return b
  })
  s.view(.796,13.073,-1.916,12,.635)
  return {
    cues:[
      [22,'Close the distance to the fallen geraniums, wet to the roots of his ears.'],
      [at(22,'sat down'),'Settle on his haunches just below the window.'],
      [tired,'Let his forepaws rise and fall with his panting.'],
      [tremble,'An involuntary shiver. Check over one shoulder.'],
      [at(22,'which way'),'Turn toward the nearest gap in the rows, then stop.'],
      [wet,'Shake out his ears, throwing off a shower of drops.'],
      [23,'Rest a moment longer.'],
      [move,'Rise, lead with the nose and take a first hesitant step.'],
      [hop,'Two little bounds along the sandy walk.'],
      [slow,'Slow down to a shuffle and prick up one ear.'],
      [around,'Look first towards the pond and then to the high wall.'],
    ],
    sample(p,t) {
      const steps=away(p,boy.root,boy.stride)
      const pant=hold(p,22.06,tired,22.516,22.792), shiver=pulse(p,22.176,tremble,22.557)
      const shake=pulse(p,wet,22.893,22.99)
      const low=hold(p,22,22.105,23,move)
      boy.pose({phase:t,coat:'bare',wet:1-.24*ease(p,wet,24),...steps,
        crouch:.28*low+.62*steps.hop,ears:.3+low*.36+.28*shake*cos(21*t),
        lean:.224*low+.087*pant*sin(t*7.13),chew:pant*(.49+.49*sin(t*7.13)),
        liftL:.167*pant, liftR:.12*pant, pitch:.23*low+.076*shiver*sin(24*t),
        turn:.44*shiver+.278*shake*sin(t*17)+.667*sin(1.365*t)*ease(p,slow,around)})
      drops.forEach((drop,i)=>{
        const fall=u(p,wet+.007*i,22.95+.01*i), side=i%2 ? 1 : -1
        drop.visible=fall>0 && fall<1
        drop.position.set(-1.935+fall*(.436+.046*i),.85*(1-fall**2),12+side*(.089+.062*i)*fall)
        drop.scale.y=.018+.017*fall
      })
    },
  }
}

export function door(s:Stage,v:Visit,key:Group):Play {
  const boy=peter(s,v,'The door in the wall')
  const mouse=neighbour(s,'mouse')
  s.follow(v.turn!,'The old mouse',mouse.head,.18)
  shadow(s,boy.root,.843,.734,.055)
  shadow(s,mouse.root,.304,.193,.055)
  const locked=at(24,'locked'), squeeze=at(24,'squeeze'), pea=at(25,'pea in'), shake=at(25,'shook'), cry=at(25,'cry')
  const search=route([24,16.94,9.834,1.437],[24.174,17.59,9.913,half],
    [locked,18.216,9.841,half],[24.66,18.214,9.883,half],[squeeze,18.085,9.88,half],
    [24.952,17.991,9.893,half],[25.207,17.86,9.678,.091],[26,17.856,9.696,-.138])
  const feet=route([25,19.471,doorZ+1.119,-half],[25.088,17.511,doorZ+1.138,-half],
    [25.118,17.411,doorZ+1.089,half],[25.19,19.241,doorZ+1.117,half],
    [25.26,19.271,doorZ+1.117,-half],[25.373,17.633,doorZ+.747,-2.602],
    [25.461,17.635,doorZ+.209,PI],[26,17.635,doorZ+.209,PI])
  const seed=ball(s.live,0xa5ae57,.039,.027,.043,17.319,.088,doorZ+1.08)
  seed.name='Bean on the doorstep'
  s.view(15.38,11.26,17.533,10.078,.686)
  return {
    cues:[
      [24,'Cross the path to the blue boards.'],
      [at(24,'door'),'Up onto the stone step.'],
      [at(24,'but'),'Feel for movement below the great key.'],
      [locked,'The bow rattles against the plate. The door does not yield.'],
      [at(24,'no room'),'Run a forepaw down the crack.'],
      [squeeze,'Go flat and test the gap with his nose. No farther.'],
      [25,'A nose emerges under the shortest board.'],
      [at(25,'running'),'The mouse darts to the bean and wheels round.'],
      [at(25,'doorstep'),'Disappear into the wood with it.'],
      [at(25,'peas'),'Through again, this time with a fat green pea between her teeth.'],
      [at(25,'asked'),'Peter bends down to ask the way. The mouse stands up.'],
      [pea,'Lift the burden to show why she cannot speak.'],
      [at(25,'answer'),'An expectant silence. Peter’s paws come together.'],
      [shake,'Shake the head from side to side; keep the pea in place.'],
      [at(25,'Peter began'),'One forepaw rises to his face.'],
      [cry,'Both ears droop and his eyes fill up.'],
    ],
    sample(p,t) {
      const walk=search(p,boy.root,boy.stride)
      const knock=pulse(p,24.216,locked,24.473)
      const flat=hold(p,24.579,squeeze,24.893,25.116)
      const ask=hold(p,25.427,25.46,25.521,25.564)
      const grief=ease(p,25.912,cry)
      boy.root.position.y=.052*ease(boy.root.position.x,17.16,17.394)
      boy.pose({phase:t,coat:'bare',wet:.69,...walk,flat,ears:.14+.7*flat+.78*grief,
        reachL:knock,reachR:.77*knock,liftL:.92*grief,liftR:.37*grief,
        lean:.48*hold(p,25.189,25.353,25.732,25.913),chew:ask*(.52+.48*sin(t*22)),
        pitch:-.664*knock+.46*ease(p,25.147,25.347),cry:grief,blink:.44*grief})
      key.rotation.set(0,-half,.24*knock*sin(t*29),'YXZ')
      const scurry=feet(p,mouse.root,.135)
      const shakeHead=pulse(p,25.815,shake,25.865)-pulse(p,25.865,25.891,25.921)
      mouse.root.visible=p>=25
      mouse.root.position.y=.052
      mouse.pose({phase:t,steps:scurry.steps,walk:scurry.hop,
        turn:.721*shakeHead-.19,pitch:-.12-.41*pulse(p,25.472,pea,25.826),
        pea:p>=25.104?1:0,blink:pulse(p,25.689,25.706,25.724)})
      seed.visible=p<25.104
    },
  }
}

export function whiteCat(s:Stage,v:Visit):Play {
  const boy=peter(s,v,'Peter at the pond'), cat=neighbour(s,'cat')
  draw(s.fixed,'White flag at the pond',m=>m.block(granite,[10.57,.019,2.155],[1.929,.118,.847],.026))
  cat.root.position.set(10.859,.079,1.989)
  cat.root.rotation.y=-PI+.173
  s.block(10.794,1.996,1.117,.772)
  shadow(s,cat.root,.94,.88,.079)
  shadow(s,boy.root,.91,.84)
  const puzzled=at(26,'puzzled'), arrive=at(26,'pond'), catWord=at(26,'white cat')
  const tail=at(26,'tail'), twitch=at(26,'twitched'), go=at(26,'go away')
  const cross=route([26,12.172,5.205,-1.814],[26.135,11.164,4.963,-2.77],
    [puzzled,11.252,4.519,-2.32],[arrive,11.744,3.961,2.851],[catWord,11.68,3.577,-2.804],
    [26.722,11.68,3.577,-2.655],[go,11.589,3.697,-.933],[26.866,10.37,3.862,-1.146],
    [27,6.263,4.031,-1.376])
  s.view(7.428,-.164,11.35,2.53,.59)
  return {
    cues:[
      [26,'Pick a line straight across the paths.'],
      [at(26,'garden,'),'Check at the end of the lettuces.'],
      [puzzled,'Change direction, ears swivelling.'],
      [arrive,'The water appears beyond the handle of the can.'],
      [at(26,'water-cans'),'Step very softly towards the white flag.'],
      [catWord,'Follow the cat’s gaze to the water.'],
      [at(26,'gold-fish'),'Five flashes of colour pass under her nose.'],
      [at(26,'very still'),'Even Peter holds his breath. Do not move the cat’s head.'],
      [tail,'Curl up the last few inches of tail.'],
      [twitch,'Flick back, with a smaller after-flick. Peter starts.'],
      [at(26,'alive'),'A second tiny twitch while he draws away.'],
      [go,'Do not ask. Turn his whole body away from the pond.'],
      [at(26,'without speaking'),'Keep low as he passes the can.'],
      [at(26,'Benjamin Bunny'),'Look back once and hasten towards the shed.'],
    ],
    sample(p,t) {
      const walk=cross(p,boy.root,boy.stride)
      const pause=hold(p,catWord,26.49,26.707,go)
      const start=pulse(p,tail,twitch,26.724)
      boy.pose({phase:t,coat:'bare',wet:mix(.57,.4,u(p,26,27)),...walk,
        turn:.49*pulse(p,26.047,puzzled,arrive)-.39*pause+.77*ease(p,26.892,26.979),
        lean:.194*pause,ears:.838*start+.337*ease(p,go,26.863),pitch:.22*pause,
        crouch:.7*hold(p,go,26.841,26.911,27),blink:pulse(p,twitch,26.658,26.67)})
      cat.pose({phase:t,tail:pulse(p,26.593,tail,twitch)+.58*pulse(p,twitch,26.653,26.676)+
        .81*pulse(p,26.682,26.707,26.724)})
    },
  }
}
