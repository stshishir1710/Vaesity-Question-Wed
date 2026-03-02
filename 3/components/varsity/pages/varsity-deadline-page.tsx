"use client"

import { useState } from "react"
import { Calendar, ExternalLink, Bell, BellOff, MapPin, BookOpen, Users, Award } from "lucide-react"

const deadlines = [
  {
    university: "Dhaka University",
    short: "DU",
    unit: "C Unit (Commerce)",
    examDate: "March 15, 2026",
    applicationDeadline: "February 28, 2026",
    seats: 2850,
    lastMerit: "Top 4500",
    syllabus: "Bangla, English, Accounting, Management, Finance, Economics, ICT",
    applicationLink: "#",
    status: "upcoming",
  },
  {
    university: "Rajshahi University",
    short: "RU",
    unit: "B Unit (Commerce)",
    examDate: "March 22, 2026",
    applicationDeadline: "March 5, 2026",
    seats: 1800,
    lastMerit: "Top 3200",
    syllabus: "Bangla, English, Business Studies",
    applicationLink: "#",
    status: "upcoming",
  },
  {
    university: "Chittagong University",
    short: "CU",
    unit: "C Unit",
    examDate: "April 2, 2026",
    applicationDeadline: "March 15, 2026",
    seats: 1200,
    lastMerit: "Top 2500",
    syllabus: "Bangla, English, Commerce Subjects",
    applicationLink: "#",
    status: "upcoming",
  },
  {
    university: "Jahangirnagar University",
    short: "JnU",
    unit: "C Unit",
    examDate: "April 10, 2026",
    applicationDeadline: "March 20, 2026",
    seats: 900,
    lastMerit: "Top 1800",
    syllabus: "Bangla, English, Business & Economics",
    applicationLink: "#",
    status: "open",
  },
  {
    university: "Jagannath University",
    short: "JNU",
    unit: "B Unit",
    examDate: "April 18, 2026",
    applicationDeadline: "March 28, 2026",
    seats: 750,
    lastMerit: "Top 1500",
    syllabus: "Bangla, English, Commerce",
    applicationLink: "#",
    status: "open",
  },
  {
    university: "GST Admission",
    short: "GST",
    unit: "Commerce Group",
    examDate: "May 5, 2026",
    applicationDeadline: "April 15, 2026",
    seats: 5000,
    lastMerit: "Varies by university",
    syllabus: "Bangla, English, General Knowledge, Commerce",
    applicationLink: "#",
    status: "not-started",
  },
]

export function VarsityDeadlinePage() {
  const [reminders, setReminders] = useState<Set<string>>(new Set())
  const [filter, setFilter] = useState<"all" | "upcoming" | "open" | "not-started">("all")

  const toggleReminder = (uni: string) => {
    setReminders(prev => {
      const next = new Set(prev)
      if (next.has(uni)) next.delete(uni)
      else next.add(uni)
      return next
    })
  }

  const filtered = filter === "all" ? deadlines : deadlines.filter(d => d.status === filter)

  const statusColors = {
    upcoming: "bg-warning/10 text-warning",
    open: "bg-success/10 text-success",
    "not-started": "bg-muted text-muted-foreground",
  }

  const statusLabels = {
    upcoming: "Upcoming",
    open: "Applications Open",
    "not-started": "Not Started",
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">Varsity Deadlines</h2>
        <p className="text-sm text-muted-foreground">Stay updated with upcoming exam dates and deadlines</p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2">
        {(["all", "open", "upcoming", "not-started"] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition-all ${
              filter === f ? "bg-primary text-primary-foreground" : "bg-glass text-muted-foreground hover:bg-glass-strong hover:text-foreground"
            }`}
          >
            {f === "not-started" ? "Not Started" : f}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-4">
        {filtered.map((d) => (
          <div key={d.short + d.unit} className="rounded-xl border border-glass-border bg-glass p-5 backdrop-blur-sm transition-all hover:bg-glass-strong">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
                  {d.short}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{d.university}</h3>
                  <p className="text-sm text-muted-foreground">{d.unit}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-lg px-2.5 py-1 text-xs font-medium ${statusColors[d.status as keyof typeof statusColors]}`}>
                  {statusLabels[d.status as keyof typeof statusLabels]}
                </span>
                <button
                  onClick={() => toggleReminder(d.short + d.unit)}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all ${
                    reminders.has(d.short + d.unit)
                      ? "bg-primary/10 text-primary"
                      : "bg-glass text-muted-foreground hover:text-foreground"
                  }`}
                  aria-label="Toggle reminder"
                >
                  {reminders.has(d.short + d.unit) ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4 shrink-0 text-primary" />
                <div>
                  <div className="text-xs text-muted-foreground">Exam Date</div>
                  <div className="font-medium text-foreground">{d.examDate}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-4 w-4 shrink-0 text-primary" />
                <div>
                  <div className="text-xs text-muted-foreground">Seats</div>
                  <div className="font-medium text-foreground">{d.seats.toLocaleString()}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Award className="h-4 w-4 shrink-0 text-primary" />
                <div>
                  <div className="text-xs text-muted-foreground">Last Merit</div>
                  <div className="font-medium text-foreground">{d.lastMerit}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <div>
                  <div className="text-xs text-muted-foreground">Apply By</div>
                  <div className="font-medium text-foreground">{d.applicationDeadline}</div>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2 text-sm">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <span className="text-xs text-muted-foreground">Syllabus: </span>
                <span className="text-foreground">{d.syllabus}</span>
              </div>
            </div>

            <div className="mt-4">
              <a
                href={d.applicationLink}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                Apply Now <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
