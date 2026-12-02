export type Milestone = {
  id: number
  type: "event" | "fraction"
  title: string
  borderColor?: string
  date: string
  info?: string
  image?: string
  pinned: boolean
  icon: string
}
