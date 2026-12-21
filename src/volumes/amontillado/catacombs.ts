import { pi, signs, type P } from '../../furniture/workshop'
import type { Stage } from '../../world/stage'
import { half } from '../../world/workshop'
import { boneWall, tun, rack, crest } from './crypt-stock'
import { at, ease } from './phrasing'
import type { Visit } from './story'
import { basin, press, sump } from './vaults/cellar'
import { court } from './vaults/courts'
import { beyond, grille } from './vaults/grille'
import { tablet } from './vaults/inscriptions'
import { lamp } from './vaults/lamp'
import { cramp, pier, table, wall } from './vaults/masonry'
import { kneeler, ledger, tomb, urns } from './vaults/memorial'
import { recess } from './vaults/recess'
import { beard, web } from './vaults/salt'
import { landing, stair } from './vaults/stair'
import { drip, saltTip } from './vaults/water'
import { footprint, lime, Yard, zero } from './vaults/yard'

const { sin,cos } = Math

function bones(s: Stage, x: number, z: number, yaw: number, w: number, h: number) {
  boneWall(s.fixed,x,s.heightAt(x,z),z,yaw,w,h)
  footprint(s,x+.175*sin(yaw),z+.175*cos(yaw),yaw,w,.35)
}

function cask(s: Stage, x: number, z: number, yaw: number, scale = 1) {
  tun(s.fixed,x,s.heightAt(x,z),z,yaw,scale)
  footprint(s,x,z,yaw,1.036*scale,1.268*scale)
}

function bottles(s: Stage) {
  rack(s.fixed,-1.535,0,.24,half)
  footprint(s,-1.535,.24,half,1.8,.8)
}

// A stone curtain between bays. Face the joint beds outwards on BOTH
// aisles: the reader can always circle round the end of the screen.
function screen(yard: Yard, x: number, z: number, run: number, top: number) {
  for (const k of signs) wall(yard,[x+.205*k,0,z],k*half,run,top,'ashlar',.22)
}

function seep(yard: Yard, [x,y,z]: P, yaw: number, length: number, rx: number, rz: number) {
  beard(yard,[x,y,z],yaw,.357,length,1)
  drip(yard.s,[x,y-length,z],rx,rz)
}

/** First cellar. The broad crossing is open on either side of the pilaster
 * carrying the bottle bank. A second way round runs behind the burial wall. */
function nitre(yard: Yard) {
  const {s} = yard
  s.bounds = [-7.2,7.2,-8.76,9.24]
  court(yard,{xs:[-7.2,-2.6,2.6,7.2],zs:[-8.76,-4.26,.24,4.74,9.24],
    spring:2.57,rise:1.62,specialPiers:[[-2.6,.24]],through:[[0,-8.76]]})
  beyond(yard,-8.76,5.2,2.57,1.62)
  for (let i=-1;i<=1;i++) cask(s,1.236*i,-11.16,0,.989+.076*i)
  pier(yard,[-2.588,0,-.115],2.57,1.304,2.95)
  bottles(s)
  web(yard,[-1.932,1.685,.24],half,1.871,.942)
  web(yard,[-1.934,1.482,-1.153],half,.791,1.174,1)
  web(yard,[-2.588,1.56,1.357],0,1.167,1.181,1)
  web(yard,[-2.588,.807,-1.588],pi,.798,.696,2)
  web(yard,[2.21,1.288,.24],-half,.656,1.381,2)
  yard.piece('Dovetails in a split pier',[-2.588,0,1.354],0,m=>{
    cramp(m,[-.174,.887,0],-.086)
    cramp(m,[.224,1.991,0],.16)
  })
  screen(yard,2.6,-6.51,4.5,4.19)
  bones(s,2.389,-6.51,-half,3.58,2.65)
  screen(yard,2.6,-.909,2.298,3.043)
  bones(s,2.389,-1.131,-half,1.82,2.573)
  bones(s,-4.91,-8.752,0,3.56,2.316)
  for (let i=0;i<3;i++) {
    cask(s,6.393,1.342+1.141*i,-half,[1.07,.94,.87][i])
    cask(s,-6.334,-3.09+1.137*i,half,[.88,.92,1.113][i])
  }
  cask(s,3.572,-6.47,half)
  cask(s,2.5,-2.649,-half,.92)
  cask(s,-1.651,8.562,pi,.919)
  press(yard,[5.397,0,-6.816],0)
  basin(yard,[7.2,0,-1.068],-half)
  sump(yard,[-4.948,0,6.946],pi)
  kneeler(yard,[-4.853,0,-6.91],0)
  tablet(yard,[-7.2,1.751,2.493],half,'ORA·PRO·NOBIS','MDCLXX')
  urns(yard,-6.54,2.493,half,1.128)
  seep(yard,[1.45,3.674,.24],half,.217,.311,.574)
  seep(yard,[-4.9,3.947,-4.26],half,.177,.661,.491)
  seep(yard,[4.9,3.947,4.74],half,.237,.462,.632)
  lamp(yard,-7.2,1.69,-6.429,half)
  lamp(yard,7.2,1.751,-5.106,-half)
  lamp(yard,-2.6,1.627,5.131,0,1.73)
  lamp(yard,1.63,1.784,-12.38,0,2.69)
  s.hideaway(5.91,8.19,pi)
}

