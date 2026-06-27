"use client";

import { MONTH_NAMES } from "@/lib/types";

interface MonthPickerProps {
  year: number;
  month: number;
  onChange: (year: number, month: number) => void;
}

export default function MonthPicker({ year, month, onChange }: MonthPickerProps) {
  const goToPrevious = () => {
    if (month === 1) {
      onChange(year - 1, 12);
    } else {
      onChange(year, month - 1);
    }
  };

  const goToNext = () => {
    if (month === 12) {
      onChange(year + 1, 1);
    } else {
      onChange(year, month + 1);
    }
  };

  const goToToday = () => {
    const now = new Date();
    onChange(now.getFullYear(), now.getMonth() + 1);
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={goToPrevious}
        className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium hover:bg-slate-50 transition-colors"
        aria-label="Previous month"
      >
        ←
      </button>
      <div className="min-w-[180px] text-center">
        <h2 className="text-xl font-semibold text-foreground">
          {MONTH_NAMES[month - 1]} {year}
        </h2>
      </div>
      <button
        onClick={goToNext}
        className="rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium hover:bg-slate-50 transition-colors"
        aria-label="Next month"
      >
        →
      </button>
      <button
        onClick={goToToday}
        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover transition-colors"
      >
        Today
      </button>
    </div>
  );
}
