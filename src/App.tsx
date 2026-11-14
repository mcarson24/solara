import { Navigation } from "./components/Navigation"
import { FocusedCountdown } from "./components/FocusedCountdown"
import { MilestoneCard } from "./components/MilestoneCard"
import milestones from "./data/milestones.json"

import { Sun } from "lucide-react"

export default () => (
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

            <div
              id="events-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {milestones.map((milestone) => (
                <MilestoneCard milestone={milestone} key={milestone.id} />
              ))}

              <article
                className="event-card group relative p-5 rounded-xl border border-solara-accent/40 bg-gradient-to-br from-[#292820] to-[#1c201d] hover:border-amber-300 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                data-event-id="sunset-after-six"
                data-pinned="true"
                data-date="2027-03-13T00:00:00"
              >
                <div className="flex justify-between items-start mb-5">
                  <div className="w-12 h-12 rounded-full bg-[#413322] flex items-center justify-center text-solara-accent text-2xl">
                    ◷
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-bold tracking-wider text-solara-accent border border-solara-accent/40 bg-solara-accent/10 rounded px-2 py-1">
                      PINNED
                    </span>

                    <svg
                      className="w-5 h-5 text-solara-accent"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M16 3l5 5-4 1-4 4v5l-2 2-2-7-7-7 2-2 7 7 7 2 2-2" />
                    </svg>
                  </div>
                </div>

                <h3 className="font-heading font-bold text-base">
                  Sunset After 6 PM
                </h3>

                <p className="text-solara-muted text-xs mt-1">March 13, 2027</p>

                <div className="flex items-baseline gap-2 mt-5">
                  <span
                    className="text-solara-accent font-heading text-3xl font-bold"
                    data-days
                  >
                    119
                  </span>
                  <span className="text-solara-muted text-xs">days to go</span>
                </div>
              </article>

              <article
                className="event-card group p-5 rounded-xl border border-solara-border bg-solara-surface hover:bg-solara-hover hover:border-solara-accent/50 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                data-event-id="earliest-sunset"
                data-pinned="false"
                data-date="2026-12-07T00:00:00"
              >
                <div className="flex justify-between items-start mb-5">
                  <div className="w-12 h-12 rounded-full bg-[#413322] flex items-center justify-center text-solara-accent text-2xl">
                    ◐
                  </div>
                </div>

                <h3 className="font-heading font-bold text-base">
                  Earliest Sunset
                </h3>

                <p className="text-solara-muted text-xs mt-1">
                  December 7, 2026
                </p>

                <div className="flex items-baseline gap-2 mt-5">
                  <span
                    className="text-solara-accent font-heading text-3xl font-bold"
                    data-days
                  >
                    23
                  </span>
                  <span className="text-solara-muted text-xs">days to go</span>
                </div>
              </article>

              <article
                className="event-card group p-5 rounded-xl border border-solara-border bg-solara-surface hover:bg-solara-hover hover:border-solara-accent/50 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                data-event-id="winter-solstice"
                data-pinned="false"
                data-date="2026-12-21T00:00:00"
              >
                <div className="flex justify-between items-start mb-5">
                  <div className="w-12 h-12 rounded-full bg-[#253744] flex items-center justify-center text-sky-300 text-2xl">
                    ❄
                  </div>
                </div>

                <h3 className="font-heading font-bold text-base">
                  Winter Solstice
                </h3>

                <p className="text-solara-muted text-xs mt-1">
                  December 21, 2026
                </p>

                <div className="flex items-baseline gap-2 mt-5">
                  <span
                    className="text-solara-accent font-heading text-3xl font-bold"
                    data-days
                  >
                    37
                  </span>
                  <span className="text-solara-muted text-xs">days to go</span>
                </div>
              </article>

              <article
                className="event-card group p-5 rounded-xl border border-solara-border bg-solara-surface hover:bg-solara-hover hover:border-solara-accent/50 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                data-event-id="midwinter"
                data-pinned="false"
                data-date="2027-01-20T00:00:00"
              >
                <div className="flex justify-between items-start mb-5">
                  <div className="w-12 h-12 rounded-full bg-[#293b2e] flex items-center justify-center text-green-400 text-2xl">
                    🌿
                  </div>
                </div>

                <h3 className="font-heading font-bold text-base">
                  Midpoint of Winter
                </h3>

                <p className="text-solara-muted text-xs mt-1">
                  January 20, 2027
                </p>

                <div className="flex items-baseline gap-2 mt-5">
                  <span
                    className="text-solara-accent font-heading text-3xl font-bold"
                    data-days
                  >
                    67
                  </span>
                  <span className="text-solara-muted text-xs">days to go</span>
                </div>
              </article>

              <article
                className="event-card group p-5 rounded-xl border border-solara-border bg-solara-surface hover:bg-solara-hover hover:border-solara-accent/50 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                data-event-id="sunset-after-five"
                data-pinned="false"
                data-date="2027-01-19T00:00:00"
              >
                <div className="flex justify-between items-start mb-5">
                  <div className="w-12 h-12 rounded-full bg-[#453126] flex items-center justify-center text-orange-300 text-2xl">
                    ☀
                  </div>
                </div>

                <h3 className="font-heading font-bold text-base">
                  Sunset After 5 PM
                </h3>

                <p className="text-solara-muted text-xs mt-1">
                  January 19, 2027
                </p>

                <div className="flex items-baseline gap-2 mt-5">
                  <span
                    className="text-solara-accent font-heading text-3xl font-bold"
                    data-days
                  >
                    66
                  </span>
                  <span className="text-solara-muted text-xs">days to go</span>
                </div>
              </article>
            </div>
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
