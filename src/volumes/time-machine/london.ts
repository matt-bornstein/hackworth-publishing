import { bookcase, chair, desk } from '../../furniture'
import { brass, bronze, ebony, gilt, ivory, lit, paint, rosewood, tone, walnut } from '../../furniture/finishes'
import { front, pi, radial, sequence, signs, type P, type Workshop } from '../../furniture/workshop'
import { cast, grille, mount as frame, standard } from '../../world/grounds/forge'
import { bench, luggage } from '../../world/grounds/sculpture'
import { pave } from '../../world/grounds/paving'
import { flowerBed, hedge, tree } from '../../world/garden'
import { dial, stand } from '../../world/interiors/heirlooms/bench'
import { moulding } from '../../world/interiors/studio'
import type { Stage } from '../../world/stage'
import { box, group, half, put, sign, surface } from '../../world/workshop'
import { amber, chalk, iron, key, leaf, mount, origin, pendant, piece } from './atelier'
import { arc, ease, hold, score } from './blocking'
import type { Visit } from './story'

const { cos,sin } = Math
const brick = paint('alabaster',0x8c4e39), smoke = paint('alabaster',0x614b42)
const york = paint('alabaster',0xcdbb9e), slate = paint('satin',0x383c45)
const pane = paint('glass',0x9cb3b7)

function terrace(m:Workshop,night:boolean,stucco:boolean) {
  const facing = stucco?york:brick
  m.block(smoke,[0,4.66,-3.56],[6.18,9.32,6.84])
  for(let i=0;i<41;i++) for(let j=0;j<12;j++){
    const x = (j-5.5+(i%2)*.5)*.501
    m.block(tone(facing,.894+.093*cos(i*72+j*9)),[x,i*.222+.11,-.081],
      [.496,.217,.156],.004)
  }
  for(const y of [.33,3.17,6.12,8.74,9.19]) {
    m.block(york,[0,y,0],[6.225,.172,.267],.016)
    m.block(chalk,[0,y+.066,.069],[6.25,.054,.296],.006)
  }
  for (const x of [-2,0,2]) for (let j=0;j<3;j++) {
    if (!j&&!x)continue
    const y = 1.78+2.838*j, h = j===2?1.39:1.773
    m.at([x,y,.018],origin,()=>{
      m.block(iron,origin,[1.265,h+.06,.034])
      m.block(night&&(x+j)%3?amber:slate,[0,0,.036],[1.204,h,.028])
      for (const k of signs) {
        m.block(york,[k*.674,0,.048],[.099,h+.09,.135],.01)
        m.block(chalk,[0,k*(h/2+.064),.074],[1.538,.112,.212],.013)
      }
      m.block(pane,[0,0,.079],[1.24,h,.021])
      for (let k=-2;k<=2;k++) m.block(ivory,[k*.295,0,.091],[.03,h,.049])
      for(let k=-2;k<=2;k++) m.block(ivory,[0,k*h*.246,.093],[1.23,k?.024:.069,.052])
      m.block(york,[0,.13+h/2,.094],[.243,.215,.207],.019)
    })
  }
  m.block(paint('lacquer',stucco?0x433123:0x203c37),[0,1.39,.056],[1.28,2.78,.11],.027)
  for(const k of signs){
    m.block(york,[k*.748,1.43,.103],[.19,2.86,.249],.023)
    for(let i=0;i<3;i++) moulding(m,walnut,[.303*k,.486+.85*i,.112],.351,.571,.057)
  }
  m.bead(brass,[.454,1.15,.18],.067,16,9)
  m.block(brass,[0,.84,.148],[.39,.081,.039],.009)
  m.block(chalk,[0,2.918,.248],[2.064,.16,.65],.029)
  m.block(slate,[0,9.36,-3.47],[6.28,.37,7.21],.056)
  for(const k of signs) {
    m.at([0,10.19,-3.47+k*1.72],[k*.446,0,0],()=>{
      m.block(slate,origin,[6.25,.154,3.94])
      for(let j=0;j<13;j++) m.block(iron,[0,.093,j*.301-1.81],[6.26,.054,.049])
    })
    m.block(facing,[2.534*k,10.78,-3.7],[.693,1.94,1.43])
    for(let j=-1;j<=1;j++) {
      m.turn(brick,[k*2.534,11.74,-3.7+j*.4],[[0,.158],[.424,.131],[.523,.181],[.608,.177],[.648,.119]],18)
    }
  }
  for(let i=-14;i<=14;i++) m.block(chalk,[i*.21,9.051,.143],[.117,.159,.213],.012)
}

