import { Moon, Sun } from "lucide-react"
import { useTheme } from "../hooks/useTheme"
import { Navigation } from "./Navigation"

export const Header = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="h-[76px] px-5 lg:px-[5%] flex items-center justify-between">
      <a
        href="#"
        className="flex items-center gap-3 font-heading text-2xl font-extrabold tracking-tight"
      >
        <Sun className="w-9 h-9 text-solara-accent" />
        solara
      </a>

      <Navigation />

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-solara-border bg-solara-surface text-solara-foreground transition hover:cursor-pointer hover:bg-solara-hover hover:text-solara-accent"
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          title={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>
      </div>
    </header>
  )
}
