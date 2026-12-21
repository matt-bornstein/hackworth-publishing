import { Box3, BoxGeometry, Group, MathUtils, Matrix4, Mesh, MeshBasicMaterial, Raycaster, Scene, Vector2, Vector3, type PerspectiveCamera, type Quaternion } from 'three'
import { CSS3DObject, CSS3DRenderer } from 'three/addons/renderers/CSS3DRenderer.js'
import { H, W, spineRound, thickness, type Binding, type Edition } from './binding'
import { BindingArt } from './binding-art'

const { abs, cos, sin, min, max, PI } = Math
const { clamp } = MathUtils

const blockWidth = 216
const blockHeight = 302
const blockDepth = 550
const overhang = 180
const slab = 124
const depthOf = (book: Edition) => (W + spineRound) * book.height / H

// Bindings of different thicknesses share a baseline and a common front
// edge. Size the deck around the deepest case, including its rounded spine.
export function pack(editions: readonly Edition[]) {
  const gap = 7
  const width = editions.reduce((sum, book) => sum + book.breadth + gap, -gap)
  const depth = max(...editions.map(depthOf))
  let edge = -width / 2
  const centers = editions.map(book => {
    const center = edge + book.breadth / 2
    edge += book.breadth + gap
    return center
  })
  return {
    width, centers, depth,
    span: width + 2 * (blockWidth + overhang),
    deckDepth: depth + 2 * overhang,
    pullDistance: depth + overhang + 112,
  }
}

export function shelfLayout(w: number, h: number, span: number) {
  const short = h < 570
  const landscape = short && w >= 520 && w > h + 140
  const header = landscape ? 17 : h <= 620 ? 68 : max(84, h * .101)
  const footer = landscape ? 17 : w < 670 ? 70 : 48
  const gap = clamp(h * .063, 19, 76)
  const usable = w - 2 * clamp(.036 * w, 12, 42)
  const width = usable / 1.14
  // Reserve the controls' space up front so selection never reflows the row.
  const tools = short ? 44 : h <= 620 ? 74 : 95
  const space = h - header - footer - gap - tools
  // Adapt the camera, not the dimensions of the wood or graphite.
  // When there isn't room for legible type across the full row, let the
  // reader pan a close-up instead of shrinking it.
  const framing = clamp(span, W * 1.23, w>=1.14*h ? 3500 : 1580)
  const scale = max(.05, min(.56 * h / H, width / framing, space / 1780))
  // An overflowing row needs a wider starting view than a single cover.
  // Leave the wood and neighbouring spines at the original shelf scale.
  const coverScale = min(.56*h/H,width/1300,space/1780)
  const center = header + (space - 180 * scale) / 2
  const pan = max(0, (span - width / scale - .001) / 2)
  return {
    scale, center, controls: center + 980 * scale + gap, pan,
    presentation: max(1,coverScale/scale),
    coverControls: min(h-footer-tools,center+980*max(scale,coverScale)+gap),
    halfWidth: usable / (2 * scale), headroom: (center - header) / scale,
  }
}

// All the joinery shares the bindings' camera and unit of measure.
// +Y is up, +Z projects out from the wall. The deck is at local y = 0.
function panel(parent: Group, finish: string, w: number, h: number, x: number, y: number, z: number) {
  const el = document.createElement('div')
  el.className = `shelf-piece ${finish}`
  el.setAttribute('aria-hidden', 'true')
  el.style.width = `${w}px`
  el.style.height = `${h}px`
  const part = new CSS3DObject(el)
  if (finish.endsWith('-shadow')) part.element.style.pointerEvents = 'none'
  part.position.set(x, y, z)
  parent.add(part)
  return part
}

// Close all six faces: the reverse and underside are visible during rotation.
function block(parent: Group, finish: string, w: number, h: number, d: number, y: number) {
  panel(parent, `${finish} fascia`, w, h, 0, y, d/2)
  panel(parent, `${finish} rear`, w, h, 0, y, -d/2).rotation.y = PI
  panel(parent, `${finish} top`, w, d, 0, y + h/2, 0).rotation.x = -PI/2
  panel(parent, `${finish} bottom`, w, d, 0, y - h/2, 0).rotation.x = PI/2
  for (const side of [-1, 1]) {
    panel(parent, `${finish} end`, d, h, side*w/2, y, 0).rotation.y = side * PI/2
  }
}

function bookend(deck: Group, x: number) {
  const end = new Group()
  end.position.x = x
  const foot = panel(deck, 'block-shadow', blockWidth, blockDepth, x, 1, 0)
  foot.rotation.x = -PI/2
  block(end, 'graphite', blockWidth, blockHeight, blockDepth, blockHeight/2)
  return end
}

