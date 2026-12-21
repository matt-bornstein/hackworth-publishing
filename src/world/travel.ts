import { SpotLight, type Group } from 'three'
import { design, headlampMount, type CarKind } from '../vehicles/design'
import type { Stage } from './stage'
import { actor, exchange, ivory, linen, motor, navy } from './acting'
import { house } from './architecture'
import { fifthAvenue } from './boroughs/avenue'
import { crossing } from './boroughs/bridge'
import { dayCoach } from './boroughs/coach'
import { puppyBasket } from './boroughs/displays'
import { wilsons } from './boroughs/garage'
import { wasteland } from './boroughs/industrial'
import { passing } from './boroughs/passing'
import { promenade } from './boroughs/promenade'
import { railway } from './boroughs/rail'
import { skyline } from './boroughs/skyline'
import { terminal } from './boroughs/terminal'
import { horse, victoria } from './boroughs/victoria'
import { tree } from './garden'
import { runningGear } from './gatsby/chassis'
import { road, score } from './gatsby/score'
import { coalDistrict } from './journeys/coal'
import { convoy } from './journeys/convoy'
import { forties } from './journeys/forties'
import { fayDistrict } from './journeys/louisville'
import { lakeWalk } from './journeys/park'
import { automobile, carFootprint, crossingCar, occupants } from './journeys/traffic'
import { group, half, PI, spark } from './workshop'

export { horse }

export function avenue(s: Stage) {
  fifthAvenue(s)
  const g = s.fixed
  s.view(.63, -.27, -.3, -5.12, 1.27)
  if (s.id === 'taxi') {
    actor(s, 'myrtle', -.745, -4.4, [.82, -4.7], 'listen', { mark: 908, color: '#845337' })
    actor(s, 'henry', .96, -4.68, [-.64,-4], 'idle', { name: 'The dog seller', mark: 922 })
    const basket=group(s.live)
    basket.name='The dog seller’s basket'
    puppyBasket(group(basket,-.597,-.782,4.497))
    actor(s, 'tom', .15, -5.73, [1,-4.51], 'listen', { mark: 959 })
    actor(s, 'nick', 1.94, -5.46, [1,-4], 'listen')
    automobile(s,'taxi',-2.71,-2.65,half,[['Myrtle’s taxi driver',navy]])
    s.point(950, 'The Airedale', .71, -4.51, 1.07)
    s.view(3.18, -.99, 0, -4.76)
  } else if (s.id === 'october') {
    exchange(s, 'tom', 'nick', 1.66, -5.48, { mark: 6329 }, { mark: 6360 })
    tree(g, 7.44, -4.88, 8.46, true)
    s.point(6375, 'The jeweler’s', 0, -7.74, 2.198)
    automobile(s,'coupe',6,-2.64,half)
  } else {
    actor(s, 'nick', -4.76, -5.311, half, 'walk', { mark: 1970, color: navy })
    s.point(1984, 'The theatre lights', 5.42, -7.11, 2.5)
    automobile(s,'taxi',5.42,-1.79,-half,[['A Broadway cabman',navy],['A theatre-goer','#623a54',true]])
  }
  const cab = motor(s, 'ford', 0, 2.64, half)
  occupants(s,cab,'ford',[['A Fifth Avenue motorist','#483f35']])
  crossingCar(s,cab,'ford',t=>(t*4.88+60)%148-74)
  forties(s)
}

// Both beams and both targets ride on the chassis. A narrower dipped beam
// fills in the edge of the shadow cast by the main headlamp.
function headlights(s: Stage, car: Group, kind: CarKind) {
  const { offset, height, radius, z } = headlampMount(design(kind))
  const lens = z + radius*.57
  const color = 0xffdeaa
  s.practical('Headlamp', {
    parent: car, at: [offset,height,lens], aim: [offset+.25,0,lens+8],
    color, intensity: 94, range: 16, angle: .44, near: .13,
  })
  const dipped = new SpotLight(color, 37, 11, .39, .61)
  dipped.position.set(-offset,height,lens)
  dipped.target.position.set(-offset-.28,0,lens+5.9)
  car.add(dipped,dipped.target)
  for (const side of [-1,1]) spark(car,side*offset,height,lens,color,.89,.58)
}

