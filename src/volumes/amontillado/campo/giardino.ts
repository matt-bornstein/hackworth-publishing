import { brass, tone } from '../../../furniture/finishes'
import { garland, leaf, rosette, shell } from '../../../furniture/ornament'
import { front, pi, radial, signs, type Workshop } from '../../../furniture/workshop'
import { flowerBed, hedge, tree, urn } from '../../../world/garden'
import { fountain, sundial } from '../../../world/grounds/sculpture'
import type { Stage } from '../../../world/stage'
import { half } from '../../../world/workshop'
import { carve, frame, istria, panel, porphyry, rosso, station, stone, verde, zero } from './stonework'

function seat(m: Workshop) {
  m.block(istria,[0,.451,0],[1.896,.12,.612],.021,.066)
  for (const k of signs) {
    m.block(rosso,[0,.46,k*.305],[1.724,.046,.014],.004)
    m.at([k*.664,0,0],[0,k*half,0],()=>{
      m.block(porphyry,[0,.039,0],[.579,.078,.207],.012)
      panel(m,stone,[[-.23,.081],[.23,.081],[.217,.138],[.155,.183],[.149,.267],[.249,.348],
        [.244,.407],[-.246,.407],[-.25,.349],[-.149,.279],[-.144,.18],[-.219,.141]],-.09,.091)
      shell(m,[0,.143,.091],.206,stone)
    })
    m.at([k*.81,0,0],[0,k*half,0],()=>{
      panel(m,stone,[[-.291,.502],[.246,.502],[.287,.577],[.253,.681],[.161,.712],
        [-.121,.696],[-.264,.784],[-.288,.814]],-.081,.081)
      rosette(m,[.14,.608,.087],.081,stone)
    })
  }
  m.at([0,.456,-.264],[-.177,0,0],()=>{
    m.block(stone,[0,.188,0],[1.714,.414,.107],.016)
    m.block(istria,[0,.392,0],[1.851,.064,.152],.012)
    garland(m,[0,.174,.062],1.372,stone)
    m.at([0,.202,.051],front,()=>{
      m.disc(verde,zero,.117,.044,28)
      m.hoop(brass,[0,.026,0],.107,.009)
    })
    rosette(m,[0,.211,.079],.096)
  })
}

function borders(s: Stage) {
  const garden = station(s.fixed,'Giardino · the parterres beyond the loggia')
  const places = []
  // Structure the garden around the clear cross-aisles of the four arches.
  for (const [x,z,h] of [[-10.55,-16.04,6.83],[6.042,-18.411,7.1]]) {
    s.block(x,z,2.085,2.084)
    tree(garden,x,z,h)
    flowerBed(garden,x,z,1.843,1.811)
    places.push(frame(x,0,z))
  }
  carve(garden,'Tree basins · cut Istrian kerbs',m=>{
    for (const k of signs) {
      for (let i=0;i<4;i++) {
        m.block(stone,[(i-1.5)*.52,.083,k*.974],[.513,.174,.129],.014)
        m.block(stone,[k*.974,.081,(i-1.5)*.451],[.129,.17,.445],.014)
      }
    }
  },places)
  for (const [x,z,d] of [[-2.795,-16.647,2.153],[5.9,-15.659,1.283]]) {
    hedge(garden,x,z,d,.684,half)
    flowerBed(garden,x+.552,z,d,.427,half)
    s.block(x+.154,z,1.344,d+.297)
  }
  const seats = []
  for (const [x,z,yaw] of [[-6.362,-20.267,0],[5.627,-20.274,0],[-8.531,9.856,pi]]) {
    s.block(x,z,1.922,.754)
    seats.push(frame(x,0,z,yaw))
  }
  carve(garden,'Serene seats · carved limestone and verde antico',seat,seats)
  for (const [x,z] of [[2.081,-15.864],[-2.454,-18.951],[-4.882,8.984],[20.741,-16.86],[21.912,9.766]]) {
    urn(garden,x,z)
    s.block(x,z,1.15,1.073)
  }
}

function cistern(m: Workshop) {
  // A rainwater well-head on the approach to the bridge. Flutes, the
  // lid's hinge pin and the lifted rim turn a shut cistern into a seat.
  m.block(tone(porphyry,.89),[0,.076,0],[1.635,.156,1.635],.037,.099)
  m.turn(stone,zero,[[.149,.757],[.17,.754],[.211,.724],[.268,.721],[.29,.627],[.315,.611]],48)
  m.flutes(istria,zero,18,[[.309,.602,.009],[.428,.564,.023],[.752,.633,.039],[.784,.641,.002]],.12)
  m.turn(stone,zero,[[.78,.64],[.824,.684],[.868,.687],[.892,.734],[.979,.729],
    [1.004,.684],[1.016,.511],[1.002,.482],[.952,.479]],48,1,false)
  m.disc(verde,[0,.981,0],.482,.039,44)
  radial(6,a=>m.at(zero,[0,a,0],()=>{
    leaf(m,stone,[0,.357,.586],.372,.111)
    shell(m,[0,.749,.645],.174,stone)
  }))
  for (const k of signs) m.block(brass,[k*.127,1.011,-.182],[.044,.022,.568],.009)
  m.rod(verde,[-.209,1.047,-.426],[.206,1.047,-.426],.025)
  m.at([0,1.018,.307],front,()=>m.hoop(brass,zero,.108,.016))
}

export function gardens(s: Stage) {
  borders(s)
  fountain(s,-6.3,-17.461,.622)
  sundial(s,2.612,-18.493)
  const well = station(s.fixed,'Pozzo · the covered cistern',19.97,8.977)
  carve(well,'Water leaves on the well-head',cistern)
  s.block(19.97,8.977,1.636,1.636)
  s.hideaway(-11.482,-18.826,half)
}
