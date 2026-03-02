"use client"

import { useState } from "react"
import type { AppPage } from "@/app/page"
import {
  LayoutDashboard, FileText, BookOpen, Calendar, Clock, Trophy,
  History, BarChart3, User, LogOut, Sun, Moon, Menu, X, Bell,
  GraduationCap, ChevronRight
} from "lucide-react"
import { DashboardHome } from "./pages/dashboard-home"
import { MockTestPage } from "./pages/mock-test-page"
import { QuestionBankPage } from "./pages/question-bank-page"
import { RoutineMakerPage } from "./pages/routine-maker-page"
import { VarsityDeadlinePage } from "./pages/varsity-deadline-page"
import { LeaderboardPage } from "./pages/leaderboard-page"
import { HistoryPage } from "./pages/history-page"
import { AnalysisPage } from "./pages/analysis-page"
import { ProfilePage } from "./pages/profile-page"

export type DashboardSection =
  | "dashboard" | "mock-test" | "question-bank" | "routine-maker"
  | "varsity-deadline" | "leaderboard" | "history" | "analysis" | "profile"

interface DashboardAppProps {
  navigate: (page: AppPage) => void
  user: { name: string; email: string; phone: string } | null
  isDark: boolean
  toggleTheme: () => void
  onLogout: () => void
}

const sidebarItems: { id: DashboardSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "mock-test", label: "Mock Test", icon: FileText },
  { id: "question-bank", label: "Question Bank", icon: BookOpen },
  { id: "routine-maker", label: "Routine Maker", icon: Calendar },
  { id: "varsity-deadline", label: "Varsity Deadline", icon: Clock },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy },
  { id: "history", label: "History", icon: History },
  { id: "analysis", label: "Analysis", icon: BarChart3 },
]

export function DashboardApp({ navigate, user, isDark, toggleTheme, onLogout }: DashboardAppProps) {
  const [activeSection, setActiveSection] = useState<DashboardSection>("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notifications] = useState([
    { id: 1, text: "DU C Unit deadline in 3 days", type: "warning" },
    { id: 2, text: "You scored 85% on last mock test!", type: "success" },
    { id: 3, text: "New weekly exam available", type: "info" },
  ])
  const [showNotifications, setShowNotifications] = useState(false)

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <DashboardHome setActiveSection={setActiveSection} />
      case "mock-test":
        return <MockTestPage />
      case "question-bank":
        return <QuestionBankPage />
      case "routine-maker":
        return <RoutineMakerPage />
      case "varsity-deadline":
        return <VarsityDeadlinePage />
      case "leaderboard":
        return <LeaderboardPage />
      case "history":
        return <HistoryPage />
      case "analysis":
        return <AnalysisPage />
      case "profile":
        return <ProfilePage user={user} isDark={isDark} toggleTheme={toggleTheme} />
      default:
        return <DashboardHome setActiveSection={setActiveSection} />
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex w-64 flex-col border-r border-glass-border bg-glass-strong backdrop-blur-xl transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-glass-border px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-base font-bold text-foreground">Varsity Question</span>
          </div>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-glass hover:text-foreground lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="flex flex-col gap-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id)
                  setSidebarOpen(false)
                }}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-glass hover:text-foreground"
                }`}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {item.label}
                {activeSection === item.id && (
                  <ChevronRight className="ml-auto h-4 w-4" />
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-glass-border p-3">
          <button
            onClick={() => {
              setActiveSection("profile")
              setSidebarOpen(false)
            }}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
              activeSection === "profile"
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-glass hover:text-foreground"
            }`}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <div className="truncate text-sm font-medium text-foreground">{user?.name || "Student"}</div>
              <div className="truncate text-xs text-muted-foreground">Level 5 - 250 XP</div>
            </div>
          </button>
          <button
            onClick={onLogout}
            className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive transition-all hover:bg-destructive/10"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col lg:ml-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-glass-border bg-glass-strong px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <button
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-glass-border bg-glass text-foreground transition-all hover:bg-glass-strong lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg font-bold capitalize text-foreground">
                {activeSection.replace("-", " ")}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-glass-border bg-glass text-foreground transition-all hover:bg-glass-strong"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                  {notifications.length}
                </span>
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-72 rounded-xl border border-glass-border bg-glass-strong p-2 shadow-xl backdrop-blur-xl">
                  <div className="mb-2 px-2 text-xs font-semibold text-muted-foreground">NOTIFICATIONS</div>
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-glass"
                    >
                      {n.text}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-glass-border bg-glass text-foreground transition-all hover:bg-glass-strong"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}
