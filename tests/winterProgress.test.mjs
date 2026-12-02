import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { runInNewContext } from "node:vm"
import ts from "typescript"

process.env.TZ = "America/New_York"

test("every milestone declares the correct event or fraction type", () => {
  const milestones = JSON.parse(readFileSync(
    new URL("../src/data/milestones.json", import.meta.url), "utf8",
  ))
  for (const milestone of milestones) {
    assert.equal(
      milestone.type,
      milestone.id === 2 || milestone.id >= 16 ? "fraction" : "event",
      milestone.title,
    )
  }
})

const loadModule = (path, imports = {}) => {
  const source = readFileSync(new URL(path, import.meta.url), "utf8")
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
    },
  })
  const exports = {}
  runInNewContext(outputText, {
    exports,
    Date,
    window: { setTimeout, clearTimeout },
    require: (name) => {
      assert.ok(name in imports, `Unexpected import: ${name}`)
      return imports[name]
    },
  })
  return exports
}

test("marker styles use the explicit type rather than the milestone title", (t) => {
  const milestones = [
    { id: 100, type: "event", title: "1/3 of winter complete", date: "2027-01-19T16:00:00" },
    { id: 101, type: "fraction", title: "Renamed checkpoint", date: "2027-02-03T12:00:00" },
  ]
  const app = mountProgress(t, "2026-12-02T12:00:00", milestones)
  const markers = findElements(app.tree, "li")
  assert.equal(markers[0].props["data-milestone-kind"], "event")
  assert.equal(markers[1].props["data-milestone-kind"], "fraction")
  const eventPoint = findElements(markers[0], "span")[0]
  const fractionPoint = findElements(markers[1], "span")[0]
  assert.ok(eventPoint.props.className.includes("h-3 w-3 border-2"))
  assert.ok(fractionPoint.props.className.includes("h-1.5 w-1.5"))
  app.unmount()
})

const mountProgress = (t, date, milestones = [], onSelectMilestone = () => {}) => {
  t.mock.timers.enable({
    apis: ["Date", "setTimeout"],
    now: new Date(date).getTime(),
  })
  const { getWinterProgress } = loadModule("../src/utils/winterProgress.ts")
  let current
  let cleanup
  let updates = 0
  const { WinterProgress } = loadModule(
    "../src/components/WinterProgress.tsx",
    {
      react: {
        useState: (initialize) => {
          current = initialize()
          return [current, (next) => {
            current = next
            updates += 1
          }]
        },
        useEffect: (effect) => { cleanup = effect() },
      },
      "react/jsx-runtime": {
        jsx: (type, props) => ({ type, props }),
        jsxs: (type, props) => ({ type, props }),
      },
      "../utils/winterProgress": { getWinterProgress },
    },
  )
  const tree = WinterProgress({ milestones, onSelectMilestone })
  return {
    tree,
    progress: () => getWinterProgress(current),
    updates: () => updates,
    unmount: () => cleanup(),
  }
}

test("updates at midnight, not before, and schedules the following midnight", (t) => {
  const app = mountProgress(t, "2027-01-01T23:59:59")
  assert.equal(app.progress().completedDays, 11)
  t.mock.timers.tick(999)
  assert.equal(app.updates(), 0)
  t.mock.timers.tick(1)
  assert.equal(app.updates(), 1)
  assert.equal(app.progress().completedDays, 12)
  assert.equal(app.progress().percentage, 12 / 89 * 100)
  t.mock.timers.tick(24 * 60 * 60 * 1000)
  assert.equal(app.updates(), 2)
  assert.equal(app.progress().completedDays, 13)
  app.unmount()
})

test("clears the next scheduled update when unmounted", (t) => {
  const app = mountProgress(t, "2027-01-01T23:59:59")
  app.unmount()
  t.mock.timers.tick(2 * 24 * 60 * 60 * 1000)
  assert.equal(app.updates(), 0)
})

test("schedules a 23-hour day correctly when daylight saving starts", (t) => {
  const app = mountProgress(t, "2027-03-13T23:59:59")
  t.mock.timers.tick(1000)
  assert.equal(app.updates(), 1)
  assert.equal(app.progress().completedDays, 83)
  t.mock.timers.tick(23 * 60 * 60 * 1000 - 1)
  assert.equal(app.updates(), 1)
  t.mock.timers.tick(1)
  assert.equal(app.updates(), 2)
  assert.equal(app.progress().completedDays, 84)
  app.unmount()
})

test("stays at zero before winter and begins counting days after the start", (t) => {
  const app = mountProgress(t, "2026-12-20T23:59:59")
  assert.equal(app.progress().percentage, 0)
  t.mock.timers.tick(1000)
  assert.equal(app.progress().percentage, 0)
  t.mock.timers.tick(24 * 60 * 60 * 1000)
  assert.equal(app.progress().completedDays, 1)
  app.unmount()
})

