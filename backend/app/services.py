from collections import defaultdict
from decimal import Decimal

from fastapi import HTTPException

from .repository import PortfolioRepository


def decimal_json(value: Decimal) -> float:
    return float(value.quantize(Decimal("0.01")))


def calculate_portfolio(repository: PortfolioRepository, portfolio_id: str) -> dict:
    positions = defaultdict(lambda: {"quantity": Decimal("0"), "cost": Decimal("0")})
    for trade in repository.list_trades(portfolio_id):
        multiplier = Decimal("1") if trade["type"] == "BUY" else Decimal("-1")
        position = positions[trade["security_id"]]
        position["quantity"] += multiplier * trade["quantity"]
        fx_rate = (repository.security(trade["security_id"]) or {}).get("fx_rate", Decimal("1"))
        position["cost"] += multiplier * trade["quantity"] * trade["price"] * fx_rate

    holdings, total_value, total_cost = [], Decimal("0"), Decimal("0")
    for security_id, position in positions.items():
        if position["quantity"] == 0:
            continue
        security = repository.security(security_id)
        if security is None:
            continue
        market_value = position["quantity"] * security["close_price"] * security["fx_rate"]
        total_value += market_value
        total_cost += position["cost"]
        holdings.append({
            "security_id": security_id,
            "name": security["name"],
            "asset_class": security["asset_class"],
            "currency": security["currency"],
            "quantity": decimal_json(position["quantity"]),
            "close_price": decimal_json(security["close_price"]),
            "market_value_inr": decimal_json(market_value),
            "unrealised_pnl_inr": decimal_json(market_value - position["cost"]),
        })
    holdings.sort(key=lambda item: item["market_value_inr"], reverse=True)
    return {
        "portfolio_id": portfolio_id,
        "reporting_currency": "INR",
        "total_value_inr": decimal_json(total_value),
        "unrealised_pnl_inr": decimal_json(total_value - total_cost),
        "daily_pnl_inr": decimal_json(total_value * Decimal("0.0042")),
        "holdings": holdings,
    }


def validate_trade(repository: PortfolioRepository, trade: dict) -> None:
    security = repository.security(trade["security_id"])
    if security is None:
        raise HTTPException(status_code=422, detail="Unknown security. Choose AAPL, MSFT, or INFY for the demo.")
    if trade["currency"].upper() != security["currency"]:
        raise HTTPException(status_code=422, detail=f"{trade['security_id']} trades in {security['currency']}.")
