"use client"

import { createContext, useContext, useEffect, useState } from "react"

interface ThemeContextType {
  theme?: string
  setTheme?: (theme: string) => void
}

const ThemeContext = createContext<ThemeContextType>({})

export function ThemeProvider({ children, attribute, defaultTheme, enableSystem }: any) {
  const [theme, setThemeState] = useState<string>(defaultTheme || "light")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Get theme from localStorage or system preference
    const stored = localStorage.getItem("theme")
    const initial =
      stored || (enableSystem && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    setThemeState(initial)
    document.documentElement.classList.toggle("dark", initial === "dark")
  }, [])

  const setTheme = (newTheme: string) => {
    setThemeState(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  if (!mounted) return <>{children}</>

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  return {
    theme: context.theme,
    setTheme: context.setTheme || (() => {}),
  }
}
