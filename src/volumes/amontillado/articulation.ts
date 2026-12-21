import { ease, mix } from './phrasing'
import paragraphs from './text.json' with { type: 'json' }

// Only the quoted clauses are delivered in the room. Even though he
// tells the story, Montresor doesn't mouth the intervening narration.
const montresor = new Set([5,7,9,11,13,15,17,19,21,28,31,35,37,39,42,45,47,49,52,57,59,61,63,65,67,70,72,74,80,82,84,86,88])
const fortunato = new Set([6,8,10,12,14,16,18,20,22,27,30,32,34,36,41,44,46,48,50,53,56,58,60,62,64,66,71,73,79,81,83])

type Mouth = [jaw: number, round: number, spread: number]
type Stop = { at:number; mouth:Mouth }
const rest: Mouth = [0,0,0]

// A visible pronunciation, not a speech engine. Sounds the lips can't
// distinguish share a shape. The fourth number is relative duration in
// the word, not clock time. Keep vowel glides, particularly in "pipe",
// and the seal of the two lips in "impossible".
const poses: Record<string,[...Mouth, number]> = {}
function sound(keys:string,jaw:number,round:number,spread:number,span:number) {
  for(const key of keys) poses[key]=[jaw,round,spread,span]
}
sound('bmp',0,.026,0,.73)
sound('fv',.067,.049,.118,.69)
sound('T',.112,.037,.077,.53) // both th sounds
sound('tdn',.158,.062,.056,.48)
sound('kg',.238,.088,.051,.47)
sound('sz',.093,.061,.122,.68)
sound('S',.148,.404,-.035,.75) // sh, ch, j
sound('l',.255,.12,.069,.57)
sound('r',.219,.282,-.013,.64)
sound('h',.332,.116,.04,.33)
sound('w',.157,.728,-.13,.48)
sound('i',.17,.027,.213,1.12) // heel
sound('I',.235,.048,.161,.85) // ill
sound('e',.386,.059,.186,.98) // met
sound('a',.62,.055,.107,1.21) // laugh
sound('@',.31,.118,.039,.76) // unstressed
sound('O',.547,.508,-.043,1.18) // cough
sound('o',.361,.701,-.125,1.08) // go
sound('U',.282,.443,-.06,.88) // foot
sound('u',.204,.764,-.151,1.08) // true

// Hand-scored sounds for the 252 distinct words in this edition's
// dialogue. A doubled letter in the print needn't make two movements.
const diction: Record<string,string> = {
  a:'@', about:'@baut', admired:'@dmaIrd', afflicted:'@flIktId', alarming:'@larmIg', all:'Ol',
  am:'am', among:'@m@g', amontillado:'@mOntIiado', an:'an', and:'and', another:'@n@T@r', any:'eni',
  are:'ar', arms:'armz', around:'@raund', as:'az', at:'at', attentions:'@tenS@nz', awaiting:'@weItIg',
  azure:'aS@r', back:'bak', bargain:'bargIn', be:'bi', bed:'bed', been:'bIn', beloved:'bIl@vId',
  below:'bIlo', besides:'bIsaIdz', bones:'bonz', brotherhood:'br@T@rhUd', buried:'berid', but:'b@t',
  cannot:'kanOt', carnival:'karnIv@l', caution:'kOS@n', cavern:'kav@rn', cold:'kold', come:'k@m',
  comprehend:'kOmprIhend', consulting:'k@ns@ltIg', cough:'kOf', critical:'krItIk@l', crushes:'kr@SIz',
  "d'or":'dOr', damp:'damp', damps:'damps', dear:'dIr', defend:'dIfend', die:'daI',
  distinguish:'dIstIgwIS', do:'du', doubts:'dauts', draught:'draft', drink:'drIgk', drops:'drOps',
  encrusted:'Inkr@stId', engaged:'IngeISd', engagement:'IngeISm@nt', enough:'In@f', ere:'er',
  excellent:'eks@l@nt', extensive:'IkstensIv', family:'famIli', fangs:'fagz', farther:'farT@r',
  fearful:'fIrf@l', feeling:'filIg', field:'fild', first:'f@rst', fools:'fulz', foot:'fUt', for:'fOr',
  forget:'f@rget', fortunato:'fOrtunato', found:'faund', friend:'frend', from:'fr@m', full:'fUl',
  getting:'getIg', gleams:'glimz', go:'go', god:'gOd', gone:'gOn', good:'gUd', great:'greIt',
  ha:'ha', had:'had', hand:'hand', hangs:'hagz', happy:'hapi', has:'haz', have:'hav', he:'hi',
  health:'helT', heel:'hil', help:'help', herein:'hIrIn', his:'hIz', how:'hau', huge:'hiuS', human:'hium@n',
  i:'aI', if:'If', ignoramus:'Ign@reIm@s', ill:'Il', imbedded:'ImbedId', implore:'ImplOr', impose:'Impoz',
  imposed:'Impozd', impossible:'ImpOsIb@l', impune:'Impune', in:'In', increases:'InkrisIz',
  indeed:'Indid', insufferably:'Ins@f@r@bli', intention:'IntenS@n', is:'Iz', it:'It', jest:'Sest', joke:'Sok',
  kill:'kIl', lacessit:'lasesIt', lady:'leIdi', late:'leIt', laugh:'laf', leave:'liv', let:'let', life:'laIf',
  like:'laIk', little:'lIt@l', long:'lOg', looking:'lUkIg', losing:'luzIg', love:'l@v', luchesi:'lukesi',
  luckily:'l@kIli', man:'man', many:'meni', mason:'meIs@n', masons:'meIs@nz', match:'maS', matter:'mat@r',
  me:'mi', medoc:'medOk', mere:'mIr', merely:'mIrli', met:'met', middle:'mId@l', missed:'mIst',
  moisture:'mOIS@r', montresor:'mOntrezOr', montresors:'mOntrezOrz', more:'mOr', moss:'mOs', motto:'mOto',
  must:'m@st', my:'maI', nature:'neIS@r', nemo:'nemo', nevertheless:'nev@rT@les', nitre:'naIt@r', no:'no',
  not:'nOt', nothing:'n@TIg', numerous:'num@r@s', observe:'@bz@rv', of:'@v', on:'On', once:'w@ns',
  one:'w@n', our:'aur', over:'ov@r', own:'on', palazzo:'p@latso', pass:'pas', passes:'pasIz', pay:'peI',
  perceive:'p@rsiv', pipe:'paIp', positively:'pOzItIvli', power:'pau@r', precious:'preS@s', price:'praIs',
  proceed:'pr@sid', proper:'prOp@r', rampant:'ramp@nt', received:'rIsivd', remarkably:'rImark@bli',
  render:'rend@r', repose:'rIpoz', respected:'rIspektId', responsible:'rIspOnsIb@l', rest:'rest', return:'rIt@rn',
  rich:'rIS', "river's":'rIv@rz', satisfy:'satIsfaI', see:'si', serpent:'s@rp@nt', severe:'sIvIr',
  shall:'Sal', sherry:'Seri', should:'SUd', sign:'saIn', silly:'sIli', so:'so', some:'s@m', taste:'teIst',
  tell:'tel', that:'Tat', the:'T@', them:'Tem', then:'Ten', there:'Ter', these:'Tiz', they:'TeI', this:'TIs',
  to:'tu', 'to-day':'t@deI', too:'tu', trickle:'trIk@l', true:'tru', turn:'t@rn', ugh:'@h',
  unnecessarily:'@nnes@serIli', upon:'@pOn', us:'@s', use:'iuz', vaults:'vOlts', very:'veri',
  wall:'wOl', walls:'wOlz', was:'w@z', way:'weI', we:'wi', 'web-work':'webw@rk', well:'wel', were:'w@r',
  what:'w@t', which:'wIS', white:'waIt', whither:'wIT@r', whose:'huz', will:'wIl', wine:'waIn', with:'wIT',
  without:'wITaut', yes:'ies', yet:'iet', you:'iu', your:'iOr',
}

