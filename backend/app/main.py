from datetime import date

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .repository import repository
from .schemas import Trade, TradeCreate
from .services import calculate_portfolio, validate_trade

app = FastAPI(title="Portfolio Reporting API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    # Vite may choose a different local port when 5173 is occupied.
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1):\d+",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "storage": "mongodb" if repository.using_mongodb else "demo-memory"}


@app.get("/api/portfolios/{portfolio_id}/summary")
def portfolio_summary(portfolio_id: str) -> dict:
    return calculate_portfolio(repository, portfolio_id)


@app.get("/api/portfolios/{portfolio_id}/trades", response_model=list[Trade])
def portfolio_trades(portfolio_id: str) -> list[dict]:
    return repository.list_trades(portfolio_id)


@app.post("/api/trades", response_model=Trade, status_code=201)
def create_trade(trade: TradeCreate) -> dict:
    payload = trade.model_dump()
    payload["currency"] = payload["currency"].upper()
    validate_trade(repository, payload)
    return repository.add_trade(payload)
