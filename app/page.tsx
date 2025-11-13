"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"
import MoodWheel from "@/components/mood-wheel"
import DiaryPreview from "@/components/diary-preview"
import GuestbookSection from "@/components/guestbook-section"
import Footer from "@/components/footer"
import StarDecorations from "@/components/star-decorations"

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <StarDecorations />
      <Header />
      <main>
        <Hero />
        <MoodWheel />
        <DiaryPreview />
        <GuestbookSection />
      </main>
      <Footer />
    </div>
  )
}
