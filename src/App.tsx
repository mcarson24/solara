import { useState } from "react"
import { Navigation } from "./components/Navigation"
import { FocusedCountdown } from "./components/FocusedCountdown"
import { MilestoneList } from "./components/MilestoneList"
import { type Milestone } from "./types/Milestone"
import milestoneData from "./data/milestones.json"

import { Sun } from "lucide-react"

export default () => {
  const [milestones, setMilestones] = useState<Milestone[]>(milestoneData)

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
    <>
      <body className="min-h-screen bg-solara-bg text-gray-100 font-sans antialiased">
        <div className="min-h-screen">
          <header className="h-[76px] border-b border-solara-border px-5 lg:px-[5%] flex items-center justify-between">
            <a
              href="#"
              className="flex items-center gap-3 font-heading text-2xl font-extrabold tracking-tight"
            >
              <Sun className="w-9 h-9 text-solara-accent" />
              solara
            </a>

            <Navigation></Navigation>

            <div className="flex items-center gap-3">
              <button className="bg-solara-accent hover:bg-amber-300 text-neutral-900 font-bold text-sm px-4 py-2.5 rounded-lg transition">
                + Add Milestone
              </button>

              <button className="w-10 h-10 rounded-full bg-solara-surface border border-solara-border text-sm font-bold hover:bg-solara-hover transition">
                JD
              </button>
            </div>
          </header>

          <main className="max-w-[1400px] mx-auto px-5 lg:px-10 py-10 lg:py-14">
            <section className="mb-9">
              <p className="text-solara-accent text-xs font-bold tracking-[2px] uppercase mb-3">
                A LITTLE CLOSER TO SPRING
              </p>

              <h1 className="font-heading text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                There's brighter days
                <span className="text-solara-accent">ahead.</span>
              </h1>

              <p className="text-solara-muted mt-3 text-sm md:text-base">
                Keep track of the little milestones that make winter easier.
              </p>
            </section>

            <FocusedCountdown></FocusedCountdown>

            <section className="mt-14">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <p className="text-solara-accent text-xs font-bold tracking-[2px] uppercase mb-2">
                    LIGHT AT THE END OF WINTER
                  </p>

                  <h2 className="font-heading text-2xl md:text-3xl font-bold">
                    Upcoming Milestones
                  </h2>

                  <p className="text-solara-muted text-sm mt-2">
                    Every little bit of daylight counts.
                  </p>
                </div>

                <a
                  href="#"
                  className="text-solara-accent text-sm font-semibold hover:text-amber-300 transition whitespace-nowrap"
                >
                  View All →
                </a>
              </div>

              <MilestoneList
                milestones={milestones}
                onTogglePinned={togglePinned}
              />
            </section>

            <footer className="flex flex-col sm:flex-row justify-between gap-3 border-t border-solara-border mt-14 pt-6 text-solara-muted text-xs">
              <div className="flex items-center gap-3">
                <Sun className="w-7 h-7 text-solara-accent" />
                <span className="font-heading font-bold text-white text-base">
                  Solara
                </span>
                <span className="border-l border-solara-border pl-4">
                  Brighter days are ahead.
                </span>
              </div>

              <p>Make today count.</p>
            </footer>
          </main>
        </div>
      </body>
    </>
  )
}
