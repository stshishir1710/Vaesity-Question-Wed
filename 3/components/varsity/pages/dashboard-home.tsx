"use client"

import type { DashboardSection } from "../dashboard-app"
import {
  LayoutDashboard, FileText, BookOpen, Calendar, Clock, Trophy,
  History, BarChart3, TrendingUp, Target, Award, Flame
} from "lucide-react"

interface DashboardHomeProps {
  setActiveSection: (section: DashboardSection) => void
}

const cards: { id: DashboardSection; title: string; description: string; icon: typeof LayoutDashboard; color: string; bg: string }[] = [
  { id: "dashboard", title: "Dashboard", description: "Your personalized overview", icon: LayoutDashboard, color: "text-sky-500", bg: "bg-sky-500/10" },
  { id: "mock-test", title: "Mock Test", description: "Practice with timed exams", icon: FileText, color: "text-cyan-500", bg: "bg-cyan-500/10" },
  { id: "question-bank", title: "Question Bank", description: "University-wise questions", icon: BookOpen, color: "text-teal-500", bg: "bg-teal-500/10" },
  { id: "routine-maker", title: "Routine Maker", description: "Plan your study schedule", icon: Calendar, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { id: "varsity-deadline", title: "Varsity Deadline", description: "Upcoming exam dates", icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
  { id: "leaderboard", title: "Leaderboard", description: "Compete and rank up", icon: Trophy, color: "text-orange-500", bg: "bg-orange-500/10" },
  { id: "history", title: "History", description: "Your recent activities", icon: History, color: "text-rose-400", bg: "bg-rose-400/10" },
  { id: "analysis", title: "Analysis", description: "AI-powered insights", icon: BarChart3, color: "text-indigo-400", bg: "bg-indigo-400/10" },
]

export function DashboardHome({ setActiveSection }: DashboardHomeProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Welcome back!</h2>
            <p className="mt-1 text-muted-foreground">Continue your admission preparation journey</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-lg bg-warning/10 px-3 py-1.5 text-sm font-medium text-warning">
              <Flame className="h-4 w-4" />
              7 Day Streak
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Tests Taken", value: "24", icon: Target, change: "+3 this week", color: "text-sky-500", bg: "bg-sky-500/10" },
          { label: "Accuracy", value: "78%", icon: TrendingUp, change: "+5% from last week", color: "text-emerald-500", bg: "bg-emerald-500/10" },
          { label: "Current Rank", value: "#42", icon: Award, change: "Up 8 places", color: "text-amber-500", bg: "bg-amber-500/10" },
          { label: "XP Points", value: "250", icon: Flame, change: "Level 5", color: "text-orange-500", bg: "bg-orange-500/10" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-glass-border bg-glass p-4 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            </div>
            <div className="mt-2 text-xs text-success">{stat.change}</div>
          </div>
        ))}
      </div>

      {/* Feature Cards Grid */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-foreground">Quick Access</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.filter(c => c.id !== "dashboard").map((card) => (
            <button
              key={card.id}
              onClick={() => setActiveSection(card.id)}
              className="group flex items-center gap-4 rounded-xl border border-glass-border bg-glass p-5 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-glass-strong hover:shadow-lg"
            >
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${card.bg} transition-transform group-hover:scale-110`}>
                <card.icon className={`h-6 w-6 ${card.color}`} />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">{card.title}</h4>
                <p className="text-sm text-muted-foreground">{card.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-foreground">Recent Activity</h3>
        <div className="rounded-xl border border-glass-border bg-glass backdrop-blur-sm">
          {[
            { action: "Completed Mock Test - Bangla", score: "18/25", time: "2 hours ago", color: "bg-emerald-500" },
            { action: "Practiced Question Bank - DU C Unit 2023", score: "15/20", time: "5 hours ago", color: "bg-sky-500" },
            { action: "Completed Mock Test - English", score: "20/25", time: "Yesterday", color: "bg-cyan-500" },
            { action: "Updated Study Routine", score: "-", time: "Yesterday", color: "bg-amber-500" },
          ].map((activity, i) => (
            <div
              key={i}
              className={`flex items-center gap-4 px-5 py-4 ${i > 0 ? "border-t border-glass-border" : ""}`}
            >
              <div className={`h-2 w-2 shrink-0 rounded-full ${activity.color}`} />
              <div className="flex-1">
                <div className="text-sm font-medium text-foreground">{activity.action}</div>
                <div className="text-xs text-muted-foreground">{activity.time}</div>
              </div>
              {activity.score !== "-" && (
                <div className="text-sm font-semibold text-foreground">{activity.score}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
