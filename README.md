# Monthly Expense Tracker

A full-stack app to track monthly expenses. The backend uses **FastAPI** (Python) and the frontend uses **Next.js** (React + TypeScript).

## Project Structure

```
monthly-expense-tracker/
├── backend/          # FastAPI + SQLite
│   ├── app/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── database.py
│   │   └── routers/
│   │       └── expenses.py
│   └── requirements.txt
├── frontend/         # Next.js + Tailwind CSS
│   └── src/
│       ├── app/
│       ├── components/
│       └── lib/
└── README.md
```

## Features

- Add, edit, and delete expenses
- Filter expenses by month and year
- Monthly summary with total spend and category breakdown
- Predefined categories: Food, Transport, Housing, Utilities, and more
- Interactive dashboard with month navigation

## Prerequisites

- **Python 3.11+**
- **Node.js 18+** and npm

## Getting Started

### 1. Backend (FastAPI)

```bash
cd backend

# Create and activate a virtual environment
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the API server
uvicorn app.main:app --reload --port 8000
```

API docs: [http://localhost:8000/docs](http://localhost:8000/docs)

### 2. Frontend (Next.js)

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Run the dev server
npm run dev
```

App: [http://localhost:3000](http://localhost:3000)

The frontend proxies `/api/*` requests to the backend at `http://localhost:8000`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/expenses` | List expenses (optional `year`, `month`, `category` filters) |
| POST | `/api/expenses` | Create an expense |
| GET | `/api/expenses/{id}` | Get a single expense |
| PUT | `/api/expenses/{id}` | Update an expense |
| DELETE | `/api/expenses/{id}` | Delete an expense |
| GET | `/api/expenses/summary/monthly` | Monthly summary (`year`, `month` required) |
| GET | `/api/expenses/categories` | List available categories |

## Example: Create an Expense

```bash
curl -X POST http://localhost:8000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Grocery shopping",
    "amount": 85.50,
    "category": "Food",
    "expense_date": "2026-06-15",
    "notes": "Weekly groceries"
  }'
```
