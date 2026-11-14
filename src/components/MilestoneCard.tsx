import { Pin, PinOff } from "lucide-react"

const slug = (title: string) => title.replace(" ", "-").toLowerCase()

export const MilestoneCard = ({ milestone }) => (
  <article
    className="event-card group relative p-5 rounded-xl border border-solara-accent bg-linear-to-br from-[#292820] to-[#1c201d] hover:border-amber-300 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
    data-event-id={slug(milestone.title)}
    data-pinned={milestone.pinned}
    data-date={milestone.date}
  >
    <div className="flex justify-between items-start mb-5">
      <div className="w-12 h-12 rounded-full bg-[#293b2e] flex items-center justify-center text-green-400 text-2xl">
        🌱
      </div>

      <div className="flex items-center gap-2">
        {milestone.pinned ? (
          <Pin className="font-bold tracking-wider text-solara-accent" />
        ) : (
          <PinOff className="font-bold tracking-wider text-solara-accent" />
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
