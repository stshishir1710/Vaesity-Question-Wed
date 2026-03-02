"use client"

import { useState } from "react"
import { BarChart3, TrendingUp, TrendingDown, Target, Brain, Zap, BookOpen, ArrowUpRight, Minus } from "lucide-react"

const subjectData = [
  { name: "Physics", score: 78, change: 5, questions: 320, accuracy: 82, color: "#0ea5e9" },
  { name: "Chemistry", score: 72, change: -2, questions: 280, accuracy: 76, color: "#06b6d4" },
  { name: "Math", score: 85, change: 8, questions: 350, accuracy: 88, color: "#10b981" },
  { name: "Bangla", score: 68, change: 3, questions: 200, accuracy: 72, color: "#f59e0b" },
  { name: "English", score: 91, change: 1, questions: 260, accuracy: 93, color: "#8b5cf6" },
  { name: "GK", score: 65, change: -4, questions: 180, accuracy: 68, color: "#ef4444" },
]

const weeklyProgress = [
  { week: "W1", score: 62 },
  { week: "W2", score: 65 },
  { week: "W3", score: 68 },
  { week: "W4", score: 72 },
  { week: "W5", score: 70 },
  { week: "W6", score: 75 },
  { week: "W7", score: 78 },
  { week: "W8", score: 82 },
]

const weakTopics = [
  { topic: "Electromagnetic Induction", subject: "Physics", accuracy: 42 },
  { topic: "Organic Name Reactions", subject: "Chemistry", accuracy: 48 },
  { topic: "Probability & Statistics", subject: "Math", accuracy: 52 },
  { topic: "Sondhi & Samas", subject: "Bangla", accuracy: 55 },
  { topic: "Liberation War Facts", subject: "GK", accuracy: 45 },
]

const strengths = [
  { topic: "Mechanics", subject: "Physics", accuracy: 95 },
  { topic: "Trigonometry", subject: "Math", accuracy: 93 },
  { topic: "Vocabulary", subject: "English", accuracy: 96 },
  { topic: "Grammar", subject: "English", accuracy: 91 },
]

export function AnalysisPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("Monthly")
  const periods = ["Weekly", "Monthly", "All Time"]

  const overallScore = Math.round(subjectData.reduce((s, d) => s + d.score, 0) / subjectData.length)
  const totalQuestions = subjectData.reduce((s, d) => s + d.questions, 0)
  const maxWeeklyScore = Math.max(...weeklyProgress.map((w) => w.score))

  return (
    <div className="flex flex-col gap-6">
      {/* Period Selector */}
      <div className="flex items-center gap-2">
        {periods.map((p) => (
          <button
            key={p}
            onClick={() => setSelectedPeriod(p)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
              selectedPeriod === p
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                : "bg-glass text-muted-foreground hover:bg-glass-strong hover:text-foreground"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Overall Score", value: `${overallScore}%`, icon: Target, color: "text-primary", bg: "bg-primary/10" },
          { label: "Total Practiced", value: totalQuestions, icon: BookOpen, color: "text-success", bg: "bg-success/10" },
          { label: "Study Streak", value: "12 days", icon: Zap, color: "text-warning", bg: "bg-warning/10" },
          { label: "Weak Topics", value: weakTopics.length, icon: Brain, color: "text-destructive", bg: "bg-destructive/10" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-glass-border bg-glass-strong p-4 backdrop-blur-xl"
          >
            <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${stat.bg}`}>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Weekly Progress Chart */}
      <div className="rounded-xl border border-glass-border bg-glass-strong p-5 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Weekly Progress</h3>
          <div className="flex items-center gap-1 text-sm text-success">
            <TrendingUp className="h-4 w-4" />
            <span>+20% overall</span>
          </div>
        </div>
        <div className="flex items-end gap-2" style={{ height: "160px" }}>
          {weeklyProgress.map((w) => (
            <div key={w.week} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-[10px] font-medium text-muted-foreground">{w.score}%</span>
              <div className="relative w-full overflow-hidden rounded-t-md bg-glass" style={{ height: "120px" }}>
                <div
                  className="absolute bottom-0 w-full rounded-t-md bg-primary/70 transition-all duration-500"
                  style={{ height: `${(w.score / maxWeeklyScore) * 100}%` }}
                />
              </div>
              <span className="text-[10px] text-muted-foreground">{w.week}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subject Breakdown */}
      <div className="rounded-xl border border-glass-border bg-glass-strong p-5 backdrop-blur-xl">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Subject Performance</h3>
        <div className="flex flex-col gap-3">
          {subjectData.map((subject) => (
            <div key={subject.name} className="flex items-center gap-3">
              <div className="w-20 text-sm font-medium text-foreground">{subject.name}</div>
              <div className="flex-1">
                <div className="h-3 overflow-hidden rounded-full bg-glass">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${subject.score}%`, backgroundColor: subject.color }}
                  />
                </div>
              </div>
              <div className="flex w-20 items-center justify-end gap-1 text-sm">
                <span className="font-semibold text-foreground">{subject.score}%</span>
                {subject.change > 0 ? (
                  <span className="flex items-center text-xs text-success">
                    <ArrowUpRight className="h-3 w-3" />
                    {subject.change}
                  </span>
                ) : subject.change < 0 ? (
                  <span className="flex items-center text-xs text-destructive">
                    <TrendingDown className="h-3 w-3" />
                    {Math.abs(subject.change)}
                  </span>
                ) : (
                  <Minus className="h-3 w-3 text-muted-foreground" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Weak Topics */}
        <div className="rounded-xl border border-glass-border bg-glass-strong p-5 backdrop-blur-xl">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
              <Brain className="h-4 w-4 text-destructive" />
            </div>
            <h3 className="text-sm font-semibold text-foreground">Weak Topics</h3>
          </div>
          <div className="flex flex-col gap-2">
            {weakTopics.map((topic) => (
              <div
                key={topic.topic}
                className="flex items-center justify-between rounded-lg bg-glass p-3"
              >
                <div>
                  <div className="text-sm font-medium text-foreground">{topic.topic}</div>
                  <div className="text-xs text-muted-foreground">{topic.subject}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-glass">
                    <div
                      className="h-full rounded-full bg-destructive"
                      style={{ width: `${topic.accuracy}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-destructive">{topic.accuracy}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths */}
        <div className="rounded-xl border border-glass-border bg-glass-strong p-5 backdrop-blur-xl">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/10">
              <Zap className="h-4 w-4 text-success" />
            </div>
            <h3 className="text-sm font-semibold text-foreground">Strengths</h3>
          </div>
          <div className="flex flex-col gap-2">
            {strengths.map((topic) => (
              <div
                key={topic.topic}
                className="flex items-center justify-between rounded-lg bg-glass p-3"
              >
                <div>
                  <div className="text-sm font-medium text-foreground">{topic.topic}</div>
                  <div className="text-xs text-muted-foreground">{topic.subject}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-glass">
                    <div
                      className="h-full rounded-full bg-success"
                      style={{ width: `${topic.accuracy}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-success">{topic.accuracy}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 backdrop-blur-xl">
        <div className="mb-3 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">AI Recommendations</h3>
        </div>
        <ul className="flex flex-col gap-2 text-sm text-foreground">
          <li className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            Focus on Electromagnetic Induction - Practice 20 questions daily to improve from 42% to 70%
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            Your GK score dropped by 4%. Review Liberation War and Bangladesh Constitution chapters.
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            Great improvement in Math (+8%)! Keep maintaining your Trigonometry skills with weekly reviews.
          </li>
        </ul>
      </div>
    </div>
  )
}
