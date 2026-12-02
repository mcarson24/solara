import { useEffect, useState } from "react"
import milestoneData from "../data/milestones.json"
import { type Milestone } from "../types/Milestone"

const PINNED_MILESTONES_KEY = "solara:pinned-milestones"

const readPinnedMilestoneIds = (): number[] => {
  if (typeof window === "undefined") return []

  try {
    const rawMilestones = window.localStorage.getItem(PINNED_MILESTONES_KEY)
    if (!rawMilestones) return []

    const parsedMilestones = JSON.parse(rawMilestones)
    if (!Array.isArray(parsedMilestones)) return []

    return parsedMilestones.filter((id): id is number => typeof id === "number")
  } catch {
    return []
  }
}

const initialMilestones = (): Milestone[] => {
  const pinnedIds = new Set(readPinnedMilestoneIds())

  return (milestoneData as Milestone[]).map((milestone) => ({
    ...milestone,
    pinned: pinnedIds.has(milestone.id),
  }))
}

export const useMilestones = () => {
  const [milestones, setMilestones] = useState<Milestone[]>(initialMilestones)
  const [focusedMilestone, setFocusedMilestone] = useState(milestones[0])

  useEffect(() => {
    if (typeof window === "undefined") return

    const pinnedIds = milestones
      .filter((milestone) => milestone.pinned)
      .map((milestone) => milestone.id)

    window.localStorage.setItem(PINNED_MILESTONES_KEY, JSON.stringify(pinnedIds))
  }, [milestones])

  const now = new Date()
  const upcomingMilestones = milestones
    .filter((milestone) => now < new Date(milestone.date))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  const orderedMilestones = [...upcomingMilestones].sort(
    (a, b) => Number(b.pinned) - Number(a.pinned),
  )

  const togglePinned = (id: number) => {
    setMilestones((current) =>
      current.map((milestone) =>
        milestone.id === id
          ? { ...milestone, pinned: !milestone.pinned }
          : milestone,
      ),
    )
  }

  return {
    milestones,
    focusedMilestone,
    upcomingMilestones,
    orderedMilestones,
    focusMilestone: setFocusedMilestone,
    togglePinned,
  }
}
