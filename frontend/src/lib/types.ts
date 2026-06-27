export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  expense_date: string;
  notes: string | null;
  created_at: string;
}

export interface ExpenseCreate {
  title: string;
  amount: number;
  category: string;
  expense_date: string;
  notes?: string | null;
}

export interface CategorySummary {
  category: string;
  total: number;
  count: number;
}

export interface MonthlySummary {
  year: number;
  month: number;
  total: number;
  expense_count: number;
  by_category: CategorySummary[];
}

export const CATEGORY_COLORS: Record<string, string> = {
  Food: "bg-orange-100 text-orange-700",
  Transport: "bg-blue-100 text-blue-700",
  Housing: "bg-purple-100 text-purple-700",
  Utilities: "bg-yellow-100 text-yellow-700",
  Entertainment: "bg-pink-100 text-pink-700",
  Healthcare: "bg-red-100 text-red-700",
  Shopping: "bg-indigo-100 text-indigo-700",
  Education: "bg-teal-100 text-teal-700",
  Other: "bg-gray-100 text-gray-700",
};

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
