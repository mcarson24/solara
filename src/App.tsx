import { useState } from "react"
import { Header } from "./components/Header"
import { FocusedCountdown } from "./components/FocusedCountdown"
import { MilestoneList } from "./components/MilestoneList"
import { type Milestone } from "./types/Milestone"
import milestoneData from "./data/milestones.json"

export default () => {
  const [milestones, setMilestones] = useState<Milestone[]>(milestoneData)
  const [focusedMilestone, setfocusedMilestone] = useState(milestones[0])

  const updateFocusMilestone = (milestone: Milestone) =>
    setfocusedMilestone(milestone)

  const orderedMilestones = () => {
    return [...milestones].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    )
  }

  const togglePinned = (id: number) => {
    setMilestones((current) =>
      current.map((milestone) =>
        milestone.id === id
          ? { ...milestone, pinned: !milestone.pinned }
          : milestone,
      ),
    )
  }
  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-[1400px] mx-auto px-5 lg:px-10 py-6 lg:py-8">
        <section className="mb-9">
          <p className="text-solara-accent text-xs font-bold tracking-[2px] uppercase mb-3">
            A LITTLE CLOSER TO SPRING
          </p>

          <h1 className="font-heading text-3xl md:text-5xl font-bold tracking-tight leading-tight">
            Brighter days are
            <span className="text-solara-accent"> ahead.</span>
          </h1>

          <p className="text-solara-muted mt-3 text-sm md:text-base">
            Keep track of the little milestones that make winter easier.
          </p>
        </section>

        <FocusedCountdown milestone={focusedMilestone}></FocusedCountdown>

        <MilestoneList
          milestones={orderedMilestones()}
          onTogglePinned={togglePinned}
          onUpdateFocusMilestone={updateFocusMilestone}
          focusedMilestoneId={focusedMilestone.id}
        />

        {/* <footer className="flex flex-col sm:flex-row justify-between gap-3 border-t border-solara-border mt-14 pt-6 text-solara-muted text-xs">
          <div className="flex items-center gap-3">
            <Sun className="w-7 h-7 text-solara-accent" />
            <span className="font-heading font-bold text-white text-base">
              Solara
            </span>
          </div>
        </footer> */}
      </main>
    </div>
  )
}
