"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, Plus, User } from "lucide-react"
import ExpenseForm from "@/components/expense-form"
import ExpenseList from "@/components/expense-list"
import ExpenseChart from "@/components/expense-chart"

interface ExpenseDashboardProps {
  onLogout: () => void
  currentUser: string
}

export interface Expense {
  id: string
  date: string
  category: string
  amount: number
  createdAt: number
}

export default function ExpenseDashboard({ onLogout, currentUser }: ExpenseDashboardProps) {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const savedExpenses = localStorage.getItem(`expenseTracker_expenses_${currentUser}`)
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }
  }, [currentUser])

  const saveExpenses = (newExpenses: Expense[]) => {
    setExpenses(newExpenses)
    localStorage.setItem(`expenseTracker_expenses_${currentUser}`, JSON.stringify(newExpenses))
  }

  const addExpense = (expense: Omit<Expense, "id" | "createdAt">) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
      createdAt: Date.now(),
    }
    const updatedExpenses = [newExpense, ...expenses]
    saveExpenses(updatedExpenses)
    setShowForm(false)
  }

  const deleteExpense = (id: string) => {
    const updatedExpenses = expenses.filter((expense) => expense.id !== id)
    saveExpenses(updatedExpenses)
  }

  return (
    <div className="min-h-screen p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-white">Daily Expenses</h1>
            <div className="flex items-center gap-2 px-3 py-1 glass rounded-full">
              <User className="w-4 h-4 text-white/80" />
              <span className="text-sm text-white/80">{currentUser}</span>
            </div>
          </div>
          <p className="text-white/80">Track and visualize your spending</p>
        </div>
        <Button
          onClick={onLogout}
          variant="outline"
          className="glass border-white/20 text-white hover:bg-white/10 bg-transparent"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>

      {/* Add Expense Button */}
      <div className="flex justify-center">
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
        >
          <Plus className="w-5 h-5 mr-2" />
          {showForm ? "Cancel" : "Add Expense"}
        </Button>
      </div>

      {/* Expense Form */}
      {showForm && (
        <Card className="glass-strong border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="text-white">Add New Expense</CardTitle>
          </CardHeader>
          <CardContent>
            <ExpenseForm onSubmit={addExpense} />
          </CardContent>
        </Card>
      )}

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expense List */}
        <Card className="glass-strong border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="text-white">Recent Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <ExpenseList expenses={expenses} onDelete={deleteExpense} />
          </CardContent>
        </Card>

        {/* Expense Chart */}
        <Card className="glass-strong border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="text-white">Spending by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ExpenseChart expenses={expenses} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
