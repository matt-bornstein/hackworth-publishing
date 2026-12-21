import type { Blocking } from '../../cast'
import { chair, desk } from '../../furniture'
import { brass, bronze, ebony, gilt, ivory, paint, rosewood, silver, walnut } from '../../furniture/finishes'
import { radial, signs, type Workshop } from '../../furniture/workshop'
import type { Point, Stage } from '../../world/stage'
import { group, half } from '../../world/workshop'
import type { Log, Mark } from './log'
import { direct } from './score'
import { stool } from './gallery'
import type { Motif, Player, Visit } from './story'
import { book, fixture, form, green, ink, oak, pane, ring, stud, trunk, wheel, zero } from './yard'
import { diving, performer, roster, type Held } from './wardrobe'

type View = [number,number,number,number,number]
const {cos,sin}=Math
const toward=([x,z]:Point,[u,v]:Point)=>Math.atan2(u-x,v-z)
function mark(x:number,z:number,face:number|Point,seat=false):Mark {
  return { at:[x,z], yaw:typeof face==='number'?face:toward([x,z],face),seat }
}

export function plate(m: Workshop, x: number, z: number, n: number) {
  const food=paint('lacquer',[0xba5d32,0xdac16e,0x689759,0xeab0a2][n%4])
  m.at([x,0,z],zero,()=>{
    m.turn(ivory,zero,[[0,.082],[.004,.091],[.019,.139],[.021,.141],[.025,.137],[.01,.091]],39)
    m.hoop(gilt,[0,.023,0],.132,.0023,38)
    m.hoop(green,[0,.017,0],.108,.0017,38)
    radial(7,a=>m.bead(food,[.059*sin(a),.021,.058*cos(a)],[.031,.019,.029],17,9))
    m.bead(ivory,[0,.024,0],[.047,.031,.032],17,9)
    m.rod(silver,[-.172,.007,.106],[-.172,.006,-.058],.009,.004)
    m.bead(silver,[-.172,.007,-.084],[.018,.006,.036],19,8)
    for(let i=0;i<4;i++) m.rod(silver,[.164+i*.005,.008,-.062],[.164+i*.005,.011,-.1],.0013)
    m.rod(silver,[.172,.006,.097],[.172,.008,-.061],.011,.007)
    m.turn(pane,[.147,0,-.165],[[0,.035],[.006,.039],[.012,.006],[.069,.006],[.082,.037],
      [.14,.048],[.152,.039],[.151,.036],[.093,.032],[.082,0]],27)
    m.hoop(gilt,[.147,.151,-.165],.039,.0013)
  })
}

export function writingSet(m: Workshop) {
  book(m,green,true)
  m.at([.39,0,-.06],[0,.16,0],()=>book(m,rosewood))
  for(let i=0;i<3;i++){
    m.at([-.314,.002+i*.003,.011],[0,.073*i,0],()=>{
      m.block(ivory,zero,[.21,.001,.28])
      for(let j=0;j<15;j++) m.block(ink,[0,.0006,-.11+j*.013],[.113+.029*cos(13*j),.0006,.001])
    })
  }
  m.turn(bronze,[-.486,0,-.141],[[0,.061],[.021,.066],[.063,.058],[.091,.031],[.1,.034]],29)
  m.tube(ivory,[[-.486,.087,-.141],[-.536,.254,-.141],[-.661,.379,-.138]],.003,8,12)
  for(const k of signs) for(let i=0;i<25;i++) {
    const y=.186+i*.0071,x=-.513-.128*(i/25)**1.43
    m.rod(k>0?ivory:oak,[x,y,-.14],[x-.032+.018*k,y+.023+.021*k,-.138],.004,.0007)
  }
}

