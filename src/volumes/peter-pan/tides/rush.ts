import { CatmullRomCurve3, TubeGeometry, Vector3, type Group } from 'three'
import { mesh, type Finish, type XYZ } from '../../../world/workshop'

/** Measured UVs along the grain. Short lengths of rush, twine and willow
 * taper into the next strand; keep the very last ring open and finite. */
export function rush(parent: Group, mat: Finish, radius: number, path: XYZ[], taper = 0, sides = 6) {
  const curve = new CatmullRomCurve3(path.map(p => new Vector3(...p)))
  const tube = new TubeGeometry(curve, (path.length - 1) * 2, radius, sides)
  const length = curve.getLength()
  const { position, normal, uv } = tube.attributes
  for (let i = 0; i < position.count; i++) {
    const u = uv.getX(i), w = radius * taper * u * u
    position.setXYZ(i, position.getX(i) - normal.getX(i) * w,
      position.getY(i) - normal.getY(i) * w, position.getZ(i) - normal.getZ(i) * w)
    uv.setXY(i, length * u, 2 * Math.PI * radius * uv.getY(i))
  }
  return mesh(parent, tube, mat, 0, 0, 0)
}
