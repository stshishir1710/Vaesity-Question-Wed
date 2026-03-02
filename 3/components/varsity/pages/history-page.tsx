"use client"

import { useState } from "react"
import { History, Clock, CheckCircle2, XCircle, Search, Filter, ChevronDown, BarChart3, Target, Zap } from "lucide-react"

const historyData = [
  {
    id: 1,
    title: "DU A Unit - Full Mock",
    date: "2026-02-24",
    duration: "58 min",
    score: 72,
    total: 100,
    correct: 54,
    wrong: 18,
    skipped: 28,
    subjects: ["Bangla", "English", "GK"],
    type: "Full Mock",
  },
  {
    id: 2,
    title: "Physics - Chapter 3: Optics",
    date: "2026-02-23",
    duration: "25 min",
    score: 85,
    total: 50,
    correct: 34,
    wrong: 6,
    skipped: 10,
    subjects: ["Physics"],
    type: "Subject Test",
  },
  {
    id: 3,
    title: "BUET Engineering Mock",
    date: "2026-02-22",
    duration: "45 min",
    score: 68,
    total: 80,
    correct: 44,
    wrong: 16,
    skipped: 20,
    subjects: ["Physics", "Chemistry", "Math"],
    type: "Full Mock",
  },
  {
    id: 4,
    title: "Chemistry - Organic Reactions",
    date: "2026-02-21",
    duration: "30 min",
    score: 90,
    total: 40,
    correct: 32,
    wrong: 4,
    skipped: 4,
    subjects: ["Chemistry"],
    type: "Subject Test",
  },
  {
    id: 5,
    title: "CUET Mock Test - Set 2",
    date: "2026-02-20",
    duration: "50 min",
    score: 76,
    total: 100,
    correct: 60,
    wrong: 16,
    skipped: 24,
    subjects: ["Bangla", "English", "Math", "GK"],
    type: "Full Mock",
  },
  {
    id: 6,
    title: "English Grammar Practice",
    date: "2026-02-19",
    duration: "20 min",
    score: 92,
    total: 30,
    correct: 25,
    wrong: 2,
    skipped: 3,
    subjects: ["English"],
    type: "Practice",
  },
]

export function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState("All")
  const [showFilter, setShowFilter] = useState(false)
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const types = ["All", "Full Mock", "Subject Test", "Practice"]

  const filtered = historyData.filter((h) => {
    const matchSearch = h.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchType = filterType === "All" || h.type === filterType
    return matchSearch && matchType
  })

  const totalTests = historyData.length
  const avgScore = Math.round(historyData.reduce((s, h) => s + (h.correct / (h.total - h.skipped)) * 100, 0) / totalTests)
  const totalQuestions = historyData.reduce((s, h) => s + h.total, 0)

  return (
    <div className="flex flex-col gap-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "Tests Taken", value: totalTests, icon: Target, color: "text-primary" },
          { label: "Avg Accuracy", value: `${avgScore}%`, icon: Zap, color: "text-success" },
          { label: "Total Questions", value: totalQuestions, icon: BarChart3, color: "text-warning" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-xl border border-glass-border bg-glass-strong p-4 backdrop-blur-xl"
          >
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-glass ${stat.color}`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search test history..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-glass-border bg-glass py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground backdrop-blur-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="relative">
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-2 rounded-xl border border-glass-border bg-glass px-4 py-2.5 text-sm text-foreground backdrop-blur-sm transition-colors hover:bg-glass-strong"
          >
            <Filter className="h-4 w-4" />
            {filterType}
            <ChevronDown className={`h-4 w-4 transition-transform ${showFilter ? "rotate-180" : ""}`} />
          </button>
          {showFilter && (
            <div className="absolute right-0 z-10 mt-2 w-44 rounded-xl border border-glass-border bg-glass-strong p-1 shadow-xl backdrop-blur-xl">
              {types.map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setFilterType(t)
                    setShowFilter(false)
                  }}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    filterType === t ? "bg-primary/10 text-primary" : "text-foreground hover:bg-glass"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* History List */}
      <div className="flex flex-col gap-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-glass-border bg-glass-strong py-16 backdrop-blur-xl">
            <History className="h-10 w-10 text-muted-foreground" />
            <p className="text-muted-foreground">No test history found</p>
          </div>
        ) : (
          filtered.map((item) => {
            const percentage = Math.round((item.correct / (item.total - item.skipped)) * 100)
            const isExpanded = expandedId === item.id
            return (
              <div
                key={item.id}
                className="rounded-xl border border-glass-border bg-glass-strong backdrop-blur-xl transition-all hover:border-primary/30"
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="flex w-full items-center gap-4 p-4 text-left"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                      percentage >= 80 ? "bg-success/10 text-success" : percentage >= 60 ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    <span className="text-sm font-bold">{percentage}%</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-foreground">{item.title}</div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span>{item.date}</span>
                      <span className="opacity-40">|</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {item.duration}
                      </span>
                      <span className="opacity-40">|</span>
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">{item.type}</span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${isExpanded ? "rotate-180" : ""}`}
                  />
                </button>
                {isExpanded && (
                  <div className="border-t border-glass-border px-4 pb-4 pt-3">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="flex items-center gap-2 rounded-lg bg-success/10 p-3">
                        <CheckCircle2 className="h-4 w-4 text-success" />
                        <div>
                          <div className="text-lg font-bold text-success">{item.correct}</div>
                          <div className="text-[11px] text-muted-foreground">Correct</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3">
                        <XCircle className="h-4 w-4 text-destructive" />
                        <div>
                          <div className="text-lg font-bold text-destructive">{item.wrong}</div>
                          <div className="text-[11px] text-muted-foreground">Wrong</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-glass p-3">
                        <History className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="text-lg font-bold text-foreground">{item.skipped}</div>
                          <div className="text-[11px] text-muted-foreground">Skipped</div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.subjects.map((s) => (
                        <span key={s} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-secondary-foreground">
                          {s}
                        </span>
                      ))}
                    </div>
                    {/* Score Bar */}
                    <div className="mt-3">
                      <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                        <span>Score</span>
                        <span>{item.score}/{item.total}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-glass">
                        <div
                          className={`h-full rounded-full transition-all ${
                            percentage >= 80 ? "bg-success" : percentage >= 60 ? "bg-warning" : "bg-destructive"
                          }`}
                          style={{ width: `${(item.score / item.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
