import { MilestoneCard } from "./MilestoneCard"
import { type Milestone } from "../types/Milestone"

type MilestoneListProps = {
  milestones: Milestone[]
  onTogglePinned: (id: number) => void
  onUpdateNextMilestone: Function
}

export const MilestoneList = ({
  milestones,
  onTogglePinned,
  onUpdateNextMilestone,
}: MilestoneListProps) => (
  <div
    id="events-grid"
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
  >
    {[...milestones]
      .sort((a, b) => Number(b.pinned) - Number(a.pinned))
      .map((milestone: Milestone) => (
        <MilestoneCard
          milestone={milestone}
          onTogglePinned={onTogglePinned}
          key={milestone.id}
          onUpdateNextMilestone={onUpdateNextMilestone}
        />
      ))}
  </div>
)
