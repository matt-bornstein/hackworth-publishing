import { Euler, Quaternion, type Bone } from 'three'

// Local rotations (radians, knuckle to nail) fitted against the actual
// skinned fingertips of both principals. The 33 mm shaft passes across
// the palm through the grip socket. Oppose the thumb, leave room for the
// garnet on the fourth finger, and lift the little finger off the flare.
const closed = [
  [[ .542,-.236, .171],[ .412,-.270, .091],[-.070,-.203,-.031]],
  [[ .359, .145, .197],[ .291, .532, .438],[ .242, .401, .345]],
  [[ .043, .423, .237],[ .327, .661, .528],[ .243, .403, .347]],
  [[-.179, .405, .309],[ .267, .464, .402],[ .311, .599, .485]],
  [[-.425, .373, .106],[ .163, .236, .220],[ .228, .368, .322]],
]

// Even at zero curl the stock thumb crosses the path of the neck.
// Pull it back towards the wrist and keep the fingers loosely cupped
// opposite it, leaving a channel along the palm normal.
const open = [
  [[ .608, .079, .256],[ .327,-.203, .070],[ .066,-.093, .082]],
  [[ .202, .010, .097],[ .162, .235, .219],[ .139, .194, .185]],
  [[ .002, .200, .148],[ .186, .279, .254],[ .154, .221, .208]],
  [[-.185, .253, .113],[ .152, .218, .205],[ .143, .201, .191]],
  [[-.407, .301,-.018],[ .089, .116, .116],[ .102, .135, .134]],
]

const turn = ([x,y,z]:number[])=>new Quaternion().setFromEuler(new Euler(x,y,z))
const joints = closed.flatMap((finger,i)=>finger.map((bend,j)=>({
  name:`f${i+1}${j+1}R`, ready:turn(open[i][j]), hold:turn(bend),
})))

export function closeGrip(bones:Record<string,Bone>, weight:number) {
  for (const {name,ready,hold} of joints) bones[name].quaternion.slerpQuaternions(ready,hold,weight)
}
