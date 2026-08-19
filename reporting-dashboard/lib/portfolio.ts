export type Trade = {
  id: number;
  date: string;
  type: "BUY" | "SELL";
  security: string;
  quantity: number;
  price: number;
  currency: string;
};

export type Holding = {
  security: string;
  qty: number;
  cost: number;
  realized: number;
  avg: number;
  market: number;
  unrealized: number;
};

export const prices: Record<string, number> = { AAPL: 205, MSFT: 400, NVDA: 875, VOD: 9.4 };
export const fxRates: Record<string, number> = { USD: 1, EUR: 1.09, GBP: 1.28, INR: 0.012, CHF: 1.12 };
export const initialTrades: Trade[] = [
  { id: 1, date: "2026-01-10", type: "BUY", security: "AAPL", quantity: 100, price: 180, currency: "USD" },
  { id: 2, date: "2026-02-15", type: "BUY", security: "MSFT", quantity: 50, price: 350, currency: "USD" },
  { id: 3, date: "2026-04-20", type: "SELL", security: "AAPL", quantity: 15, price: 196, currency: "USD" },
  { id: 4, date: "2026-06-10", type: "BUY", security: "NVDA", quantity: 20, price: 780, currency: "USD" },
];

export function calculateHoldings(trades: Trade[]): Holding[] {
  const positions = new Map<string, { qty: number; cost: number; realized: number }>();
  [...trades].sort((a, b) => a.date.localeCompare(b.date)).forEach((trade) => {
    const position = positions.get(trade.security) ?? { qty: 0, cost: 0, realized: 0 };
    if (trade.type === "BUY") {
      position.qty += trade.quantity;
      position.cost += trade.quantity * trade.price;
    } else {
      const average = position.qty ? position.cost / position.qty : trade.price;
      position.realized += (trade.price - average) * trade.quantity;
      position.cost -= average * trade.quantity;
      position.qty -= trade.quantity;
    }
    positions.set(trade.security, position);
  });
  return [...positions.entries()].map(([security, position]) => ({
    security,
    ...position,
    avg: position.qty ? position.cost / position.qty : 0,
    market: position.qty * prices[security],
    unrealized: position.qty * prices[security] - position.cost,
  }));
}

export const money = (value: number) => new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
}).format(value);
