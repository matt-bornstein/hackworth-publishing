import { InstancedMesh, MeshStandardMaterial, Object3D, Quaternion, TorusGeometry } from 'three'
import { point, vec, type Direction, type Performer } from '../direction'
import type { Animal } from '../fauna'
import { palmUp } from './room'

const { PI, sin } = Math

/** The ring on Nana’s collar is part of her moving neck. Fit the leash
 * between that ring and Liza's fist, then show the broken remnant when
 * Nana comes back upstairs at the end of the chapter. */
export function lead(d: Direction, nana: Pick<Animal, 'root'>, liza?: Performer) {
  const collar = nana.root.getObjectByName('collar')!
  const n = liza ? 21 : 7
  const links = new InstancedMesh(new TorusGeometry(.0127, .00281, 8, 24),
    new MeshStandardMaterial({ color: 0xa89870, roughness: .32, metalness: .81 }), n)
  links.name = liza ? 'The kitchen lead' : 'Seven broken links'
  links.castShadow = links.receiveShadow = true
  links.frustumCulled = false
  d.s.live.add(links)
  const link = new Object3D(), twist = new Quaternion()
  d.contact((p, t) => {
    links.visible = nana.root.visible
    const from = point(collar)
    const to = liza
      ? liza.hand('right', liza.at('waist', -.317, .063, .237).lerp(from, .213), 1, .93, .71)
      : from.clone().add(vec(.128 + sin(t * 6) * .018, -.113, .041 * sin(t * 11)))
    if (liza) {
      const brace = d.u(p, 149.377, 149.69) * (1 - d.u(p, 150.129, 150.47))
      liza.hand('left', to.clone().lerp(from, .15), brace, .81)
    }
    // Liza carries the lead past the last visible stair; crossing the
    // threshold hides the links but must not release her fingers.
    if (!links.visible) return
    // Solve the sag perpendicular to the pull. Redistribute the eyes
    // along that arc: fewer links in the middle than a uniform t step.
    const axis = to.clone().sub(from)
    const slack = Math.sqrt(Math.max(.000045, (n * .0295) ** 2 - axis.lengthSq()))
    const down = vec(.025 * sin(t * 3.16), -1, 0).projectOnPlane(axis).normalize()
    const positions = Array.from({ length: 33 }, (_, j) => {
      const u = j / 32
      return from.clone().lerp(to, u).addScaledVector(down, 1.831 * u * (1 - u) * slack)
    })
    const distance = [0]
    for (let j = 1; j < positions.length; j++) distance.push(distance[j-1] + positions[j].distanceTo(positions[j-1]))
    const length = distance.at(-1)!
    let j = 1
    for (let i = 0; i < n; i++) {
      const at = length * (i + .5) / n
      while (at > distance[j]) j++
      const u = (at - distance[j-1]) / (distance[j] - distance[j-1])
      link.position.copy(positions[j-1]).lerp(positions[j], u)
      const tan = positions[j].clone().sub(positions[j-1]).normalize()
      link.quaternion.setFromUnitVectors(palmUp(), tan)
      link.quaternion.multiply(twist.setFromAxisAngle(palmUp(), i * PI / 2))
      link.scale.set(1, .534 + .5 * length / (n * .0127), 1)
      link.updateMatrix()
      links.setMatrixAt(i, link.matrix)
    }
    links.instanceMatrix.needsUpdate = true
  })
}
