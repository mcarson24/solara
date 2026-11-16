import { Pin, PinOff } from "lucide-react"
import { MilestoneIcon } from "./MilestoneIcon"
import { type Milestone } from "../types/Milestone"
import moment from "moment"

type MilestoneCardProps = {
  milestone: Milestone
  onTogglePinned: (id: number) => void
  onUpdateNextMilestone: Function
}

export const MilestoneCard = ({
  milestone,
  onTogglePinned,
  onUpdateNextMilestone,
}: MilestoneCardProps) => {
  const slug = (title: string) => title.replace(" ", "-").toLowerCase()
  const Icon = MilestoneIcon({ icon: milestone.icon })

  return (
    <article
      className={`event-card group p-5 rounded-xl border bg-solara-surface hover:bg-solara-hover hover:border-solara-accent/50 transition-all duration-200 hover:-translate-y-1 cursor-pointer ${milestone.pinned ? "border-solara-accent" : "border-solara-border"}`}
      data-event-id={slug(milestone.title)}
      data-pinned={milestone.pinned}
      data-date={milestone.date}
      onClick={() => onUpdateNextMilestone(milestone)}
    >
      <div className="flex justify-between items-start mb-5">
        <div className="w-12 h-12 rounded-full bg-[#293b2e] flex items-center justify-center text-green-400 text-2xl">
          {
            <Icon className="w-6 h-6 text-solara-accent shrink-0 hidden sm:block" />
          }
        </div>

        <div className="flex items-center gap-2">
          {milestone.pinned ? (
            <PinOff
              className="font-bold tracking-wider text-solara-accent"
              onClick={() => onTogglePinned(milestone.id)}
            />
          ) : (
            <Pin
              className="font-bold tracking-wider text-solara-accent"
              onClick={() => onTogglePinned(milestone.id)}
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
          {moment(milestone.date).fromNow()}
        </span>
      </div>
    </article>
  )
}