function supper(s: Stage,v: Visit) {
  const mess=v.venue==='cell'
  fixture(s,form(mess?'A bell-metal service':'China at the captain’s table',m=>{
    m.block(mess?walnut:rosewood,[0,.727,0],[1.16,.079,1.268],.022,.115)
    for(const k of signs) for(const j of signs) {
      const pos:[number,number,number]=[k*.48,0,j*.524]
      m.turn(walnut,pos,[[0,.055],[.048,.057],[.14,.032],[.49,.049],[.545,.064],[.62,.052],[.704,.07]],27)
      for(const h of [.052,.537]) m.hoop(brass,[pos[0],h,pos[2]],.056,.004)
    }
    m.block(paint('damask',mess?0x9a7848:0xfbf0d4),[0,.769,0],[1.086,.007,1.217],.003,.059)
    for(const k of signs) m.at([k*.357,.773,.049],[0,k*half,0],()=>plate(m,0,0,k+1))
    if(mess) plate(m,0,-.395,1)
    m.turn(silver,[0,.775,.282],[[0,.087],[.012,.092],[.083,.071],[.14,.042],[.181,.044],[.222,.039]],28)
    ring(m,brass,[.073,.894,.283],.043,.006)
    m.hoop(gilt,[0,.999,.282],.039,.003)
    for(let i=-2;i<=2;i++) m.bead(oak,[i*.064,.798,.467],[.038,.036,.057],16,8)
  }),0,0,-.463,0,1.16,1.27)
}

/** The sailor and the survivor sit propped at the end of a narrow cot.
 * Leave the long sides open for the people attending them. */
function cot(s:Stage,x:number,z:number) {
  const quilt=paint('damask',0x315960)
  fixture(s,form('Bolster and turned-back quilt',m=>{
    m.block(walnut,[0,.302,-.64],[.794,.073,1.976],.014)
    for(const k of signs)for(const j of signs) {
      const p:[number,number,number]=[.364*k,0,-.642+.94*j]
      m.turn(bronze,p,[[0,.036],[.079,.039],[.121,.023],[.316,.031],[j<0?.904:.396,.025]])
      m.bead(brass,[p[0],j<0?.904:.396,p[2]],.039,16,8)
    }
    m.block(ivory,[0,.39,-.641],[.722,.127,1.896],.042,.083)
    m.bead(ivory,[0,.572,-.385],[.317,.184,.149],37,17)
    m.block(quilt,[0,.476,-1.059],[.766,.052,1.129],.016,.041)
    for(let j=-2;j<=2;j++)m.rod(quilt,[-.366,.53,-.671+j*.036],[.368,.53,-.671+j*.036],.032)
    m.rod(brass,[-.373,.805,-1.58],[.373,.805,-1.58],.024)
    for(let j=0;j<8;j++)m.rod(bronze,[j*.081-.288,.304,-1.58],[j*.081-.288,.806,-1.58],.011)
  }),x,0,z)
  s.block(x,z,.799,.702)
  s.block(x,z-1.001,.799,1.318)
}

/** A two-manual organ. The upper bank overhangs the lower by .073 m,
 * leaving the fronts of the natural keys in reach of the piano pose. */
function organ(s: Stage) {
  const g=fixture(s,form('The organ in the saloon',m=>{
    m.block(rosewood,[0,.676,-.324],[2.09,1.35,.62],.021)
    for(const k of signs) {
      m.block(walnut,[k*.965,1.41,-.345],[.144,2.81,.637],.027)
      m.block(brass,[k*.965,2.765,-.346],[.17,.042,.661],.011)
      for(let j=0;j<7;j++) stud(m,ivory,[k*.822,1.177-j*.053,.055],.022)
      for(let j=0;j<10;j++){
        const x=k*(.049+j*.087),h=1.203+.342*cos(j*.687)
        m.turn(silver,[x,1.264,-.281],[[0,.016],[.213,.04],[h,.04]],24)
        m.block(ebony,[x,1.521,-.242],[.049,.031,.006])
        m.hoop(gilt,[x,1.447,-.281],.044,.006)
      }
    }
    for(let j=0;j<2;j++) for(let i=0;i<36;i++){
      const x=(i-17.5)*.038
      m.block(ivory,[x,.78+j*.073,.141-j*.073],[.037,.025,.169],.003)
      if(j&&![2,6].includes(i%7)) m.block(ebony,[x+.019,.876,.031],[.021,.031,.107],.004)
    }
    m.block(walnut,[0,.744,.092],[1.664,.057,.341],.011)
    for(let i=-9;i<=9;i++) m.block(oak,[i*.043,.044,.149],[.037,.064,.352],.005)
  }),-1.33,0,-.581,half)
  // The origin is the key slip, not the centre of the pipe case.
  s.block(-1.524,-.581,.946,2.09)
  g.name='The organ in the saloon'
  for(let i=0;i<36;i++)if(![2,6].includes(i%7)) {
    const key=group(s.live,-1.226,.803,-.581-(i-17)*.038,half)
    key.name=`Ebony ${i}`
    key.add(form('Lower accidental',m=>m.block(ebony,zero,[.021,.031,.107],.004)))
  }
  s.music=true
}

