"use client"

import type { AppPage } from "@/app/page"
import {
  LayoutDashboard, FileText, BookOpen, Calendar, Clock, Trophy,
  History, BarChart3, Sun, Moon, ChevronRight, GraduationCap,
  Target, Sparkles, Users, ArrowRight, CheckCircle2, Star, Zap
} from "lucide-react"

interface LandingPageProps {
  navigate: (page: AppPage) => void
  isDark: boolean
  toggleTheme: () => void
  isLoggedIn: boolean
}

const features = [
  {
    icon: LayoutDashboard,
    title: "Smart Dashboard",
    description: "Get a personalized overview of your progress, upcoming exams, and performance metrics at a glance.",
    color: "text-sky-500",
    bg: "bg-sky-500/10",
  },
  {
    icon: FileText,
    title: "Mock Tests",
    description: "Practice with realistic mock tests featuring timer, negative marking, and detailed answer reviews.",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
  {
    icon: BookOpen,
    title: "Question Bank",
    description: "Access past university questions organized by university, unit, and year for targeted practice.",
    color: "text-teal-500",
    bg: "bg-teal-500/10",
  },
  {
    icon: Calendar,
    title: "Routine Maker",
    description: "Create custom study schedules with an interactive grid. Plan, color-code, and track your daily routine.",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Clock,
    title: "Varsity Deadline",
    description: "Stay updated with exam dates, application deadlines, seat availability, and syllabus details.",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    icon: Trophy,
    title: "Leaderboard",
    description: "Compete with peers, earn badges, level up with XP points, and climb the ranks daily.",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    icon: History,
    title: "History",
    description: "Track all your recent activities including tests taken, login history, and question usage.",
    color: "text-rose-400",
    bg: "bg-rose-400/10",
  },
  {
    icon: BarChart3,
    title: "AI Analysis",
    description: "Get AI-powered insights on your weak areas, time management, accuracy, and rank predictions.",
    color: "text-indigo-400",
    bg: "bg-indigo-400/10",
  },
]

const stats = [
  { number: "50K+", label: "Active Students" },
  { number: "10K+", label: "Questions" },
  { number: "500+", label: "Mock Tests" },
  { number: "95%", label: "Success Rate" },
]

export function LandingPage({ navigate, isDark, toggleTheme, isLoggedIn }: LandingPageProps) {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 right-0 left-0 z-50 border-b border-glass-border bg-glass-strong backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">Varsity Question</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-glass-border bg-glass text-foreground backdrop-blur-sm transition-all hover:bg-glass-strong"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            {isLoggedIn ? (
              <button
                onClick={() => navigate("dashboard")}
                className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
              >
                Dashboard
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={() => navigate("login")}
                className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
              >
                Login
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex min-h-screen items-center pt-20">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-4 py-1.5 text-sm font-medium text-foreground backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              <span>{"Bangladesh's #1 Admission Prep Platform"}</span>
            </div>
            <h1 className="mb-6 text-balance text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Crack Your <span className="text-primary">Dream University</span> Admission
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
              Practice with real university questions, take smart mock tests, get AI-powered analysis, and track your progress to admission success.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                onClick={() => navigate(isLoggedIn ? "dashboard" : "login")}
                className="flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
              >
                Start Preparing Now
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => {
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="flex items-center gap-2 rounded-xl border border-glass-border bg-glass px-8 py-3.5 text-base font-semibold text-foreground backdrop-blur-sm transition-all hover:bg-glass-strong"
              >
                Explore Features
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-20 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-glass-border bg-glass p-4 text-center backdrop-blur-sm"
              >
                <div className="text-2xl font-bold text-primary sm:text-3xl">{stat.number}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm">
              <Target className="h-4 w-4" />
              Features
            </div>
            <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
              Everything You Need to Succeed
            </h2>
            <p className="text-pretty text-muted-foreground">
              From mock tests to AI-powered analytics, we provide all the tools you need for admission success.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group cursor-pointer rounded-2xl border border-glass-border bg-glass p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-glass-strong hover:shadow-lg hover:shadow-primary/5"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg}`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Free Exam Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-glass-border bg-glass backdrop-blur-sm">
            <div className="grid items-center lg:grid-cols-2">
              <div className="p-8 sm:p-12 lg:p-16">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <Zap className="h-4 w-4" />
                  Weekly Challenge
                </div>
                <h2 className="mb-4 text-balance text-3xl font-bold text-foreground">
                  Free Weekly Mock Exam
                </h2>
                <p className="mb-6 text-pretty leading-relaxed text-muted-foreground">
                  Every week, compete with thousands of students in our free mock exam. Get ranked, earn XP, and test your preparation level.
                </p>
                <ul className="mb-8 flex flex-col gap-3">
                  {["25 MCQ Questions", "25 Minutes Duration", "Real Exam Environment", "Instant Results & Review"].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-foreground">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate(isLoggedIn ? "dashboard" : "login")}
                  className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:opacity-90"
                >
                  Join This Week&apos;s Exam
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-col items-center justify-center bg-primary/5 p-8 sm:p-12">
                <div className="flex flex-col items-center gap-4">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                    <Trophy className="h-12 w-12 text-primary" />
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-foreground">2,500+</div>
                    <div className="text-muted-foreground">Students Joined This Week</div>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className="h-5 w-5 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="text-center text-sm text-muted-foreground">
                    Rated 4.9/5 by students
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
              How It Works
            </h2>
            <p className="text-pretty text-muted-foreground">
              Get started in three simple steps
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { step: "01", title: "Create Account", desc: "Sign up with your phone number or Google account in seconds.", icon: Users },
              { step: "02", title: "Take Mock Tests", desc: "Practice with real university questions and smart mock tests.", icon: FileText },
              { step: "03", title: "Track & Improve", desc: "Analyze your performance and focus on weak areas with AI insights.", icon: BarChart3 },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-glass-border bg-glass backdrop-blur-sm">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="mb-2 text-xs font-bold tracking-widest text-primary">STEP {item.step}</div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-primary/20 bg-primary/5 p-8 text-center sm:p-16">
            <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
              Ready to Start Your Journey?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-pretty text-muted-foreground">
              Join thousands of students who are already preparing smarter with Varsity Question.
            </p>
            <button
              onClick={() => navigate(isLoggedIn ? "dashboard" : "login")}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              Get Started Free
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-glass-border bg-glass-strong py-12 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <GraduationCap className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-base font-bold text-foreground">Varsity Question</span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {"Bangladesh's leading admission preparation platform helping students achieve their university dreams."}
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">Features</h4>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                <li>Mock Tests</li>
                <li>Question Bank</li>
                <li>AI Analysis</li>
                <li>Leaderboard</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">Resources</h4>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                <li>Varsity Deadlines</li>
                <li>Routine Maker</li>
                <li>Study Plans</li>
                <li>Past Questions</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">Support</h4>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-glass-border pt-8 text-center text-sm text-muted-foreground">
            &copy; 2026 Varsity Question. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
