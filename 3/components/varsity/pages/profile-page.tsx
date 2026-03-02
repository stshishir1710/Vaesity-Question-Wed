"use client"

import { useState } from "react"
import {
  User, Mail, Phone, GraduationCap, Award, Target, Zap, BookOpen,
  Sun, Moon, Edit3, Save, Shield, Bell, Globe, Palette
} from "lucide-react"

interface ProfilePageProps {
  user: { name: string; email: string; phone: string } | null
  isDark: boolean
  toggleTheme: () => void
}

const achievements = [
  { id: 1, title: "First Blood", desc: "Complete your first mock test", icon: Target, earned: true },
  { id: 2, title: "Streak Master", desc: "Maintain a 7-day study streak", icon: Zap, earned: true },
  { id: 3, title: "Top Scorer", desc: "Score above 90% in any test", icon: Award, earned: true },
  { id: 4, title: "Bookworm", desc: "Attempt 500 questions", icon: BookOpen, earned: false },
  { id: 5, title: "Champion", desc: "Reach #1 on leaderboard", icon: GraduationCap, earned: false },
  { id: 6, title: "Perfectionist", desc: "Score 100% in any test", icon: Shield, earned: false },
]

const stats = {
  testsCompleted: 47,
  totalQuestions: 1590,
  studyHours: 124,
  avgAccuracy: 78,
  currentStreak: 12,
  longestStreak: 21,
  level: 5,
  xp: 250,
  xpToNext: 500,
}

export function ProfilePage({ user, isDark, toggleTheme }: ProfilePageProps) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user?.name || "Nafis Rahman")
  const [email, setEmail] = useState(user?.email || "nafis@student.edu")
  const [phone, setPhone] = useState(user?.phone || "+880 1712-345678")
  const [institution, setInstitution] = useState("Dhaka College")
  const [target, setTarget] = useState("DU A Unit, BUET")

  return (
    <div className="flex flex-col gap-6">
      {/* Profile Header Card */}
      <div className="relative overflow-hidden rounded-xl border border-glass-border bg-glass-strong backdrop-blur-xl">
        {/* Banner */}
        <div className="h-28 bg-gradient-to-r from-primary/30 to-accent/30" />
        <div className="relative px-5 pb-5">
          {/* Avatar */}
          <div className="-mt-12 mb-4 flex items-end justify-between">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-background bg-primary/10 text-primary shadow-lg">
              <User className="h-9 w-9" />
            </div>
            <button
              onClick={() => {
                if (editing) {
                  setEditing(false)
                } else {
                  setEditing(true)
                }
              }}
              className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
            >
              {editing ? <Save className="h-4 w-4" /> : <Edit3 className="h-4 w-4" />}
              {editing ? "Save" : "Edit"}
            </button>
          </div>

          {/* Profile Info */}
          <div className="flex flex-col gap-4">
            {editing ? (
              <div className="flex flex-col gap-3">
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Full Name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-glass-border bg-glass px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Email</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-glass-border bg-glass px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Phone</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-glass-border bg-glass px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Institution</label>
                  <input
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    className="w-full rounded-lg border border-glass-border bg-glass px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Target Universities</label>
                  <input
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="w-full rounded-lg border border-glass-border bg-glass px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <>
                <div>
                  <h2 className="text-xl font-bold text-foreground">{name}</h2>
                  <p className="text-sm text-muted-foreground">{institution}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    {email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    {phone}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Target className="h-4 w-4" />
                    Target: {target}
                  </div>
                </div>
              </>
            )}

            {/* Level/XP Bar */}
            <div className="rounded-lg bg-glass p-3">
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">Level {stats.level}</span>
                <span className="text-muted-foreground">{stats.xp}/{stats.xpToNext} XP</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-background">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${(stats.xp / stats.xpToNext) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {[
          { label: "Tests Done", value: stats.testsCompleted, icon: BookOpen, color: "text-primary" },
          { label: "Questions", value: stats.totalQuestions, icon: Target, color: "text-accent" },
          { label: "Study Hours", value: stats.studyHours, icon: Zap, color: "text-warning" },
          { label: "Avg Accuracy", value: `${stats.avgAccuracy}%`, icon: Award, color: "text-success" },
          { label: "Current Streak", value: `${stats.currentStreak} days`, icon: Zap, color: "text-destructive" },
          { label: "Best Streak", value: `${stats.longestStreak} days`, icon: Shield, color: "text-primary" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-2 rounded-xl border border-glass-border bg-glass-strong p-4 text-center backdrop-blur-xl"
          >
            <stat.icon className={`h-6 w-6 ${stat.color}`} />
            <div className="text-xl font-bold text-foreground">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div className="rounded-xl border border-glass-border bg-glass-strong p-5 backdrop-blur-xl">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Achievements</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {achievements.map((a) => (
            <div
              key={a.id}
              className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all ${
                a.earned
                  ? "border-primary/30 bg-primary/5"
                  : "border-glass-border bg-glass opacity-50"
              }`}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  a.earned ? "bg-primary/10 text-primary" : "bg-glass text-muted-foreground"
                }`}
              >
                <a.icon className="h-5 w-5" />
              </div>
              <div className="text-xs font-semibold text-foreground">{a.title}</div>
              <div className="text-[10px] leading-tight text-muted-foreground">{a.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="rounded-xl border border-glass-border bg-glass-strong p-5 backdrop-blur-xl">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Settings</h3>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between rounded-lg bg-glass p-3">
            <div className="flex items-center gap-3">
              <Palette className="h-5 w-5 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium text-foreground">Dark Mode</div>
                <div className="text-xs text-muted-foreground">Toggle between light and dark themes</div>
              </div>
            </div>
            <button
              onClick={toggleTheme}
              className={`flex h-8 w-14 items-center rounded-full p-1 transition-colors ${
                isDark ? "bg-primary" : "bg-border"
              }`}
            >
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full bg-primary-foreground shadow-sm transition-transform ${
                  isDark ? "translate-x-6" : "translate-x-0"
                }`}
              >
                {isDark ? <Moon className="h-3 w-3 text-primary" /> : <Sun className="h-3 w-3 text-muted-foreground" />}
              </div>
            </button>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-glass p-3">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium text-foreground">Notifications</div>
                <div className="text-xs text-muted-foreground">Get alerts for deadlines and results</div>
              </div>
            </div>
            <div className="flex h-8 w-14 items-center rounded-full bg-primary p-1">
              <div className="flex h-6 w-6 translate-x-6 items-center justify-center rounded-full bg-primary-foreground shadow-sm">
                <Bell className="h-3 w-3 text-primary" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-glass p-3">
            <div className="flex items-center gap-3">
              <Globe className="h-5 w-5 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium text-foreground">Language</div>
                <div className="text-xs text-muted-foreground">Currently set to English</div>
              </div>
            </div>
            <span className="rounded-lg bg-primary/10 px-3 py-1 text-xs font-medium text-primary">EN</span>
          </div>
        </div>
      </div>
    </div>
  )
}
