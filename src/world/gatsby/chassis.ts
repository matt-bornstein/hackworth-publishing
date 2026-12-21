import { BufferGeometry, Group, Mesh, Vector3 } from 'three'
import { design, type CarKind } from '../../vehicles/design'
import { group, type XYZ } from '../workshop'

type Part={name:string;origin:XYZ;contains:(x:number,y:number,z:number)=>boolean}

/** Unbatch fittings by their construction envelopes in vehicles/chassis.
 * Each triangle is drawn only once. Keep the stock indexed attributes,
 * tread, hubcap, spokes and trim without mutating a shared template. */
function joints(car:Group,parts:Part[]) {
  const objects=parts.map(({name,origin})=>{
    const g=group(car,...origin)
    g.name=name
    return g
  })
  for(const mesh of car.children[0].children) {
    if(!(mesh instanceof Mesh))continue
    const geo=mesh.geometry as BufferGeometry, pos=geo.getAttribute('position'), index=geo.index!
    const indices=parts.map(()=>[] as number[])
    const fixed:number[]=[]
    for(let j=0;j<index.count;j+=3) {
      const a=index.getX(j),b=index.getX(j+1),c=index.getX(j+2)
      const section=parts.findIndex(({contains})=>contains(pos.getX(a),pos.getY(a),pos.getZ(a))&&
        contains(pos.getX(b),pos.getY(b),pos.getZ(b))&&contains(pos.getX(c),pos.getY(c),pos.getZ(c)))
      ;(section<0?fixed:indices[section]).push(a,b,c)
    }
    if(fixed.length===index.count)continue
    function slice(array:number[]) {
      const g=new BufferGeometry()
      for(const [attr,values] of Object.entries(geo.attributes))g.setAttribute(attr,values)
      g.setIndex(array)
      return g
    }
    mesh.geometry=slice(fixed)
    for(const [i,list] of indices.entries()) {
      if(!list.length)continue
      const child=mesh.clone(false)
      child.geometry=slice(list)
      child.position.sub(new Vector3(...parts[i].origin))
      objects[i].add(child)
    }
  }
  return objects
}

/** The skiff normally carries the two oars flat along its thwarts.
 * Lift the actual shafts, leathers and blades onto the rowlocks. */
export function oars(skiff:Group) {
  return joints(skiff,[-1,1].map(k=>({
    name:k<0?'Starboard oar':'Port oar',
    origin:[.125*k+.046,.369,.301],
    contains:(x,y,z)=>z>=-1.46&&z<=1.336&&
      Math.abs(x-.125*k-(z+1.29)*.029)<(z<-.92?.091:.044)&&
      Math.abs(y-.319-(z+1.29)*.032)<.045,
  })))
}

export function runningGear(car:Group,kind:CarKind,door=false) {
  const p=design(kind)
  const parts:Part[]=[]
  for(const z of [p.front,p.rear])for(const side of [-1,1]){
    const x=p.track*side
    parts.push({
      name:`${z>0?'Fore':'Rear'} ${side<0?'right':'left'} wheel`,
      origin:[x,p.radius,z],
      contains:(u,y,v)=>Math.abs(x-u)<p.radius*.247&&Math.hypot(y-p.radius,v-z)<p.radius*1.006,
    })
  }
  if(door)parts.push({
    name:'Hinged coupé door',origin:[p.body,p.floor,p.screen+.012],
    contains:(x,y,z)=>x>p.body-.103&&y>=p.floor-.036&&y<=p.waist+.006&&
      z>=p.back-.009&&z<=p.screen+.014,
  })
  return joints(car,parts)
}
