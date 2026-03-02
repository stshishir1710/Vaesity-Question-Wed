"use client"

import { useState } from "react"
import { Trophy, Medal, Award, Flame, TrendingUp, Crown } from "lucide-react"

const leaderboardData = Array.from({ length: 50 }, (_, i) => ({
  rank: i + 1,
  name: [
    "Rafiqul Islam", "Fatema Akter", "Md. Hasan", "Nusrat Jahan", "Kamal Ahmed",
    "Sadia Rahman", "Tanvir Hossain", "Mitu Begum", "Arif Uddin", "Rima Das",
    "Sakib Al Hasan", "Tasfia Zaman", "Naeem Khan", "Sumaiya Akter", "Rasel Ahmed",
    "Israt Jahan", "Mahfuz Rahman", "Nadia Islam", "Zahid Hasan", "Priya Saha",
  ][i % 20],
  xp: Math.max(3000 - i * 45, 100) + Math.floor(Math.random() * 50),
  level: Math.max(10 - Math.floor(i / 5), 1),
  badges: Math.max(8 - Math.floor(i / 7), 1),
  streak: Math.max(30 - i, 1),
  testsCompleted: Math.max(50 - i, 5),
  accuracy: Math.max(95 - i * 0.8, 55).toFixed(1),
}))

const badges = [
  { name: "First Test", description: "Complete your first mock test", icon: Award, earned: true },
  { name: "Streak Master", description: "Maintain a 7-day study streak", icon: Flame, earned: true },
  { name: "Top 10", description: "Reach top 10 on leaderboard", icon: Crown, earned: false },
  { name: "Perfect Score", description: "Score 25/25 on any mock test", icon: Trophy, earned: false },
  { name: "Speed Demon", description: "Complete a test in under 15 min", icon: TrendingUp, earned: true },
  { name: "Question Master", description: "Attempt 500+ questions", icon: Medal, earned: false },
]