test("reaches 100% at March 20 midnight and stays capped afterward", (t) => {
  const app = mountProgress(t, "2027-03-19T23:59:59")
  assert.ok(app.progress().percentage < 100)
  t.mock.timers.tick(1000)
  assert.equal(app.progress().completedDays, 89)
  assert.equal(app.progress().percentage, 100)
  t.mock.timers.tick(24 * 60 * 60 * 1000)
  assert.equal(app.progress().percentage, 100)
  app.unmount()
})

const findElements = (node, type) => {
  if (!node || typeof node !== "object") return []
  if (Array.isArray(node)) return node.flatMap((child) => findElements(child, type))
  return [
    ...(node.type === type ? [node] : []),
    ...findElements(node.props?.children, type),
  ]
}

test("positions all 13 fractions chronologically and selects the original milestone", (t) => {
  const milestones = JSON.parse(readFileSync(
    new URL("../src/data/milestones.json", import.meta.url), "utf8",
  ))
  let selected
  const app = mountProgress(t, "2027-02-03T12:00:00", milestones, (milestone) => {
    selected = milestone
  })
  const markers = findElements(app.tree, "li").filter(
    (marker) => marker.props["data-milestone-kind"] === "fraction",
  )
  const buttons = markers.flatMap((marker) => findElements(marker, "button"))
  const expected = [
    [1, 10], [1, 5], [1, 4], [3, 10], [1, 3], [2, 5], [1, 2],
    [3, 5], [2, 3], [7, 10], [3, 4], [4, 5], [9, 10],
  ]
  assert.equal(markers.length, 13)
  const fractionMilestones = milestones.filter((milestone) => milestone.type === "fraction")
    .sort((a, b) => new Date(a.date) - new Date(b.date))
  expected.forEach(([n, d], index) => {
    assert.ok(Math.abs(parseFloat(markers[index].props.style.left) - n / d * 100) < 1e-10)
    assert.ok(buttons[index].props["aria-label"].startsWith(fractionMilestones[index].title))
    assert.equal(buttons[index].props["aria-label"].includes(", reached"), index <= 6)
    const point = findElements(buttons[index], "span")[0]
    assert.ok(point.props.className.includes("h-1.5 w-1.5"))
    const label = findElements(buttons[index], "span").find(
      (span) => span.props.children === fractionMilestones[index].title,
    )
    assert.ok(label.props.className.includes("invisible"))
    assert.ok(label.props.className.includes("group-hover:visible"))
    assert.ok(label.props.className.includes("group-focus-visible:visible"))
  })
  buttons[6].props.onClick()
  assert.equal(selected, milestones.find((milestone) => milestone.id === 2))
  app.unmount()
})

test("shows winter events as larger yellow circles and excludes out-of-season dates", (t) => {
  const milestones = JSON.parse(readFileSync(
    new URL("../src/data/milestones.json", import.meta.url), "utf8",
  ))
  const invalid = { ...milestones[0], id: 999, date: "invalid" }
  let selected
  const app = mountProgress(t, "2027-02-03T12:00:00", [...milestones, invalid], (milestone) => {
    selected = milestone
  })
  const events = findElements(app.tree, "li").filter(
    (marker) => marker.props["data-milestone-kind"] === "event",
  )
  assert.equal(events.length, 12)
  const buttons = events.flatMap((marker) => findElements(marker, "button"))
  const titles = buttons.map((button) => button.props.title)
  assert.ok(!titles.some((title) => title.startsWith("Earliest Sunset")))
  assert.ok(!titles.some((title) => title.startsWith("Autumnal Equinox")))
  assert.ok(!titles.some((title) => title.includes("invalid")))
  buttons.forEach((button) => {
    const [point, label] = findElements(button, "span")
    assert.ok(point.props.className.includes("h-3 w-3 border-2 border-solara-accent"))
    assert.ok(label.props.className.includes("invisible"))
    assert.ok(label.props.className.includes("group-hover:visible"))
    assert.ok(label.props.className.includes("group-focus-visible:visible"))
  })
  assert.equal(events.at(-1).props.style.left, "100%")
  assert.ok(buttons.at(-1).props.title.startsWith("Vernal Equinox"))
  buttons[0].props.onClick()
  assert.equal(selected, milestones.find((milestone) => milestone.id === 3))
  assert.ok(findElements(buttons[0], "span")[0].props.className.includes("bg-solara-accent"))
  assert.ok(findElements(buttons.at(-1), "span")[0].props.className.includes("bg-solara-surface"))
  app.unmount()
})
