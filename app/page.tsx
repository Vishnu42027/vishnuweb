"use client"

import { useState, useEffect } from "react"
import LoginForm from "@/components/login-form"
import SignupForm from "@/components/signup-form"
import ExpenseDashboard from "@/components/expense-dashboard"

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentUser, setCurrentUser] = useState("")
  const [showSignup, setShowSignup] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const loginState = localStorage.getItem("expenseTracker_isLoggedIn")
    const savedUser = localStorage.getItem("expenseTracker_currentUser")
    if (loginState === "true" && savedUser) {
      setIsLoggedIn(true)
      setCurrentUser(savedUser)
    }
    setIsLoading(false)
  }, [])

  const handleLogin = (username: string) => {
    setIsLoggedIn(true)
    setCurrentUser(username)
    localStorage.setItem("expenseTracker_isLoggedIn", "true")
    localStorage.setItem("expenseTracker_currentUser", username)
  }

  const handleSignup = (username: string, password: string) => {
    const existingUsers = JSON.parse(localStorage.getItem("expenseTracker_users") || "{}")
    existingUsers[username] = password
    localStorage.setItem("expenseTracker_users", JSON.stringify(existingUsers))
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentUser("")
    localStorage.removeItem("expenseTracker_isLoggedIn")
    localStorage.removeItem("expenseTracker_currentUser")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass rounded-2xl p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen p-4">
      {isLoggedIn ? (
        <ExpenseDashboard onLogout={handleLogout} currentUser={currentUser} />
      ) : showSignup ? (
        <SignupForm onSignup={handleSignup} onSwitchToLogin={() => setShowSignup(false)} />
      ) : (
        <LoginForm onLogin={handleLogin} onSwitchToSignup={() => setShowSignup(true)} />
      )}
    </main>
  )
}