function rest(parent: Group, book: Edition, x: number, spineZ: number) {
  const footprint = new Group()
  footprint.position.x = x
  parent.add(footprint)
  const depth = depthOf(book)
  const contact = panel(footprint, 'foot-shadow', book.breadth, depth, 0, 1, spineZ - depth / 2)
  contact.rotation.x = -PI / 2
  const cast = panel(footprint, 'spine-shadow', book.breadth, book.height, 43, book.height / 2 - 14, spineZ + 32)
  return { depth, contact, cast }
}

export class Shelf {
  readonly rack = new Group()
  readonly row: ReturnType<typeof pack>
  readonly art: BindingArt
  private scene = new Scene()
  private model = new Group()
  private wall = new Group()
  private layers: { scene: Scene; renderer: CSS3DRenderer }[] = []
  private deck: HTMLElement
  private ends: { side: number; element: HTMLElement }[]
  private woodwork: Box3[]
  private raycaster = new Raycaster()
  private reader = new CSS3DRenderer()
  private spread?: Binding
  private camera?: PerspectiveCamera
  private woodShadow: CSS3DObject
  private bookShadow: CSS3DObject
  private rests: ReturnType<typeof rest>[]

  constructor(view: HTMLElement, books: Binding[]) {
    // Only the woodwork, bookends and wall shadows use CSS on the shelf.
    const layer = (body: Group, parent?: Group) => {
      const scene = new Scene().add(body)
      parent?.add(scene)
      const renderer = new CSS3DRenderer()
      this.layers.push({ scene, renderer })
      renderer.domElement.className = 'shelf-layer'
      view.append(renderer.domElement)
      return renderer.domElement
    }
    const editions = books.map(book => book.edition)
    this.rack.add(this.model)
    this.model.name = 'Bookshelf'
    this.model.position.y = -H/2
    this.row = pack(editions)
    const { width, centers, depth, span, deckDepth } = this.row
    layer(this.wall)
    this.woodShadow = panel(this.wall, 'shelf-shadow', span - 64, 235, 70, 0, 0)
    this.bookShadow = panel(this.wall, 'book-shadow', width, H, 150, -153, 0)
    const deck = new Group()
    this.deck = layer(deck, this.model)
    block(deck, 'walnut', span, slab, deckDepth, -slab/2)
    this.rests = editions.map((book, i) => rest(deck, book, centers[i], depth/2))
    this.woodwork = [new Box3().setFromCenterAndSize(new Vector3(0,-slab/2,0), new Vector3(span,slab,deckDepth))]
    this.ends = [-1,1].map(side => {
      const x = side * (width + blockWidth) / 2
      this.woodwork.push(new Box3().setFromCenterAndSize(
        new Vector3(x,blockHeight/2,0), new Vector3(blockWidth,blockHeight,blockDepth)))
      return { side, element: layer(bookend(deck, x), this.model) }
    })
    // The CSS woodwork sits behind the transparent canvas. Its matching
    // depth-only boxes hide shelved books, never a cover closer to the eye.
    const mask = new MeshBasicMaterial({ colorWrite: false })
    const blocks = this.woodwork.map(box => {
      const size = box.getSize(new Vector3())
      const mesh = new Mesh(new BoxGeometry(size.x, size.y, size.z), mask)
      box.getCenter(mesh.position)
      mesh.renderOrder = -1
      this.model.add(mesh)
      return mesh
    })
    // Bindings share the rack's pose while shelved but can move in the
    // viewer's coordinate system without reparenting or turning the rack.
    this.scene.add(this.rack, ...books.map(book => book.volume))
    this.art = new BindingArt(view, this.scene, books, blocks)
    this.reader.domElement.className = 'shelf-layer reading-spread'
    this.reader.domElement.hidden = true
    view.append(this.reader.domElement)
    for (const { book, spine } of this.art.cases) {
      view.append(book.trigger)
      book.trigger.addEventListener('focus', () => this.outline(book.trigger, spine.matrixWorld))
    }
  }

  setSize(w: number, h: number) {
    for (const { renderer } of this.layers) renderer.setSize(w, h)
    this.reader.setSize(w, h)
    this.art.setSize(w, h)
  }

  getSize() { return this.layers[0].renderer.getSize() }

  render(camera: PerspectiveCamera, selected?: Binding) {
    this.camera = camera
    this.scene.updateMatrixWorld()
    camera.updateMatrixWorld()
    // Sort just the CSS woodwork here. Book occlusion uses the depth buffer.
    const eye = this.model.worldToLocal(camera.position.clone())
    for (const { side, element } of this.ends) element.style.zIndex = side * eye.x > this.row.width/2 ? '4' : '2'
    this.deck.style.zIndex = eye.y < 0 ? '5' : '1'
    for (const { scene, renderer } of this.layers) {
      scene.visible = scene.parent !== this.model || this.model.visible
      renderer.render(scene, camera)
    }
    this.art.render(camera)
    for (const { book, spine } of this.art.cases) {
      if (book.trigger === document.activeElement) this.outline(book.trigger, spine.matrixWorld)
    }
    // Hand the hinged binding to HTML only as its leaves separate. Hide
    // the previous spread once; never project closed HTML faces on drag.
    const open = selected?.spread ? selected : undefined
    if (this.spread && this.spread !== open) {
      const previous = this.spread.volume
      const visible = previous.visible
      previous.visible = false
      this.reader.render(previous, camera)
      previous.visible = visible
    }
    this.spread = open
    this.reader.domElement.hidden = !open
    if (open) this.reader.render(open.volume, camera)
  }

