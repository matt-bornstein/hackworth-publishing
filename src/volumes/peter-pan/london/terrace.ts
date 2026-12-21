import * as T from 'three'
import { brass, tone } from '../../../furniture/finishes'
import { front, pi, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import { flowerBed, flowers } from '../../../world/garden'
import { grille } from '../../../world/grounds/forge'
import { coal } from '../../../world/interiors/collections/keepsakes'
import { floor } from '../../../world/interiors/collections/shop'
import { washday } from '../../../world/interiors/collections/wardrobe'
import { basket } from '../../../world/interiors/heirlooms/bench'
import type { Stage } from '../../../world/stage'
import { group, half, random } from '../../../world/workshop'
import type { Visit } from '../story'
import { bronze, build, copper, cornice, enamel, frame, iron, linen, marble, oak, origin,
  panel, putty, slate, stone, stoneware, stucco } from './atelier'
import { bond, wall, type Opening } from './courses'
import { doorPanel, nurseryWindow, portico, sashes, streetDoor } from './joinery'

const { cos, sin } = Math

function pots(m:Workshop) {
  for (let j=0;j<15;j++) {
    const h = j>11 ? .48 : .37
    const a = j%2, w = j>11 ? .72 : .62
    for (let i=0;i<=2+a;i++) {
      const l = Math.max(0,(i-.5*a)/3), r = Math.min(1,(i+1-.5*a)/3)
      m.block(tone(stoneware,.67+.11*sin(i*3+j*7)),[w*((l+r)/2-.5),j*.078,0],
        [w*(r-l)-.005,.073,h])
    }
  }
  m.block(stone,[0,1.153,0],[.736,.067,.501],.01)
  for (const k of signs) {
    m.turn(stoneware,[k*.171,1.18,0],[[0,.138],[.067,.156],[.109,.123],
      [.496,.109],[.509,.133],[.564,.136],[.578,.111],[.543,.092],[.114,.073,.26]],24,1,false)
    m.disc(tone(iron,.22),[k*.171,1.302,0],.086,.019)
  }
}

function slateTile(m:Workshop) {
  // Lap the nail end with the next course. Only the exposed three faces
  // and two side edges need cutting; leave the back of the slate unworked.
  m.patch(slate,2,2,(u,v)=>[(u-.5)*.302,.018-.014*v+.0014*cos(4*u),
    .147-v*.339,.83+.17*cos(2.41*v),u*.302,v*.339])
  m.patch(slate,2,1,(u,v)=>[(u-.5)*.302,.018*v,.147,.54+.29*v,.302*u,.018*v])
  for (const k of signs) m.patch(slate,1,1,(u,v)=>
    [k*.151,(.018-.014*v)*u,.147-v*.339,.69,.018*u,v*.339],false,k>0)
}

/** Back elevations and gable ends are visible all the way down the mews.
 * The positions of the smoking pots are collected in world coordinates. */
export function roof(g:T.Group, w:number, h:number, d:number, smoke:P[], snow:boolean) {
  const run = d/2+.244, pitch = .431, length = run/cos(pitch)
  const rows = Math.ceil(length/.223), columns = Math.ceil(w/.301)
  const tiles:T.Matrix4[] = []
  const rng = random((w*349+h*9478)|0)
  build(g,'Ridge lead, copings and cast eaves',m=>{
    for (const k of signs) {
      m.at([k*(w/2-.043),h,-d/2],[0,k*half,0],()=>{
        panel(m,tone(stoneware,.79),[[-run,-.008],[run,-.008],[0,run*Math.tan(pitch)]],-.08,.046)
      })
      m.at([0,h,k>0?0:-d],[0,k<0?pi:0,0],()=>{
        cornice(m,stone,w,-.021,-.005,.31)
        m.rod(iron,[-w/2,-.008,.276],[w/2,-.008,.276],.043,.043,14)
        m.at([0,0,.244],[pitch,0,0],()=>{
          m.block(tone(slate,.56),[0,.022,-length/2],[w,.078,length])
          if (snow) m.block(stucco,[0,.101,-length/2],[w,.031,length],.007)
        })
        for (let j=0;j<w/.23;j++) {
          m.block(tone(stone,.821),[j*.23-w/2+.071,-.226,.118],[.112,.109,.189],.006)
        }
      })
      if (!snow) for (let j=0;j<rows;j++) {
        const t = (j+.5)/rows
        for (let i=0;i<columns+j%2;i++) {
          const a=Math.max(0,(i-j%2*.5)/columns), b=Math.min(1,(i+1-j%2*.5)/columns)
          const x = w*((a+b)*.5-.5), y = h+length*t*sin(pitch)+.074
          const z = -d/2+k*(run*(1-t))
          tiles.push(frame(x,y+.004*rng(),z,k>0 ? 0 : pi,pitch)
            .scale(new T.Vector3((b-a)*w/.305,.93+rng()*.17,1)))
        }
      }
    }
    m.rod(iron,[-w/2,h+length*sin(pitch)+.091,-d/2],[w/2,h+length*sin(pitch)+.091,-d/2],.091,.091,14)
  })
  build(g,'Overlapping Welsh slate · exposed toes',slateTile,tiles)
  const stacks = signs.map(k=>frame((w/2-.539)*k,h+length*sin(pitch)-.598,-d/2+.549*k))
  build(g,'Twinned chimney pots',pots,stacks)
  const tip = g.localToWorld(new T.Vector3(-.171,1.73,0).applyMatrix4(stacks[0]))
  smoke.push([tip.x,tip.y,tip.z])
}

function soilPipe(m:Workshop,x:number,h:number) {
  m.tube(iron,[[x,.024,.284],[x,.091,.213],[x,.192,.118],[x,h-.24,.118],
    [x,h-.107,.231],[x,h-.009,.267]],.046,14)
  for (let i=0;i<h;i++) {
    const y=.296+i
    m.turn(iron,[x,y,.118],[[0,.045],[.026,.057],[.068,.056],[.079,.049]],13)
    m.block(iron,[x,y+.06,.074],[.174,.029,.118],.002)
    for (const k of signs) m.bead(bronze,[x+.074*k,y+.06,.142],.01)
  }
}

/** Wrought window guards are below the bottom rails, not painted on the
 * glass. The troughs have timber bottoms and a lip of folded zinc. */
function guards(m:Workshop,w:number) {
  const count = Math.round(w/.29)
  for (const k of signs) {
    m.rod(iron,[k*w/2,0,0],[k*w/2,0,.362],.021)
    m.block(iron,[0,.075+k*.119,.355],[w+.102,.023,.036],.003)
  }
  m.block(tone(oak,.73),[0,-.019,.224],[w,.061,.24],.005)
  m.block(copper,[0,.067,.305],[w,.164,.02],.007)
  for (let i=0;i<count;i++) {
    const x=((i+.5)/count-.5)*w
    m.at([x,.076,.355],origin,()=>grille(m,w/count,.243,iron))
  }
}

function residence(s:Stage, number:14|27, smoke:P[]) {
  const n = number===14 ? 1 : -1, yaw = n>0 ? 0 : pi
  const w=8.8, h=12.022, d=n>0 ? 5.7 : 7.86, cx=-1.6
  const ground:Opening = [-1.75*n,.547,2.954,2.068]
  const door:Opening = [1.6*n,0,1.94,2.99]
  const upper:Opening[] = []
  for (const f of [3.724,6.41,9.372]) for (const k of [-1,0,1]) {
    if (n>0 && f>9 && k!==1) continue
    upper.push([2.63*k,f,1.38,f<5 ? 1.951 : 1.662])
  }
  const cuts = [door,ground,...upper]
  if (n>0) cuts.push([-.4,9.144,3.8,2.326])
  const facade = wall(s,`No. ${number} · the front elevation`,cx,-7*n,yaw,w,h,cuts,n>0?0xfad3bb:0xe3d6bc)
  sashes(facade,[ground],s.late,'clear')
  // Leave the same lamps burning in 27 as in the reverse view from the
  // nursery. At 14 the casement must be the strongest light in the row.
  const lit = ([x,y]:Opening) => s.late && (n>0 ? y<5 && x>0 :
    x===0 && y!==6.41 || x<0 && y<8 || x>0 && y===6.41)
  sashes(facade,upper.filter(lit),s.late,'lit')
  sashes(facade,upper.filter(o=>!lit(o)),s.late,'day')
  portico(facade,door[0],number)
  build(facade,'Rusticated quoins and pilaster bases',m=>{
    for (const y of [3.462,6.119,8.822]) cornice(m,stone,w,y,.03,y<4?.267:.11)
    for (const k of signs) {
      for (let j=0;j<34;j++) {
        const width = j%2?.269:.438
        m.block(tone(stone,.86+.068*sin(j*4.91)),[k*(w-width)/2,.174+j*.348,.047],[width,.34,.176],.013)
      }
      const edge = k<0 ? -w/2 : door[0]+1.16
      const size = k<0 ? door[0]-1.16-edge : w/2-edge
      m.block(stone,[edge+size/2,.159,.057],[size,.332,.202],.014)
      m.block(marble,[edge+size/2,.334,.054],[size,.067,.221],.009)
    }
    // Always at the party wall; there is no pipe under the nursery.
    soilPipe(m,(w/2-.184)*n,h-.142)
    if (n<0) m.block(stucco,[0,3.239,-d/2],[w-.085,.16,d])
    else {
      // The first flight is visible through the street door. Leave an
      // actual opening for the rail and newels in the floor above it.
      m.block(stucco,[-.83,3.239,-d/2],[7.08,.16,d])
      m.block(stucco,[3.535,3.239,-.87],[1.65,.16,1.74])
    }
    for (const y of [5.885,8.29]) m.block(stucco,[0,y,-d/2],[w-.084,.202,d-.062])
  })
  roof(facade,w,h,d,smoke,s.late)
  const rearZ = -n*(7+d), back:Opening[] = [[1.924*n,.76,1.45,1.674]]
  for (const y of [3.986,6.588,9.305]) for (const k of [-1,0,1]) back.push([2.64*k,y,1.225,1.517])
  const rear = wall(s,`No. ${number} · kitchen yard`,cx,rearZ,yaw+pi,w,h,
    [[-1.6*n,0,1.847,2.458],...back],0xc5a993)
  sashes(rear,back,s.late,'day')
  build(rear,'Back door · worn threshold',m=>{
    const x = -1.6*n
    for (const k of signs) m.block(oak,[x+.947*k,1.231,-.061],[.113,2.468,.361],.006)
    m.block(putty,[x,2.493,-.016],[2.012,.096,.315],.006)
    m.block(stone,[x,.003,-.061],[1.831,.029,.547],.011)
    soilPipe(m,3.781,h)
  })
  const z = -n*(7+d/2)
  wall(s,`No. ${number} · mews`,2.8,z,half,d,h,[],0xcaa78f)
  if (n>0) {
    build(facade,'No. 14 · west party wall',m=>m.block(stucco,[-4.313,h/2,-d/2],[.174,h,d]))
  } else {
    const ends:Opening[] = [[0,.714,1.317,1.91],[-2.334,.714,1.317,1.91]]
    for (const y of [3.93,6.53,9.27]) for (const i of signs) ends.push([2.33*i,y,1.327,1.55])
    const flank = wall(s,'No. 27 · windows on the square',-6,z,-half,d,h,ends,0xd6ac99)
    sashes(flank,ends,s.late)
  }
  return streetDoor(s,number)
}

function neighbours(s:Stage,v:Visit, smoke:P[]) {
  // A corner terrace turns down one side of the square. There is depth
  // behind every window, even the ones at the far ends of the row.
  const frontage = [
    ...sequence(4,j=>[-9.5-j*7,-7,0,7,12-2*j]),
    [22.675,-7,0,8.65,16],
    [-25,7,pi,6,29],[-31,7,pi,6,31],
    ...sequence(3,j=>[-18+j*7.75,24.5,pi,7.75,33+j*2]),
  ]
  const rng = random(9758)
  for (const [x,z,yaw,w,num] of frontage) {
    const n = yaw===0 ? 1 : -1
    const h = num===12 || num===29 ? 11.741 : 9.199
    const g = group(s.fixed,x,0,z,yaw)
    g.name=`No. ${num} · the neighbouring houses`
    const centre = w/2-1.587, dx = -1.158, ww = w<6.3 ? 1.782 : 2.498
    const openings:Opening[] = [[dx,.621,ww,1.946]]
    const lights:Opening[] = []
    for (let j=0;j<(h>10 ? 3 : 2);j++) for (const k of signs) {
      const window:Opening = [k*w*.231,3.832+j*2.676,w<6.3 ? 1.33 : 1.491,1.742]
      ;(s.late && rng()>.56 ? lights : openings).push(window)
    }
    bond(g,w,h,[[centre,0,1.94,2.99],...openings,...lights],
      [0xe0d2c4,0xd6a38c,0xf7dab9,0xdad1cc][num%4])
    const porch = portico(g,centre,num)
    build(porch,'Neighbour · painted panel door',m=>doorPanel(m,
      enamel([0x183b37,0x623b36,0x24344a,0x212528][num%4])))
    sashes(g,openings,s.late)
    sashes(g,lights,s.late,'lit')
    build(g,'String courses and cobbled returns',m=>{
      for (let y=3.334;y<h;y+=2.66) cornice(m,tone(stone,.94),w,y,0,.213)
      m.block(tone(stucco,.27),[0,h/2,-1.35],[w,h,.193])
      m.block(tone(stucco,.33),[0,.528,-.643],[w,.106,.924])
      m.block(tone(stucco,.46),[0,h/2,-6.25],[w,h,.223])
      for (const k of signs) m.block(stoneware,[k*(w/2-.096),h/2,-3.055],[.184,h,6.17])
      soilPipe(m,-w/2+.144,h)
      m.at([dx,.448,0],origin,()=>guards(m,ww+.23))
    })
    if (!s.late && v.beat!=='practice') for (const k of signs) {
      flowers(g,dx+k*ww*.262,.515,.213,num%3 ? 0xe16d6a : 0xffeabd,false)
    }
    if (z<24) s.block(x,z-n*7,w,14.877)
    roof(g,w,h,6.25,smoke,s.late)
  }
}

function posts(s:Stage) {
  const rings=[new T.Vector3(-1.8,.48,-15.6),new T.Vector3(1.8,.48,16.8)]
  build(s.fixed,'Back yard · swivel ring and anchor bolts',m=>{
    m.turn(iron,origin,[[0,.146],[.021,.154],[.039,.114],[.068,.077],
      [.095,.083],[.121,.068],[.501,.062],[.526,.083],[.561,.086],[.58,.058]],24)
    m.flutes(iron,origin,14,[[.123,.072,0],[.152,.076,.009],[.39,.068,.008],[.421,.063,0]])
    m.hoop(bronze,[0,.536,0],.084,.009)
    m.bead(iron,[0,.605,0],.071,18,9)
    m.rod(bronze,[0,.532,.053],[0,.532,.145],.015,.012,18)
    m.at([0,.48,.149],front,()=>m.hoop(iron,origin,.052,.011,36,9))
    for (const i of signs) for (const j of signs) m.disc(bronze,[i*.091,.031,j*.087],.013,.021,6)
  },rings.map(({x,z})=>frame(x,0,z-.149)))
  for (const {x,z} of rings) s.block(x,z-.104,.305,.411)
  return rings[0]
}

function laundry(s:Stage) {
  const g = group(s.fixed,-4.41,0,-16.53)
  s.block(-4.41,-16.53,.861,4.622)
  build(g,'Deal props · sheets airing on the line',m=>{
    const line = (t:number):P=>[0,2.279-.122*sin(pi*t),4.373*(t-.5)]
    for (const k of signs) m.rod(oak,[0,.018,2.187*k],[0,2.4,2.187*k],.042,.032,15)
    m.tube(linen,sequence(69,i=>line(i/68)),.008,9,0,false,.031)
    if (s.late) return
    for (let i=0;i<3;i++) {
      const cloth = i===1 ? tone(linen,.89) : linen
      for (const side of signs) {
        m.patch(cloth,28,20,(u,t)=>{
          const [,y,z] = line(.054+i*.303+u*.254)
          const sway = sin(19*u+2*t)+.71*cos(11*u-4*t)
          const drape = (side===1 ? 1.421-.097*i : .135)*(1-t)
          return [side*.012+drape*(.088+.048*sway),y-drape,z+.039*drape*cos(5*t+u*2),.83+.111*sway,u,t]
        })
      }
      for (const u of [.02,.93]) {
        const [,y,z]=line(.054+i*.303+u*.254)
        for (const k of signs) m.block(oak,[.018*k,y-.016,z],[.014,.11,.023],.003)
        m.block(oak,[0,y+.025,z],[.04,.026,.022],.003)
      }
    }
  })
  floor(s,'Wash copper, cakes of starch and washboard',-3.275,-18.217,1.13,.854,.119,washday)
  floor(s,'Liza’s basket of pegs',-3.37,-17.317,.691,.524,-.27,m=>{
    basket(m,origin,.306,.251)
    for (let j=0;j<14;j++) m.at([.143*cos(j),.164+j*.007,.074*sin(j)],
      [0,.54*j,.157],()=>m.block(oak,origin,[.102,.018,.027],.004))
  })
}

function yards(s:Stage) {
  const ring = posts(s)
  laundry(s)
  for (const k of signs) {
    const limit=k<0 ? -20.04 : 22.061
    const n=k<0 ? 7.4 : 7.2, c=limit-k*n/2
    const boundary = wall(s,'Garden wall · blue engineering brick',-.61,limit,k<0?0:pi,10.783,2.38,[],0xc2afaf)
    build(boundary,'Blue bullnose coping',m=>m.block(slate,[0,2.419,0],[10.78,.093,.398],.016))
    const yaw=k<0 ? half : -half
    wall(s,'Walled yard · east return',-5.993,c,yaw,n,2.381,[],0xc99980)
    const path = k<0 ? -14.533 : 16.674
    const gap = 2.35, from=path+k*gap/2, length=Math.abs(limit-from)
    wall(s,'Open mews gate · eastern boundary',2.811,(limit+from)/2,half,length,1.91,[],0xad8f78)
    floor(s,'Coal scuttle and bent shovel',-5.193,k<0 ? -13.56 : 15.546,.536,.521,.362,coal)
    if (!s.late) {
      flowerBed(s.fixed,-2.773,limit-k*.699,4.315,.647,0,k<0?'blue':'rose')
      s.block(-2.773,limit-k*.699,4.559,.844)
    }
  }
  s.block(-.62,23.82,10.83,3.522)
  const rack = group(s.fixed,-4.868,0,18.66,half)
  s.block(-4.868,18.66,.812,3.197)
  build(rack,'Firewood, copper-scoured rims and stoneware crocks',m=>{
    for (const k of signs) {
      m.block(oak,[1.473*k,.604,0],[.115,1.217,.713],.007)
      m.block(oak,[0,k>0?1.213:.061,0],[3.09,.087,.726],.008)
    }
    for (let j=0;j<6;j++) for (let i=0;i<16-(j%2);i++) {
      const x=.169*(i-7.5+(j%2)/2)
      m.at([x,.191+j*.148,.267+.048*cos(9*j+4*i)],front,()=>{
        m.turn(tone(oak,.77+.128*sin(i)),origin,[[-.593,.081],[-.009,.084],[0,.078]],9)
        m.disc(tone(stoneware,1.63),[0,.003,0],.065,.011,11)
      })
    }
    for (let j=-3;j<=3;j++) {
      const p:P=[.376*j,1.257,0]
      m.turn(j%2?stoneware:stone,p,[[0,.098],[.057,.161],[.232,.155],[.271,.12],[.309,.138],[.313,.116],[.085,.12]],24)
      m.hoop(brass,[p[0],1.554,0],.13,.009,24)
    }
  })
  return ring
}

export function terrace(s:Stage,v:Visit,smoke:P[]) {
  neighbours(s,v,smoke)
  const door14 = residence(s,14,smoke)
  const door27 = residence(s,27,smoke)
  const ring = yards(s)
  return {door14,door27,ring,...nurseryWindow(s,v)}
}
