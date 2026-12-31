import { at, phase, scrapes } from './play'
import { settings } from './story'

type Colour = 'pluck'|'bird'|'leaf'|'knock'|'clay'|'splash'|'hoe'|'bell'
type Note = [at: number, voice: Colour, hz: number]

// Four little steps up the scale, answered in reverse around the hearth.
// Interrupt the tune for McGregor: the only rhythm then is the garden work.
export const score: Note[] = [
  [1.037,'pluck',196],[at(1,'four'),'pluck',294],
  [2,'pluck',392],[at(2,'Mopsy'),'pluck',440],[at(2,'Cotton-tail'),'pluck',494],[at(2,'Peter'),'pluck',587],
  [at(3,'sand-bank'),'leaf',510],[at(3,'fir-tree'),'bird',1630],
  [at(4,'morning'),'bird',1920],[at(4,"don't"),'pluck',330],[at(5,'run along'),'leaf',840],
  [at(6,'umbrella'),'knock',358],[at(6,"baker's"),'bell',988],[at(6,'buns'),'pluck',494],
  [at(7,'lane'),'bird',1980],[at(7,'gather'),'leaf',846],[at(7,'blackberries'),'pluck',392],
  [at(8,'naughty'),'pluck',659],[at(8,'squeezed'),'leaf',454],[at(8,'under'),'knock',268],
  [at(9,'ate'),'leaf',1241],[at(9,'French'),'leaf',875],[at(9,'radishes'),'bird',2070],
  [at(10,'sick'),'pluck',247],[at(11,'frame'),'knock',185],[at(12,'planting'),'hoe',377],
  [at(12,'jumped'),'knock',133],[at(12,'rake'),'bell',782],
  [at(13,'rushed'),'leaf',630],[14.471,'knock',285],[14.957,'knock',215],
  [at(15,'net,'),'leaf',920],[at(15,'buttons'),'bell',1175],
  [at(16,'sparrows'),'bird',2400],[at(16,'flew'),'bird',1960],[at(16,'implored'),'bird',2140],
  [at(17,'sieve,'),'leaf',511],[17.644,'leaf',716],[17.76,'knock',167],
  [at(18,'can.'),'splash',383],[at(18,'water'),'splash',832],
  [at(19,'over carefully'),'clay',672],[at(19,'each.'),'clay',492],
  [at(20,'Kertyschoo'),'splash',756],[at(21,'who jumped'),'knock',119],
  [21.41,'clay',555],[21.444,'clay',688],[21.476,'clay',481],
  [at(22,'damp'),'splash',846],[at(23,'lippity'),'pluck',370],[at(23,'lippity—not'),'pluck',440],
  [at(24,'locked'),'knock',262],[at(25,'mouse'),'pluck',740],[at(25,'shook'),'pluck',554],
  [at(26,'pond'),'splash',825],[at(26,'twitched'),'pluck',831],
  ...scrapes.map((p,i):Note=>[p,'hoe',[532,412,391,461][i]]),
  [at(27,'wheelbarrow'),'knock',280],[at(27,'gate!'),'pluck',784],
  [at(28,'off the'),'knock',218],[at(28,'running'),'leaf',735],
  [at(29,'gate,'),'leaf',611],[at(29,'safe'),'pluck',494],[at(29,'wood outside'),'bird',1860],
  [at(30,'shoes'),'bell',1319],[at(30,'blackbirds'),'bird',1770],
  [at(31,'running'),'leaf',624],[at(31,'fir-tree'),'pluck',392],
  [at(32,'flopped'),'leaf',362],[at(32,'cooking'),'clay',478],
  [at(33,'evening'),'pluck',294],[at(34,'to bed'),'pluck',587],[at(34,'camomile'),'splash',617],
  [at(34,'dose'),'bell',1047],[at(35,'table-spoonful'),'clay',655],
  [at(36,'Flopsy'),'pluck',494],[at(36,'Mopsy'),'pluck',440],[at(36,'Cotton-tail'),'pluck',392],
  [at(36,'milk'),'pluck',294],[at(36,'supper'),'pluck',196],
]

