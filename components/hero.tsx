"use client"

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-secondary/10">
      <div className="absolute -top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 left-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto fade-in-up">
        <div className="mb-6 flex justify-center">
          <div className="float text-6xl sm:text-8xl">🌙</div>
        </div>

        <h1 className="font-playfair text-4xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
          Love Notes <span className="text-primary">&</span> Moonlight
        </h1>

        <p className="text-lg sm:text-xl text-foreground/70 mb-8 leading-relaxed">
          A dreamy collection of heartfelt moments, moonlit letters, and tender reflections. Explore your emotions
          through our interactive mood wheel and discover love in every shadow.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#mood"
            className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-playfair text-lg hover:shadow-lg transition-shadow"
          >
            Explore Moods
          </a>
          <a
            href="/diary"
            className="px-8 py-3 rounded-full border-2 border-secondary text-foreground hover:bg-secondary/20 transition font-playfair text-lg"
          >
            Diary Entries
          </a>
        </div>
      </div>
    </section>
  )
}
