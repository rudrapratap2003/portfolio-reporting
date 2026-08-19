import os
from datetime import date, datetime, timezone
from decimal import Decimal
from uuid import uuid4

from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()


SEED_SECURITIES = {
    "AAPL": {"name": "Apple Inc.", "asset_class": "Equity", "currency": "USD", "close_price": Decimal("220.50"), "fx_rate": Decimal("83.70")},
    "MSFT": {"name": "Microsoft Corp.", "asset_class": "Equity", "currency": "USD", "close_price": Decimal("420.10"), "fx_rate": Decimal("83.70")},
    "INFY": {"name": "Infosys Ltd.", "asset_class": "Equity", "currency": "INR", "close_price": Decimal("1864.40"), "fx_rate": Decimal("1")},
}


class PortfolioRepository:
    def __init__(self) -> None:
        uri = os.getenv("MONGODB_URI")
        self._db = None
        self._trades: list[dict] = [
            {"id": "trade-001", "portfolio_id": "PF-001", "security_id": "AAPL", "type": "BUY", "trade_date": date(2026, 8, 3), "quantity": Decimal("50"), "price": Decimal("205"), "currency": "USD", "entered_at": datetime(2026, 8, 3, tzinfo=timezone.utc), "status": "APPROVED"},
            {"id": "trade-002", "portfolio_id": "PF-001", "security_id": "MSFT", "type": "BUY", "trade_date": date(2026, 8, 5), "quantity": Decimal("25"), "price": Decimal("400"), "currency": "USD", "entered_at": datetime(2026, 8, 5, tzinfo=timezone.utc), "status": "APPROVED"},
            {"id": "trade-003", "portfolio_id": "PF-001", "security_id": "INFY", "type": "BUY", "trade_date": date(2026, 8, 8), "quantity": Decimal("200"), "price": Decimal("1800"), "currency": "INR", "entered_at": datetime(2026, 8, 8, tzinfo=timezone.utc), "status": "APPROVED"},
        ]
        if uri:
            self._db = MongoClient(uri, serverSelectionTimeoutMS=5000)[os.getenv("MONGODB_DATABASE", "portfolio_reporting")]

    @property
    def using_mongodb(self) -> bool:
        return self._db is not None

    def list_trades(self, portfolio_id: str) -> list[dict]:
        if self._db is not None:
            documents = list(self._db.transactions.find({"portfolio_id": portfolio_id}, {"_id": 0}).sort("trade_date", 1))
            for document in documents:
                document["quantity"] = Decimal(str(document["quantity"]))
                document["price"] = Decimal(str(document["price"]))
            return documents
        return [trade for trade in self._trades if trade["portfolio_id"] == portfolio_id]

    def add_trade(self, trade: dict) -> dict:
        trade = {**trade, "id": str(uuid4()), "entered_at": datetime.now(timezone.utc), "status": "APPROVED"}
        if self._db is not None:
            mongo_trade = {**trade, "quantity": float(trade["quantity"]), "price": float(trade["price"])}
            self._db.transactions.insert_one(mongo_trade)
        else:
            self._trades.append(trade)
        return trade

    def security(self, security_id: str) -> dict | None:
        if self._db is not None:
            document = self._db.securities.find_one({"security_id": security_id}, {"_id": 0})
            if document:
                return {
                    **document,
                    "close_price": Decimal(str(document["close_price"])),
                    "fx_rate": Decimal(str(document["fx_rate"])),
                }
        return SEED_SECURITIES.get(security_id)

    def all_securities(self) -> dict:
        return SEED_SECURITIES


repository = PortfolioRepository()