// Place closures, vowels and releases in the word's exact UTF-16 span.
// Bridge the space between two words; leave air at a punctuation stop
// and return fully to rest before any narrative attribution.
function score(text:string, n:number) {
  const speaker = montresor.has(n) ? 'Montresor' : fortunato.has(n) ? 'Fortunato' : undefined
  const stops: Stop[] = []
  for (const quote of text.matchAll(/"([^"]*)"/g)) {
    if (!speaker) throw new Error(`Missing speaker in paragraph ${n}`)
    stops.push({at:quote.index, mouth:rest})
    const line = quote[1].toLowerCase()
    for(const word of line.matchAll(/[a-z]+(?:[-'][a-z]+)*/g)) {
      const sounds = diction[word[0]]
      if (!sounds) throw new Error(`Unscored dialogue in paragraph ${n}: ${word[0]}`)
      const start = quote.index+1+word.index, length=word[0].length
      const joined = line[word.index+length]===' '
      const width = length+(joined ? .57 : -.26)
      const units = Array.from(sounds,key=>poses[key])
      const scale = width / units.reduce((t,q)=>t+q[3],0)
      let time=start-.13
      for (const [j,[jaw,round,spread,span]] of units.entries()) {
        const duration=span*scale
        // The tongue can form a stop at the back while the lips
        // already prepare for the following vowel ("cough", "go").
        const next = units[j+1]
        const prepare = next && /[kgtd]/.test(sounds[j]) ? Math.max(0,next[1]-round)*.39 : 0
        const mouth:Mouth=[jaw,round+prepare,spread]
        if (jaw===0) {
          stops.push({at:time+.19*duration,mouth},{at:time+.77*duration,mouth})
        } else stops.push({at:time+.44*duration,mouth})
        time+=duration
      }
      if (!joined) stops.push({at:start+length+.13,mouth:rest})
    }
  }
  return {speaker,stops,length:text.length}
}

const track = paragraphs[0].map((line,i)=>score(line,i+1))
export function articulation(p:number, speaker:string): Mouth {
  const n=Math.floor(p), row=track[n-1]
  if (row?.speaker!==speaker) return rest
  const t=(p-n)*row.length
  const i=row.stops.findLastIndex(s=>s.at<=t)
  const a=row.stops[i], b=row.stops[i+1]
  if (!a || !b) return rest
  const u=ease(t,a.at,b.at)
  // Round the lips slightly ahead of opening the jaw on the next vowel.
  const lead=b.mouth[1]>.4 ? .49*u*(1-u) : 0
  return [mix(a.mouth[0],b.mouth[0],u), mix(a.mouth[1],b.mouth[1],u+lead),
    mix(a.mouth[2],b.mouth[2],u)]
}
