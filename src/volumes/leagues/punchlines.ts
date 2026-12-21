import type { Group } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, silver, walnut } from '../../furniture/finishes'
import { front, oval, pi, radial, sequence, signs, tau, type Workshop } from '../../furniture/workshop'
import { rosette } from '../../furniture/ornament'
import { group, put } from '../../world/workshop'
import type { Motif } from './story'
import { cream, gold, pool, ruby, toy, type Toy } from './toys'
import { copper, form, green, ink, pane, ring, steel, stud, zero } from './yard'

const {sin,cos}=Math
const lift=(t:number)=>.5-.5*cos(t)

function drop(m:Workshop) {
  m.turn(pool,zero,[[-.017,.003],[-.013,.013],[0,.016],[.016,.009],[.029,0]],17)
  m.bead(ivory,[-.005,.008,.011],.004)
}

/** Additional escapements for particular punch lines. Run these after
 * the primary cam so, for example, jets of spray follow the moving boat
 * without integrating the previous frame. */
export function punchline(root:Group, motif:Motif): ((phase:number)=>void) | undefined {
  const casting=(name:Toy)=>root.getObjectByName(`Clockwork ${name}`)!
  switch(motif) {
    case 'geyser': case 'spouts': {
      const spring=motif==='geyser'
      const source=casting(spring?'rock':'liner')
      const spray=group(root)
      spray.add(form('Jets of spun sugar',m=>{
        for(const k of signs) {
          for(let i=0;i<4;i++) {
            const a=tau*i/4
            m.tube(i%2===0?cream:pool,[[k*.037,0,.029],[k*.063,.131,.019],
              [k*.09,.263,.022],[k*.152+.029*sin(a),.319,.024*cos(a)],
              [k*.218+.018*sin(a),.246,.044*cos(a)]],[.012,.009,.008,.005,.002],7,18)
          }
        }
      }))
      const shower=sequence(18,i=>put(root,form('Glass drop',drop),0,0,.081+.052*cos(4*i)))
      return (t:number)=>{
        const u=lift(t)
        spray.position.set(source.position.x*.29,.206,.052)
        spray.scale.set(1,u+.012,1)
        shower.forEach((g,i)=>{
          const a=(t/tau+i*.037)%1
          g.position.x=(i%2?1:-1)*(.051+a*.256)
          g.position.y=.197+.379*(1-(2*a-1)**2)
          g.scale.setScalar(.216+.724*u)
        })
      }
    }
    case 'papers': case 'unicorn': case 'campaign': {
      const mast=group(root,0,.392,-.146)
      mast.add(form('The rotary press',m=>{
        for(const k of signs) {
          m.rod(bronze,[.283*k,-.359,0],[.283*k,.219,0],.011)
          m.bead(gilt,[.283*k,.231,0],.022,14,8)
        }
        m.rod(ink,[-.281,.037,0],[.281,.037,0],.052,.052,24)
      }))
      const news=toy(mast,'news',0,.056,.034,.173)
      const carriage=toy(mast,'pencil',-.21,.064,.094,.102)
      return (t:number)=>{
        news.position.y=.072+.104*lift(t)
        carriage.position.x=.179*sin(2*t)
        carriage.rotation.z=.243*cos(t*2)
      }
    }
    case 'triangle': {
      const wedge=group(root,0,.352,.133)
      wedge.add(form('Exactly one missing piece',m=>m.at(zero,front,()=>{
        const shape:[number,number][]=[[-.052,.043],[.052,.043],[0,-.06]]
        m.mould(steel,zero,[[-.013,shape],[.013,shape]])
        m.outline(gilt,[0,.014,0],shape,.003)
      })))
      return (t:number)=>{
        const plate=casting('patch')
        wedge.position.y=plate.position.y
        wedge.rotation.z=.06+tau*lift(t)**3
        wedge.position.x=.164*cos(t)
      }
    }
    case 'nebraska': case 'trunks': case 'sago': {
      const items=sequence(4,i=>motif==='sago'
        ? put(root,form('Sago parcels',m=>{
          m.bead(gold,zero,[.054,.046,.053],15,8)
          radial(5,a=>m.rod(green,[0,.034,0],[.024*sin(a),.06,.024*cos(a)],.008,.002))
        }),.123*i-.187,.54,-.119)
        : toy(root,motif==='trunks'?'book':'rock',.123*i-.187,.54,-.119,.069))
      return (t:number)=>{
        items.forEach((item,i)=>{
          const u=lift(t+i*.641)
          item.position.x=(i-1.5)*(.095+.067*u)
          item.position.y=.271+.301*u
          item.rotation.z=(i-1.5)*.66*u
          item.scale.setScalar(.12+.88*u)
        })
      }
    }
    case 'canadian': case 'arithmetic': case 'cutters': {
      const tape=group(root,0,.346,-.178)
      tape.add(form('Unrolling tape',m=>{
        m.block(ivory,zero,[.63,.049,.009],.002)
        for(let i=-34;i<=34;i++)m.block(i%5?ink:ruby,[i*.009,.012,.006],[.002,i%5?.012:.026,.002])
        for(const k of signs) stud(m,copper,[.313*k,0,.011],.031)
      }))
      return (t:number)=>{
        tape.scale.x=.31+.69*lift(t)
        tape.rotation.z=.926*sin(t)
      }
    }
    case 'pressure': case 'ingots': case 'caprice': {
      const floor=group(root,0,.127,.211)
      floor.add(form('Overburdened floorboards',m=>{
        for(let j=-3;j<=3;j++)m.block(walnut,[j*.078,0,0],[.073,.019,.106],.005)
        for(const k of signs)m.hoop(gilt,[.213*k,.011,0],.016,.003)
      }))
      const coils=signs.map(k=>put(root,form('Foundation spring',m=>{
        m.tube(brass,sequence(81,i=>[.033*sin(i*.41),i*.0017,.033*cos(i*.41)]),.006,7)
      }),k*.178,.006,.211))
      return (t:number)=>{
        const f=1-.746*lift(t)**4
        floor.position.y=.006+.136*f
        for(const g of coils)g.scale.y=f
      }
    }
    case 'roar':case 'parrots':case 'masters':case 'blackKeys':case 'morses':case 'enough': {
      const quiet=motif==='enough'
      const sounds=sequence(quiet?1:6,i=>put(root,form('Quaver '+i%2,m=>{
        const hue=i%2?gilt:silver
        m.bead(hue,zero,[.021,.014,.01],16,8)
        m.rod(hue,[.018,0,0],[.018,.079,0],.004)
        m.tube(hue,[[.018,.074,0],[.044,.058,0],[.056,.047,0],[.048,.029,0]],[.009,.007,.002],6,9)
      }),0,0,-.044))
      return (t:number)=>{
        sounds.forEach((note,i)=>{
          const u=(t/tau+i/sounds.length)%1
          note.position.set((i-2.5)*.077+.055*sin(2*t+i),.332+.344*u,-.124)
          note.rotation.z=-.34+.18*sin(4*t+i)
          note.scale.setScalar(.081+sin(pi*u)*(quiet?.59:1.089))
        })
      }
    }
    case 'swimmer': case 'moon': case 'knock': {
      const buoy=group(root,0,.246,.171)
      buoy.add(form('Striped lifebelt',m=>{
        ring(m,cream,zero,.126,.028)
        radial(4,a=>m.at(zero,[0,0,a],()=>{
          m.tube(ruby,sequence(17,i=>[.126*cos((i-8)*.052),.126*sin((i-8)*.052),0]),.029,10)
        }))
        ring(m,brass,zero,.157,.004)
      }))
      return (t:number)=>{
        buoy.rotation.z=t
        buoy.position.x=.17*sin(t)
        buoy.position.y=.245+.066*cos(2*t)
      }
    }
    case 'breakfast':case 'scotia':case 'mocha':case 'santorin':case 'boil': {
      const vapour=group(root,0,.421,-.103)
      vapour.add(form('Ribbons of steam',m=>{
        for(let i=-1;i<=1;i++)m.tube(pane,sequence(23,j=>[i*.044+sin(j*.42)*.021,.0081*j,0]),
          [.011,.016,.002],7)
      }))
      return (t:number)=>{
        vapour.position.x=motif==='breakfast'?0:.138+.036*cos(t*3)
        vapour.scale.y=.293+lift(2*t)
        vapour.rotation.z=.31*sin(t)
      }
    }
    case 'monogram':case 'name':case 'pole':case 'blackFlag': {
      const mark=group(root,0,.444,.173)
      mark.add(form('Letter N',m=>{
        for(const k of signs) {
          m.rod(gilt,[.052*k,-.081,0],[.052*k,.081,0],.011)
          for(const y of [-.082,.082])m.block(copper,[.052*k,y,0],[.046,.015,.024],.004)
        }
        m.rod(gilt,[-.052,.081,0],[.052,-.081,0],.013)
      }))
      return (t:number)=>{
        mark.rotation.y=pi*sin(t)
        mark.position.y=.446+.144*cos(t)
        mark.position.x=.041*sin(t)
      }
    }
    case 'definition':case 'pearl':case 'gift':case 'ceylon':case 'oysters': {
      const thread=put(root,form('Uneven string of pearls',m=>{
        m.tube(gilt,sequence(41,j=>[.014*(j-20),.187*(1-sin(j*pi/40)),0]),.003,6)
        for(let j=-11;j<=11;j++) {
          const x=.023*j,y=.187*(1-cos(x*pi/.56))
          m.bead(cream,[x,y,0],.013-.00043*Math.abs(j),13,6)
        }
        for(const k of signs)ring(m,brass,[.28*k,.187,0],.017,.004,18)
      }),0,.389,-.173)
      return (t:number)=>{
        thread.rotation.z=.177*sin(2*t)
        thread.scale.y=.669+.364*sin(t)
        thread.position.y=.336+.126*lift(t)
      }
    }
    case 'honey': {
      const hive=group(root,0,.306,-.11)
      hive.add(form('Wild hive',m=>{
        for(let j=-4;j<=4;j++)m.hoop(gold,[0,.031*j,0],.132-.0037*j*j,.026,31,8)
        stud(m,ebony,[0,-.047,.141],.041)
        m.tube(walnut,[[-.152,.212,.09],[0,.156,0],[.176,.196,0]],.023,8,12)
      }))
      return (t:number)=>{
        hive.rotation.z=.281*sin(t)
        const bee=casting('bee')
        bee.position.y=.285+.121*sin(3*t)
      }
    }
    case 'nutmeg':case 'plumes':case 'swallows': {
      const feather=group(root,0,.579,.173)
      feather.add(form('Lost plume',m=>{
        m.rod(gilt,[-.097,-.084,0],[.104,.094,0],.003)
        for(const k of signs) for(let j=0;j<23;j++) {
          const u=j/22,x=-.061+.157*u,y=-.054+.141*u
          m.rod(j%4===2?pool:gold,[x,y,0],
            [x+.031-.034*k*sin(pi*u),y+.018+.024*k*sin(pi*u),0],.003)
        }
      }))
      return(t:number)=>{
        feather.position.y=.436+.191*cos(t)
        feather.position.x=.153*sin(t*3)
        feather.rotation.z=.785*sin(t*4)
      }
    }
    case 'noLight':case 'hawaii':case 'miners':case 'caldera':case 'crater': {
      const stones=sequence(8,i=>put(root,form('Flying cinder '+i%2,m=>
        m.bead(i%2?ironstone:gold,zero,.024,7,5)),0,0,-.109))
      return(t:number)=>{
        stones.forEach((stone,i)=>{
          const u=(t/tau+i*.131)%1
          stone.position.set((i%2?1:-1)*.29*u,.195+1.741*u*(1-u),-.109-.066*cos(i))
          stone.rotation.z=i+t*4
          stone.scale.setScalar(.11+.931*sin(pi*u))
        })
      }
    }
    case 'cable':case 'telegram': {
      const signal=put(root,form('The Morse contact',m=>{
        m.turn(gilt,zero,[[0,.029],[.026,.031],[.054,.017]])
        m.bead(gold,[0,.061,0],.019)
      }),0,.374,.1)
      root.add(form('The taut wire',m=>{
        for(const k of signs) {
          m.turn(walnut,[k*.307,.057,-.056],[[0,.024],[.35,.011],[.391,.023]],18)
          m.hoop(cream,[k*.307,.431,-.056],.022,.009)
        }
        m.tube(brass,[[-.307,.427,-.056],[0,.373,.041],[.307,.427,-.056]],.004,8,27)
      }))
      return t=>{
        const x=cos(t)
        signal.position.set(.302*x,.371+.054*x*x,.041-.097*x*x)
        signal.scale.setScalar(.75+.27*sin(18*t))
      }
    }
    case 'alector':case 'poulp':case 'stopped':case 'inkCloud': {
      const tendrils=signs.map(k=>put(root,form('Seeking arm '+k,m=>{
        m.tube(paint('lacquer',0x843f67),[[0,0,0],[.114*k,.206,0],[.124*k,.318,0],
          [-.013*k,.396,0],[-.046*k,.291,0]],[.033,.024,.016,.005],10,23)
        for(let j=0;j<11;j++) m.bead(ivory,[.129*k*sin(.164*j),.029*j,.021],.011-.0005*j,8,5)
      }),k*.177,.177,-.123))
      return t=>{
        tendrils.forEach((arm,i)=>{
          arm.rotation.z=(i?1:-1)*(.283+.279*sin(2*t+i))
          arm.rotation.x=.39*sin(3*t+i)
        })
      }
    }
    case 'escape':case 'maelstrom': {
      const surge=group(root,0,.11,0)
      surge.add(form('Waves around the keel',m=>{
        radial(8,(a,j)=>m.tube(j%2?pool:cream,sequence(32,i=>{
          const t=i/31,r=.072+.207*t
          return [r*sin(a+t*3.2),.031*t+.024*sin(a*6+t),r*cos(a+t*3.2)]
        }),[.005,.022,.002],7))
      }))
      return t=>{
        surge.rotation.y=2*t
        surge.scale.setScalar(.714+.331*lift(t))
      }
    }
    case 'portrait':case 'mourning':case 'sleep':case 'cross':case 'patient':case 'answer': {
      const laurel=group(root,0,.318,-.057)
      laurel.add(form('An arch of laurel',m=>{
        for(const k of signs) {
          m.tube(gilt,sequence(29,j=>[k*.31*sin(pi*j/29),-.232+.533*j/28,0]),.0041,7)
          for(let j=3;j<26;j++){
            m.at([k*.312*sin(j*pi/29),-.232+.533*j/28,0],[0,0,k*(j%2?-.59:.68)],()=>{
              m.bead(j%3===1?gilt:green,zero,[.013,.039,.011],9,6)
            })
          }
        }
        rosette(m,[0,.297,.013],.041,brass)
      }))
      return t=>{laurel.scale.x=.964+.036*sin(t);laurel.rotation.y=.154*sin(t*.5)}
    }
    case 'barren':case 'riches':case 'piastres':case 'bankers':case 'bounty': {
      const coins=sequence(6,i=>put(root,form('Small change '+i%2,m=>{
        stud(m,i%2?gilt:silver,zero,.027,.005)
        ring(m,bronze,[0,0,.005],.022,.002)
        stud(m,bronze,[0,0,.006],.006)
      }),0,0,-.141))
      return t=>coins.forEach((coin,i)=>{
        const u=(t/tau+i/6)%1
        coin.position.x=.523*(u-.5)
        coin.position.y=.152+1.736*u*(1-u)
        coin.rotation.y=6*t+i
      })
    }
    case 'lastChance':case 'under':case 'gibraltar':case 'argonauts':case 'hurricane': {
      const vane=group(root,0,.446,-.131)
      vane.add(form('A fisherman’s vane',m=>{
        m.block(brass,zero,[.475,.013,.012],.004)
        m.rod(gilt,[.229,0,0],[.136,.033,0],.009,.003)
        m.rod(gilt,[.229,0,0],[.136,-.033,0],.009,.003)
        m.block(ruby,[-.167,0,0],[.083,.06,.014],.004)
      }))
      const card=group(root,0,.446,-.153)
      card.add(form('Points of the compass',m=>{
        ring(m,brass,zero,.247,.008)
        radial(16,(a,j)=>m.at(zero,[0,0,a],()=>m.rod(j%4?steel:gilt,[0,.23,0],[0,j%4?.249:.29,0],.011,.002)))
      }))
      return t=>vane.rotation.z=motif==='hurricane'?4*t:.37*sin(t*3)+.167*cos(t)
    }
    case 'bolts':case 'blind':case 'voice':case 'slavery':case 'closed': {
      const bar=group(root,0,.429,-.105)
      bar.add(form('The brass latch',m=>{
        m.block(bronze,zero,[.542,.053,.052],.011)
        m.at([0,0,.023],front,()=>m.outline(gilt,zero,oval(.507,.039,.014),.004))
        stud(m,gilt,[.116,0,.054],.034)
      }))
      return t=>{bar.position.x=.101*sin(t);bar.rotation.x=.178*cos(t*2)}
    }
  }
}
const ironstone=paint('satin',0x413833)