function streets(s:Stage,z:number,span:number,richmond=false) {
  const row = (x:number,y:number,offset:number,reversed=false) =>frame(x,y,offset,reversed?pi:0)
  const places = sequence(span,i=>row((i-span/2)*6.25,0,z,true))
  const far = sequence(span,i=>row((i-span/2)*6.25,0,-z-(richmond?0:2)))
  for(const k of signs) for(let i=-3;i<=3;i++) {
    far.push(frame(k*(richmond?24:28),0,6.25*i,-k*half))
  }
  for (const side of [false,true]) {
    cast(s.fixed,'London · terraced houses',[...places,...far].filter((_,i)=>Boolean(i%3)===side),
      m=>terrace(m,s.late,side))
  }
  // Towers, a clock and layered chimney stacks stand above the roofs.
  const skyline = sequence(27,i=>frame(28*sin(i*2.3),i%4*.9-3,z+12+i%5))
  cast(s.fixed,'Stack of London chimneys',skyline,m=>{
    m.block(smoke,[0,5,0],[4,12,4])
    for(const k of signs) m.turn(brick,[k,11,0],[[0,.856],[.18,.874],[4.681,.51],[4.883,.56],[5.114,.53]],12)
  })
  piece(s,'Clock over the roofs',[-17,0,z+12],pi,m=>{
    m.block(brick,[0,8,0],[3.91,16,3.91])
    for(const y of [13.5,16,19.5])m.block(york,[0,y,0],[4.64,.36,4.64],.057)
    m.block(chalk,[0,17.65,0],[4.09,3.32,4.09])
    radial(4,a=>m.at(origin,[0,a,0],()=>dial(m,[0,17.78,2.056],1.313,7,49)))
    m.turn(slate,[0,19.52,0],[[0,3.17],[.21,3.09],[4.229,.378],[5.131,.098]],4)
  })
}

function wheel(m:Workshop,r:number) {
  m.hoop(iron,origin,r,.036,44,8)
  m.hoop(rosewood,origin,r-.031,.027,44,7)
  m.disc(brass,origin,.094,.171)
  radial(18,a=>m.rod(walnut,origin,[r*sin(a),0,r*cos(a)],.022,.014))
  for(const k of signs)m.disc(iron,[0,.093*k,0],.064,.045,6)
}

/** The brougham faces +X. Reins, horse, lamps and passengers all describe
 * the same journey; each wheel turns through distance / rolling radius. */
