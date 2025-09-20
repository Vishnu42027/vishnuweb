"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, DollarSign } from "lucide-react"

interface LoginFormProps {
  onLogin: (username: string) => void
  onSwitchToSignup: () => void
}

export default function LoginForm({ onLogin, onSwitchToSignup }: LoginFormProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Check hardcoded demo credentials first
    if (username === "user" && password === "pass123") {
      onLogin("user")
      return
    }

    const existingUsers = JSON.parse(localStorage.getItem("expenseTracker_users") || "{}")
    if (existingUsers[username] && existingUsers[username] === password) {
      onLogin(username)
    } else {
      setError("Invalid credentials. Try the demo account (user/pass123) or create a new account.")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-md glass-strong border-0 shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center">
            <DollarSign className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-white">Daily Expenses Tracker</CardTitle>
          <CardDescription className="text-white/80">Sign in to manage your daily spending</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-white/90">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="glass border-white/20 text-white placeholder:text-white/60 focus:border-white/40"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-white/90">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
            >
              Sign In
            </Button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-white/70 text-sm">
              Don't have an account?{" "}
              <button
                onClick={onSwitchToSignup}
                className="text-purple-300 hover:text-purple-200 underline font-medium"
              >
                Sign Up
              </button>
            </p>
          </div>
          <div className="mt-4 p-4 glass rounded-lg">
            <p className="text-xs text-white/70 text-center">
              Demo Credentials:
              <br />
              Username: <span className="font-mono text-white">user</span>
              <br />
              Password: <span className="font-mono text-white">pass123</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