/** The long heraldic gallery. Wine and the dead share the same arcade;
 * walk through the breaks between the puncheons into the side chapels. */
function arms(yard: Yard) {
  const {s} = yard
  s.bounds = [-6.85,6.85,-13.99,7.51]
  court(yard,{xs:[-6.85,-2.27,2.27,6.85],zs:[-13.99,-9.69,-5.39,-1.09,3.21,7.51],
    spring:2.92,rise:1.331,specialPiers:[[2.27,-1.09]]})
  pier(yard,[2.13,0,-1.09],2.92,1.90,.98)
  crest(s.fixed,1.77,1.67,-.60,0)
  s.block(1.77,-.51,1.3,.18)
  screen(yard,-2.27,1.06,4.3,4.251)
  screen(yard,2.27,-7.54,4.3,4.251)
  screen(yard,-2.27,-11.84,4.3,4.251)
  screen(yard,-2.27,-2.224,2.268,2.844)
  bones(s,-2.061,1.06,half,3.453,2.713)
  bones(s,-2.061,-2.432,half,1.763,2.593)
  bones(s,2.061,-7.54,-half,3.453,2.861)
  bones(s,-2.061,-11.84,half,3.453,2.561)
  bones(s,-6.836,-3.24,half,3.372,2.149)
  bones(s,4.56,7.501,pi,3.524,2.52)
  for (const k of signs) {
    cask(s,2.054*k,-3.27+k*.618,-k*half,.976+.093*k)
    cask(s,5.914*k,-11.804+k*.569,-k*half,1.128)
    for (let j=0;j<3;j++) cask(s,3.34*k,-8.621+j*1.111,k*half,[.896,1.065,.972][j])
  }
  cask(s,-3.237,.641,-half,.961)
  cask(s,2.17,.671,-half,.886)
  cask(s,2.061,-4.128,-half,1.097)
  tablet(yard,[0,1.836,-13.99],0,'MONTRESOR','MDCLXV')
  tomb(yard,[0,0,-12.884],0,'MDCLXV')
  kneeler(yard,[0,0,-11.399],0)
  ledger(yard,0,-8.617,0,'MDCIII')
  grille(yard,[4.56,0,3.21],4.58,2.92,1.331)
  urns(yard,4.56,6.311,pi,1.145)
  kneeler(yard,[4.56,0,5.156],pi)
  basin(yard,[6.85,0,1.118],-half)
  press(yard,[-5.611,0,-7.394],half)
  tablet(yard,[-4.56,1.56,7.51],pi,'PAX','MDCXLI')
  tomb(yard,[4.931,0,-3.276],-half,'MDCXL')
  web(yard,[2.48,1.57,-7.59],half,2.39,.789,1)
  web(yard,[2.844,1.353,-.602],0,.431,1.349)
  web(yard,[-1.884,1.42,-5.39],half,.708,1.643,2)
  web(yard,[-6.847,1.617,1.36],half,2.412,1.316)
  seep(yard,[-1.22,3.811,-1.09],half,.239,.386,.57)
  seep(yard,[1.188,3.846,-5.39],half,.214,.409,.637)
  seep(yard,[4.56,4.002,-9.69],half,.306,.614,.417)
  lamp(yard,-1.88,1.761,-9.69,half,2.52)
  lamp(yard,6.85,1.814,-3.151,-half,2.37)
  lamp(yard,-6.85,1.752,4.767,half)
  lamp(yard,2.27,1.746,3.599,0)
  s.hideaway(-5.53,6.504,pi)
}