const { sin, exp, PI } = Math
const tau = PI*2

/** Short original resonances, never a recording of dialogue. Add a noisy
 * attack for unglazed clay; scatter the drops of a splash in pitch and time. */
export function sound(c:AudioContext, kind:Colour|'air', hz:number) {
  const duration = { pluck:1.32, bird:.54, leaf:.35, knock:.29, clay:.39, splash:.57, hoe:.38, bell:1.4, air:4 }[kind]
  const buffer = c.createBuffer(1, Math.ceil(duration*c.sampleRate), c.sampleRate)
  const data = buffer.getChannelData(0)
  let seed=hz, low=0, bass=0
  for(let i=0; i<data.length; i++) {
    const t=i/c.sampleRate, x=t*tau*hz
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const grit=seed/2147483648-1
    low+=(grit-low)*.167
    bass+=(low-bass)*.021
    const air=low-bass
    let sample:number
    switch(kind) {
      case 'air': sample=(bass+.16*air)*(.052+.014*sin(t*PI)); break
      case 'pluck': sample=.026*(sin(x)+.32*sin(x*2.002)+.119*sin(x*3.012))*exp(-4.28*t); break
      case 'bell': sample=.016*(sin(x)+.39*sin(2.68*x)+.193*sin(3.91*x))*exp(-3.9*t); break
      case 'clay': sample=.043*(sin(x)+.47*sin(x*1.776)+.3*grit)*exp(-20*t); break
      case 'knock': sample=.064*(sin(x)+.34*sin(x*2.116)+air)*exp(-31*t); break
      case 'bird': {
        const f=t%.237
        sample=.016*sin(tau*hz*(f*1.21-.83*f*f)+1.6*sin(f*84))*sin(PI*f/.237)**2
        break
      }
      case 'hoe': sample=.132*(low+.099*sin(x*2.51))*exp(-8*t)*(.78+.22*sin(141*t)); break
      case 'leaf': sample=.062*air*(.7+.3*sin(x*.026))*sin(PI*t/duration); break
      case 'splash': {
        sample=.052*air*exp(-6*t)
        for (let j=0;j<6;j++) {
          const f=t-j*.059
          if (f>0) sample+=.017*sin(tau*hz*f*(1+.28*j+3*f))*sin(27*f)*exp(-19*f)
        }
      }
    }
    data[i]=sample*Math.min(1,t*272,(duration-t)*123)
  }
  return buffer
}

export function soundtrack(c: AudioContext, bed: GainNode, opening: number) {
  const visit = settings[0].find(v=>v.line===opening)!
  const notes = score.filter(([p])=>p>=visit.start && p<visit.end)
  const live = new Set<AudioBufferSourceNode>()
  const breeze = visit.ambience==='hall' ? undefined : sound(c,'air',137+visit.start)
  let last:number|undefined, stamp=0, stopped=false
  function play(buffer:AudioBuffer,loop=false) {
    const src=c.createBufferSource()
    src.buffer=buffer
    src.loop=loop
    src.connect(bed)
    src.onended=()=>live.delete(src)
    live.add(src)
    src.start()
  }
  function hold() {
    for (const source of live) source.stop()
    live.clear()
    last=undefined
  }
  return {
    stop() { hold(); stopped=true },
    follow(line:number,playing:boolean) {
      const p=line-10000
      if (stopped || !playing || c.state!=='running' || p<visit.start || p>=visit.end) return hold()
      if (last===p) return
      if (last!==undefined) {
        const elapsed=phase(p)-phase(last)
        if (elapsed<0 || elapsed>Math.min(3,.55+2.5*(c.currentTime-stamp))) hold()
      }
      if (last===undefined && breeze) play(breeze,true)
      const previous=last ?? (p===visit.start ? p-.001 : p)
      for (const [mark,kind,hz] of notes) {
        if (mark>previous && mark<=p && phase(p)-phase(mark)<.7) play(sound(c,kind,hz))
      }
      stamp=c.currentTime
      last=p
    },
  }
}
