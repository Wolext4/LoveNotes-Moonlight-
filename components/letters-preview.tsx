"use client"

import { useState } from "react"
import LetterModal from "./letter-modal"

const letters = [
  {
    id: 1,
    title: "November Whispers",
    excerpt: "As the season shifts and leaves fall gracefully to the earth...",
    date: "November 2024",
    color: "from-primary/20 to-secondary/20",
  },
  {
    id: 2,
    title: "Moonlight Confessions",
    excerpt: "Under the silver glow of the midnight moon, I find myself thinking about...",
    date: "October 2024",
    color: "from-secondary/20 to-accent/20",
  },
  {
    id: 3,
    title: "Letters to My Heart",
    excerpt: "Dear heart, I want to tell you something you already know but need to hear...",
    date: "September 2024",
    color: "from-accent/20 to-primary/20",
  },
]

export default function LettersPreview() {
  const [selectedLetter, setSelectedLetter] = useState<number | null>(null)

  return (
    <>
      <section id="letters" className="py-20 px-4 bg-secondary/5 dark:bg-secondary/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-foreground mb-4">Moonlight Letters</h2>
            <p className="text-foreground/70 text-lg">Tender thoughts written under the glow of the moon</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {letters.map((letter) => (
              <article
                key={letter.id}
                className={`group bg-gradient-to-br ${letter.color} rounded-2xl p-8 border border-border hover:shadow-xl transition-all hover:scale-105 cursor-pointer fade-in-up`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">📝</span>
                  <span className="text-sm text-foreground/60 font-playfair">{letter.date}</span>
                </div>

                <h3 className="font-playfair text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition">
                  {letter.title}
                </h3>

                <p className="text-foreground/70 mb-6 leading-relaxed">{letter.excerpt}</p>

                <button
                  onClick={() => setSelectedLetter(letter.id)}
                  className="text-primary font-playfair font-semibold hover:translate-x-2 transition-transform"
                >
                  Read Full Letter →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedLetter && (
        <LetterModal
          id={selectedLetter}
          title={letters.find((l) => l.id === selectedLetter)?.title || ""}
          isOpen={!!selectedLetter}
          onClose={() => setSelectedLetter(null)}
        />
      )}
    </>
  )
}
