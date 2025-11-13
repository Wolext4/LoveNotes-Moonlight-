"use client"

import type React from "react"

import { useState, useEffect } from "react"

export default function GuestbookSection() {
  const [messages, setMessages] = useState<Array<{ name: string; message: string }>>([
    {
      name: "Luna",
      message: "This space brings so much peace to my heart. Thank you for creating something so beautiful. ✨",
    },
    {
      name: "River",
      message: "I found myself in the moonlight letters. Words cannot express how much I needed to read these. 🌙",
    },
  ])
  const [name, setName] = useState("")
  const [message, setMessage] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const savedMessages = localStorage.getItem("guestbookMessages")
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages))
      } catch (error) {
        console.error("Failed to load messages from localStorage")
      }
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("guestbookMessages", JSON.stringify(messages))
    }
  }, [messages, isLoaded])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim() && message.trim()) {
      setMessages([...messages, { name, message }])
      setName("")
      setMessage("")
    }
  }

  return (
    <section id="guestbook" className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-foreground mb-4">Messages of Love</h2>
          <p className="text-foreground/70 text-lg">Leave a tender message or sweet thought for our community</p>
        </div>

        {/* Guestbook Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 mb-12 border border-border fade-in-up"
        >
          <div className="mb-4">
            <label htmlFor="name" className="block font-playfair text-foreground font-semibold mb-2">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name..."
              className="w-full px-4 py-2 rounded-lg bg-input border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="message" className="block font-playfair text-foreground font-semibold mb-2">
              Your Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your thoughts, feelings, or well-wishes..."
              rows={4}
              className="w-full px-4 py-2 rounded-lg bg-input border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground font-playfair font-semibold py-3 rounded-lg hover:shadow-lg transition-shadow"
          >
            Share Your Message 💌
          </button>
        </form>

        {/* Messages Display */}
        <div className="space-y-6">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className="bg-card rounded-xl p-6 border border-border hover:shadow-md transition-shadow fade-in-up"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-foreground font-bold">
                  {msg.name[0].toUpperCase()}
                </div>
                <p className="font-playfair font-semibold text-foreground">{msg.name}</p>
              </div>
              <p className="text-foreground/70 leading-relaxed italic">{msg.message}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
