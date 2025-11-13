"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { useTheme } from "next-themes"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🌙💌</span>
          <span className="font-playfair text-xl font-bold text-primary hidden sm:inline">Love Notes & Moonlight</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#mood" className="text-foreground hover:text-primary transition">
            Mood Wheel
          </Link>
          <Link href="#letters" className="text-foreground hover:text-primary transition">
            Letters
          </Link>
          <Link href="/diary" className="text-foreground hover:text-primary transition">
            My Diary
          </Link>
          <Link href="#guestbook" className="text-foreground hover:text-primary transition">
            Guestbook
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg hover:bg-input transition text-foreground"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 rounded-lg hover:bg-input transition">
            <span className="text-2xl">{isOpen ? "✕" : "☰"}</span>
          </button>
        </div>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border md:hidden">
            <div className="flex flex-col gap-4 p-4">
              <Link href="#mood" className="text-foreground hover:text-primary transition">
                Mood Wheel
              </Link>
              <Link href="#letters" className="text-foreground hover:text-primary transition">
                Letters
              </Link>
              <Link href="/diary" className="text-foreground hover:text-primary transition">
                My Diary
              </Link>
              <Link href="#guestbook" className="text-foreground hover:text-primary transition">
                Guestbook
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
