import {
  O, atan2, bezel, blueSteel, boxwood, brass, cherry, coral, cos, cycle, damson, disc, ease, ebony,
  gilt, ink, jade, jewel, leaf, lemon, milk, nickel, oval, paper, pi, pink, plate, plum, post,
  radial, ring, rose, screw, sea, sequence, signs, sin, sky, stroke, tau, teak, tone, umber,
  walnut, wave, wire, type Drawer, type P, type Paint, type Workshop, type XY,
} from './bench'
import { acorn, blossom, bow, hat, heart, petal, shoe, skeleton, star } from './notions'
import { pivot } from './tide-parts'

function tart(m:Workshop) {
  m.turn(milk,O,[[0,74],[6,82],[12,58],[24,28],[41,21],[54,39],[63,97],[70,99],[74,91]],42)
  for(const [y,r] of [[7,78],[48,29],[71,98]])m.hoop(gilt,[0,y,0],r,2.8,43)
  m.flutes(boxwood,[0,73,0],28,[[0,72,1],[5,81,6],[24,88,9],[29,82,0]])
  m.disc(damson,[0,95,0],77,12,41)
  radial(11,(a,i)=>m.at([53*sin(a),103,53*cos(a)],[.24,a,0],()=>{
    m.bead(i%2?plum:damson,O,15,16,9)
    for(let j=0;j<4;j++)m.bead(ink,[4*sin(j*pi/2),14,4*cos(j*pi/2)],3.1)
  }))
  for(const k of signs)for(let i=-2;i<=2;i++)m.at([0,107+k*3,0],[0,.68*k,0],()=>{
    const l=79-6*i*i
    m.tube(boxwood,[[i*21,-6,-l],[i*21,8,0],[i*21,-6,l]],6,9,17)
  })
}

function teapot(m:Workshop) {
  m.turn(jade,O,[[-92,69],[-85,77],[-78,63],[-59,89],[-20,107],[18,103],[56,77],
    [67,49],[72,57],[80,54],[80,48],[63,43],[36,82,.4]],42,1,false)
  m.disc(umber,[0,-91,0],69,4,35)
  for(const [y,r] of [[-84,76],[-57,90],[25,98],[75,57]])m.hoop(gilt,[0,y,0],r,3,44)
  // Two walls in the spout, with a rolled lip instead of a plug.
  m.tube(jade,[[71,-34,0],[121,-18,0],[141,34,0],[167,66,0],[186,75,0]],
    [35,28,20,16,19],21,34)
  m.at([186,75,0],[0,0,-1.13],()=>{
    m.hoop(gilt,O,18,3)
    m.turn(umber,O,[[-17,13,.42],[1,16]],23,1,false)
  })
  m.tube(rose,[[-59,52,0],[-109,78,0],[-160,52,0],[-165,-10,0],[-125,-51,0],[-83,-64,0]],
    [12,11,15,17,10,7],14,36)
  for(const k of signs)m.at([0,-15,k*105],[0,k<0?pi:0,0],()=>{
    blossom(m,O,milk,38,8)
    for(const j of signs)m.tube(gilt,[[j*31,4,-3],[j*58,7,-16],[j*72,30,-31]],2,6,13)
  })
}

function toast(m:Workshop) {
  const crust:XY[]=[[-67,0],[-72,90],[-83,103],[-84,126],[-73,144],[-42,151],
    [42,151],[73,144],[84,126],[83,103],[72,90],[67,0]]
  plate(m,teak,0,32,crust)
  for(const k of signs) {
    const crumb=crust.map<XY>(([x,y])=>[x*.91,8+y*.9])
    plate(m,boxwood,k*16,3,crumb)
    wire(m,walnut,16*k,crust,2)
    for(let i=0;i<71;i++)m.bead(i%3?teak:paper,[(i*41%119)-59,15+i*31%120,17*k],
      [1.7+.66*(i%3),2+i%3,1.9])
  }
}

