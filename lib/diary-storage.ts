// Diary storage utility for managing localStorage entries

export interface DiaryEntry {
  id: string
  title: string
  content: string
  mood?: string
  tags?: string[]
  createdAt: number
  updatedAt: number
  followUps?: FollowUp[]
}

export interface FollowUp {
  id: string
  content: string
  createdAt: number
}

const STORAGE_KEY = "moonlight_diary_entries"

export const diaryStorage = {
  // Get all entries from localStorage
  getAllEntries: (): DiaryEntry[] => {
    if (typeof window === "undefined") return []
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error("Error reading diary entries:", error)
      return []
    }
  },

  // Get a single entry by ID
  getEntry: (id: string): DiaryEntry | null => {
    const entries = diaryStorage.getAllEntries()
    return entries.find((e) => e.id === id) || null
  },

  // Save a new entry
  saveEntry: (entry: Omit<DiaryEntry, "id" | "createdAt" | "updatedAt">): DiaryEntry => {
    const entries = diaryStorage.getAllEntries()
    const now = Date.now()
    const newEntry: DiaryEntry = {
      ...entry,
      id: `entry_${now}`,
      createdAt: now,
      updatedAt: now,
    }
    entries.push(newEntry)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    return newEntry
  },

  // Update an existing entry
  updateEntry: (id: string, updates: Partial<Omit<DiaryEntry, "id" | "createdAt">>): DiaryEntry | null => {
    const entries = diaryStorage.getAllEntries()
    const index = entries.findIndex((e) => e.id === id)
    if (index === -1) return null

    const updatedEntry: DiaryEntry = {
      ...entries[index],
      ...updates,
      updatedAt: Date.now(),
    }
    entries[index] = updatedEntry
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    return updatedEntry
  },

  // Delete an entry
  deleteEntry: (id: string): boolean => {
    const entries = diaryStorage.getAllEntries()
    const filtered = entries.filter((e) => e.id !== id)
    if (filtered.length === entries.length) return false
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    return true
  },

  // Get entries sorted by date (newest first)
  getEntriesSorted: (): DiaryEntry[] => {
    return diaryStorage.getAllEntries().sort((a, b) => b.updatedAt - a.updatedAt)
  },

  // Get entries by tag
  getEntriesByTag: (tag: string): DiaryEntry[] => {
    return diaryStorage
      .getAllEntries()
      .filter((e) => e.tags?.includes(tag))
      .sort((a, b) => b.updatedAt - a.updatedAt)
  },

  // Clear all entries
  clearAll: (): void => {
    localStorage.removeItem(STORAGE_KEY)
  },

  addFollowUp: (entryId: string, followUpContent: string): FollowUp | null => {
    const entries = diaryStorage.getAllEntries()
    const entry = entries.find((e) => e.id === entryId)
    if (!entry) return null

    const followUp: FollowUp = {
      id: `followup_${Date.now()}`,
      content: followUpContent,
      createdAt: Date.now(),
    }

    if (!entry.followUps) {
      entry.followUps = []
    }
    entry.followUps.push(followUp)
    entry.updatedAt = Date.now()

    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    return followUp
  },

  deleteFollowUp: (entryId: string, followUpId: string): boolean => {
    const entries = diaryStorage.getAllEntries()
    const entry = entries.find((e) => e.id === entryId)
    if (!entry || !entry.followUps) return false

    entry.followUps = entry.followUps.filter((f) => f.id !== followUpId)
    entry.updatedAt = Date.now()

    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    return true
  },
}