function carriage(s:Stage,v:Visit,x:number,z:number) {
  const r=score(s)
  const cab = mount(s.live,'The station cab',[x,0,z],0,m=>{
    const green = paint('lacquer',0x203b3a)
    m.block(iron,[0,.568,0],[2.523,.164,1.327],.051)
    m.block(green,[-.224,.715,0],[1.861,.27,1.299],.067,.161)
    m.block(ebony,[-.217,2.103,0],[2.156,.173,1.486],.061,.16)
    m.bead(iron,[-.213,2.178,0],[1.044,.125,.689],24,11)
    for (const k of signs) {
      m.block(green,[-.224,1.103,.608*k],[1.866,.629,.08],.013)
      m.block(rosewood,[-.211,1.408,k*.596],[1.71,.062,.07])
      m.block(rosewood,[-.211,2.003,k*.596],[1.71,.058,.07])
      m.block(leatherSeat,[-.211+k*.564,.981,0],[.481,.142,1.123],.032)
      m.block(leatherSeat,[-.211+k*.827,1.186,0],[.09,.682,1.123],.032)
      m.block(pane,[-.211,1.751,k*.639],[1.669,.583,.029])
      for(const j of signs) {
        m.block(green,[-.217+.93*j,1.65,.586*k],[.134,.88,.117],.016)
        m.rod(gilt,[-.21+j*.843,1.327,k*.639],[-.21+j*.843,2.061,k*.639],.014)
        m.rod(iron,[1.013*j,j<0?.544:.469,0],[1.013*j,j<0?.544:.469,k*.764],.042)
      }
      m.block(gilt,[-.225,1.261,.664*k],[1.73,.028,.035])
      m.block(green,[-.231,1.579,k*.679],[.059,.884,.066],.01)
      m.at([-.223,1.065,.66*k],[0,k<0?pi:0,0],()=>moulding(m,brass,origin,.652,.291,.015,true))
      m.rod(rosewood,[.81,.776,.51*k],[2.91,1.087,.392*k],.035)
      m.bead(lit,[.733,1.498,k*.588],[.065,.133,.072])
    }
    m.block(ebony,[.996,.94,0],[.561,.72,1.267],.048)
    m.block(leatherSeat,[1.062,1.338,0],[.548,.127,1.189],.036)
    m.block(iron,[1.534,.938,0],[.531,.078,1.283],.019)
  })
  r.block(cab,5.29,1.731,undefined,[.891,0,0])
  const wheels=signs.flatMap(k=>signs.map(j=>{
    const radius=j<0?.509:.435
    const rim=mount(cab,`Brougham wheel ${radius}`,[j*1.013,radius+.035,k*.779],0,m=>wheel(m,radius))
    rim.rotation.x=half
    return {radius,rim}
  }))
  const driver=r.cast('cabman',[1.077,0],half,'sit',{parent:cab,y:.957,hat:true})
  for(const k of signs)driver.hand(k<0?'right':'left',r.start,r.end,()=>[cab.position.x+1.507,1.636,z+k*.211])
  const bay=paint('satin',0x633a2b)
  const animal=mount(cab,'Bay horse in traces',[2.63,0,0],0,m=>{
    m.bead(bay, [0,1.174,0],[.812,.392,.337],34,14)
    for(const k of signs) {
      m.bead(bay,[k*.446,1.257,0],[.417,.415,.328],24,10)
      m.at([k*.329,1.148,0],[0,0,half],()=>m.hoop(ebony,origin,.402,.025,28))
    }
    for(let i=0;i<12;i++)m.tube(ebony,[[-.761,1.46,0],[-.925,1.257,.045*cos(i)],[-.976,.51,.109*sin(i)]],
      [.037,.018,.003],5,12)
  })
  const legs=signs.flatMap(k=>signs.map(j=>mount(animal,`Bay hoof ${k},${j}`,[k*.454,1.382,j*.131],0,m=>{
    const foot:P=[k*.027+j*.116,-1.291,j*.054]
    m.tube(bay,[origin,[k*.036,-.461,j*.053],[k*.077,-.834,j*.06],foot],[.168,.128,.059,.051],11,17)
    m.turn(ebony,foot,[[-.09,.081],[-.056,.078],[.041,.058]],18,1.18)
  })))
  const head=mount(animal,'Cab horse · bridle',[.521,1.307,0],0,m=>{
    m.tube(bay,[[0,0,0],[.21,.401,0],[.42,.777,0]],[.258,.233,.139],18,22)
    m.tube(bay,[[.381,.742,0],[.551,.699,0],[.76,.406,0]],[.134,.179,.119],17,15)
    m.bead(iron,[.755,.414,0],[.137,.098,.123],16,8)
    for(let i=0;i<9;i++) m.bead(ebony,[.069+.036*i,.228+.07*i,0],[.094,.125,.057])
    for(const k of signs) {
      m.bead(ebony,[.568,.731,.149*k],[.044,.039,.021],16,7)
      m.bead(ivory,[.581,.747,.167*k],.008)
      m.bead(bay,[.419,.899,.097*k],[.038,.126,.039],12,8)
      m.tube(ebony,[[.412,.834,k*.089],[.538,.686,.174*k],[.763,.444,.128*k]],.019,7,16)
      m.bead(gilt,[.763,.444,k*.133],.029)
      m.tube(ebony,[[.763,.444,k*.128],[-.436,.006,.417*k],[-1.643,.23,.22*k]],.009,6,21)
    }
  })
  r.posture(p=>{
    const journey=v.beat==='lever'?8.15*ease(p,19,19.191):0
    const lift=v.beat==='cab'?arc(p,18.738,18.971):v.beat==='linnaean'?arc(p,1.689,1.896):0
    cab.position.x=x+journey
    const step=journey*pi*1.17
    head.rotation.z=.137*lift+.06*sin(2*step)
    head.rotation.y=-.194*lift
    for(const {radius,rim} of wheels)rim.rotation.y=-journey/(radius+.035)
    legs.forEach((leg,i)=>{
      const direction=sin(step)*[1,-1,-1,1][i]
      leg.rotation.z=.276*direction
      leg.position.y=1.382+.159*Math.max(0,direction)
    })
  })
  r.block(cab,1.152,1,undefined,[3.58,0,0])
}
const leatherSeat=paint('damask',0x793931)

