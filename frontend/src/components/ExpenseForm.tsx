"use client";

import { useEffect, useState } from "react";
import { createExpense, getCategories, updateExpense } from "@/lib/api";
import type { Expense, ExpenseCreate } from "@/lib/types";

interface ExpenseFormProps {
  year: number;
  month: number;
  editingExpense: Expense | null;
  onSaved: () => void;
  onCancelEdit: () => void;
}

const emptyForm: ExpenseCreate = {
  title: "",
  amount: 0,
  category: "Food",
  expense_date: "",
  notes: "",
};

export default function ExpenseForm({
  year,
  month,
  editingExpense,
  onSaved,
  onCancelEdit,
}: ExpenseFormProps) {
  const [form, setForm] = useState<ExpenseCreate>(emptyForm);
  const [categories, setCategories] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
  }, []);

  useEffect(() => {
    if (editingExpense) {
      setForm({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category,
        expense_date: editingExpense.expense_date,
        notes: editingExpense.notes ?? "",
      });
    } else {
      const today = new Date();
      const defaultDate =
        today.getFullYear() === year && today.getMonth() + 1 === month
          ? today.toISOString().split("T")[0]
          : `${year}-${String(month).padStart(2, "0")}-01`;
      setForm({ ...emptyForm, expense_date: defaultDate });
    }
  }, [editingExpense, year, month]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const payload = {
        ...form,
        notes: form.notes?.trim() || null,
      };

      if (editingExpense) {
        await updateExpense(editingExpense.id, payload);
      } else {
        await createExpense(payload);
      }

      onSaved();
      if (!editingExpense) {
        setForm((prev) => ({ ...emptyForm, expense_date: prev.expense_date, category: prev.category }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save expense");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">
        {editingExpense ? "Edit Expense" : "Add Expense"}
      </h3>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-muted">
            Title
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Grocery shopping"
            className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-muted">
              Amount ($)
            </label>
            <input
              type="number"
              required
              min="0.01"
              step="0.01"
              value={form.amount || ""}
              onChange={(e) =>
                setForm({ ...form, amount: parseFloat(e.target.value) || 0 })
              }
              placeholder="0.00"
              className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-muted">
              Date
            </label>
            <input
              type="date"
              required
              value={form.expense_date}
              onChange={(e) =>
                setForm({ ...form, expense_date: e.target.value })
              }
              className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-muted">
            Category
          </label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-muted">
            Notes (optional)
          </label>
          <textarea
            value={form.notes ?? ""}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            rows={2}
            placeholder="Any additional details..."
            className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50 transition-colors"
          >
            {submitting
              ? "Saving..."
              : editingExpense
                ? "Update Expense"
                : "Add Expense"}
          </button>
          {editingExpense && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