/** Under the river. The encrustation has grown from a web to long
 * pendants on the cornices, feeding the pools at the foot of the bones. */
function sign(yard: Yard) {
  const {s} = yard
  s.bounds = [-6.6,6.6,-15.6,7.4]
  stair(yard)
  court(yard,{xs:[-6.6,-2.15,2.15,6.6],zs:[-3,2.2,7.4],spring:2.43,rise:1.36,through:[[0,-3]]})
  court(yard,{xs:[-5.99,-2.15,2.15,5.99],zs:[-15.6,-11],spring:2.353,rise:1.127,
    floor:landing,through:[[0,-11]]})
  for (const k of signs) {
    screen(yard,k*2.15,-.4,5.2,3.79)
    yard.piece('Cleaving shelf of salt and lime',[k*1.79,2.391,-.4],-k*half,m=>{
      table(m,lime,zero,4.05,.362,[[-.043,.032],[-.02,.044],[.015,.031],[.023,.008],
        [.054,.014],[.095,.049],[.122,.051],[.146,.003]])
    })
    for (let j=-2;j<=2;j++) {
      beard(yard,[k*1.614,2.374,j*.767-.403],-k*half,.907,.34+.11*cos(j*5+k),j%2?1:0)
      web(yard,[k*2.356,1.186,j*.787-.41],k*half,.865,1.941,Math.abs(j))
    }
    web(yard,[k*1.705,landing+1.517,-7.72],-k*half,.846,.74,2)
    beard(yard,[k*.661,1.523,-8.36],half,.31,.351,k>0?1:0)
    cask(s,k*5.68,-1.934,-k*half,.963)
  }
  bottles(s)
  beard(yard,[.096,3.798,-1.71],0,1.481,.818)
  beard(yard,[.364,3.762,-1.784],.074,1.094,.587,1)
  // Longest tip over Montresor's upturned hand at “trickle”.
  const [x,y,z]=saltTip
  beard(yard,[x,y+.65,z],.291,.791,.65)
  web(yard,[-1.943,1.657,.034],half,2.331,.957)
  web(yard,[-1.943,1.19,-1.751],half,1.236,1.527,2)
  web(yard,[-1.943,1.021,1.483],half,.568,1.593,1)
  bones(s,1.939,-.4,-half,4.316,2.34)
  bones(s,-4.071,-15.594,0,2.948,2.54)
  bones(s,5.986,-13.31,-half,3.71,2.471)
  sump(yard,[-4.513,0,-.182],half)
  basin(yard,[6.6,0,.024],-half)
  grille(yard,[4.375,0,2.2],4.45,2.43,1.36,true)
  tablet(yard,[4.375,1.62,7.4],pi,'OSSA','MDCLXII')
  urns(yard,4.375,6.62,pi,1.151)
  kneeler(yard,[4.386,0,5.19],pi)
  cask(s,-5.669,5.221,half,.988)
  cask(s,-5.669,6.374,half,.944)
  tablet(yard,[4.043,landing+1.771,-15.6],0,'PAX','MDCVII')
  tomb(yard,[-4.127,landing,-12.143],pi,'MDCX')
  seep(yard,[1.567,2.402,-1.638],-half,.438,.228,.554)
  seep(yard,[-1.557,2.402,-1.395],half,.441,.311,.546)
  seep(yard,[.874,3.439,2.2],half,.443,.643,.736)
  seep(yard,[1.074,1.446,-7],half,.297,.314,.416)
  seep(yard,[.118,.429,-11],half,.391,.498,.413)
  lamp(yard,-6.6,1.74,1.063,half,1.82)
  lamp(yard,6.6,1.643,3.998,-half,1.793)
  lamp(yard,-2.15,landing+1.764,-11.39,pi,1.14)
  lamp(yard,1.036,landing+1.715,-15.6,0,1.934)
  s.hideaway(4.193,-14.52,0)
}

