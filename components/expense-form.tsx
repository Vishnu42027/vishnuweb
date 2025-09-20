"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ExpenseFormProps {
  onSubmit: (expense: { date: string; category: string; amount: number }) => void
}

const categories = ["Food", "Transport", "Entertainment", "Bills", "Others"]

export default function ExpenseForm({ onSubmit }: ExpenseFormProps) {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [category, setCategory] = useState("")
  const [amount, setAmount] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!category || !amount) return

    onSubmit({
      date,
      category,
      amount: Number.parseFloat(amount),
    })

    // Reset form
    setDate(new Date().toISOString().split("T")[0])
    setCategory("")
    setAmount("")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="date" className="text-white/90">
            Date
          </Label>
          <Input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="glass border-white/20 text-white focus:border-white/40"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category" className="text-white/90">
            Category
          </Label>
          <Select value={category} onValueChange={setCategory} required>
            <SelectTrigger className="glass border-white/20 text-white focus:border-white/40">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent className="glass-strong border-white/20">
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat} className="text-white hover:bg-white/10">
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="amount" className="text-white/90">
            Amount ($)
          </Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="glass border-white/20 text-white placeholder:text-white/60 focus:border-white/40"
            required
          />
        </div>
      </div>
      <Button
        type="submit"
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
      >
        Add Expense
      </Button>
    </form>
  )
}
