from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.routers import expenses

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Monthly Expense Tracker API",
    description="Track and summarize your monthly expenses",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(expenses.router, prefix="/api")


@app.get("/")
def root():
    return {"message": "Monthly Expense Tracker API", "docs": "/docs"}