/** The interior crypt and the larger gallery beyond the doorway persist
 * across all three cuts. Water spreads; the last lights burn down. */
function crypt(yard: Yard, v: Visit) {
  const {s} = yard
  s.bounds = [-7.8,7.8,-1.2192,16.4]
  recess(yard)
  court(yard,{xs:[-7.8,-3.3,3.3,7.8],zs:[7.4,11.9,16.4],spring:2.54,rise:1.224,through:[[0,7.4]]})
  for (const k of signs) {
    bones(s,3.294*k,1.065,-k*half,1.444,2.813)
    bones(s,3.294*k,3.636,-k*half,3.686,3.299)
    bones(s,3.294*k,6.158,-k*half,1.347,2.854)
    bones(s,2.377*k,7.162,pi,1.038,2.843)
    web(yard,[.458*k,1.326,-.594],-k*half,.741,.622,k>0?1:0,.48)
    web(yard,[2.674*k,1.916,-.155],0,.679,1.131,2)
    web(yard,[7.796*k,1.62,9.914],-k*half,1.641,1.28,1)
  }
  web(yard,[-.065,1.877,-1.217],0,.593,.366,1,.43)
  web(yard,[.128,.31,-1.217],0,.564,.487,2,.38)
  // A chapel behind the grille, a stone sink at the head of the other
  // aisle, and a second, older burial in the arcade opposite the door.
  grille(yard,[-5.55,0,11.9],4.5,2.54,1.224)
  tablet(yard,[-5.55,1.869,16.4],pi,'MONTRESOR','MDXC')
  tomb(yard,[-5.55,0,15.268],pi,'MDXC')
  kneeler(yard,[-5.55,0,13.625],pi)
  basin(yard,[5.55,0,16.4],pi)
  tablet(yard,[5.55,1.631,7.4],0,'PVLVIS','MDCI')
  urns(yard,5.55,8.124,0,1.17)
  urns(yard,-5.55,8.135,0,1.107)
  ledger(yard,0,13.66,pi,'MDCXIX')
  ledger(yard,1.795,13.66,pi,'MDCXL')
  const hour = v.beat==='trap'?0:v.beat==='wall'?1:2
  const stain = .185+.073*hour
  seep(yard,[-2.63,3.191,.751],.732,.362,stain,.241+.119*hour)
  seep(yard,[2.582,3.217,6.596],.732,.291,stain,.367+.102*hour)
  if (hour) seep(yard,[-1.3,3.436,11.9],half,.356,.348,.496)
  if (hour===2) seep(yard,[5.55,3.516,11.9],half,.296,.618,.511)
  const flames = [
    lamp(yard,-7.8,1.707,13.56,half,1.937-.302*hour),
    lamp(yard,7.8,1.639,9.322,-half,1.822-.297*hour),
    lamp(yard,7.8,1.687,15.402,-half,1.328-.213*hour),
    lamp(yard,0,1.751,16.4,pi,1.896-.283*hour),
  ]
  if (hour===2) {
    const age = yard.weathering(), after = at(89,'For the half'), century = at(89,'century')
    s.script?.details.push((_,line)=>{
      const years = ease(line-10000,after,century)
      age(years)
      for (const burn of flames) burn(1-years)
    })
    s.hideaway(-1.66,15.45,pi)
  } else if (hour) s.hideaway(6.79,14.176,-half)
  else s.hideaway(-6.79,9.59,half)
}

export function catacombs(s: Stage, v: Visit) {
  s.inside = s.shelter = true
  const yard = new Yard(s)
  switch (v.beat) {
    case 'nitre': nitre(yard); break
    case 'arms': arms(yard); break
    case 'sign': sign(yard); break
    case 'trap': case 'wall': case 'midnight': crypt(yard,v); break
    default: throw new Error(`Not an underground visit: ${v.id}`)
  }
  yard.fire()
}
