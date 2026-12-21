import { brass, bronze, silver, walnut } from '../../furniture/finishes'
import { screw } from '../../furniture/ornament'
import { sequence, signs, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../../world/stage'
import { ball, box, glass, group, half, PI, put, sign, surface } from '../../world/workshop'
import { clam, ray, reefFish } from './life'
import { action, ease } from './log'
import { beacon, openWater } from './seascape'
import { capstan, fanlight, hatch, launch, nautilus, rig, shell, standard } from './ships'
import type { Visit } from './story'
import { extra } from './wardrobe'
import { barrel, coil, copper, fixture, form, globe, Impressions, ink, iron, keyLight, oak, rail, rope, steel, trunk, wheel, zero } from './yard'

const {sin,cos}=Math
function planks(m:Workshop) {
  for(let j=-19;j<20;j++) {
    const z=j*.2
    m.block(j%3?oak:walnut,[0,-.046,z],[2.996,.092,.197],.004)
    for(const k of signs) for(const w of signs) {
      screw(m,[1.428*k,0,z+.057*w],.009,iron)
    }
  }
}

function plates(m: Workshop) {
  for(let j=-2;j<=2;j++) {
    const z=j*1.56
    m.block(j%2?iron:steel,[0,-.041,z],[2.993,.082,1.553],.011)
    for(const k of signs) {
      for(let i=0;i<19;i++)m.bead(j?iron:bronze,[i*.159-1.431,.002,z+.727*k],[.017,.012,.017],10,5)
      for(let i=-4;i<=4;i++)m.bead(iron,[1.431*k,.002,z+.149*i],[.017,.012,.017],10,5)
    }
  }
}

function deck(s:Stage,ox:number,oz:number,bays:number,wood:boolean,part:'full'|'port'|'starboard'='full',strike=false) {
  const base=wood?surface('pier'):surface('metal',0x748285)
  box(s.fixed,base,bays*3,.267,7.81,ox,-.224,oz)
  const draws=new Impressions()
  const guards=strike?new Impressions():draws
  const course=form(wood?'Teak battens':'Riveted metal courses',wood?planks:plates)
  const railings=rail(wood)
  for(let j=0;j<bays;j++) {
    const x=ox+3*(j-(bays-1)/2)
    draws.add(course,x,0,oz)
    for(const k of signs) {
      if(k<0?part==='starboard':part==='port') continue
      for(const i of signs) guards.add(railings,x+.75*i,0,oz+3.82*k)
    }
  }
  draws.mount(s.fixed)
  if(strike) {
    const stanchions=group(s.live)
    stanchions.name='Retracting balustrade'
    guards.mount(stanchions)
    action(s,p=>stanchions.position.y=-1.17*ease(p,46.538,46.657))
  }
}

function freight(s: Stage,x:number,z:number) {
  for(const k of signs) {
    const h=x+k*.842
    fixture(s,form('Manifest and packing case',m=>trunk(m,true)),h,0,z,.051*k,.873,.648)
    fixture(s,form('Wooden cask',barrel),h+.14,0,z-.846,0,.73,.73)
  }
  fixture(s,form('Rope on a sea chest',m=>{
    trunk(m)
    m.at([0,.511,0],zero,()=>coil(m,.221))
  }),x,0,z,0,.879,.649)
}

function docks(s:Stage,v:Visit,y:number,dry:boolean) {
  const b=dry?6.069:7.469
  if(dry) {
    s.bounds=[-22.72,22.72,-5.74,17.72]
    box(s.fixed,surface('pavers'),46,.45,24,0,-.225,6)
    const g=group(s.fixed,0,5.38,-12.106)
    g.add(form('Scotia on blocks',m=>shell(m,27.04,6.39,5.26,16,ink)))
    for(const k of signs)put(g,rig(false),12*k,0,0)
    box(g,surface('metal'),33,1.631,6.448,0,.815,0)
    sign(g,'SCOTIA',4.441,.737,0,.824,3.249)
    for(let i=-4;i<=4;i++) box(s.fixed,surface('weathered'),.629,1.29,10.314,i*3.28,.116,-11.24)
    for(const k of signs) {
      put(s.fixed,capstan(),k*4.767,0,-3.54)
      s.block(k*4.767,-3.54,1.207,1.207)
      extra(s,v,'porter',k*3.21,-3.156,[0,-7.43],'reach')
    }
  } else {
    s.bounds[3]=17.76
    box(s.fixed,surface('pier'),39,.661,14.236,0,-.339,10.911)
    for(let i=-6;i<=6;i++){
      box(s.fixed,surface('weathered'),.151,.174,14,i*3,-.123,10.91)
      if(Math.abs(i)!==2) for(const k of signs) fixture(s,rail(true),i*3+k*.75,0,3.812,0,1.5,.24)
    }
    // Two boarding planks bridge the gunwale and the street.
    for(const k of signs) {
      const x=k*6
      box(s.fixed,surface('pier'),2.319,.113,2.211,x,-.023,4.143)
      for(const d of signs) s.block(x+d*1.218,4.131,.116,2.17)
    }
  }
  for(let i=-3;i<=3;i++) {
    const x=i*5.5
    freight(s,x,b+7.727)
    const g=fixture(s,form('Quayside shed',m=>{
      m.block(walnut,[0,1.544,0],[4.992,3.12,2.312])
      for(let j=-6;j<=6;j++) {
        m.block(oak,[.371*j,1.67,1.14],[.06,2.918,.119])
        m.at([.374*j,3.319,1.188],[.182,0,0],()=>m.block(iron,zero,[.36,.103,1.724]))
      }
      for(const k of signs) {
        m.block(ink,[k*.931,1.159,1.217],[1.671,2.349,.078])
        for(let j=0;j<8;j++)m.block(bronze,[k*.931,.265+.269*j,1.264],[1.642,.032,.038])
        m.bead(brass,[k*.242,.95,1.288],.061)
      }
    }),x,0,16.979,PI,5.044,2.548)
    sign(g,String(68+i),.719,.324,0,2.729,1.221)
    if(i%2===0)beacon(s,x,10.041)
    extra(s,v,i%2?'porter':'lady',x,b,[0,0],i%2?'reach':'talk')
    if (!dry) extra(s,v,'teacher',x+.929,b+.91,[x,b],'listen')
  }
  if(dry) s.hideaway(-16.049,2.739,-half)
  box(s.fixed,surface('slate'),59,2,6,0,y-2,3)
}

function vessel(s:Stage,v:Visit,offset:number) {
  const {motif}=v
  const historical=motif==='convoy'||motif==='perouse'
  const city=v.venue==='brooklyn', solo=v.venue==='steamer'
  const h=group(s.fixed,offset,-.271,0)
  h.add(form(`Wooden hull ${historical}`,m=>shell(m,28,5.074,4.582,18,historical?walnut:ink)))
  for(const k of signs) {
    const x=offset+k*10.512
    fixture(s,rig(historical,k===1?12.492:11.662),x,0,0,0,.654,.654)
    for(const j of signs) s.block(x,2.214*j,1.988,2.186)
    fixture(s,capstan(),offset+k*17.71,0,-1.691,0,1.233,1.21)
    const g=fixture(s,form('Belaying pins',m=>{
      m.block(oak,[0,.919,0],[3.721,.097,.244],.014)
      for(let j=-8;j<=8;j++) {
        m.turn(walnut,[j*.21,.72,0],[[0,.019],[.177,.031],[.21,.037],[.307,.029],[.371,.044],[.404,.021]],15)
        m.hoop(brass,[j*.21,1.014,0],.037,.006)
        if(j%3===0)m.at([j*.21,.934,0],[half,0,0],()=>coil(m,.113,3))
      }
      for(const s of signs)m.disc(iron,[s*1.514,.458,0],.071,.916)
    }),offset+k*16.724,0,-3.203,0,3.759,.31)
    const vesselName=motif==='scotia'?'SCOTIA':motif==='moravian'?'MORAVIAN':motif==='geyser'?'GOV. HIGGINSON':
      historical?motif==='convoy'?'VIGO':'LA BOUSSOLE':'ABRAHAM LINCOLN'
    sign(g,vesselName,2.64,.325,0,.749,.139)
    for(let j=0;j<4;j++) extra(s,v,solo&&j%2?'lady':'crew',offset+k*[4.272,7.461,8.683,12.674][j],j%2?1.977:-2.44,
      [0,-9.69],j%2?'idle':'reach')
  }
  if(!historical) {
    fixture(s,form('Top of the steam stack',m=>{
      m.turn(iron,zero,[[0,.868],[.171,.866],[.312,.683],[5.217,.69],[5.293,.741],[5.374,.746],[5.383,.656],[4.652,.648]],60)
      for(let j=0;j<12;j++) {
        m.hoop(j%2?copper:bronze,[0,.431*j+.327,0],.695,.027,47)
        m.rod(silver,[-.244,.416*j+.224,.714],[.244,.416*j+.224,.714],.021)
      }
    }),offset-5.996,0,.062,0,1.819,1.831)
    const steam=group(s.live,offset-5.996,5.446,0)
    steam.name='Stack draught'
    for(let j=0;j<22;j++){
      const ballOfSmoke=ball(steam,glass(0x6a6760,.316),.674,.437,.618,0,0,0)
      action(s,t=>{
        const a=(j+t*1.72)%22
        ballOfSmoke.position.set(-a*.72,a*.308,.131*sin(j+t))
        ballOfSmoke.scale.setScalar(.513+a*.086)
      })
    }
  }
  const x=offset+(offset<-2?-3.961:3.931)
  fixture(s,form('The mahogany helm',m=>{
    m.block(walnut,[0,.631,-.141],[.261,1.262,.262],.029)
  }),x,0,-.311,0,1.768,.762)
  put(s.live,form('Quarterdeck helm',m=>wheel(m,.827)),x,1.192,-.17)
  extra(s,v,'watch',x, .462,[x,-.41],'reach')
  freight(s,offset+(offset>0?14.433:-14.433),1.059)
  extra(s,v,'watch',offset+6.796,-.04,[0,-7.481],'listen')
  if(city)docks(s,v,-2.796,false)
}

function tender(s:Stage,v:Visit,y:number) {
  const emergency=v.motif==='escape'||v.motif==='maelstrom'
  s.bounds=[-11.67,11.67,-3.57,3.57]
  deck(s,0,0,8,true)
  s.hideaway(-9.154,2.51,PI)
  const hull=form('The pinnace',m=>shell(m,15.7,4.991,1.933,13,ink))
  put(s.live,hull,0,-.116,0)
  for(const k of signs) {
    fixture(s,hatch(),10.65*k,0,-.56,0,1.48,1.48)
    fixture(s,form('Launch cable',m=>coil(m,.661)),k*4.078,0,1.461,0,1.369,1.369)
    globe(s.fixed,k*10.11,1.26,3.81,0xffa85c)
    for(let j=0;j<3;j++) {
      const x=j*1.47+4.924
      const oar=group(s.live,x,1.094,k*3.81)
      const master=form('Ash oar',m=>{
        m.rod(oak,[0,0,-2.116],[0,0,3.909],.032,.043,12)
        m.block(walnut,[0,0,3.561],[.318,.057,1.119],.014,.125)
        m.at([0,0,-.034],[half,0,0],()=>m.hoop(brass,zero,.064,.021))
      })
      oar.add(master)
      oar.name=`Sweep ${k} · ${j}`
      oar.rotation.order='YXZ'
      oar.rotation.y=k===-1?PI:0
      oar.rotation.x=.314
      if(!emergency) {
        extra(s,v,'oarsman',x,k*1.291,[x,k*3.672],'pull')
        s.block(x,k*2.665,.951,1.82)
      }
    }
  }
  freight(s,-6.132,.671)
  if(!emergency) {
    const boat=put(s.live,launch(),0,y+.58,-14,.272)
    boat.name='Attendant boat'
    if(v.motif==='pursuit')extra(s,v,'crew',-2.662,-.347,[0,-3.6],'pull')
  }
}

function catchOfTheDay(s:Stage,v:Visit) {
  const x=0,z=-2.51
  const net=form('Knotted trawl',m=>{
    for(let j=-11;j<=11;j++) for(const k of signs) {
      m.tube(rope,sequence(21,i=>[j*.107+.465*(i*.1-1)*k,.073+.044*cos(j*1.16+i),i*.051-.524]),
        .008,7,0,false,.089)
    }
    for(let j=-4;j<=4;j++)m.bead(oak,[j*.291,.104,.538],[.067,.054,.044],14,7)
  })
  const g=put(s.live,net,x,0,z)
  if(v.motif==='ray')put(g,form('Blue-eyed cramp-fish',ray),0,.179,.132)
  if(v.motif==='left')put(g,form('Unexpected find',m=>clam(m,zero,.229,.84)),0,.129,0)
  const fish=reefFish(v.motif==='keeling'?'angel':'bonito')
  for(let j=0;j<14;j++) {
    const x=(j%2?1:-1)*(.62+j*.047)
    const q=put(g,fish.clone(),x,.164+j*.009,.35*cos(37*j),sin(j))
    q.scale.setScalar(.281+.016*j)
    q.rotation.x=half
  }
}

function platform(s:Stage,v:Visit,ox:number) {
  const swim=v.venue==='overboard'
  const z=swim?3.96:0
  put(s.fixed,nautilus(false),ox,-4.311,z)
  for(const k of signs) {
    fanlight(s,ox+k*13.316,z,v.motif==='thirdHour')
    fixture(s,hatch(),ox+k*6.169,0,z-1.841,0,1.47,1.47)
    fixture(s,capstan(),ox+k*17.277,0,z-1.463,0,1.181,1.181)
  }
  const covered=swim||v.venue==='carapace'
  if(covered) {
    if(swim)box(s.fixed,surface('beach',0x274f5b),60,.486,40,0,-2.692,0)
    else if(v.motif==='knock') {
      fixture(s,form('Open hatch well',m=>{
        m.disc(ink,zero,.682,.026,51)
        for(const r of [.69,.719])m.hoop(brass,[0,.016,0],r,.014,47)
      }),0,0,-2.63,0,1.485,1.484)
      const hinge=group(s.live,0,.016,-3.319)
      put(hinge,hatch(),0,0,.689)
      hinge.name='Hatch hinge'
      for(const k of signs)for(let j=0;j<4;j++) {
        extra(s,v,'crew',k*(1.375+j*.949),-2.701+.117*j,[0,-.67],j===0?'reach':'idle',undefined,0,[68])
      }
    } else fixture(s,hatch(),0,0,-2.63,0,1.471,1.477)
    return
  }
  fixture(s,launch(),ox-7.95,.51,z+1.628,0,7.465,1.883)
  const cradle=form('Pinnace cradles',m=>{
    for(const k of signs) m.tube(iron,[[k*1.816,.486,-.888],[k*1.816,.036,0],[k*1.816,.486,.888]],.093,13,16)
  })
  fixture(s,cradle,ox-7.95,0,z+1.628)
  if(['nets','swallows','ray','left','keeling'].includes(v.motif)) catchOfTheDay(s,v)
  if(v.motif==='blackFlag'||v.motif==='judge'||v.motif==='thirdHour')standard(s,2.668,-2.45,v.motif==='blackFlag'?v.line+3.123:v.line-1)
  if(v.motif==='thirdHour')for(const k of signs)for(let i=0;i<3;i++)
    extra(s,v,'crew',k*(4.916+i*2.114),-3.192,[0,-14],'pull',undefined,0,[46.362,46.812])
  if(v.motif==='reserve')for(const k of signs)extra(s,v,'crew',k*.872,-6.087,[0,-6],'kneel',undefined,.431,[71.618,71.746])
  if(['nets','keeling','swallows','blackFlag','inkCloud','polish'].includes(v.motif)) {
    for(const k of signs)for(let i=0;i<(v.motif==='blackFlag'?7:4);i++){
      const px=ox+k*(5.063+i*1.012)
      extra(s,v,'crew',px,-.274,[0,-5.028],i%2?'pull':'reach')
    }
  }
  if(v.venue==='stranded'&&v.line>=210000) {
    for(let j=-2;j<=2;j++){
      const x=j*6.534,z=-12.12-2.23*cos(16*j)
      const canoe=put(s.live,launch(true),x,-.437,z,half+.282*cos(j*11))
      canoe.name=`Canoe ${j}`
      extra(s,v,'islander',x,z,[0,0],j%2?'listen':'talk',undefined,-.6)
    }
  }
}

export function decks(s:Stage,v:Visit) {
  const {venue}=v
  const wood=['steamer','brooklyn','frigate','poop','forecastle','horn'].includes(venue)
  const small=venue==='pinnace'||venue==='whirlpool',swim=venue==='overboard'
  const sea=swim?-.212:wood?-2.796:small?-.721:-.931
  openWater(s,v,sea)
  keyLight(s,wood?'The quarterdeck lantern':'The platform light',false,!wood)
  if (small) tender(s,v,sea)
  else if(venue==='drydock') docks(s,v,sea,true)
  else {
    const off=venue==='forecastle'?-14.059:venue==='poop'?14.289:venue==='watch'?-3.419:0
    const z=swim?3.96:0
    s.bounds=[off-19.164,off+19.164,z-3.593,z+3.593]
    deck(s,off,z,13,wood,swim?'starboard':venue==='brooklyn'?'port':'full',v.motif==='thirdHour')
    const secret=off+(off>0?17.304:-17.304)
    s.hideaway(secret,2.573+z,PI)
    for(const k of signs) {
      const x=off+19.273*k
      box(s.fixed,metalGunwale, .168,.313,7.577,x,.129,z)
      globe(s.fixed,x,1.342,z,0xffce77)
      box(s.fixed,ironPost,.091,1.129,.094,x,.572,z)
    }
    if(wood)vessel(s,v,off)
    else platform(s,v,off)
  }
  s.lightAt(3.13,1.511,2.09,0x83dfff,3.4,6.7)
}
const metalGunwale=0x37474a,ironPost=0x342e27