function pantryDoor(m:Workshop,k:number) {
  for(let i=0;i<5;i++) {
    const x=-k*(i*26+15)
    m.block(i%2?teak:walnut,[x,0,0],[25,213,19],3)
    m.rod(boxwood,[x-11,-92,9],[x-11,92,9],1.6)
  }
  for(const j of signs) {
    m.block(jade,[-66*k,77*j,12],[130,21,8],2)
    for(let i=0;i<4;i++)screw(m,[-k*(15+31*i),77*j,17],4)
    m.disc(brass,[0,80*j,8],7,37)
  }
  m.bead(brass,[-109*k,0,19],12,17,9)
  bezel(m,gilt,[-109*k,-16,28],15,3,24)
}

// Three raised letters. All seven faces of the weekly drum have been
// altered by the children, including the ordinarily indisputable S.
function saturday(m:Workshop,p:Paint) {
  m.block(p,O,[144,108,11],4)
  wire(m,gilt,6,oval(128,90,13),1.9)
  const letters:XY[][]=[
    [[-28,24],[-48,27],[-57,17],[-52,7],[-32,-5],[-29,-15],[-39,-27],[-58,-22]],
    [[-15,-27],[-3,27],[3,27],[16,-27]],[[-9,-9],[10,-9]],
    [[27,26],[57,26]],[[42,26],[42,-27]],
  ]
  for(const line of letters) {
    m.tube(milk,line.map(([x,y])=>[x,y,8]),4.6,9,line.length>4?27:0)
    for(const [x,y] of [line[0],line.at(-1)!])m.bead(milk,[x,y,8],4.6,10,7)
  }
  for(const k of signs)for(const j of signs)screw(m,[59*k,37*j,6],3.6)
}

function armchair(m:Workshop) {
  m.block(ebony,[0,82,-93],[222,164,23],9)
  m.block(damson,[0,86,-79],[194,147,31],14,26)
  m.block(cherry,[0,0,0],[206,47,198],18,26)
  m.outline(gilt,[0,2,0],oval(205,200,29),2.6,7)
  for(let j=-2;j<=2;j++)for(let i=-1;i<=1;i++) {
    m.bead(brass,[j*38,86+i*41+6*(j%2),-63],6)
    for(const k of signs)m.rod(rose,[38*j,86+i*41,-64],[j*38+k*15,104+i*41,-64],1.3,.3)
  }
  for(const k of signs) {
    for(const j of signs) {
      m.turn(walnut,[93*k,-122,83*j],[[0,14],[12,16],[24,9],[77,14],[106,21],[116,17]],22)
      m.hoop(gilt,[93*k,-105,83*j],13,2)
    }
    m.block(teak,[105*k,31,0],[23,111,171],5)
    m.block(walnut,[105*k,85,1],[42,23,196],7,19)
    m.rod(brass,[104*k,91,91],[104*k,91,-92],5)
    jewel(m,[104*k,80,98],10,leaf)
  }
}

function bray(m:Workshop) {
  m.bead(tone(walnut,1.32),O,[79,93,74],36,19)
  for(const k of signs)m.at([34*k,25,61],[0,k*.21,0],()=>{
    m.bead(milk,O,[18,23,11],18,12)
    jewel(m,[0,0,9],14,ink)
    m.bead(milk,[5,4,18],4)
    m.tube(ebony,[[-21,21,-6],[0,36,0],[22,28,-6]],[2,7,.8],9,14)
  })
  m.bead(boxwood,[0,-47,61],[74,52,58],32,14)
  for(const k of signs)m.bead(ebony,[k*37,-37,108],[11,8,5],18,9)
  m.tube(ink,[[-49,-63,98],[0,-74,111],[49,-63,98]],3,7,19)
  for(const k of signs)m.block(milk,[k*9,-77,111],[16,17,9],3)
  for(let i=-4;i<=4;i++)m.tube(i%2?ebony:umber,[[i*6,64,-19],[i*9,98,-12],
    [i*9,91,36],[i*7,71-i*3,54]],[11,12,7,1],9,17)
}

