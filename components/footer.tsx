"use client"

export default function Footer() {
  return (
    <footer className="bg-midnight-blue text-cream-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🌙💌</span>
              <span className="font-playfair text-lg font-bold">Love Notes & Moonlight</span>
            </div>
            <p className="text-cream-white/70">A dreamy collection of heartfelt moments and tender reflections.</p>
          </div>

          <div>
            <h4 className="font-playfair font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-cream-white/70">
              <li>
                <a href="#mood" className="hover:text-primary transition">
                  Mood Wheel
                </a>
              </li>
              <li>
                <a href="#letters" className="hover:text-primary transition">
                  Moonlight Letters
                </a>
              </li>
              <li>
                <a href="#guestbook" className="hover:text-primary transition">
                  Guestbook
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-playfair font-semibold mb-4">Connect</h4>
            <div className="flex gap-4 text-xl">
              <a href="#" className="hover:text-primary transition" title="Instagram">
                📸
              </a>
              <a href="#" className="hover:text-primary transition" title="Email">
                📧
              </a>
              <a href="#" className="hover:text-primary transition" title="Twitter">
                🐦
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-cream-white/10 pt-8 text-center text-cream-white/60">
          <p>© 2025 Love Notes & Moonlight. Crafted with 💕 under the moonlight.</p>
        </div>
      </div>
    </footer>
  )
}