export function riding(s: Stage) {
  const bridge = ['bridge', 'astoria', 'homeward'].includes(s.id)
  if (bridge) crossing(s)
  else passing(s,false)
  const otherCar = s.id === 'pursuit' || s.id === 'astoria' || s.id === 'homeward'
  const driver = s.id === 'driving'
  const kind=driver ? 'roadster' : s.id === 'homeward' ? 'coupe' : 'gatsby'
  const car = motor(s, kind, 0, 0, half,
    driver ? ['jordan', 'nick'] : !otherCar ? ['gatsby','nick'] : ['tom','nick','jordan'])
  if (s.id === 'homeward') headlights(s,car,'coupe')
  car.name='Touring car'
  score(s).block(car,design(kind).width,design(kind).length)
  const wheels=runningGear(car,kind)
  s.follow(s.setting.line, driver ? 'Jordan at the wheel' : otherCar ? 'Tom Buchanan' : 'Gatsby and Nick', car, 2.07)
  s.view(3.09, driver ? -3.25 : 4.35, .11, .02, 1.16)
  if (s.id === 'ride') {
    s.point(2248, 'Gatsby’s medal', -.2, .19, 1.59)
    s.point(2295, 'The road to New York', 11, .5)
  }
  if (s.id === 'bridge') s.point(2326, 'The Manhattan skyline', 0, -18, 3)
  if (s.id === 'astoria') {
    const coupe = motor(s, 'coupe', .63, -3.21, half, ['daisy', 'gatsby'])
    s.follow(4390, 'The blue coupé', coupe, 2.34)
    coupe.name='The blue coupé'
    score(s).block(coupe,1.9,4.95)
  }
  convoy(s,bridge)
  road(s,d => {
    for(const wheel of wheels)wheel.rotation.x=d/design(kind).radius
    car.rotation.z = Math.sin(d * 1.511) * .0036
    car.position.y = Math.abs(Math.sin(d * .766)) * .017
  })
}

export function valley(s: Stage) {
  wasteland(s)
  railway(s,true)
  wilsons(s)
  motor(s, 'ford', 5.69, -9.69, -.11)
  s.block(5.69, -9.69, 1.971, 4.23)
  if (s.id === 'ashes' || s.id === 'walk') {
    s.view(1.53, 4.31, -2.78, -3.472, 2.788)
    s.point(794, 'Doctor T. J. Eckleburg', -8.684, -9.77, 5.82)
    if (s.id === 'walk') {
      actor(s, 'george', 3, -1.7, -half, 'walk', { mark: 5699 })
    } else {
      actor(s,'nick',-6.112,-12.9,-.55,'sit',{mark:782})
      actor(s,'tom',-4.961,-12.9,-.55,'sit',{mark:811})
      s.point(825, 'Wilson’s garage', 3.66, -5.72, 2.24)
    }
  } else if (s.id === 'garage' || s.id === 'wilson') {
    const mourning = s.id === 'wilson'
    actor(s, 'george', 2.17, -8.52, [3.661,-7.21], mourning ? 'sitWeep' : 'listen', { mark: s.setting.line })
    actor(s, mourning ? 'guest' : 'tom', 3.792, -7.49, [2.17,-8.52], 'listen', { mark: mourning ? 5554 : 844, name: mourning ? 'Michaelis' : 'Tom Buchanan' })
    if (mourning) {
      s.point(5679, 'The eyes over the ashes', -8.684, -9.77, 5.827)
    } else {
      actor(s, 'myrtle', 2.201,-11.121,0, 'idle', { mark: 859, color: navy })
      actor(s, 'nick', 1.62, -6.51, [3.792,-7.49], 'idle')
      s.point(887, 'The road', .51, -.22)
    }
    s.view(3.02, -4.364, 2.981, -8.356)
  } else if (s.id === 'accident') {
    const car = motor(s, 'gatsby', 0, -1.62, half, ['daisy','gatsby'])
    car.name='The yellow car'
    actor(s, 'myrtle', 2.07, -4, 0, 'run', { mark: 4868 })
    headlights(s,car,'gatsby')
    score(s).block(car,2,5.9)
    s.follow(4871, 'The yellow car', car)
    s.view(3.682, 5.942, 1.491, -1.625)
  } else {
    const crowd = s.id === 'crowd'
    motor(s, crowd ? 'coupe' : 'gatsby', .23, -.714, -half)
    carFootprint(s,crowd ? 'coupe' : 'gatsby',.23,-.714,-half)
    actor(s, 'george', 2.739, -4.353, [.75, -3.13], crowd ? 'weep' : 'talk', { mark: s.setting.line })
    actor(s, 'tom', 1.426, -2.572, [2.739,-4.353], 'listen', { mark: crowd ? 4914 : 4295 })
    actor(s, 'nick', -.98, -2.14, [2.7,-4], 'idle')
    if (crowd) {
      actor(s, 'guest', 3.11, -2.336, [1.4,-3.5], 'talk', { mark: 4973, name: 'A witness' })
      actor(s, 'lady', 2.88, -5.32, [3,-4], 'weep', { name: 'A grieving neighbour', color: '#603d3f' })
      actor(s, 'guest', 1.93, -5.44, [3,-4], 'kneel', { name: 'A kneeling motorist', color:'#4b5258' })
    } else {
      s.point(4326, 'The road to the city', -10, .5)
      s.point(4339, 'The upstairs window', 6.51, -5.62, 5.94)
    }
    s.view(-2.786, -4.24, 1.629, -2.88)
  }
  coalDistrict(s)
}

