"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { diaryStorage, type DiaryEntry } from "@/lib/diary-storage"
import { X, Plus, Edit2, Trash2 } from "lucide-react"
import Link from "next/link"

export default function DiaryPage() {
  const [entries, setEntries] = useState<DiaryEntry[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [selectedMood, setSelectedMood] = useState<string>("")
  const [page, setPage] = useState(0)
  const ENTRIES_PER_PAGE = 10

  const moods = ["😊", "😢", "😌", "😍", "😴", "😤"]

  useEffect(() => {
    loadEntries()
  }, [])

  const loadEntries = () => {
    const allEntries = diaryStorage.getEntriesSorted()
    setEntries(allEntries)
    setPage(0)
  }

  const handleSave = () => {
    if (!title.trim() || !content.trim()) return

    if (editingId) {
      diaryStorage.updateEntry(editingId, { title, content, mood: selectedMood })
    } else {
      diaryStorage.saveEntry({ title, content, mood: selectedMood })
    }

    setTitle("")
    setContent("")
    setSelectedMood("")
    setEditingId(null)
    setIsOpen(false)
    loadEntries()
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this entry?")) {
      diaryStorage.deleteEntry(id)
      loadEntries()
    }
  }

  const handleEdit = (entry: DiaryEntry) => {
    setEditingId(entry.id)
    setTitle(entry.title)
    setContent(entry.content)
    setSelectedMood(entry.mood || "")
    setIsOpen(true)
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

  const getSummary = (text: string) => {
    return text.length > 150 ? text.substring(0, 150) + "..." : text
  }

  const paginatedEntries = entries.slice(page * ENTRIES_PER_PAGE, (page + 1) * ENTRIES_PER_PAGE)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/5 to-background">
      <div className="max-w-5xl mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-playfair text-5xl font-bold text-foreground mb-4">My Diary</h1>
          <p className="text-foreground/70 text-lg">Your personal journal of thoughts, feelings, and reflections</p>
        </div>

        {/* New Entry Button */}
        <div className="mb-12 flex justify-center">
          <Button
            onClick={() => {
              setTitle("")
              setContent("")
              setSelectedMood("")
              setEditingId(null)
              setIsOpen(true)
            }}
            size="lg"
            className="gap-2"
          >
            <Plus className="w-5 h-5" />
            New Entry
          </Button>
        </div>

        {/* Editor Modal */}
        {isOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-card rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-border">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-playfair text-2xl font-bold text-foreground">
                  {editingId ? "Edit Entry" : "New Entry"}
                </h2>
                <button onClick={() => setIsOpen(false)} className="text-foreground/60 hover:text-foreground">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mood Selector */}
              <div className="mb-6">
                <label className="text-sm font-semibold text-foreground/70 mb-3 block">How are you feeling?</label>
                <div className="flex gap-3">
                  {moods.map((mood) => (
                    <button
                      key={mood}
                      onClick={() => setSelectedMood(mood)}
                      className={`text-4xl p-3 rounded-lg transition ${
                        selectedMood === mood ? "bg-primary/20 scale-110" : "hover:bg-primary/10"
                      }`}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <Input
                placeholder="Entry title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mb-4 font-playfair text-lg"
              />

              {/* Content */}
              <Textarea
                placeholder="Write your thoughts here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="mb-6 min-h-64 resize-none"
              />

              {/* Save Button */}
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setIsOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave} className="gap-2">
                  {editingId ? "Update" : "Save"} Entry
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Entries Grid */}
        {entries.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-foreground/60 text-lg mb-6">No entries yet. Start your journey today.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paginatedEntries.map((entry) => (
                <article
                  key={entry.id}
                  className="bg-card rounded-2xl p-6 border border-border hover:shadow-xl transition-shadow flex flex-col"
                >
                  {/* Entry Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3 flex-1">
                      <span className="text-3xl">{entry.mood || "📝"}</span>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-playfair text-xl font-bold text-foreground truncate">{entry.title}</h3>
                        <time className="text-xs text-foreground/60">{formatDate(entry.createdAt)}</time>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleEdit(entry)}
                        className="p-2 hover:bg-primary/10 rounded-lg transition text-foreground/70 hover:text-foreground"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(entry.id)}
                        className="p-2 hover:bg-red-500/10 rounded-lg transition text-foreground/70 hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Entry Summary */}
                  <p className="text-foreground/70 leading-relaxed mb-6 flex-1 text-sm line-clamp-3">
                    {getSummary(entry.content)}
                  </p>

                  <Link
                    href={`/diary/${entry.id}`}
                    className="inline-flex text-primary font-semibold text-sm hover:opacity-70 transition justify-center py-2 px-4 rounded-lg hover:bg-primary/10"
                  >
                    Read More
                  </Link>
                </article>
              ))}
            </div>

            {entries.length > ENTRIES_PER_PAGE && (
              <div className="flex justify-center items-center gap-4 mt-12">
                <Button variant="outline" onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0}>
                  Previous
                </Button>
                <span className="text-foreground/70 font-semibold">
                  Page {page + 1} of {Math.ceil(entries.length / ENTRIES_PER_PAGE)}
                </span>
                <Button
                  variant="outline"
                  onClick={() => setPage(Math.min(Math.ceil(entries.length / ENTRIES_PER_PAGE) - 1, page + 1))}
                  disabled={page >= Math.ceil(entries.length / ENTRIES_PER_PAGE) - 1}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