export function LeaderboardPage() {
  const [tab, setTab] = useState<"rankings" | "badges" | "xp">("rankings")

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">Leaderboard</h2>
        <p className="text-sm text-muted-foreground">Compete, earn badges, and level up</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-lg bg-glass p-1">
        {(["rankings", "badges", "xp"] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-md px-4 py-2 text-sm font-medium capitalize transition-all ${
              tab === t ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t === "xp" ? "XP System" : t}
          </button>
        ))}
      </div>

      {/* Rankings */}
      {tab === "rankings" && (
        <div className="flex flex-col gap-4">
          {/* Top 3 Podium */}
          <div className="grid grid-cols-3 gap-3">
            {[1, 0, 2].map(idx => {
              const p = leaderboardData[idx]
              const colors = ["bg-amber-500/10 text-amber-500 border-amber-500/30", "bg-slate-300/10 text-slate-400 border-slate-400/30", "bg-orange-500/10 text-orange-400 border-orange-400/30"]
              const icons = [Crown, Trophy, Medal]
              const Icon = icons[idx]
              return (
                <div key={p.rank} className={`flex flex-col items-center rounded-xl border p-4 ${colors[idx]} ${idx === 0 ? "sm:-mt-4" : ""}`}>
                  <Icon className="mb-2 h-6 w-6" />
                  <div className="text-2xl font-bold">#{p.rank}</div>
                  <div className="mt-1 text-center text-sm font-medium text-foreground">{p.name}</div>
                  <div className="mt-1 text-xs">{p.xp} XP</div>
                  <div className="mt-1 text-xs text-muted-foreground">Level {p.level}</div>
                </div>
              )
            })}
          </div>

          {/* Rankings Table */}
          <div className="overflow-hidden rounded-xl border border-glass-border bg-glass backdrop-blur-sm">
            <div className="grid grid-cols-12 gap-2 border-b border-glass-border px-4 py-3 text-xs font-semibold text-muted-foreground">
              <div className="col-span-1">Rank</div>
              <div className="col-span-4 sm:col-span-3">Name</div>
              <div className="col-span-2 hidden sm:block">Level</div>
              <div className="col-span-3 sm:col-span-2">XP</div>
              <div className="col-span-2 hidden sm:block">Accuracy</div>
              <div className="col-span-4 sm:col-span-2">Streak</div>
            </div>
            {leaderboardData.slice(0, 20).map((p, i) => (
              <div
                key={p.rank}
                className={`grid grid-cols-12 items-center gap-2 px-4 py-3 text-sm ${i > 0 ? "border-t border-glass-border" : ""} ${
                  p.rank === 42 ? "bg-primary/5" : "hover:bg-glass-strong"
                }`}
              >
                <div className="col-span-1 font-bold text-foreground">#{p.rank}</div>
                <div className="col-span-4 truncate font-medium text-foreground sm:col-span-3">
                  {p.name}
                  {p.rank === 42 && <span className="ml-1 text-xs text-primary">(You)</span>}
                </div>
                <div className="col-span-2 hidden text-muted-foreground sm:block">Lv. {p.level}</div>
                <div className="col-span-3 font-medium text-primary sm:col-span-2">{p.xp}</div>
                <div className="col-span-2 hidden text-muted-foreground sm:block">{p.accuracy}%</div>
                <div className="col-span-4 flex items-center gap-1 text-muted-foreground sm:col-span-2">
                  <Flame className="h-3.5 w-3.5 text-warning" />
                  {p.streak}d
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Badges */}
      {tab === "badges" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((badge) => (
            <div
              key={badge.name}
              className={`rounded-xl border p-5 transition-all ${
                badge.earned
                  ? "border-primary/30 bg-primary/5"
                  : "border-glass-border bg-glass opacity-60 backdrop-blur-sm"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${badge.earned ? "bg-primary/10" : "bg-muted"}`}>
                  <badge.icon className={`h-6 w-6 ${badge.earned ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{badge.name}</h4>
                  <p className="text-xs text-muted-foreground">{badge.description}</p>
                </div>
              </div>
              {badge.earned && (
                <div className="mt-3 text-xs font-medium text-success">Earned</div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* XP System */}
      {tab === "xp" && (
        <div className="flex flex-col gap-4">
          <div className="rounded-xl border border-glass-border bg-glass p-6 text-center backdrop-blur-sm">
            <div className="text-4xl font-bold text-primary">250 XP</div>
            <div className="mt-1 text-muted-foreground">Level 5</div>
            <div className="mx-auto mt-4 h-3 max-w-xs overflow-hidden rounded-full bg-muted">
              <div className="h-full w-3/5 rounded-full bg-primary" />
            </div>
            <div className="mt-1 text-xs text-muted-foreground">150 XP to Level 6</div>
          </div>
          <div className="rounded-xl border border-glass-border bg-glass backdrop-blur-sm">
            <h4 className="border-b border-glass-border px-5 py-3 font-semibold text-foreground">How to Earn XP</h4>
            {[
              { action: "Daily Login", points: "+1 XP", freq: "Daily" },
              { action: "Complete Mock Test", points: "+5 XP", freq: "Per test" },
              { action: "Score 80%+ on Test", points: "+3 XP Bonus", freq: "Per test" },
              { action: "7-Day Study Streak", points: "+10 XP", freq: "Weekly" },
              { action: "Question Bank Practice", points: "+2 XP", freq: "Per session" },
              { action: "Update Study Routine", points: "+1 XP", freq: "Per update" },
            ].map((item, i) => (
              <div key={item.action} className={`flex items-center justify-between px-5 py-3 ${i > 0 ? "border-t border-glass-border" : ""}`}>
                <div>
                  <div className="text-sm font-medium text-foreground">{item.action}</div>
                  <div className="text-xs text-muted-foreground">{item.freq}</div>
                </div>
                <div className="text-sm font-bold text-primary">{item.points}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Leaderboard auto-updates every day at 8 PM
          </p>
        </div>
      )}
    </div>
  )
}
