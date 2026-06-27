"use client";

import { useCallback, useEffect, useState } from "react";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import MonthPicker from "@/components/MonthPicker";
import SummaryCards, { CategoryBreakdown } from "@/components/SummaryCards";
import { getExpenses, getMonthlySummary } from "@/lib/api";
import type { Expense, MonthlySummary } from "@/lib/types";

export default function Dashboard() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [summary, setSummary] = useState<MonthlySummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setApiError(null);
    try {
      const [expenseData, summaryData] = await Promise.all([
        getExpenses(year, month),
        getMonthlySummary(year, month),
      ]);
      setExpenses(expenseData);
      setSummary(summaryData);
    } catch (err) {
      setApiError(
        err instanceof Error
          ? err.message
          : "Could not connect to the API. Is the backend running on port 8000?"
      );
    } finally {
      setLoading(false);
    }
  }, [year, month]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleMonthChange = (newYear: number, newMonth: number) => {
    setEditingExpense(null);
    setYear(newYear);
    setMonth(newMonth);
  };

  const handleSaved = () => {
    setEditingExpense(null);
    loadData();
  };

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Monthly Expense Tracker
            </h1>
            <p className="mt-1 text-sm text-muted">
              Track spending and view monthly summaries
            </p>
          </div>
          <MonthPicker year={year} month={month} onChange={handleMonthChange} />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {apiError && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-danger">
            <p className="font-medium">Connection error</p>
            <p className="mt-1">{apiError}</p>
            <p className="mt-2 text-muted">
              Start the backend:{" "}
              <code className="rounded bg-red-100 px-1.5 py-0.5 font-mono text-xs">
                cd backend && uvicorn app.main:app --reload
              </code>
            </p>
          </div>
        )}

        <div className="space-y-6">
          <SummaryCards summary={summary} loading={loading} />

          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <ExpenseForm
                year={year}
                month={month}
                editingExpense={editingExpense}
                onSaved={handleSaved}
                onCancelEdit={() => setEditingExpense(null)}
              />
            </div>
            <div className="lg:col-span-3 space-y-6">
              <CategoryBreakdown summary={summary} />
              <ExpenseList
                expenses={expenses}
                loading={loading}
                onEdit={setEditingExpense}
                onDeleted={loadData}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