// The corners keep their width even at the seams. Pull the embroidery
// out to the same depth as the buttoned crown, not a flat decal over it.
function cushion(m:Workshop,p:Paint) {
  const at=(u:number,v:number,k:number):P=>{
    const t=sin(pi*u)*sin(pi*v)
    return [(u-.5)*132,22+185*v,k*(5+52*t**.61-18*t**9)]
  }
  for(const k of signs) {
    m.patch(p,22,28,(u,v)=>[...at(u,v,k),.87+.09*cos(10*pi*u),132*u,185*v],false,k<0)
    for(const i of [0,1]) {
      m.tube(milk,sequence(24,j=>at(i,j/23,k)),5.2,7)
      m.tube(milk,sequence(24,j=>at(j/23,i,k)),5.2,7)
    }
    for(let j=1;j<8;j++)m.tube(j%2?paper:gilt,sequence(30,i=>at(j/8,i/29,k)),1.54,7)
    m.bead(rose,at(.5,.5,k),9,15,7)
  }
  for(const k of signs) {
    m.rod(brass,O,[k*57,24,0],6,4)
    m.bead(gilt,[66*k,207,0],7,14,8)
    for(let i=-2;i<=2;i++)m.tube(paper,[[k*66,207,0],[k*73,202,i*2],[k*(77+i),185,i*4]],2,6,7)
  }
  pivot(m,O,14)
}

