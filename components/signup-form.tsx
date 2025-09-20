"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, DollarSign, Check } from "lucide-react"

interface SignupFormProps {
  onSignup: (username: string, password: string) => void
  onSwitchToLogin: () => void
}

export default function SignupForm({ onSignup, onSwitchToLogin }: SignupFormProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    // Validation
    if (username.length < 3) {
      setError("Username must be at least 3 characters long")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem("expenseTracker_users") || "{}")
    if (existingUsers[username]) {
      setError("Username already exists. Please choose a different one.")
      return
    }

    // Create new user
    onSignup(username, password)
    setSuccess("Account created successfully! You can now sign in.")

    // Clear form
    setUsername("")
    setPassword("")
    setConfirmPassword("")

    // Auto switch to login after 2 seconds
    setTimeout(() => {
      onSwitchToLogin()
    }, 2000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-md glass-strong border-0 shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-green-400 to-blue-400 rounded-2xl flex items-center justify-center">
            <DollarSign className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-white">Create Account</CardTitle>
          <CardDescription className="text-white/80">Join Daily Expenses Tracker</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="signup-username" className="text-white/90">
                Username
              </Label>
              <Input
                id="signup-username"
                type="text"
                placeholder="Choose a username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="glass border-white/20 text-white placeholder:text-white/60 focus:border-white/40"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="signup-password" className="text-white/90">
                Password
              </Label>
              <Input
                id="signup-password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="glass border-white/20 text-white placeholder:text-white/60 focus:border-white/40"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password" className="text-white/90">
                Confirm Password
              </Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="glass border-white/20 text-white placeholder:text-white/60 focus:border-white/40"
                required
              />
            </div>
            {error && (
              <div className="flex items-center gap-2 text-red-300 text-sm bg-red-500/20 p-3 rounded-lg">
                <AlertCircle className="w-4 h-4" />
                {error}
              </div>
            )}
            {success && (
              <div className="flex items-center gap-2 text-green-300 text-sm bg-green-500/20 p-3 rounded-lg">
                <Check className="w-4 h-4" />
                {success}
              </div>
            )}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
            >
              Create Account
            </Button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-white/70 text-sm">
              Already have an account?{" "}
              <button onClick={onSwitchToLogin} className="text-blue-300 hover:text-blue-200 underline font-medium">
                Sign In
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
