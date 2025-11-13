"use client"

interface Mood {
  id: string
  name: string
  color: string
  icon: string
  content: string
}

export default function MoodPanel({ mood }: { mood: Mood }) {
  return (
    <div className="animate-fadeIn">
      <div
        className="rounded-2xl p-8 text-center border-2 shadow-xl transition-all fade-in-up"
        style={{ borderColor: mood.color, backgroundColor: `${mood.color}15` }}
      >
        <div className="flex justify-center mb-6">
          <span className="text-5xl">{mood.icon}</span>
        </div>

        <h3 className="font-playfair text-3xl font-bold mb-4" style={{ color: mood.color, opacity: 0.7 }}>
          {mood.name}
        </h3>

        <p className="text-foreground/80 text-lg leading-relaxed italic">"{mood.content}"</p>

        <div className="mt-8 pt-6 border-t border-foreground/10">
          <p className="text-sm text-foreground/60">💫 Take a moment to feel this emotion deeply</p>
        </div>
      </div>
    </div>
  )
}
