from datetime import date, datetime
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, Field


class TradeCreate(BaseModel):
    portfolio_id: str = Field(min_length=1)
    security_id: str = Field(min_length=1)
    type: Literal["BUY", "SELL"]
    trade_date: date
    quantity: Decimal = Field(gt=0)
    price: Decimal = Field(gt=0)
    currency: str = Field(min_length=3, max_length=3)


class Trade(TradeCreate):
    id: str
    entered_at: datetime
    status: str = "APPROVED"