function pavement(s:Stage,z:number,span:number,width:number) {
  const bed = group(s.fixed,0,0,z,half)
  box(bed,surface('pavement'),width,.14,span,0,-.078,0)
  pave(bed,'flagstone',width,span,0)
}

export function richmond(s:Stage,v:Visit) {
  const late=s.late
  box(s.fixed,surface('turf'),55,.32,52,0,-.198,-2)
  box(s.fixed,surface('street'),55,.19,7,0,-.102,17.98)
  pavement(s,13.22,38,2.58)
  pavement(s,21.96,42,1.49)
  for(const k of signs) {
    const z=k<0?-13.97:10.59
    pavement(s,z,24,3.22)
    box(s.fixed,surface('drive'),5,.095,27,k*14.51,-.049,-1.66)
    for(const p of [-9.34,-3.02,3.31,9.41]) {
      if(k<0&&p===-9.34 || k>0&&p===9.41)continue
      flowerBed(s.live,p,z,3,1.01,0,k>0?'rose':'blue')
      s.block(p,z,3,1)
    }
    for (const d of [-13.6,-4.84,4.49,11.56]) tree(s.live,k*18.5,d,7.41)
    hedge(s.live,k*16.7,-1.7,25,.88,half)
    s.block(k*16.7,-1.7,1,25)
    for(const dz of [-14.09,12.71]) {
      standard(s.fixed,k*11.31,dz,late,false)
      s.block(k*11.31,dz,.48,.48)
    }
    // A gap between the twin runs of railings leads to the cab rank.
    for(let i=0;i<4;i++) {
      const x=k*(3.15+i*4.04)
      piece(s,'Front garden railings',[x,0,11.823],0,m=>{
        for(const y of [.129,.974])m.block(iron,[0,y,0],[4.06,.049,.057],.009)
        for(let i=0;i<5;i++) m.at([(i-2)*.808,.554,0],origin,()=>{
          grille(m,.767,.825)
          m.disc(iron,[.404,0,0],.019,1.108,12)
          m.bead(brass,[.404,.561,0],.032)
        })
      },4.04,.148)
    }
  }
  bench(s,-14.94,1.21,half)
  bench(s,15.42,3.12,-half)
  box(s.fixed,surface('drive'),36,.16,4.82,0,-.082,-17.974)
  streets(s,22.61,10,true)
  if(['cab','doubt','specimens','lever'].includes(v.beat))carriage(s,v,2.47,16.041)
}

