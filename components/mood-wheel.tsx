"use client"

import { useState } from "react"
import MoodPanel from "./mood-panel"

const moods = [
  {
    id: "joyful",
    name: "Joyful",
    color: "#FFB347",
    icon: "✨",
    content:
      "Our love is a symphony of laughter,\nEach moment a bright note dancing free.\nYour smile is my favorite sunrise,\nWarm, radiant, impossibly golden.\nIn your joy, I find my home.",
    rotation: 0,
  },
  {
    id: "calm",
    name: "Calm",
    color: "#87CEEB",
    icon: "🌿",
    content:
      "In the stillness between heartbeats,\nOur love whispers softly, constant.\nNo words needed, no grand gestures—\nJust your hand fitting perfectly in mine,\nTwo souls breathing as one breath.",
    rotation: 72,
  },
  {
    id: "dreamy",
    name: "Dreamy",
    color: "#1a1f4d",
    icon: "✨",
    content:
      "In dreams, you are even closer,\nA tender thought that fills my nights.\nWe dance through fields of stardust,\nWhispered promises on moonlit wings.\nYou are the dream I choose to believe in.",
    rotation: 144,
  },
  {
    id: "loving",
    name: "Loving",
    color: "#e8456b",
    icon: "💫",
    content:
      "This love is vulnerability made beautiful,\nA willing surrender to another's heart.\nI would walk through fire for your smile,\nGive everything just to see you thrive.\nLove is you, and love is enough.",
    rotation: 216,
  },
  {
    id: "reflective",
    name: "Reflective",
    color: "#9b6ba8",
    icon: "🌙",
    content:
      "Under moonlight, I see myself through you,\nAll my flaws, yet held with such grace.\nLove has taught me who I can become,\nShown me depths I never knew existed.\nIn reflection, I find my truth in you.",
    rotation: 288,
  },
]

export default function MoodWheel() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)

  return (
    <section id="mood" className="relative py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-foreground mb-4">What's Your Mood Today?</h2>
          <p className="text-foreground/70 text-lg">
            Spin the wheel to discover love poems and moments that resonate with your heart
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Mood Wheel */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-72 h-72 rounded-full border-4 border-secondary/30 bg-white shadow-2xl">
              {/* Center circle */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                  <span className="text-3xl">🌙</span>
                </div>
              </div>

              {/* Mood segments */}
              {moods.map((mood, index) => {
                const angle = index * 72 * (Math.PI / 180)
                const x = Math.cos(angle) * 120
                const y = Math.sin(angle) * 120

                return (
                  <button
                    key={mood.id}
                    onClick={() => setSelectedMood(mood.id)}
                    className={`absolute w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-all hover:scale-110 ${
                      selectedMood === mood.id ? "ring-4 ring-primary scale-110" : ""
                    }`}
                    style={{
                      backgroundColor: mood.color,
                      left: `calc(50% + ${x}px - 2rem)`,
                      top: `calc(50% + ${y}px - 2rem)`,
                    }}
                    title={mood.name}
                  >
                    {mood.icon}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Mood Panel */}
          <div className="flex-1">
            {selectedMood ? (
              <MoodPanel mood={moods.find((m) => m.id === selectedMood)!} />
            ) : (
              <div className="bg-card rounded-2xl p-8 text-center border border-border">
                <p className="text-foreground/60 text-lg italic">Click a mood on the wheel to reveal its message</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
