"use client";

import { deleteExpense } from "@/lib/api";
import {
  CATEGORY_COLORS,
  formatCurrency,
  formatDate,
  type Expense,
} from "@/lib/types";

interface ExpenseListProps {
  expenses: Expense[];
  loading: boolean;
  onEdit: (expense: Expense) => void;
  onDeleted: () => void;
}

export default function ExpenseList({
  expenses,
  loading,
  onEdit,
  onDeleted,
}: ExpenseListProps) {
  const handleDelete = async (id: number) => {
    if (!confirm("Delete this expense?")) return;
    try {
      await deleteExpense(id);
      onDeleted();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded-lg bg-slate-200" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm">
      <div className="border-b border-border px-5 py-4">
        <h3 className="text-lg font-semibold">
          Expenses{" "}
          <span className="text-sm font-normal text-muted">
            ({expenses.length})
          </span>
        </h3>
      </div>

      {expenses.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <p className="text-muted">No expenses for this month yet.</p>
          <p className="mt-1 text-sm text-muted">
            Add your first expense using the form.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {expenses.map((expense) => {
            const colorClass =
              CATEGORY_COLORS[expense.category] ?? CATEGORY_COLORS.Other;

            return (
              <li
                key={expense.id}
                className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium truncate">{expense.title}</p>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${colorClass}`}
                    >
                      {expense.category}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-muted">
                    {formatDate(expense.expense_date)}
                    {expense.notes && ` · ${expense.notes}`}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-lg font-semibold">
                    {formatCurrency(expense.amount)}
                  </span>
                  <button
                    onClick={() => onEdit(expense)}
                    className="rounded-lg px-2 py-1 text-sm text-primary hover:bg-blue-50 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(expense.id)}
                    className="rounded-lg px-2 py-1 text-sm text-danger hover:bg-red-50 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