function society(s:Stage,v:Visit) {
  box(s.fixed,surface('pavers'),54,.36,26,0,-.206,-6)
  box(s.fixed,surface('street'),54,.21,7,0,-.109,10.27)
  pavement(s,4.69,48,4.37)
  pavement(s,15.04,48,2.66)
  for(const k of signs) {
    standard(s.fixed,k*4.66,4.93,true,true)
    s.block(k*4.66,4.93,.47,.47)
    bench(s,k*9.92,2.14,0)
    hedge(s.live,k*15.647,-4.077,15.46,1.2,half)
    s.block(k*15.647,-4.077,1.08,15.46)
    tree(s.live,k*13,1.218,9.61)
    s.block(k*13,1.218,.96,.96)
    for(let j=0;j<4;j++) {
      const x=k*(2.09+3.33*j)
      piece(s,'Burlington House · portico',[x,0,-3.41],0,m=>{
        m.block(chalk,[0,.197,0],[1.37,.394,1.37],.048)
        m.turn(york,origin,[[.39,.607],[.477,.641],[.515,.617],[.612,.528],[.668,.553]],48)
        m.flutes(chalk,origin,20,[[.658,.485,0],[.718,.478,.041],[4.83,.39,.032],[4.929,.393,0]])
        for(const y of [.683,4.914,5.275])m.hoop(york,[0,y,0],y>4?.412:.481,.05,48,9)
        m.turn(chalk,origin,[[4.848,.391],[5.09,.496],[5.29,.537],[5.445,.612]],32)
        m.block(chalk,[0,5.47,0],[1.293,.17,1.293],.037)
        for(const side of signs)m.at([side*.461,5.22,.498],front,()=>{
          m.disc(york,origin,.183,.267)
          m.hoop(chalk,[0,.128,0],.141,.026)
          m.bead(chalk,[0,.141,0],.061)
        })
      },1.389)
    }
    box(s.fixed,surface('brick'),.571,6,12,k*13.527,3,-9.72)
    s.block(k*13.527,-9.72,.589,12)
    for (let j=0;j<4;j++) {
      const x = k*(3.044+j*2.631)
      put(s.fixed,bookcase(),x,0,-14.706)
      s.block(x,-14.706,1.47,.47)
      piece(s,'Molluscs and botanical preparations',[x,0,-9.712],0,m=>{
        stand(m,1.977,.992,.87,walnut)
        m.block(pane,[0,1.166,0],[1.926,.614,.913],.021)
        for(let i=0;i<7;i++)for(const b of signs){
          const p:P=[i*.25-.75,.873,.197*b]
          m.at(p,origin,()=>{
            m.disc(pane,[0,.213,0],.094,.418)
            m.disc(bronze,[0,.438,0],.098,.022)
            m.rod(leaf,origin,[.04,.321,.01],.006)
            for(let k=0;k<8;k++)m.bead(k%3?leaf:gilt,[.046*cos(k*3),.085+k*.033,.029*sin(k*3)],[.045,.022,.019])
            m.block(ivory,[0,.051,.091],[.171,.081,.006])
          })
        }
      },2.02,1.03)
    }
  }
  box(s.fixed,surface('brick'),27.61,6,.399,0,3,-15.22)
  s.block(0,-15.22,27.61,.399)
  box(s.fixed,surface('stone'),28.06,.75,12.94,0,5.928,-9.209)
  piece(s,'Pediment of the Society',[0,5.5,-3.42],0,m=>{
    m.block(york,[0,.534,0],[28.53,.969,1.678],.047)
    for(let k=-40;k<=40;k++) m.block(chalk,[k*.347,.933,.814],[.192,.296,.296],.014)
    for(const side of signs)m.at([side*7.064,2.573,0],[0,0,-side*.211],()=>{
      m.block(chalk,origin,[14.64,.345,2.149],.024)
    })
    for(let j=0;j<14;j++)m.block(york,[0,1.151+j*.208,0],[27.92-2*j,.212,1.641])
  })
  sign(s.fixed,'LINNÆAN  SOCIETY',6.07,.736,0,6.019,-2.556,'#e3d8be','#494231')
  put(s.fixed,desk(),-3.384,0,-6.421)
  s.block(-3.384,-6.421,1.73,.856)
  put(s.fixed,chair(),-3.38,0,-7.012)
  s.block(-3.38,-7.012,.51,.51)
  for (const x of [-6,6]) {
    pendant(s,[x,3.837,-9],5.58,'globe')
    s.lightAt(x,3.837,-9,0xffe7be,18,10)
  }
  carriage(s,v,-6.254,8.574)
  carriage(s,v,8.451,11.522)
  const r=score(s)
  const [doubt,filby,silence,model,meet,explain,blow,stumped]=r.script(
    [1,'The narrator studies the doctor at the Society steps.'],[1.189,'Weigh the candid Filby against the inventor.'],
    [1.595,'Walk together in an uneasy silence.'],[1.806,'The narrator shapes the model between his palms.'],
    [1.844,'Turn to the doctor for an explanation.'],[1.898,'The doctor describes a similar demonstration.'],
    [1.929,'Blow across a finger standing for the dead candle.'],[1.969,'Spread empty hands in defeat.'])
  r.cast('scholar',[3.61,-7.7],half).path([filby,'walk'],[silence,8.522,-7.7,'listen',[6,-9.712]])
  r.cast('clerk',[-12,4],half,'walk',{hat:true}).path([doubt,'walk'],[meet,.8,4,'idle',[0,0]])
  r.cast('passenger',[5,14.783],-half,'listen',{hat:true}).path([silence,'walk'],[stumped,-9,14.783,'listen',[-4,10]])
  const n=r.cast('narrator',[-.663,-.22],[.744,.051],'listen',{hat:true})
  const doctor=r.cast('doctor',[.744,.051],[-.663,-.22],'listen',{hat:true})
  n.path([doubt,'listen',1.413],[filby,'listen',-.164],[silence,'walk'],[model,-.42,1.077,'talk',1.707],[explain,'listen'])
  doctor.path([silence,'walk'],[model,.689,1.001,'listen',-1.537],[explain,'talk'],[blow,'reach'],[stumped,'yearn'])
  for(const k of signs)n.hand(k<0?'right':'left',model,explain,()=>n.at('chest',.167*k,.05,.368))
  doctor.hand('right',blow,stumped,()=>doctor.at('lips',-.031,-.037,.167),true)
  doctor.look(p=>[.185*arc(p,blow,stumped),.273*sin(112*p)*arc(p,stumped,2),0])
  r.follow(n,'The narrator and the doctor')
  s.view(-.41,3.512,-.064,-.256,1.342)
  standard(s.fixed,-2.432,1.052,true,true)
  s.block(-2.432,1.052,.463,.463)
  key(s,'Burlington House gas mantle',[-2.432,2.533,1.052],[0,.97,-.1])
  s.hideaway(10.879,-13.266,pi*.043)
}

