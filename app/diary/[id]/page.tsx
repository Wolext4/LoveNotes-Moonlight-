"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { diaryStorage, type DiaryEntry } from "@/lib/diary-storage"
import { ArrowLeft, Plus, X } from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"

export default function DiaryDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  const [entry, setEntry] = useState<DiaryEntry | null>(null)
  const [isAddingFollowUp, setIsAddingFollowUp] = useState(false)
  const [followUpContent, setFollowUpContent] = useState("")

  useEffect(() => {
    const loadedEntry = diaryStorage.getEntry(id)
    if (loadedEntry) {
      setEntry(loadedEntry)
    }
  }, [id])

  const handleAddFollowUp = () => {
    if (!followUpContent.trim() || !entry) return

    diaryStorage.addFollowUp(entry.id, followUpContent)
    const updatedEntry = diaryStorage.getEntry(entry.id)
    if (updatedEntry) {
      setEntry(updatedEntry)
    }
    setFollowUpContent("")
    setIsAddingFollowUp(false)
  }

  const handleDeleteFollowUp = (followUpId: string) => {
    if (!entry) return
    diaryStorage.deleteFollowUp(entry.id, followUpId)
    const updatedEntry = diaryStorage.getEntry(entry.id)
    if (updatedEntry) {
      setEntry(updatedEntry)
    }
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (!entry) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/5 to-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-foreground/60 text-lg mb-6">Entry not found</p>
          <Link href="/diary">
            <Button variant="outline" className="gap-2 bg-transparent">
              <ArrowLeft className="w-4 h-4" />
              Back to Diary
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/5 to-background">
      <div className="max-w-3xl mx-auto px-4 py-20">
        {/* Header */}
        <Link href="/diary" className="inline-flex items-center gap-2 text-primary hover:opacity-70 transition mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Diary
        </Link>

        {/* Entry */}
        <article className="bg-card rounded-2xl p-10 border border-border">
          {/* Entry Header */}
          <div className="flex items-center gap-4 mb-8">
            <span className="text-5xl">{entry.mood || "📝"}</span>
            <div>
              <h1 className="font-playfair text-4xl font-bold text-foreground">{entry.title}</h1>
              <time className="text-foreground/60">{formatDate(entry.createdAt)}</time>
            </div>
          </div>

          {/* Entry Content */}
          <p className="text-foreground/80 leading-relaxed mb-8 whitespace-pre-wrap text-lg">{entry.content}</p>

          {/* Follow-ups Section */}
          {entry.followUps && entry.followUps.length > 0 && (
            <div className="bg-primary/5 rounded-lg p-6 mb-8 border-l-4 border-primary/30">
              <h3 className="font-playfair font-semibold text-foreground/70 text-lg mb-4">Reflections:</h3>
              <div className="space-y-4">
                {entry.followUps.map((followUp) => (
                  <div
                    key={followUp.id}
                    className="bg-background/50 p-4 rounded flex justify-between items-start gap-3"
                  >
                    <div className="flex-1">
                      <p className="text-foreground/70">{followUp.content}</p>
                      <time className="text-xs text-foreground/50 block mt-2">{formatDate(followUp.createdAt)}</time>
                    </div>
                    <button
                      onClick={() => handleDeleteFollowUp(followUp.id)}
                      className="p-2 hover:bg-red-500/10 rounded transition text-foreground/50 hover:text-red-500 flex-shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add Follow-up Section */}
          {isAddingFollowUp ? (
            <div className="bg-secondary/5 rounded-lg p-6 space-y-3">
              <h4 className="font-semibold text-foreground">Add a Reflection</h4>
              <Textarea
                placeholder="Add a follow-up thought or reflection..."
                value={followUpContent}
                onChange={(e) => setFollowUpContent(e.target.value)}
                className="min-h-32 resize-none"
              />
              <div className="flex gap-2 justify-end">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsAddingFollowUp(false)
                    setFollowUpContent("")
                  }}
                >
                  Cancel
                </Button>
                <Button onClick={handleAddFollowUp}>Save Reflection</Button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsAddingFollowUp(true)}
              className="text-primary font-semibold hover:opacity-70 transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Reflection
            </button>
          )}
        </article>
      </div>
    </div>
  )
}
