from pydantic import BaseModel


class ExpenseBase(BaseModel):
    amount: float
    category: str
    description: str


class ExpenseCreate(ExpenseBase):
    pass


class ExpenseUpdate(ExpenseBase):
    pass


class ExpenseResponse(ExpenseBase):
    id: int

    class Config:
        from_attributes = True
class BudgetCreate(BaseModel):
    amount: float


class BudgetResponse(BaseModel):
    id: int
    amount: float

    class Config:
        from_attributes = True