import { useCallback, useEffect, useState } from "react"

type Theme = "dark" | "light"

const COOKIE_NAME = "theme"
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365

const readThemeCookie = (): Theme | null => {
  if (typeof document === "undefined") return null
  const match = document.cookie.match(/(?:^|; )theme=(dark|light)/)
  return match ? (match[1] as Theme) : null
}

const applyTheme = (theme: Theme) => {
  const root = document.documentElement
  root.classList.toggle("dark", theme === "dark")
  root.style.colorScheme = theme
}

const writeThemeCookie = (theme: Theme) => {
  document.cookie = `${COOKIE_NAME}=${theme}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`
}

export const useTheme = () => {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof document === "undefined") return "dark"
    const fromCookie = readThemeCookie()
    if (fromCookie) return fromCookie
    return document.documentElement.classList.contains("dark") ? "dark" : "light"
  })

  useEffect(() => {
    applyTheme(theme)
    writeThemeCookie(theme)
  }, [theme])

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next)
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState((current) => (current === "dark" ? "light" : "dark"))
  }, [])

  return { theme, setTheme, toggleTheme }
}