function blocking(s: Stage,v: Visit) {
  const {motif,beat}=v
  const solo=v.players.length===1
  const close=beat==='confide'||beat==='greet'
  const spread=close?.548:.72
  const centre: Point=[0,-.46]
  const a:Point=solo?[.06,-.68]:[-spread,-.47]
  const b:Point=[spread,-.831]
  const marks: Mark[]=[mark(...a,solo?.89:b),mark(...b,a),mark(0,-1.76,centre),
    mark(1.72,.28,a),mark(-1.836,.302,b)]
  let view: View=[.426,solo?2.18:2.96,a[0]*.312,-.581,1.33]
  const seat=(x:number,z:number,yaw:number)=>mark(x,z,yaw,true)
  switch(beat) {
    case 'swim':
      marks[0]=mark(-.49,-1.28,1.18)
      marks[1]=mark(.393,-1.22,-1.25)
      view=[-.17,1.692,0,-1.25,.171]
      break
    case 'pace':
    case 'tour':
    case 'trek': {
      const out=beat==='trek'
      const positions=[[-.64,-1.41],[.55,-1.73],[1.66,-1.09],[-1.7,-.82]]
      if(out) {
        positions.forEach(([x,z],i)=>marks[i]=mark(x,z,0))
        view=[.26,4.62,0,-.24,1.31]
      } else {
        marks[0]=mark(-.732,-1.394,[.63,.22])
        marks[1]=mark(.73,-.42,[-.732,.02])
        marks[2]=mark(1.716,-.834,[-.732,.02])
        view=[1.059,2.851,-.402,-.394,1.286]
      }
      break
    }
    case 'read':
    case 'study':
    case 'write': {
      marks[0]=seat(-.991,-.62,half)
      marks[1]=mark(.954,-.57,[-1,-.62])
      fixture(s,desk(),-.247,0,-.62,-half,1.71,.83)
      fixture(s,form('Journal, quill and blotter',writingSet),-.303,.786,-.62,-half)
      view=[-1.161,2.752,-.47,-.62,1.09]
      break
    }
    case 'lesson':
      marks[0]=mark(.04,-1.41,.15)
      marks[1]=seat(1.11,.04,-2.209)
      marks[2]=seat(-1.15,.044,2.29)
      break
    case 'steer': {
      const g=group(s.live,-.56,1.021,-.581,half)
      g.name='The pilot’s wheel axle'
      g.add(form('Wheel of the pilot’s cage',m=>wheel(m,.244)))
      fixture(s,form('Steering pedestal',m=>{
        m.turn(bronze,zero,[[0,.224],[.077,.226],[.102,.13],[.896,.091],[1.017,.12]],27)
        m.rod(brass,[0,1.021,0],[.23,1.021,0],.035)
      }),-.77,0,-.581,0,.41,.86)
      marks[0]=seat(-.058,-.581,-half)
      marks[1]=mark(1.15,-.703,[-.54,-.46])
      marks[2]=mark(.07,-1.811,[-.56,-.581])
      break
    }
    case 'play':
      organ(s)
      marks[v.players.indexOf('Nemo')]=seat(-.733,-.583,-half)
      marks[v.players.indexOf('Aronnax')]=mark(motif==='enough'?1.852:.632,-.278,[-.754,-.583])
      view=[1.481,2.791,-.584,-.603,1.18]
      break
    case 'row':
    case 'meal':
    case 'seated':
      marks[0]=seat(-.964,-.448,half)
      marks[1]=seat(.96,-.481,-half)
      marks[2]=seat(.052,-1.549,0)
      marks[3]=beat==='row'?seat(-1.92,-.878,half):mark(-1.826,-1.263,centre)
      view=[.279,2.764,-.174,-.611,1.037]
      if(motif==='hunger') {
        marks[0]=seat(-1.676,-.116,half)
        marks[1]=seat(.049,2.391,half)
        marks[2]=seat(.049,-2.391,half)
        view=[2.712,.121,-.73,-.138,1.149]
      }
      if(beat==='meal') supper(s,v)
      if(motif==='drawing') {
        fixture(s,form('Design laid before Aronnax',m=>{
          m.block(rosewood,[0,.479,0],[1.014,.06,.724],.012)
          for(const k of signs) for(const j of signs) m.disc(brass,[k*.428,.226,j*.277],.035,.446)
          m.block(ivory,[0,.522,0],[.864,.021,.58])
          m.bead(ink,[0,.534,0],[.334,.012,.044])
          for(let i=0;i<17;i++) m.block(ink,[.354-i*.041,.534,-.096],[.003,.002,.037])
          for(const k of signs) m.rod(ivory,[k*.42,.534,-.29],[k*.42,.534,.29],.037)
        }),0,0,-.51,0,1.02,.73)
      }
      break
    case 'tend': {
      const patient=motif==='patient'?2:1
      marks[patient]=seat(0,-1.02,motif==='patient'||motif==='loffoden'?0:.285)
      marks[0]=mark(-.792,-.536,[0,-1.02])
      marks[patient===1?2:1]=mark(.776,-.434,[0,-1.02])
      view=[.087,2.654,0,-.718,1.11]
      break
    }
    case 'pack':
    case 'trade':
      marks[0]=mark(-.91,-.38,[0,-.62])
      marks[1]=mark(.92,-.438,[0,-.62])
      if(motif==='ingots') {
        const strongbox=group(s.live,0,0,-.626)
        strongbox.name='The Greek chest'
        strongbox.add(form('Cabin baggage ingots',m=>trunk(m)))
      } else fixture(s,form(`Cabin baggage ${motif}`,m=>trunk(m,motif==='sago')),0,0,-.626,0,.88,.65)
      break
    case 'sextant':
    case 'sight':
    case 'watch':
    case 'expose':
    case 'prayer':
    case 'grief':
    case 'vigil': {
      const watch=beat==='watch'||beat==='sight'
      const target: Point=[(watch?4:2),-3.31]
      marks[0]=mark(-.721,-.549,target)
      marks[1]=mark(.628,-1.122,a)
      marks[2]=mark(1.606,.221,target)
      marks[3]=mark(-1.771,.452,a)
      if (beat==='prayer'||beat==='grief') for(const m of marks) m.yaw=toward(m.at,[0,-3.47])
      if (motif==='pesca') marks[2]=mark(.16,-4.294,0)
      if (motif==='answer') marks[0].yaw=1.508
      view=[beat==='grief'?1.22:1.824,2.83,0,-.69,beat==='prayer'?1.15:1.43]
      break
    }
    case 'inspect':
    case 'cook':
    case 'hide':
    case 'cut':
    case 'rest':
    case 'haul':
    case 'salvage':
      marks[0]=mark(-.618,-.764,[.27,-1.187])
      marks[1]=mark(.704,-.729,[-.32,-1.328])
      marks[2]=mark(1.559,.473,[-.07,-1.067])
      marks[3]=mark(-1.821,.021,[0,-1.39])
      marks[4]=mark(-1.31,-1.678,[0,-1.34])
      view=[-.23,2.771,-.217,-.813,1.019]
      break
  }
  s.view(...view)
  return marks
}

