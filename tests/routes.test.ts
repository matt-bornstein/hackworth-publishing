import assert from 'node:assert/strict'
import { test } from 'node:test'
import { clearSegment, move, walkable } from '../src/world/movement'
import { route } from '../src/world/routes'
import type { Point, Rect } from '../src/world/stage'
import { floorPlan } from './floor-plan'
import { Stage } from '../src/world/stage'
import { settings } from '../src/story/settings'
import original from './original-stages.json' with { type: 'json' }

test('the pre-expansion floor census covers all 91 Gatsby performances', () => {
  assert.equal(Object.keys(original).length,91)
  assert.deepEqual(Object.keys(original), settings.flat().map(s => s.id))
  for (const [floor,triangles,actors,l,r,b,f] of Object.values(original)) {
    assert.ok(floor > 0 && triangles > 0 && actors > 0 && r > l && f > b)
  }
})

test('a walk and the guide follow a clear route through staggered doorways', () => {
  const bounds: Rect = [-10,10,-6,6]
  const walls: Rect[] = [[-3,-2.95,-2.5,6], [1,1.1,-6,3.7], [3,4.5,-1,2]]
  const plan = { bounds, walls }
  const from: Point = [-9,4], goal: Point = [8,0]
  assert.ok(!clearSegment(from,goal,walls))
  const path = route(plan,from,goal)
  assert.ok(path.length > 2 && path.length <= 9, `unnecessary turns: ${path.length}`)
  assert.deepEqual(path.at(-1), goal)
  for (const [i, point] of path.entries()) {
    const start = path[i-1] ?? from
    assert.ok(clearSegment(start,point,walls))
    for (let j=0;j<=100;j++) {
      const x = start[0]+(point[0]-start[0])*j/100, z = start[1]+(point[1]-start[1])*j/100
      assert.ok(walkable(x,z,bounds,walls))
    }
  }
  const [x,z] = route(plan,from,goal,2.6).at(-1)!
  assert.ok(Math.abs(Math.hypot(x-goal[0],z-goal[1])-2.6) < .01)
  assert.deepEqual(route(plan,[6,0],goal,2.6),[])
})

test('only the entrance side of a sealed corridor counts; an unreachable waypoint stops short', () => {
  const stage = new Stage(settings[0][0])
  stage.bounds = [-5,5,-5,5]
  stage.start = [-4,0]
  stage.block(0,0,.02,10)
  const plan = floorPlan(stage)
  assert.ok(plan.area > 48 && plan.area < 52)
  assert.ok(plan.reaches(-2,0) && !plan.reaches(2,0))
  const path = route(stage,stage.start,[5,3])
  assert.ok(path.length && path.every(([x])=>x<0))
  assert.ok(path.at(-1)![0] > -.35)
  stage.dispose()
})

test('a crossing vehicle changes the available detour even when the stage is unchanged', () => {
  const bounds: Rect = [-5,5,-4,4], car: Rect = [-.8,.8,-4,.6]
  const plan = { bounds, walls:[car] }
  const from: Point = [-4,0], goal: Point = [4,0]
  for (const sign of [1,-1,1]) {
    car[2] = sign > 0 ? -4 : -.6
    car[3] = sign > 0 ? .6 : 4
    const path = route(plan,from,goal)
    assert.ok(path.some(([,z])=>sign*z>.7))
    let current = from
    for (const point of path) {
      const [x,z] = current
      assert.ok(clearSegment(current,point,plan.walls))
      current = move(current,point[0]-x,point[1]-z,bounds,plan.walls)
      assert.ok(Math.hypot(current[0]-point[0],current[1]-point[1])<1e-6)
    }
    assert.deepEqual(current,goal)
  }
})