function coach(m:Workshop) {
  const red = paint('lacquer',0x722e2b)
  m.block(iron,[0,.618,0],[8.06,.346,2.494],.067)
  m.block(rosewood,[0,.941,0],[8.094,.25,2.549],.042)
  for(const k of signs){
    m.block(red,[0,1.492,k*1.222],[8.164,.968,.137],.032)
    m.block(gilt,[0,1.091,k*1.294],[8.02,.038,.014])
    m.block(gilt,[0,1.921,k*1.294],[8.02,.038,.014])
    for(let j=0;j<8;j++){
      const x=j*1.012-3.542
      m.at([x,0,1.282*k],[0,k<0?pi:0,0],()=>{
        m.block(walnut,[-.448,2.341,0],[.142,1.87,.109],.023)
        m.block(pane,[0,2.553,0],[.897,1.082,.031])
        m.block(iron,[0,2.767,.02],[.91,.031,.044])
        moulding(m,brass,[0,1.516,.018],.703,.541,.021)
        m.bead(gilt,[-.33,1.843,.052],.047)
      })
    }
    m.block(leatherSeat,[0,1.478,.841*k],[7.685,.14,.529],.047)
    for(const i of signs) {
      m.block(red,[i*4.035,2.23,k*.914],[.143,2.37,.783],.018)
      m.at([i*2.76,.429,1.066*k],front,()=>wheel(m,.389))
    }
  }
  m.block(iron,[0,3.187,0],[8.362,.23,2.83],.066,.157)
  for(let i=0;i<3;i++) m.bead(lit,[(i-1)*2.583,3.019,0],[.108,.177,.104])
}

