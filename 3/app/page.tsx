"use client"

import { useState, useEffect, useCallback } from "react"
import { LandingPage } from "@/components/varsity/landing-page"
import { LoginPage } from "@/components/varsity/login-page"
import { DashboardApp } from "@/components/varsity/dashboard-app"

export type AppPage = "landing" | "login" | "dashboard"

export default function VarsityQuestion() {
  const [currentPage, setCurrentPage] = useState<AppPage>("landing")
  const [isDark, setIsDark] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState<{ name: string; email: string; phone: string } | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem("vq-theme")
    if (saved === "dark") {
      setIsDark(true)
      document.documentElement.classList.add("dark")
    }
    const savedUser = localStorage.getItem("vq-user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setIsLoggedIn(true)
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setIsDark(prev => {
      const next = !prev
      if (next) {
        document.documentElement.classList.add("dark")
        localStorage.setItem("vq-theme", "dark")
      } else {
        document.documentElement.classList.remove("dark")
        localStorage.setItem("vq-theme", "light")
      }
      return next
    })
  }, [])

  const handleLogin = useCallback((userData: { name: string; email: string; phone: string }) => {
    setUser(userData)
    setIsLoggedIn(true)
    localStorage.setItem("vq-user", JSON.stringify(userData))
    setCurrentPage("dashboard")
  }, [])

  const handleLogout = useCallback(() => {
    setUser(null)
    setIsLoggedIn(false)
    localStorage.removeItem("vq-user")
    setCurrentPage("landing")
  }, [])

  const navigate = useCallback((page: AppPage) => {
    setCurrentPage(page)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-1/2 -left-40 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-40 right-1/3 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>
      <div className="relative z-10">
        {currentPage === "landing" && (
          <LandingPage
            navigate={navigate}
            isDark={isDark}
            toggleTheme={toggleTheme}
            isLoggedIn={isLoggedIn}
          />
        )}
        {currentPage === "login" && (
          <LoginPage
            navigate={navigate}
            onLogin={handleLogin}
            isDark={isDark}
            toggleTheme={toggleTheme}
          />
        )}
        {currentPage === "dashboard" && (
          <DashboardApp
            navigate={navigate}
            user={user}
            isDark={isDark}
            toggleTheme={toggleTheme}
            onLogout={handleLogout}
          />
        )}
      </div>
    </div>
  )
}
