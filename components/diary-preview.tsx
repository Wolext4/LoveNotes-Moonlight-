"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { diaryStorage, type DiaryEntry } from "@/lib/diary-storage"

export default function DiaryPreview() {
  const [entries, setEntries] = useState<DiaryEntry[]>([])

  useEffect(() => {
    loadEntries()
    const interval = setInterval(loadEntries, 2000)
    return () => clearInterval(interval)
  }, [])

  const loadEntries = () => {
    const allEntries = diaryStorage.getEntriesSorted().slice(0, 5)
    setEntries(allEntries)
  }

  const truncate = (text: string, length: number) => {
    return text.length > length ? text.substring(0, length) + "..." : text
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
  }

  return (
    <section id="diary" className="py-20 px-4 bg-secondary/5 dark:bg-secondary/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-foreground mb-4">Your Diary Entries</h2>
          <p className="text-foreground/70 text-lg">Moments of reflection captured in your personal journal</p>
        </div>

        {entries.length === 0 ? (
          <div className="bg-card rounded-2xl p-12 text-center border border-border">
            <p className="text-foreground/60 text-lg mb-6">Start writing your first diary entry today</p>
            <a href="/diary">
              <Button>Begin Writing</Button>
            </a>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {entries.map((entry) => (
              <article
                key={entry.id}
                className="group bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-border hover:shadow-xl transition-all hover:scale-105 fade-in-up"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">{entry.mood || "📔"}</span>
                  <span className="text-sm text-foreground/60 font-playfair">{formatDate(entry.createdAt)}</span>
                </div>

                <h3 className="font-playfair text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition">
                  {entry.title || "Untitled Entry"}
                </h3>

                <p className="text-foreground/70 mb-6 leading-relaxed">{truncate(entry.content, 100)}</p>

                <a
                  href="/diary"
                  className="text-primary font-playfair font-semibold hover:translate-x-2 transition-transform inline-block"
                >
                  View All Entries →
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
