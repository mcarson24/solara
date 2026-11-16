import { Sunset } from "lucide-react"
import Countdown from "react-countdown"
import { CountdownRenderer, type CountdownRendererProps } from "./Countdown"

export const FocusedCountdown = () => {
  const renderer = ({
    days,
    hours,
    minutes,
    seconds,
    completed,
  }: CountdownRendererProps) => {
    if (!completed) {
      return (
        <CountdownRenderer
          days={days}
          hours={hours}
          minutes={minutes}
          seconds={seconds}
        />
      )
    }
  }
  return (
    <section
      id="featured-event"
      className="relative overflow-hidden rounded-2xl border border-solara-border bg-[#20231f] min-h-[340px]"
    >
      <div className="absolute inset-0 md:w-[42%]">
        <img
          src="https://images.unsplash.com/photo-1511497584788-876760111969?w=1200"
          alt="Snow-covered evergreen forest at sunset"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-r from-transparent via-[#20231f]/50 to-[#20231f]"></div>

        <div className="absolute inset-0 bg-linear-to-t from-[#20231f]/30 to-transparent"></div>
      </div>

      <div className="relative z-10 md:ml-[38%] p-6 md:p-9">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-solara-accent text-xs font-bold tracking-widest uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-solara-accent"></span>
              Next Milestone
            </p>

            <h2
              id="featured-title"
              className="font-heading text-3xl md:text-4xl font-bold mt-3"
            >
              Earliest Sunset
            </h2>

            <p id="featured-date" className="text-solara-muted mt-1">
              Monday, December 7, 2026
            </p>
          </div>

          <Sunset className="w-12 h-12 text-solara-accent shrink-0 hidden sm:block" />
        </div>

        <div
          id="featured-countdown"
          className="flex items-center gap-2 md:gap-5 mt-10"
        >
          <div className="flex flex-col gap-1 font-heading text-4xl md:text-6xl font-bold tabular-nums tracking-widest">
            <Countdown
              renderer={renderer}
              date={new Date("November 21, 2026 11:11:11")}
              daysInHours={true}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-solara-border mt-8 pt-5">
          <p
            id="featured-description"
            className="text-solara-muted text-xs leading-relaxed max-w-lg"
          >
            The earliest sunset of the year. After this, evenings slowly begin
            getting brighter.
          </p>

          <button className="text-solara-accent font-bold text-xs whitespace-nowrap hover:text-amber-300 transition">
            Explore Milestone →
          </button>
        </div>
      </div>
    </section>
  )
}
