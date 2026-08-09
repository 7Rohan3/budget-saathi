from datetime import datetime
from pydantic import BaseModel

class ExpenseCreate(BaseModel):
    amount: float
    category: str
    description: str


class ExpenseUpdate(BaseModel):
    amount: float
    category: str
    description: str


class ExpenseResponse(BaseModel):
    id: int
    amount: float
    category: str
    description: str
    created_at: datetime

    class Config:
        from_attributes = True
class BudgetCreate(BaseModel):
    amount: float


class BudgetResponse(BaseModel):
    id: int
    amount: float

    class Config:
        from_attributes = True

class UserCreate(BaseModel):
    username: str
    email: str
    password: str


class UserResponse(BaseModel):
    id: int
    username: str
    email: str

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class LoginRequest(BaseModel):
    username: str
    password: str