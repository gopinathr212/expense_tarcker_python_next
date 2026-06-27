import type {
  Expense,
  ExpenseCreate,
  MonthlySummary,
} from "./types";

const API_BASE = "/api";

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(
      typeof error.detail === "string" ? error.detail : "Something went wrong"
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export async function getCategories(): Promise<string[]> {
  return request(`${API_BASE}/expenses/categories`);
}

export async function getExpenses(
  year: number,
  month: number
): Promise<Expense[]> {
  return request(
    `${API_BASE}/expenses?year=${year}&month=${month}`
  );
}

export async function getMonthlySummary(
  year: number,
  month: number
): Promise<MonthlySummary> {
  return request(
    `${API_BASE}/expenses/summary/monthly?year=${year}&month=${month}`
  );
}

export async function createExpense(data: ExpenseCreate): Promise<Expense> {
  return request(`${API_BASE}/expenses`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateExpense(
  id: number,
  data: Partial<ExpenseCreate>
): Promise<Expense> {
  return request(`${API_BASE}/expenses/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteExpense(id: number): Promise<void> {
  return request(`${API_BASE}/expenses/${id}`, { method: "DELETE" });
}