  // Project the focus ring only; the semantic buttons never paint artwork
  // or intercept drags. Use the actual triangles for pointer activation.
  private outline(button: HTMLButtonElement, spine: Matrix4) {
    if (!this.camera) return
    const { width, height } = this.getSize()
    const bounds = new Box3()
    for (const x of [-.5,.5]) for (const y of [-.5,.5]) {
      const point = new Vector3(x * thickness, y * H, 0).applyMatrix4(spine).project(this.camera)
      bounds.expandByPoint(new Vector3((point.x+1)*width/2, (1-point.y)*height/2, 0))
    }
    button.style.left = `${bounds.min.x}px`
    button.style.top = `${bounds.min.y}px`
    button.style.width = `${bounds.max.x - bounds.min.x}px`
    button.style.height = `${bounds.max.y - bounds.min.y}px`
  }

  pick(x: number, y: number): { book?: number } | undefined {
    if (!this.camera) return
    const { width, height } = this.getSize()
    this.raycaster.setFromCamera(new Vector2(2*x/width-1, 1-2*y/height), this.camera)
    const hit = this.raycaster.intersectObjects(this.art.parts.filter(part => part.visible), false)[0]
    if (this.model.visible) {
      const local = this.raycaster.ray.clone().applyMatrix4(new Matrix4().copy(this.model.matrixWorld).invert())
      const point = new Vector3()
      for (const box of this.woodwork) {
        if (local.intersectBox(box, point) && (!hit || point.distanceTo(local.origin) < hit.distance)) return {}
      }
    }
    if (hit) return { book: hit.object.userData.book }
  }

  // Back up only as far as needed to keep the turned corners clear of the
  // screen edges and controls. Each corner has its own perspective divisor.
  fit(rotation: Quaternion, distance: number, layout: ReturnType<typeof shelfLayout>) {
    const { width, depth, span, deckDepth } = this.row
    const corner = new Vector3()
    let result = distance
    for (const y of [H/2, -H/2, -H/2 - slab]) {
      const w = y > 0 ? width : span, d = y > 0 ? depth : deckDepth
      for (const x of [-w/2, w/2]) for (const z of [-d/2, d/2]) {
        corner.set(x, y, z).applyQuaternion(rotation)
        const extent = max(abs(corner.x) / layout.halfWidth, corner.y / layout.headroom, -corner.y / 990)
        result = max(result, corner.z + distance * extent)
      }
    }
    return result
  }

  // Contact shadows turn with the deck. Soft casts stay on the wall,
  // widening with the silhouette instead of floating in front of the books.
  place(pan: number, away: number, exit: number, yaw: number, pitch: number) {
    this.model.visible = this.wall.visible = exit < 1
    this.rack.position.set(0, -away, -800 * exit)
    this.model.position.set(-pan, -H/2, 0)
    const { width, depth, span, deckDepth } = this.row
    const c = abs(cos(yaw)), s = abs(sin(yaw)), up = cos(pitch), tilt = abs(sin(pitch))
    const reach = (span*s + deckDepth*c) / 2 + abs(pan*sin(yaw))
    this.wall.position.set(-pan*cos(yaw), -away-pan*sin(yaw)*sin(pitch),
      -reach*up - (H/2+slab)*tilt - 800*exit - 10)
    this.woodShadow.position.y = -(H/2+slab/2)*up - 175
    this.woodShadow.scale.x = c + s*deckDepth/span
    this.bookShadow.scale.set(c + s*depth/width, up + tilt*(s*width+c*depth)/H, 1)
  }

  shade(index: number, advance: number, lift: number) {
    const { contact, cast, depth } = this.rests[index]
    // The binding can leave either the front or the back of the plank.
    const spineZ = this.row.depth / 2
    const back = max(-this.row.deckDepth / 2, spineZ - depth + advance)
    const front = min(this.row.deckDepth / 2, spineZ + advance)
    contact.position.z = (front + back) / 2
    contact.scale.y = max(0, front - back) / depth
    contact.element.style.opacity = String(1 - lift)
    cast.visible = advance > 0 && lift < 1
    cast.element.style.opacity = String(min(1, advance / this.row.pullDistance) * (1 - lift))
  }
}
