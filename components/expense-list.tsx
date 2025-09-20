"use client"

import { Button } from "@/components/ui/button"
import { Trash2, Calendar, Tag, DollarSign } from "lucide-react"
import type { Expense } from "@/components/expense-dashboard"

interface ExpenseListProps {
  expenses: Expense[]
  onDelete: (id: string) => void
}

export default function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-8">
        <DollarSign className="w-12 h-12 text-white/40 mx-auto mb-4" />
        <p className="text-white/60">No expenses recorded yet</p>
        <p className="text-white/40 text-sm">Add your first expense to get started</p>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      Food: "bg-orange-500",
      Transport: "bg-blue-500",
      Entertainment: "bg-purple-500",
      Bills: "bg-red-500",
      Others: "bg-gray-500",
    }
    return colors[category as keyof typeof colors] || "bg-gray-500"
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="glass rounded-lg p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${getCategoryColor(expense.category)}`} />
            <div>
              <div className="flex items-center gap-2 text-white font-medium">
                <Tag className="w-4 h-4" />
                {expense.category}
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Calendar className="w-3 h-3" />
                {formatDate(expense.date)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white font-bold text-lg">${expense.amount.toFixed(2)}</span>
            <Button
              onClick={() => onDelete(expense.id)}
              variant="ghost"
              size="sm"
              className="text-red-300 hover:text-red-200 hover:bg-red-500/20"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
