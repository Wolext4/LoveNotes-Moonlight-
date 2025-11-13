"use client"

const fullLetters: Record<number, string> = {
  1: "As the season shifts and leaves fall gracefully to the earth, I find myself reflecting on all the precious moments we've shared. November brings with it a gentle melancholy, a reminder that even as things change, some feelings remain constant and true. The crisp autumn air whispers secrets only the heart can understand. In these quiet moments, I'm reminded of your presence, like moonlight filtering through the trees. Every memory we've created together feels like a love note written by time itself, treasured and eternal. This season of change has taught me that the most beautiful things are often the most fleeting, yet their impact lasts forever.",

  2: "Under the silver glow of the midnight moon, I find myself thinking about you in ways words can barely capture. The moon has always been my witness to these feelings—a silent companion to my late-night thoughts and endless daydreams. There's something magical about moonlight that makes everything feel more real, more possible. It's as if the darkness makes space for the light of what we feel to shine even brighter. I confess that in these quiet hours, my heart speaks louder than it ever does in daylight. These moonlit confessions are the truest versions of my heart, unfiltered and raw. Thank you for being the reason I look forward to every night, every moon, every star.",

  3: "Dear heart, I want to tell you something you already know but need to hear: you are enough. More than enough. You contain multitudes—kindness, strength, vulnerability, and endless capacity for love. In a world that constantly demands perfection, you choose authenticity. In moments of doubt, you choose to try again. The letters I write to you are promises, affirmations, and gentle reminders that you deserve all the beauty life has to offer. Let yourself be loved the way you deserve. Let yourself rest when you're tired. Let yourself dream without apology. These are the things I wish for you, written in the language of the heart.",
}

interface LetterModalProps {
  id: number
  title: string
  isOpen: boolean
  onClose: () => void
}

export default function LetterModal({ id, title, isOpen, onClose }: LetterModalProps) {
  if (!isOpen) return null

  const fullContent = fullLetters[id]

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="bg-card rounded-3xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8 border border-primary/20 animate-in fade-in zoom-in-95"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-playfair text-3xl font-bold text-foreground">{title}</h2>
            <button
              onClick={onClose}
              className="text-foreground/50 hover:text-foreground transition text-2xl"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>

          <div className="h-1 w-16 bg-gradient-to-r from-primary to-secondary rounded-full mb-6" />

          <div className="prose prose-sm dark:prose-invert max-w-none">
            <p className="text-foreground/80 leading-relaxed text-lg whitespace-pre-wrap">{fullContent}</p>
          </div>

          <div className="mt-8 pt-6 border-t border-border flex justify-center">
            <span className="text-2xl">✨</span>
          </div>
        </div>
      </div>
    </>
  )
}
