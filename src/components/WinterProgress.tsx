import { useEffect, useState } from "react"
import { getWinterProgress } from "../utils/winterProgress"
import { type Milestone } from "../types/Milestone"

type WinterProgressProps = {
  milestones: Milestone[]
  onSelectMilestone: (milestone: Milestone) => void
}

export const WinterProgress = ({
  milestones,
  onSelectMilestone,
}: WinterProgressProps) => {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timeout: number

    // Update the progress bar at local midnight, even if the app stays open overnight.
    const scheduleNextUpdate = () => {
      const current = new Date()
      const nextMidnight = new Date(current)
      nextMidnight.setHours(24, 0, 0, 0)

      timeout = window.setTimeout(() => {
        setNow(new Date())
        scheduleNextUpdate()
      }, nextMidnight.getTime() - current.getTime())
    }

    scheduleNextUpdate()
    return () => window.clearTimeout(timeout)
  }, [])

  const { totalDays, completedDays, percentage } = getWinterProgress(now)
  const displayedPercentage = Math.floor(percentage)
  const fractionMilestones = milestones
    .flatMap((milestone) => {
      const fraction =
        milestone.title.match(/^(\d+\/\d+) of winter complete$/)?.[1] ??
        (/^Halfway point\.?$/i.test(milestone.title) ? "1/2" : undefined)
      if (!fraction) return []

      return [
        {
          milestone,
          fraction,
          position: getWinterProgress(new Date(milestone.date)).percentage,
        },
      ]
    })
    .sort((a, b) => a.position - b.position)

  return (
    <section
      aria-labelledby="winter-progress-title"
      className="mt-6 rounded-2xl border border-solara-border bg-solara-surface p-4 sm:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="winter-progress-title" className="font-heading font-bold">
          Winter progress
        </h2>
        <span className="text-sm font-bold tabular-nums text-solara-accent">
          {displayedPercentage}%
        </span>
      </div>

      <div className="mt-3 overflow-x-auto">
        <div className="min-w-[640px] pt-2 pb-1">
          <div className="relative">
            <div
              role="progressbar"
              aria-labelledby="winter-progress-title"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={displayedPercentage}
              aria-valuetext={`${displayedPercentage}% complete, ${completedDays} of ${totalDays} days`}
              className="h-3 overflow-hidden rounded-full bg-solara-hover"
            >
              <div
                className="h-full rounded-full bg-solara-accent motion-safe:transition-[width]"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <ol
              aria-label="Winter fraction milestones"
              className="relative h-12"
            >
              {fractionMilestones.map(({ milestone, fraction, position }) => {
                const reached = percentage >= position
                const date = new Date(milestone.date).toLocaleDateString(
                  undefined,
                  {
                    month: "short",
                    day: "numeric",
                  },
                )

                return (
                  <li
                    key={milestone.id}
                    className="absolute top-0 -translate-x-1/2"
                    style={{ left: `${position}%` }}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectMilestone(milestone)}
                      aria-label={`${fraction} of winter complete, ${date}${reached ? ", reached" : ""}. Focus milestone.`}
                      title={`${milestone.title} — ${date}\n${milestone.info}`}
                      className={`group relative -top-3 flex h-3 w-5 justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solara-accent hover:cursor-pointer ${reached ? "text-solara-accent" : "text-solara-muted"}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-3 w-3 rounded-full border-2 border-solara-accent group-hover:scale-125 ${reached ? "bg-solara-accent" : "bg-solara-surface"}`}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none invisible absolute top-5 rounded-md border border-solara-border bg-solara-surface px-2 py-1 text-xs font-bold whitespace-nowrap text-solara-accent group-hover:visible group-focus-visible:visible"
                      >
                        {fraction}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="flex justify-between gap-4 text-xs text-solara-muted">
            <span>Dec 21, 2026</span>
            <span className="tabular-nums">
              {completedDays} / {totalDays} days
            </span>
            <span>Mar 20, 2027</span>
          </div>
        </div>
      </div>
    </section>
  )
}