const props: Partial<Record<Motif,Held>> = {
  papers:'paper',unicorn:'notebook',campaign:'paper',hobson:'paper',resolve:'paper',
  bounty:'scope',mizzen:'scope',pressure:'notebook',log:'notebook',canadian:'cup',salute:'scope',
  tin:'roll',invitation:'paper',christmas:'notebook',plumes:'scope',pouch:'scarf',left:'shell',
  canoes:'shell',awake:'notebook',sponges:'shell',
  gift:'pearl',muscat:'scope',historians:'notebook',ring:'shell',suez:'scope',proteus:'notebook',
  express:'scope',whale:'scope',south:'scope',sealed:'notebook',flagless:'scope',
  decision:'paper',notes:'roll',answer:'notebook',ray:'scarf',portrait:'scarf',
  delay:'watch',chime:'watch',conch:'shell',ingots:'seal',clock:'watch',country:'notebook',
  bargain:'watch',cargo:'watch',hawaii:'scope',europe:'scope',bankers:'notebook',mocha:'scope',
}

const arrivals:Partial<Record<Motif,Player[]>>={
  stranger:['Steward'],kettle:['Conseil','Land'],current:['Land','Conseil'],
  journal:['Conseil','Land'],crespo:['Steward'],air:['Land','Conseil'],
  boots:['Land'],passage:['Mate'],summons:['Land'],
  christmas:['Land'],coralSea:['Nemo'],leave:['Nemo','Mate'],left:['Land'],
  awake:['Steward'],anotherWalk:['Land','Conseil'],argonauts:['Conseil'],milk:['Land'],
  pursuit:['Nemo'],westward:['Land'],
  morses:['Nemo'],clearing:['Conseil','Land'],cutters:['Nemo','Aronnax','Conseil'],lastWatch:['Nemo','Aronnax'],
  inkCloud:['Mate'],mourning:['Conseil','Land'],cable:['Conseil'],circles:['Land'],thirdHour:['Mate'],
  whisper:['Conseil'],land:['Land'],
}

