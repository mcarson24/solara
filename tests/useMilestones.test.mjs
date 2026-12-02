import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { beforeEach, test } from "node:test"
import { runInNewContext } from "node:vm"
import ts from "typescript"

const KEY = "solara:pinned-milestones"
const milestoneData = JSON.parse(readFileSync(
  new URL("../src/data/milestones.json", import.meta.url), "utf8",
))
const source = readFileSync(new URL("../src/hooks/useMilestones.ts", import.meta.url), "utf8")
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
})

beforeEach((t) => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date("2027-01-15T12:00:00").getTime() })
})

const mountMilestones = (savedPins = null, hasWindow = true) => {
  const storage = new Map(savedPins === null ? [] : [[KEY, savedPins]])
  const states = []
  let cursor = 0
  let effects = []
  const react = {
    useState: (initial) => {
      const index = cursor++
      if (!(index in states)) states[index] = typeof initial === "function" ? initial() : initial
      return [states[index], (next) => {
        states[index] = typeof next === "function" ? next(states[index]) : next
      }]
    },
    useEffect: (effect) => effects.push(effect),
  }
  const exports = {}
  runInNewContext(outputText, {
    exports,
    Date,
    ...(hasWindow ? { window: { localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    } } } : {}),
    require: (name) => {
      if (name === "react") return react
      assert.equal(name, "../data/milestones.json")
      return milestoneData
    },
  })
  const render = () => {
    cursor = 0
    effects = []
    const result = exports.useMilestones()
    effects.forEach((effect) => effect())
    return result
  }
  return { render, storage }
}

test("loads saved numeric pins, filters past milestones, and orders pins first", () => {
  const app = mountMilestones('[13, 7, "8", null, 999]')
  const result = app.render()
  assert.deepEqual(Array.from(result.milestones.filter((m) => m.pinned), (m) => m.id), [7, 13])
  assert.equal(result.focusedMilestone.id, milestoneData[0].id)
  assert.ok(result.upcomingMilestones.every((m) => new Date(m.date) > new Date()))
  const dates = Array.from(result.upcomingMilestones, (m) => new Date(m.date).getTime())
  assert.deepEqual(dates, [...dates].sort((a, b) => a - b))
  assert.deepEqual(Array.from(result.orderedMilestones.slice(0, 2), (m) => m.id), [7, 13])
  assert.deepEqual(Array.from(result.milestones, (m) => m.id), milestoneData.map((m) => m.id))
})

test("changes focus and toggles pins with persistence across reloads", () => {
  const app = mountMilestones()
  let result = app.render()
  const selected = result.milestones.find((m) => m.id === 7)
  result.focusMilestone(selected)
  result.togglePinned(7)
  result = app.render()
  assert.equal(result.focusedMilestone, selected)
  assert.equal(result.milestones.find((m) => m.id === 7).pinned, true)
  assert.equal(app.storage.get(KEY), "[7]")
  const reloaded = mountMilestones(app.storage.get(KEY)).render()
  assert.equal(reloaded.milestones.find((m) => m.id === 7).pinned, true)
  result.togglePinned(7)
  result = app.render()
  assert.equal(result.milestones.find((m) => m.id === 7).pinned, false)
  assert.equal(app.storage.get(KEY), "[]")
})

for (const savedPins of [null, "not JSON", '{"id":7}']) {
  test(`handles missing or malformed saved pins: ${savedPins}`, () => {
    const result = mountMilestones(savedPins).render()
    assert.ok(result.milestones.every((m) => !m.pinned))
  })
}

test("can initialize without a browser window", () => {
  const result = mountMilestones(null, false).render()
  assert.equal(result.milestones.length, milestoneData.length)
  assert.ok(result.milestones.every((m) => !m.pinned))
})
