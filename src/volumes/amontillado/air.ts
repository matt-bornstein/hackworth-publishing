import * as T from 'three'
import type { Stage } from '../../world/stage'
import { motes } from './air/motes'
import { scatter } from './air/scatter'
import { at, ease, mix } from './phrasing'
import type { Beat, Visit } from './story'

// The windows give way to salt-white walls, then darker wood, wet stone
// and finally the blind recess. Scatter and updraft are in inverse metres.
const light = {
  vow:      { sun:3.08, sky:.69, fill:.48, probe:.48, exposure:.98, scatter:.0024, updraft:0 },
  carnival: { sun:2.43, sky:1.1, fill:.31, probe:.58, exposure:1, scatter:.0012, updraft:0 },
  descent:  { sun:1.08, sky:.61, fill:.34, probe:.36, exposure:1.02, scatter:.0018, updraft:0 },
  nitre:    { sun:.225, sky:.57, fill:.25, probe:.33, exposure:1.08, scatter:.0025, updraft:.007 },
  arms:     { sun:.16, sky:.54, fill:.23, probe:.29, exposure:1.11, scatter:.0027, updraft:.009 },
  sign:     { sun:.13, sky:.53, fill:.21, probe:.31, exposure:1.12, scatter:.0031, updraft:.01 },
  // Keep the crypt's diffuse return steady as the last brand goes out.
  // The raised wall and dark cloak need latitude even without the HDR lens.
  trap:     { sun:.095, sky:.53, fill:.19, probe:.24, exposure:1.31, scatter:.0034, updraft:.014 },
  wall:     { sun:.09, sky:.53, fill:.19, probe:.25, exposure:1.46, scatter:.0039, updraft:.014 },
  midnight: { sun:.075, sky:.53, fill:.19, probe:.22, exposure:1.52, scatter:.0036, updraft:.012 },
  sealed:   { sun:.07, sky:.53, fill:.19, probe:.16, exposure:1.94, scatter:.0023, updraft:0 },
}

// The eye adapts over the descent, not to every flutter of the flame.
// The slow opening of the iris at the end keeps the sealed stone legible.
const changes: Partial<Record<Beat,[number,number,keyof typeof light]>> = {
  descent: [at(25,'archway'),at(25,'damp ground'),'nitre'],
  arms: [at(51,'walls of piled bones'),at(51,'I paused'),'sign'],
  sign: [at(67,'low arches'),at(67,'glow than flame'),'trap'],
  midnight: [at(89,'let it fall'),at(89,'century'),'sealed'],
}

function install(s: Stage, v: Visit, torches: T.PointLight[]) {
  const { children } = s.scene
  const sun = children.findLast((o): o is T.DirectionalLight => o instanceof T.DirectionalLight && o.castShadow)!
  const fill = children.findLast((o): o is T.DirectionalLight => o instanceof T.DirectionalLight && !o.castShadow)!
  const sky = children.findLast(o => o instanceof T.HemisphereLight)!
  // Only a source with a real visibility map can cut shafts through the
  // dust. Fortunato's unshadowed brand contributes to the bounce instead.
  let key: T.PointLight | T.SpotLight | undefined = torches.find(o => o.castShadow)
  if (!key) s.scene.traverse(o => {
    if ((o instanceof T.PointLight || o instanceof T.SpotLight) && o.castShadow) key = o
  })
  const below = v.horizon === 'cave'
  const air = key && scatter(s,key,sun,below)
  if (air && below) motes(s,v,air)

  const from = light[v.beat], change = changes[v.beat], to = change ? light[change[2]] : from
  const coolFloor = new T.Color(0x737b86), warmFloor = new T.Color(0xc48959)
  const slate = new T.Color(0x9cb5cf), tallow = new T.Color(0xffcc93)
  return (p: number, phase: number) => {
    const u = change ? ease(p,change[0],change[1]) : 0
    sun.intensity = mix(from.sun,to.sun,u)
    sky.intensity = mix(from.sky,to.sky,u)
    fill.intensity = mix(from.fill,to.fill,u)
    s.exposure = mix(from.exposure,to.exposure,u)
    s.scene.environmentIntensity = mix(from.probe,to.probe,u)
    if (torches.length) {
      let power = 0
      for (const torch of torches) if (torch.visible) power += torch.intensity
      const warmth = power/(power+2.5)
      sky.color.copy(slate)
      sky.groundColor.lerpColors(coolFloor,warmFloor,warmth)
      fill.color.lerpColors(slate,tallow,warmth)
    }
    if (air) {
      air.uniforms.airTime.value = phase
      air.uniforms.medium.value.set(mix(from.scatter,to.scatter,u),mix(from.updraft,to.updraft,u))
    }
  }
}

/** Called at the end of a pose. The first pose, even a direct seek, is
 * after illuminate() has hung the common sky and bounce lights. */
export function atmosphere(s: Stage, v: Visit, torches: T.PointLight[]): (p: number, phase: number) => void {
  let sample: ReturnType<typeof install>
  return (p,phase) => (sample ??= install(s,v,torches))(p,phase)
}