export function play(r:Log) {
  const {s,v}=r
  const marks=blocking(s,v)
  const cast:Player[]=[...v.players,...(arrivals[v.motif]??[])]
  cast.forEach((who,i)=>{
    const m=marks[i]??mark(2.417,.628,[0,-2])
    if(m.seat&&(v.motif==='patient'||v.motif==='loffoden')) cot(s,...m.at)
    else if(m.seat&&v.motif!=='escape') {
      const seat=v.venue==='cell'||v.beat==='row'||v.beat==='play'||v.beat==='steer'?stool():chair()
      fixture(s,seat,m.at[0],0,m.at[1],m.yaw,.49,.49)
    }
    const suit=diving(v)&&who!=='Diver'&&!(v.motif==='boots'&&who==='Land')
    let prop: Held|undefined=i===0?props[v.motif]:undefined
    if(v.beat==='meal'&&i<3&&v.players.includes(who)) prop='cup'
    if(v.motif==='salute')prop=who==='Mate'?'scope':undefined
    if(v.motif==='glass')prop='scope'
    if(v.motif==='polish'&&who==='Hercules')prop='scarf'
    if(v.motif==='boxes'&&who==='Conseil')prop='notebook'
    if((v.motif==='poulp'||v.motif==='stopped')&&who==='Aronnax')prop='pen'
    if(v.motif==='doctor'&&who==='Aronnax')prop='notebook'
    if(v.motif==='journal'&&who==='Aronnax')prop='pen'
    if(v.beat==='sextant'&&!i) prop='sextant'
    if(v.beat==='read'&&!i) prop='open'
    if(v.beat==='write'&&!i) prop='pen'
    if(v.motif==='pole')prop=who==='Nemo'?'scope':'watch'
    if(v.motif==='equinox'&&who==='Aronnax')prop='watch'
    if(v.motif==='reserve'&&i===1) prop='bottle'
    if(v.motif==='nets'&&who==='Nemo') prop='sextant'
    if(v.beat==='cut'||v.motif==='lamps') prop='lamp'
    if(v.motif==='blackFlag'&&who==='Land') prop='scarf'
    const motion:Blocking={steps:0,stroke:0,snap:true}
    const person=performer(s,v,roster[who],m.at,m.yaw,()=>r.state(who).pose,
      {delay:i*.73,suit,prop,blocking:motion})
    r.enroll(who,person,m,motion)
  })
  direct(r)
  function guide(line:number,who:typeof v.focus) {
    s.follow(line,r.pivot(who).name,r.pivot(who))
    const direction=s.directions.at(-1)!
    r.frame(()=>{
      const id=r.pivot(who).visible?who:cast.find(player=>r.pivot(player).visible)
      if(!id){
        if(r.emptyMark)Object.assign(direction,r.emptyMark)
        return
      }
      direction.anchor=r.part(id,'head')
      direction.y=.31
      direction.label=r.pivot(id).name
    })
  }
  guide(v.line,v.players[0])
  if(v.turn)guide(v.turn,v.focus)
}