function railway(s:Stage,v:Visit) {
  const r=score(s)
  const [divide,worker,underground,rail,multiply,deep,day,close,away,rent,adapt]=r.script(
    [23,'Set the man in uniform opposite the man with a watch.'],
    [23.175,'The porter takes the passenger’s luggage.'],[23.413,'Motion towards the covered lines.'],
    [23.475,'The Metropolitan train glides in.'],[23.611,'Passengers converge on the platform.'],
    [23.782,'The porter bends under his load and walks beneath the ironwork.'],
    [24,'The first-class passenger turns towards daylight.'],[24.153,'Direct the porter back from the private way.'],
    [24.476,'The two parties separate.'],[24.655,'The clerk takes payment beneath the booking grille.'],
    [24.792,'The train draws away; the worker returns to his station.'])
  s.shelter=true
  box(s.fixed,surface('street'),56,.672,8,0,-1.289,-9.064)
  box(s.fixed,surface('pavers'),56,.947,22,0,-.481,-5.146+11)
  box(s.fixed,surface('brick'),56,7.362,.74,0,2.799,-13)
  s.block(0,-9.322,56,8.584)
  const sleepers = sequence(74,i=>frame(i*.69-25.21,-.872,-8.674))
  cast(s.fixed,'Bolted sleepers',sleepers,m=>{
    m.block(walnut,origin,[.223,.133,3.06],.016)
    for(const k of signs) for(const j of signs) m.disc(iron,[0,.083,k*.861+j*.133],.047,.049,6)
  })
  for (const k of signs) box(s.fixed,surface('metal'),56,.148,.144,0,-.748,-8.674+k*.861)
  const train=group(s.live,0,-.684,-8.674)
  for (let i=-6;i<=6;i++) mount(train,'Metropolitan carriage',[i*8.671,0,0],0,coach)
  train.name='The Metropolitan Railway'
  r.frame(p=>{train.position.x=-41+41*ease(p,rail,deep)+46*ease(p,adapt,25)})
  pavement(s,-2.31,48,5.332)
  box(s.fixed,0xb49f72,44,.012,.13,0,.004,-4.927)
  const arches=sequence(9,i=>frame((i-4)*5.349,0,-2.725))
  cast(s.fixed,'Arched iron roof',arches,m=>{
    for(const k of signs){
      m.turn(iron,[0,0,k*7.718],[[0,.346],[.29,.361],[.402,.263],[.76,.161],[4.532,.161],[4.917,.339]],24)
      m.flutes(bronze,[0,0,k*7.718],14,[[.69,.194,0],[.756,.194,.014],[4.354,.164,.014],[4.672,.205,0]])
      for(let i=0;i<6;i++)m.rod(iron,[0,4.881,0],[0,7.91-i*.602,k*i*1.553],.044)
    }
    m.rod(iron,[0,4.895,-7.96],[0,4.895,7.96],.133,.133,12)
    for(const x of [-.124,.124])m.tube(iron,sequence(61,i=>{
      const a=(i-30)*pi/60
      return [x,4.87+3.15*cos(a),7.763*sin(a)]
    }),.081,10)
    for(let j=0;j<24;j++){
      const a=(j-11.5)*pi/24
      const z=7.792*sin(a), y=4.883+3.186*cos(a)
      m.rod(iron,[-2.681,y,z],[2.681,y,z],.041)
      if(j%4) m.at([0,y,z],[Math.atan(.414*Math.tan(a)),0,0],()=>{
        m.block(pane,origin,[5.34,.044,.406+.594*cos(a)])
      })
    }
  })
  for(const a of arches)s.block(a.elements[12],4.993,.73,.73)
  for(const k of signs) {
    for(let i=0;i<3;i++) bench(s,k*(3.34+6*i),3.469,pi)
    luggage(s,k*11.425,2.018,-.079)
    const x=k*11.859
    box(s.fixed,surface('brick'),8.23,4.49,1.081,x,2.244,10.61)
    s.block(x,10.61,8.41,1.25)
    for(const j of signs){
      piece(s,'Booking office',[x+j*1.932,0,9.725],pi,m=>{
        stand(m,2.769,.739,1.148)
        m.block(pane,[0,2.06,.064],[2.717,1.89,.046])
        for(let p=-12;p<=12;p++) m.rod(brass,[.109*p,1.16,.092],[p*.109,2.93,.092],.013)
        moulding(m,rosewood,[0,2.049,.087],2.64,1.875,.073)
      },2.819,.809)
    }
    sign(s.fixed,'BOOKING  OFFICE',4,.579,x,3.56,9.957).rotation.y=pi
    sign(s.fixed,'METROPOLITAN   RAILWAY',6,.677,x,3.792,-12.591)
    r.cast('passenger',[x,1.08],-k*half,'listen',{hat:true,variant:k<0?0:1})
      .path([multiply,'walk'],[day,k*4.202,1.08,'walk'],[close,k*4.144,-3.847,'listen',[0,-8]])
    r.cast('porter',[x,-2.459],-k*half,'listen',{hat:true,variant:k<0?1:2})
      .path([underground,'walk'],[deep,x*.438,-2.459,'idle',[x,-8]],[away,'walk'],[adapt,x,-2.459,'listen',pi])
  }
  r.cast('clerk',[-9,7.212],half,'listen',{hat:true})
    .path([divide,'walk'],[day,7.163,7.212,'walk'],[rent,9.969,8.916,'reach',0],[adapt,'listen'])
  const porter=r.cast('porter',[-.698,-.69],[.69,-.958],'listen',{hat:true})
  const patron=r.cast('scholar',[.69,-.958],[-.698,-.69],'listen',{prop:'watch',hat:true})
  const casework=mount(s.live,'A passenger’s bag',[.084,.33,-.819],0,m=>{
    m.block(leatherSeat,[0,-.229,0],[.43,.289,.206],.031)
    m.tube(ebony,[[-.116,-.1,0],[-.077,.012,0],[.077,.012,0],[.116,-.1,0]],.014)
    for(const k of signs)m.block(brass,[k*.166,-.176,.099],[.041,.036,.014])
  })
  porter.path([worker,-.33,-.691,'kneel',1.837],[23.32,'pull'],[underground,'talk',1.62],[deep,'walk'],
    [day,-.39,-2.171,'listen',1.37],[close,'listen'],[away,'walk'],[rent,-3.391,-3.274,'kneel',1.371],
    [adapt,'walk'],[24.983,-.719,-.77,'listen',pi])
  patron.path([divide,'idle',-1.37],[worker,'talk'],[rail,'listen',pi],[day,'walk'],
    [close,.529,-1.781,'argue',-1.739],[away,'walk'],[rent,2.014,2.17,'listen',.518],[adapt,'walk'],[24.978,6.976,2.619,'idle',half])
  patron.hand('right',divide,worker,()=>patron.at('chest',-.179,.137,.291))
  porter.hand('right',worker,rent,p=>porter.at('waist',-.352,.031-.19*hold(p,23.32,deep,away,rent),.175))
  r.frame(p=>{
    if(p<worker)casework.position.set(.084,.373,-.819)
    else if(p<rent)casework.position.set(...porter.at())
    else casework.position.set(-3.073,.373,-3.132)
  })
  s.follow(v.line,'The underground worker',porter.root)
  s.follow(v.turn!,'A first-class passenger',patron.root)
  s.view(.314,3.112,0,-1,1.276)
  for (const x of [-11.27,-.863,11.27]) {
    pendant(s,[x,3.556,.071],4.93,'globe')
    box(s.fixed,surface('metal'),.141,.102,6.39,x,4.88,.204)
    if(Math.abs(x)<1)key(s,'Railway globe',[x,3.556,.071],[0,1,-.611])
    else s.lightAt(x,3.556,.071,0xffd489,18,10)
  }
  s.hideaway(-17.428,9.762,half)
}
export function london(s:Stage,v:Visit) {
  s.bounds=[-22,22,-14.773,15.713]
  streets(s,17.421,10)
  if(v.venue==='society')society(s,v)
  else railway(s,v)
}