export function station(s: Stage) {
  const night = s.id === 'winter'
  const traveling = s.id === 'train' || s.id === 'louisville'
  if (traveling) {
    dayCoach(s)
    actor(s, s.id === 'train' ? 'nick' : 'gatsby', -1.058, -.08, PI, 'sit', { mark: s.setting.line, color: linen })
    actor(s, 'lady', 1.053, -.08, PI, 'sit', {
      color: '#aa8069', name: s.id === 'train' ? 'The woman in a shirtwaist' : 'A Louisville traveller',
    })
    s.view(0, -2.128, -.91, -.072, 1.113)
    s.point(s.id === 'train' ? 3941 : 5412, 'The passing landscape', -1.65, -.78)
  } else {
    terminal(s)
    actor(s, 'nick', .702, .1, 0, night ? 'idle' : 'sit', { mark: s.setting.line, color: navy, prop: night ? 'suitcase' : undefined })
    actor(s, 'guest', -9,-1.46,half, 'walk', { name: 'A departing passenger', prop: 'suitcase' })
    if (night) s.point(6249, 'The train west', -.87, -1.99, 1.5)
    s.view(-2.51, 3.617)
  }
}

export function suburb(s: Stage) {
  const park = s.id === 'park'
  const yard = s.id === 'fay'
  promenade(s,park)
  const g = s.fixed
  if (!park) house(g, 'fay', 0, -10, 0, s.late)
  else skyline(g, -42, true, .9)
  if (park) {
    const mare=horse(s.live,2.71,0,half,true,true)
    mare.name='The carriage horse'
    const carriage=victoria(s.live)
    carriage.name='The Victoria'
    score(s).block(mare,.929,2.763)
    score(s).block(carriage,1.993,2.917)
    actor(s,'nick',-.54,.358,1.76,'sit',{ y:.637, mark:2680 })
    actor(s,'jordan',-.54,-.358,1.42,'sit',{ y:.637, color:ivory, mark:2694 })
    s.view(2.78,4.92,.24,0,1.42)
  } else if (s.id === 'roadster') {
    motor(s,'roadster',0,-2.78,1.19,['daisy','gatsby'])
    carFootprint(s,'roadster',0,-2.78,1.19)
    actor(s,'jordan',.91,-5.076,[0,-2.78],'listen',{mark:2562})
    s.point(2578,'Daisy’s white roadster',0,-2.78,1.87)
    s.view(2.68,-6.38,.53,-2.88)
  } else {
    const distance = yard ? .84 : .226
    for (const k of [-1, 1]) {
      actor(s,k===1?'daisy':'gatsby',k*distance,-5.742,-k*half,yard?'listen':'embrace',
        { color:k===1?ivory:'#756a4b',mark:k===1?s.setting.line:s.setting.line+7,y:.041 })
    }
    s.view(.91,-1.86,yard?.08:-1.776,-5.732)
  }
  if(park) lakeWalk(s)
  else fayDistrict(s)
}