export const chapter10={
  allies:[1,'tit-bits to eat','The Long Watch','No sail on the horizon. Eleven blackberries sighted at very close quarters.',7.6,b=>{
    b.base(leaf,711,473,'cushion')
    const m=b.m
    m.at([163,60,21],O,()=>tart(m))
    for(const k of signs) {
      m.disc(umber,[-102+97*k,65,18],21,10)
      m.rod(walnut,[-102+97*k,67,18],[-102,359,18],16,8)
      m.at([-102+97*k,67,18],[0,.32*k,-.36*k],()=>skeleton(m,128,35))
    }
    const spy=b.rock('Watching the horizon',[-102,369,21],m=>{
      m.at(O,[0,0,-pi/2],()=>{
        m.turn(brass,O,[[-141,22],[-135,28],[-127,23],[-102,24],[-99,33],[46,36],[60,42],[70,37]],31)
        m.disc(ink,[0,-143,0],21,5)
        for(let i=0;i<14;i++)m.hoop(i%2?rose:boxwood,[0,-81+i*7,0],34,3.6,27)
        for(const y of [-136,-103,23,59])m.hoop(gilt,[0,y,0],y<0?28:42,3)
      })
      pivot(m,[0,0,35],23)
    },88,pi)
    const lens=b.part('Focussing on supper',[63,0,0],m=>m.at(O,[0,0,-pi/2],()=>{
      m.turn(jade,O,[[-93,29],[38,33],[59,39],[86,42],[99,51],[107,50]],32)
      for(const [h,r] of [[29,34],[65,41],[99,51]])m.hoop(gilt,[0,h,0],r,3,32)
      m.bead(sky,[0,108,0],[45,9,45],27,12)
    }),spy)
    const cover=b.part('The pie is discovered',[266,136,21],m=>{
      m.turn(nickel,[-103,0,0],[[0,106],[8,103],[36,99],[66,78],[83,41],[88,13],[77,36],
        [61,69],[39,90],[6,97],[0,97]],36,1,false)
      m.hoop(brass,[-103,3,0],105,4,42)
      bezel(m,rose,[-103,103,0],16,5)
      pivot(m,O)
    })
    return u=>{
      const hungry=stroke(u,.286,.568,.735,.948)
      spy.rotation.z=.253-.891*hungry+.043*sin(2*tau*u)*(1-hungry)
      lens.position.x=63+57*hungry
      cover.rotation.z=-1.46*stroke(u,.076,.283,.766,.987)
    }
  }],

  tea:[11,'imaginary mug','Not Quite Empty','Two lumps of nothing, please. Leave a little room for the milk.',6.3,b=>{
    b.base(jade,666,454,'cushion')
    const m=b.m
    const pot=b.rock('The family pot',[-88,357,0],teapot,91,pi)
    const lid=b.part('An anxious lid',[48,81,0],m=>{
      m.turn(coral,[-48,0,0],[[0,55],[5,52],[14,33],[17,13],[25,9],[29,14]],29)
      m.bead(gilt,[-48,31,0],14,16,9)
      pivot(m,O,6)
    },pot)
    // Only a rim, a foot and a handle to drink out of. Even looking
    // straight across the cup one can see the falling rings of air.
    const a=-.76,x=-88+186*cos(a)-75*sin(a),y=357+186*sin(a)+75*cos(a)
    m.at([x,60,0],O,()=>{
      m.turn(milk,O,[[0,79],[7,85],[12,121],[23,134],[28,129],[16,93],[13,65]],47)
      m.hoop(gilt,[0,25,0],132,3,48)
      for(const h of [18,142,151])m.hoop(brass,[0,h,0],h===18?53:73,3.2,44)
      radial(4,t=>m.rod(gilt,[53*cos(t),18,53*sin(t)],[73*cos(t),151,73*sin(t)],1.84))
      m.tube(rose,[[71,134,0],[98,143,0],[120,129,0],[123,98,0],[97,70,0],[63,53,0]],6,10,23)
      m.at([0,29,103],[0,0,.035],()=>bow(m,39,cherry))
    })
    const nothing=sequence(4,i=>b.part(`Measure of air ${i+1}`,[x,y,0],m=>{
      bezel(m,i%2?sky:gilt,O,13-i,2.3,27)
      m.bead(milk,[-7,8,0],3)
    }))
    return u=>{
      const tilt=stroke(u,.063,.31,.696,.963)
      pot.rotation.z=a*tilt
      lid.rotation.z=-.124*tilt*(.58+.42*sin(tau*u*9))
      nothing.forEach((g,i)=>{
        const t=cycle(u-.31-.085*i)/.171
        g.scale.setScalar(.001+.999*stroke(t,0,.18,.80,1))
        const pour=stroke(t,0,1,1.26,1.94)
        g.position.y=y-1-(y-85)*pour
        g.rotation.y=tau*pour
      })
    }
  }],

  complaints:[35,'both butter and honey','A Witness for Curly','The toast, on being questioned, admits to taking both.',7.2,b=>{
    b.base(lemon,720,446)
    const m=b.m
    m.turn(milk,[0,60,0],[[0,112],[11,128],[21,169],[25,164],[17,137],[16,100]],39,.72)
    m.outline(gilt,[0,84,0],ring(168,49,121),2.5)
    m.at([0,105,0],O,()=>toast(m))
    for(const k of signs) {
      m.rod(blueSteel,[k*43,76,0],[k*43,105,0],6)
      m.tube(brass,[[k*80,83,k*22],[k*71,142,k*25],[0,161,k*25],[-k*71,142,k*25],[-k*80,83,k*22]],5,8,21)
      post(m,[204*k,302,-55],16)
      disc(m,nickel,[204*k,302,-27],9,60)
    }
    const knife=b.rock('Butter',[-204,302,0],m=>{
      m.at(O,[0,0,pi/2],()=>{
        m.turn(walnut,O,[[0,17],[77,12],[99,20],[121,13],[126,0]],23)
        for(const y of [10,20,94,108])m.hoop(rose,[0,y,0],18,2)
      })
      const edge:XY[]=[[0,-9],[165,-24],[182,-20],[191,-6],[186,11],[148,18],[0,9]]
      plate(m,nickel,0,15,edge)
      wire(m,gilt,8,edge,1.7)
      pivot(m,O)
      m.block(lemon,[165,-33,0],[52,22,34],4)
      for(let j=0;j<5;j++)m.rod(milk,[144+j*9,-42,16],[146+j*9,-26,16],1.5)
    },63,pi)
    const dipper=b.part('Honey',[204,302,0],m=>{
      m.rod(boxwood,[-171,0,0],[97,0,0],7,13,15)
      m.bead(brass,[98,0,0],18,18,9)
      pivot(m,O,16,32)
      for(let i=-2;i<=2;i++)m.at([-161+12*i,0,0],[0,0,pi/2],()=>{
        m.disc(teak,O,28-2*i*i,9,22)
        m.hoop(lemon,O,27-2*i*i,2.5)
      })
    })
    const syrup=b.part('The evidence',[43,277,0],m=>{
      m.turn(lemon,O,[[-19,5],[-16,7],[-13,4],[-9,3],[-4,4],[1,9]],21)
    })
    return u=>{
      knife.rotation.z=.81*(1-stroke(u,.071,.296,.657,.853))
      dipper.rotation.z=-.936*(1-stroke(u,.267,.481,.722,.952))
      syrup.position.set(204-161*cos(dipper.rotation.z),277-161*sin(dipper.rotation.z),0)
      syrup.scale.y=.087+.913*stroke(u,.475,.557,.681,.734)
    }
  }],

  returning:[45,'a step above','A Familiar Tread','The door knows that footstep too. It opens before anyone can knock.',6.4,b=>{
    b.base(leaf,640,475,'cushion')
    const m=b.m
    for(const k of signs) {
      post(m,[k*154,350,61],18,walnut)
      m.at([k*177,62,36],[0,0,-k*.33],()=>skeleton(m,249,34))
      m.block(teak,[154*k,209,-5],[43,298,126],6)
    }
    for(let i=-3;i<=3;i++) {
      m.block(i%2?walnut:teak,[i*65,351,3],[64,34,205],3)
      for(const k of signs)m.bead(brass,[i*65,368,85*k],4)
    }
    m.block(walnut,[0,81,8],[313,42,169],7)
    m.outline(gilt,[0,95,8],oval(312,169,9),2)
    const foot=b.slide('On the roof',[0,417,0],m=>{
      shoe(m,O,211,jade)
      for(let j=-1;j<=1;j++)m.at([-49,85,j*14],[.13*j,0,.59+j*.417],()=>petal(m,j?leaf:sky,87,17,11))
    },'y',49,0,-179)
    const doors=signs.map(k=>b.part(`In a hurry ${k}`,[k*134,220,72],m=>pantryDoor(m,k)))
    const welcome=b.part('First to hear',[0,208,0],m=>{
      m.disc(brass,[0,-61,0],6,132)
      heart(m,O,73)
      for(const k of signs)m.at([k*47,6,-2],[0,0,-k*.952],()=>petal(m,paper,72,18,13))
    })
    return u=>{
      foot(tau*(u+.25))
      const rush=stroke(u,.345,.538,.672,.917)
      doors.forEach((g,i)=>g.rotation.y=signs[i]*1.68*rush)
      welcome.position.y=196+32*stroke(u,.423,.613,.657,.857)
      welcome.rotation.z=.2*sin(4*tau*u)*rush
    }
  }],

  saturday:[63,'long lost count of the days','A Week of Saturdays','Six spares, in case anybody should feel like dancing on a Tuesday.',9.8,b=>{
    b.base(plum,620,505,'oval')
    const m=b.m
    const calendar=b.table('Seven special occasions',[0,229,0],m=>{
      m.disc(ebony,O,159,106,39)
      const colours=[cherry,sea,leaf,plum,coral,jade,damson]
      radial(7,(a,i)=>m.at([159*sin(a),0,159*cos(a)],[0,a,0],()=>saturday(m,colours[i])))
      for(const k of signs) {
        m.disc(walnut,[0,60*k,0],191,13,48)
        m.hoop(gilt,[0,63*k,0],191,3,49)
      }
      m.disc(boxwood,[0,67,0],177,6,49)
    },86,pi)
    m.turn(rose,[0,60,206],[[0,24],[5,26],[17,17],[96,9],[104,17]],24)
    m.at([0,160,206],O,()=>plate(m,lemon,0,9,[[-25,0],[25,0],[0,39]]))
    const partners=signs.map(k=>b.part(`Saturday shoe ${k}`,[k*79,70,0],m=>{
      m.disc(brass,[0,-4,0],6,81)
      m.at(O,[0,k<0?.55:pi-.55,0],()=>shoe(m,O,132,k<0?ink:cherry))
      m.at([0,48,24],[0,0,.17*k],()=>bow(m,24,k<0?coral:sky))
    },calendar))
    return u=>{
      const t=7*u,day=Math.floor(t)
      calendar.rotation.y=-tau*(day+ease(t-day,.376,.981))/7
      partners.forEach((g,i)=>{
        const leap=wave(7*u+.5*i)
        g.position.y=70+39*leap
        g.rotation.x=.28*leap*signs[i]
      })
    }
  }],

  fireside:[77,'only make-believe','The Spare Father','The whiskers have gone upstairs. A very small boy is left by the fire.',8.6,b=>{
    b.base(damson,686,475)
    const m=b.m
    m.at([-112,182,0],O,()=>armchair(m))
    m.at([-111,271,13],[0,0,-.21],()=>acorn(m,45))
    // A fender, with the logs and the tongues of the fire behind it.
    for(const k of signs) {
      m.turn(blueSteel,[161+k*102,60,91],[[0,22],[7,23],[29,10],[123,8],[139,17],[152,10]],22)
      m.bead(gilt,[161+k*102,219,91],16,18,9)
      m.at([159,103+18*k,0],[0,.4*k,pi/2],()=>m.disc(walnut,O,24,215,21))
    }
    for(let i=0;i<3;i++)m.rod(brass,[56,97+i*36,91],[268,97+i*36,91],6)
    const fire=sequence(3,i=>b.part(`Coal ${i+1}`,[106+i*53,124,-12],m=>{
      petal(m,coral,147,31,-19)
      m.at([0,0,14],[0,0,.152],()=>petal(m,lemon,117,19))
    }))
    const dad=b.rack('A little too old',[-112,437,86],m=>{
      hat(m,O,64)
      for(const k of signs) {
        bezel(m,brass,[k*32,-46,0],26,4)
        m.rod(brass,[k*55,-39,0],[k*49,0,0],3)
        m.tube(ebony,[[0,-75,0],[k*25,-79,0],[k*63,-86,0],[k*88,-64,0]],
          [10,17,10,1],13,26)
        for(let i=-2;i<=2;i++)m.tube(walnut,[[0,-75+i*3,6],[k*28,-77+i*6,16],
          [k*59,-85+i*4,10],[k*87,-65,1]],[1.2,2,.4],6,16)
      }
      m.rod(brass,[-7,-48,0],[7,-48,0],3)
      m.rod(rose,[0,-46,0],[0,-78,0],3)
    },'y',80,36,-178)
    return u=>{
      dad.position.y=357+160*stroke(u,.234,.497,.738,.981)
      fire.forEach((g,i)=>{
        g.scale.y=.88+.51*wave(u*(i+3)+.28*i)
        g.rotation.z=.165*sin(tau*5*u+i)
      })
    }
  }],

  answering:[94,'silly ass','No Translation Needed','It is a very small bedroom in which to keep such an emphatic donkey.',6.3,b=>{
    b.base(sky,626,472,'cushion')
    const m=b.m
    for(const k of signs) {
      post(m,[235*k,542,0],21,walnut)
      m.bead(lemon,[235*k,574,0],25,21,10)
      disc(m,brass,[235*k,535,79],7,162)
    }
    m.rod(brass,[-257,535,154],[257,535,154],8)
    m.block(plum,[0,199,122],[436,262,23],7)
    for(const k of signs) {
      m.block(walnut,[209*k,197,7],[22,274,219],4)
      m.at([110*k,306,136],O,()=>star(m,O,17))
    }
    m.at([0,205,134],O,()=>blossom(m,O,pink,64,9))
    wire(m,gilt,136,oval(399,234,22).map(([x,y])=>[x,y+199]),3)
    const curtains=signs.map(k=>b.part(`An eavesdropper’s curtain ${k}`,[k*226,534,154],m=>{
      m.at([-107*k,-114,0],O,()=>{
        for(let i=-3;i<=3;i++) {
          m.bead(i%2?damson:cherry,[30*i,0,0],[24,121,17],18,10)
          m.rod(rose,[30*i,-91,12],[30*i,94,12],2)
          bezel(m,brass,[30*i,110,0],12,3)
          m.bead(gilt,[30*i,-121,0],7)
        }
      })
    }))
    const donkey=b.rack('The reply',[0,296,-12],bray,'y',94,36,-155)
    const ears=signs.map(k=>b.part(`Ears! ${k}`,[49*k,67,0],m=>{
      m.bead(walnut,[0,68,0],[25,83,16],24,12)
      m.bead(pink,[0,76,9],[17,63,10],23,10)
      pivot(m,O)
    },donkey))
    return u=>{
      const pop=stroke(u,.18,.331,.692,.815)
      donkey.position.y=202+188*pop
      curtains.forEach(g=>g.scale.x=1-.741*stroke(u,.064,.23,.736,.924))
      ears.forEach((g,i)=>g.rotation.z=-signs[i]*(1.61-1.34*stroke(u,.33,.462,.545,.687)+.11*sin(tau*7*u)))
    }
  }],

  pillows:[97,'pillows insisted','An Extra Turn','The children are out of breath. The pillows have hardly begun.',6.9,b=>{
    b.base(coral,698,480)
    const m=b.m
    m.block(walnut,[0,102,0],[536,82,211],9)
    m.block(milk,[0,167,0],[548,61,212],23,33)
    for(let i=-6;i<=6;i++)m.block(i%2?sky:sea,[i*38,191,0],[38,26,223],8)
    for(const k of signs) {
      for(const j of signs) {
        post(m,[k*285,284,j*98],15,teak)
        m.bead(brass,[k*285,309,j*98],21,18,11)
      }
      m.rod(brass,[k*285,249,-101],[k*285,249,101],6)
    }
    post(m,[161,231,-139],13)
    disc(m,brass,[161,231,-67],8,153)
    const left=b.rock('First partner',[-161,231,0],m=>cushion(m,coral),69,pi,-164)
    const right=b.part('Second partner',[161,231,0],m=>cushion(m,sky))
    const stems=sequence(3,i=>b.part(`Quill ${i+1}`,[(i-1)*31,107,-72],m=>m.rod(rose,O,[0,400,0],2)))
    const down=sequence(3,i=>b.part(`Escaped feather ${i+1}`,[(i-1)*31,387,-72],m=>{
      petal(m,milk,65+i*6,12,5)
      for(let j=0;j<6;j++)for(const k of signs)m.rod(boxwood,[0,j*8+9,6],[11*k,j*8+17,4],.74)
    }))
    const hit=Math.asin((161-7)/Math.hypot(66,207))-atan2(66,207)
    return u=>{
      const bounce=stroke(u,.061,.155,.167,.26)+stroke(u,.284,.373,.388,.492)+stroke(u,.643,.796,.818,.944)
      left.rotation.z=.437-(.437+hit)*bounce
      right.rotation.z=-left.rotation.z
      down.forEach((g,i)=>{
        const fly=stroke(u,.142+i*.013,.208,.21,.327)+stroke(u,.36,.437,.451,.592)+stroke(u,.788,.874,.883,.992)
        g.position.y=127+380*fly
        stems[i].scale.y=(g.position.y-107)/400
        g.rotation.z=(i-1)*.47*fly
      })
    }
  }],
} satisfies Drawer
