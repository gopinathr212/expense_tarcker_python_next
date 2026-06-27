from calendar import monthrange
from datetime import date

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Expense
from app.schemas import (
    CategorySummary,
    ExpenseCreate,
    ExpenseResponse,
    ExpenseUpdate,
    MonthlySummary,
)

router = APIRouter(prefix="/expenses", tags=["expenses"])

CATEGORIES = [
    "Food",
    "Transport",
    "Housing",
    "Utilities",
    "Entertainment",
    "Healthcare",
    "Shopping",
    "Education",
    "Other",
]


@router.get("/categories", response_model=list[str])
def list_categories():
    return CATEGORIES


@router.get("", response_model=list[ExpenseResponse])
def list_expenses(
    year: int | None = Query(default=None),
    month: int | None = Query(default=None, ge=1, le=12),
    category: str | None = Query(default=None),
    db: Session = Depends(get_db),
):
    query = db.query(Expense)

    if year is not None:
        start = date(year, month or 1, 1)
        end_month = month or 12
        last_day = monthrange(year, end_month)[1]
        end = date(year, end_month, last_day)
        query = query.filter(Expense.expense_date >= start, Expense.expense_date <= end)

    if category:
        query = query.filter(Expense.category == category)

    return query.order_by(Expense.expense_date.desc(), Expense.id.desc()).all()


@router.get("/summary/monthly", response_model=MonthlySummary)
def monthly_summary(
    year: int = Query(...),
    month: int = Query(..., ge=1, le=12),
    db: Session = Depends(get_db),
):
    start = date(year, month, 1)
    last_day = monthrange(year, month)[1]
    end = date(year, month, last_day)

    expenses = (
        db.query(Expense)
        .filter(Expense.expense_date >= start, Expense.expense_date <= end)
        .all()
    )

    by_category: dict[str, CategorySummary] = {}
    total = 0.0

    for expense in expenses:
        total += expense.amount
        if expense.category not in by_category:
            by_category[expense.category] = CategorySummary(
                category=expense.category, total=0.0, count=0
            )
        by_category[expense.category].total += expense.amount
        by_category[expense.category].count += 1

    return MonthlySummary(
        year=year,
        month=month,
        total=round(total, 2),
        expense_count=len(expenses),
        by_category=sorted(by_category.values(), key=lambda c: c.total, reverse=True),
    )


@router.post("", response_model=ExpenseResponse, status_code=201)
def create_expense(payload: ExpenseCreate, db: Session = Depends(get_db)):
    expense = Expense(**payload.model_dump())
    db.add(expense)
    db.commit()
    db.refresh(expense)
    return expense


@router.get("/{expense_id}", response_model=ExpenseResponse)
def get_expense(expense_id: int, db: Session = Depends(get_db)):
    expense = db.query(Expense).filter(Expense.id == expense_id).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    return expense


@router.put("/{expense_id}", response_model=ExpenseResponse)
def update_expense(
    expense_id: int, payload: ExpenseUpdate, db: Session = Depends(get_db)
):
    expense = db.query(Expense).filter(Expense.id == expense_id).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(expense, field, value)

    db.commit()
    db.refresh(expense)
    return expense


@router.delete("/{expense_id}", status_code=204)
def delete_expense(expense_id: int, db: Session = Depends(get_db)):
    expense = db.query(Expense).filter(Expense.id == expense_id).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    db.delete(expense)
    db.commit()
