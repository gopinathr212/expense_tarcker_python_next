"use client";

import {
  CATEGORY_COLORS,
  formatCurrency,
  type MonthlySummary,
} from "@/lib/types";

interface SummaryCardsProps {
  summary: MonthlySummary | null;
  loading: boolean;
}

export default function SummaryCards({ summary, loading }: SummaryCardsProps) {
  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="h-28 animate-pulse rounded-xl bg-slate-200"
          />
        ))}
      </div>
    );
  }

  if (!summary) return null;

  const topCategory = summary.by_category[0];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <p className="text-sm font-medium text-muted">Total Spent</p>
        <p className="mt-2 text-3xl font-bold text-foreground">
          {formatCurrency(summary.total)}
        </p>
      </div>
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <p className="text-sm font-medium text-muted">Expenses</p>
        <p className="mt-2 text-3xl font-bold text-foreground">
          {summary.expense_count}
        </p>
      </div>
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <p className="text-sm font-medium text-muted">Categories</p>
        <p className="mt-2 text-3xl font-bold text-foreground">
          {summary.by_category.length}
        </p>
      </div>
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <p className="text-sm font-medium text-muted">Top Category</p>
        <p className="mt-2 text-xl font-bold text-foreground truncate">
          {topCategory ? topCategory.category : "—"}
        </p>
        {topCategory && (
          <p className="text-sm text-muted">{formatCurrency(topCategory.total)}</p>
        )}
      </div>
    </div>
  );
}

interface CategoryBreakdownProps {
  summary: MonthlySummary | null;
}

export function CategoryBreakdown({ summary }: CategoryBreakdownProps) {
  if (!summary || summary.by_category.length === 0) return null;

  const maxTotal = summary.by_category[0]?.total ?? 1;

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">By Category</h3>
      <div className="space-y-3">
        {summary.by_category.map((item) => {
          const pct = summary.total > 0 ? (item.total / summary.total) * 100 : 0;
          const barPct = (item.total / maxTotal) * 100;
          const colorClass =
            CATEGORY_COLORS[item.category] ?? CATEGORY_COLORS.Other;

          return (
            <div key={item.category}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colorClass}`}>
                  {item.category}
                </span>
                <span className="font-medium">
                  {formatCurrency(item.total)}{" "}
                  <span className="text-muted">({pct.toFixed(0)}%)</span>
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${barPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
