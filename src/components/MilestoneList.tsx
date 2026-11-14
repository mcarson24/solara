import { MilestoneCard } from "./MilestoneCard"
import { type Milestone } from "../types/Milestone"

// const sortedMilestones = (milestones: Milestone[]) => {
//   return milestones.sort((a, b) => {
//     console.log(a)
//   })
// }

export const MilestoneList = ({ milestones }: { milestones: Milestone[] }) => (
  <div
    id="events-grid"
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
  >
    {milestones
      .sort((a, b) => Number(b.pinned) - Number(a.pinned))
      .map((milestone: Milestone) => (
        <MilestoneCard milestone={milestone} key={milestone.id} />
      ))}
  </div>
)
