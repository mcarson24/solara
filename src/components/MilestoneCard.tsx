import { useState } from "react"
import { Pin, PinOff } from "lucide-react"
import { type Milestone } from "../types/Milestone"

type MilestoneCardProps = {
  milestone: Milestone
}

export const MilestoneCard = ({ milestone }: MilestoneCardProps) => {
  const [isPinned, setIsPinned] = useState(milestone.pinned)

  const slug = (title: string) => title.replace(" ", "-").toLowerCase()

  const togglePinned = () => {
    setIsPinned(!isPinned)
  }

  return (
    <article
      className={`event-card group p-5 rounded-xl border bg-solara-surface hover:bg-solara-hover hover:border-solara-accent/50 transition-all duration-200 hover:-translate-y-1 cursor-pointer ${isPinned ? "border-solara-accent" : "border-solara-border"}`}
      data-event-id={slug(milestone.title)}
      data-pinned={isPinned}
      data-date={milestone.date}
    >
      <div className="flex justify-between items-start mb-5">
        <div className="w-12 h-12 rounded-full bg-[#293b2e] flex items-center justify-center text-green-400 text-2xl">
          🌱
        </div>

        <div className="flex items-center gap-2">
          {isPinned ? (
            <PinOff
              className="font-bold tracking-wider text-solara-accent"
              onClick={togglePinned}
            />
          ) : (
            <Pin
              className="font-bold tracking-wider text-solara-accent"
              onClick={togglePinned}
            />
          )}
        </div>
      </div>

      <h3 className="font-heading font-bold text-base">{milestone.title}</h3>

      <p className="text-solara-muted text-xs mt-1">
        {milestone.date.toLocaleString()}
      </p>

      <div className="flex items-baseline gap-2 mt-5">
        <span
          className="text-solara-accent font-heading text-3xl font-bold"
          data-days
        >
          126
        </span>
        <span className="text-solara-muted text-xs">days to go</span>
      </div>
    </article>
  )
}
