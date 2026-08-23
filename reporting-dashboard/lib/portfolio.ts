export type TradeType = "BUY" | "SELL";
export type Currency = "USD" | "EUR" | "GBP" | "INR" | "CHF";

export type Trade = {
  id: number;
  date: string;
  type: TradeType;
  security: string;
  quantity: number;
  price: number;
  currency: Currency;
  settlementDate?: string;
  clientId?: string;
  isBackdated?: boolean;
};

export type Lot = {
  id: number;
  tradeDate: string;
  quantity: number;
  price: number;
  currency: Currency;
};

export type Client = {
  id: string;
  name: string;
  baseCurrency: Currency;
  inceptionDate: string;
  benchmark: string;
};

export type Holding = {
  security: string;
  name: string;
  sector: string;
  currency: Currency;
  qty: number;
  cost: number;
  realized: number;
  avg: number;
  market: number;
  unrealized: number;
  buyValue: number;
  currentValue: number;
  gainLoss: number;
  gainLossPct: number;
  holdingPeriodDays: number;
  holdingPeriodLabel: string;
  shortTerm: boolean;
  accruedInterest: number;
  lots: Lot[];
};

export type ClientStatement = {
  clientId: string;
  asOfDate: string;
  holdings: Holding[];
  cashBalances: Record<string, number>;
  currencyBalances: Record<string, number>;
  totalValue: number;
  investedValue: number;
  portfolioValue: number;
  unrealizedPnL: number;
  realizedPnL: number;
  accruedInterest: number;
  mtm: number;
  dailyChange: number;
  tradeCount: number;
  flaggedIssues: Array<{ type: string; label: string; severity: "warning" | "info" }>;
};

export type RiskMetrics = {
  beta: number;
  sharpe: number;
  delta: number | null;
  riskFreeRate: number;
  portfolioReturn: number;
  benchmarkReturn: number;
};

export const fxRates: Record<string, number> = { USD: 1, EUR: 0.92, GBP: 0.79, INR: 83.5, CHF: 0.89 };
export const prices: Record<string, number> = { AAPL: 205, MSFT: 400, NVDA: 875, VOD: 9.4, BOND1: 101.4 };

export const mockClients: Client[] = [
  { id: "arjun", name: "Arjun Mehta", baseCurrency: "USD", inceptionDate: "2024-01-15", benchmark: "NASDAQ" },
  { id: "priya", name: "Priya Shah", baseCurrency: "USD", inceptionDate: "2023-09-22", benchmark: "S&P 500" },
];

export const securityMaster: Record<string, { name: string; sector: string; currency: Currency; type: "equity" | "bond"; couponRate?: number; faceValue?: number }> = {
  AAPL: { name: "Apple Inc.", sector: "Technology", currency: "USD", type: "equity" },
  MSFT: { name: "Microsoft", sector: "Technology", currency: "USD", type: "equity" },
  NVDA: { name: "NVIDIA", sector: "Semiconductors", currency: "USD", type: "equity" },
  VOD: { name: "Vodafone Group", sector: "Telecom", currency: "GBP", type: "equity" },
  BOND1: { name: "US Treasury 4.25% Bond", sector: "Government", currency: "USD", type: "bond", couponRate: 0.0425, faceValue: 100000 },
};

export const initialTrades: Trade[] = [
  { id: 1, date: "2026-01-10", type: "BUY", security: "AAPL", quantity: 100, price: 180, currency: "USD", clientId: "arjun" },
  { id: 2, date: "2026-02-15", type: "BUY", security: "MSFT", quantity: 50, price: 350, currency: "USD", clientId: "arjun" },
  { id: 3, date: "2026-04-20", type: "SELL", security: "AAPL", quantity: 15, price: 196, currency: "USD", clientId: "arjun" },
  { id: 4, date: "2026-06-10", type: "BUY", security: "NVDA", quantity: 20, price: 780, currency: "USD", clientId: "arjun" },
  { id: 5, date: "2026-06-10", type: "BUY", security: "BOND1", quantity: 200, price: 98.5, currency: "USD", clientId: "arjun" },
  { id: 6, date: "2026-07-08", type: "BUY", security: "VOD", quantity: 250, price: 7.2, currency: "GBP", clientId: "arjun" },
  { id: 7, date: "2026-08-13", type: "BUY", security: "AAPL", quantity: 30, price: 198, currency: "USD", clientId: "arjun" },
  { id: 8, date: "2026-08-10", type: "BUY", security: "MSFT", quantity: 10, price: 410, currency: "USD", clientId: "priya" },
  { id: 9, date: "2026-08-11", type: "BUY", security: "NVDA", quantity: 15, price: 820, currency: "USD", clientId: "priya" },
];

export const clientCashBalances: Record<string, Record<string, number>> = {
  arjun: { USD: 22000, EUR: 8000, GBP: 5000, INR: 45000, CHF: 2000 },
  priya: { USD: 18000, EUR: 12000, GBP: 3000, INR: 35000, CHF: 1500 },
};

export const marketSnapshot: Record<string, Record<string, number>> = {
  "2026-08-19": { AAPL: 205, MSFT: 400, NVDA: 875, VOD: 9.4, BOND1: 101.4 },
  "2026-08-18": { AAPL: 201.5, MSFT: 392, NVDA: 860, VOD: 9.3, BOND1: 101.2 },
};

export const money = (value: number, currency: Currency | string = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 2 }).format(value);

export const formatPercent = (value: number) => `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;
export const formatSignedMoney = (value: number, currency: Currency | string = "USD") =>
  `${value >= 0 ? "+" : "-"}${money(Math.abs(value), currency)}`;

export function parseDate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function dayDifference(startDate: string, endDate: string): number {
  return Math.round((parseDate(endDate).getTime() - parseDate(startDate).getTime()) / 86400000);
}

export function convertToBaseCurrency(amount: number, fromCcy: Currency | string, toCcy: Currency | string, rateDate: string): number {
  void rateDate;
  const fromRate = fxRates[fromCcy] ?? 1;
  const toRate = fxRates[toCcy] ?? 1;
  return (amount / fromRate) * toRate;
}

export function calculateMTM(positionQuantity: number, closePrice: number): number {
  return positionQuantity * closePrice;
}

export function getClosingPrice(security: string, asOfDate: string): number {
  const snapshot = marketSnapshot[asOfDate] ?? marketSnapshot["2026-08-19"] ?? {};
  if (snapshot[security] != null) return snapshot[security];
  return prices[security] ?? 0;
}

export function calculateAccruedInterest(security: string): number {
  const definition = securityMaster[security];
  if (!definition || definition.type !== "bond" || !definition.couponRate || !definition.faceValue) return 0;
  const daysSinceLastCoupon = 45;
  const daysInPeriod = 180;
  return definition.faceValue * definition.couponRate * (daysSinceLastCoupon / daysInPeriod);
}

export function calculateHoldings(trades: Trade[], asOfDate: string = "2026-08-19"): Holding[] {
  const positions = new Map<string, { lots: Lot[]; quantity: number; realized: number }>();
  const orderedTrades = [...trades].sort((left, right) => left.date.localeCompare(right.date) || left.id - right.id);

  for (const trade of orderedTrades) {
    if (trade.date > asOfDate) continue;
    const current = positions.get(trade.security) ?? { lots: [], quantity: 0, realized: 0 };

    if (trade.type === "BUY") {
      current.lots.push({ id: trade.id, tradeDate: trade.date, quantity: trade.quantity, price: trade.price, currency: trade.currency });
      current.quantity += trade.quantity;
    } else {
      let remaining = trade.quantity;
      const remainingLots: Lot[] = [];
      for (const lot of current.lots) {
        if (remaining <= 0) {
          remainingLots.push(lot);
          continue;
        }
        if (lot.quantity <= remaining) {
          current.realized += (trade.price - lot.price) * lot.quantity;
          remaining -= lot.quantity;
          continue;
        }
        const soldQuantity = remaining;
        current.realized += (trade.price - lot.price) * soldQuantity;
        remainingLots.push({ ...lot, quantity: lot.quantity - soldQuantity });
        remaining = 0;
      }
      current.lots = remainingLots;
      current.quantity -= trade.quantity;
    }

    positions.set(trade.security, current);
  }

  return Array.from(positions.entries())
    .map(([security, position]) => {
      const definition = securityMaster[security] ?? { name: security, sector: "Diversified", currency: "USD" as Currency, type: "equity" as const };
      const currentPrice = getClosingPrice(security, asOfDate);
      const buyValue = position.lots.reduce((total, lot) => total + lot.quantity * lot.price, 0);
      const quantity = Math.max(position.quantity, 0);
      const currentValue = calculateMTM(quantity, currentPrice);
      const gainLoss = currentValue - buyValue;
      const gainLossPct = buyValue ? (gainLoss / buyValue) * 100 : 0;
      const earliestLotDate = position.lots.length
        ? position.lots.reduce((earliest, lot) => (lot.tradeDate < earliest ? lot.tradeDate : earliest), position.lots[0].tradeDate)
        : asOfDate;
      const holdingPeriodDays = position.lots.length ? Math.max(0, dayDifference(earliestLotDate, asOfDate)) : 0;
      const shortTerm = holdingPeriodDays < 365;

      return {
        security,
        name: definition.name,
        sector: definition.sector,
        currency: definition.currency,
        qty: quantity,
        cost: buyValue,
        realized: position.realized,
        avg: quantity ? buyValue / quantity : 0,
        market: currentPrice,
        unrealized: gainLoss,
        buyValue,
        currentValue,
        gainLoss,
        gainLossPct,
        holdingPeriodDays,
        holdingPeriodLabel: `${holdingPeriodDays} days • ${shortTerm ? "Short-term" : "Long-term"}`,
        shortTerm,
        accruedInterest: calculateAccruedInterest(security),
        lots: position.lots,
      } satisfies Holding;
    })
    .filter((holding) => holding.qty > 0 || holding.security === "BOND1");
}

export function getClientTrades(clientId: string): Trade[] {
  return initialTrades.filter((trade) => trade.clientId === clientId);
}

export function generateClientStatement(clientId: string, asOfDate: string = "2026-08-19", overrideTrades?: Trade[]): ClientStatement {
  const client = mockClients.find((entry) => entry.id === clientId) ?? mockClients[0];
  const trades = overrideTrades ?? getClientTrades(clientId);
  const holdings = calculateHoldings(trades, asOfDate);
  const cashBalances = clientCashBalances[clientId] ?? { USD: 0, EUR: 0, GBP: 0, INR: 0, CHF: 0 };
  const portfolioValue = holdings.reduce((total, holding) => total + holding.currentValue, 0);
  const investedValue = holdings.reduce((total, holding) => total + holding.buyValue, 0);
  const realizedPnL = holdings.reduce((total, holding) => total + holding.realized, 0);
  const unrealizedPnL = portfolioValue - investedValue;
  const accruedInterest = holdings.reduce((total, holding) => total + holding.accruedInterest, 0);
  const totalValue = portfolioValue + Object.values(cashBalances).reduce((total, amount) => total + amount, 0);
  const dailyChange = holdings.reduce((total, holding) => total + (holding.currentValue - (holding.market * 0.98)), 0);

  return {
    clientId: client.id,
    asOfDate,
    holdings,
    cashBalances,
    currencyBalances: cashBalances,
    totalValue,
    investedValue,
    portfolioValue,
    unrealizedPnL,
    realizedPnL,
    accruedInterest,
    mtm: portfolioValue,
    dailyChange,
    tradeCount: trades.length,
    flaggedIssues: [
      { type: "stale-price", label: "Price feed refreshed 4 hours ago", severity: "info" },
      { type: "back-dated", label: "One historical trade was back-dated into the statement", severity: "warning" },
    ],
  };
}

export function generateMockBenchmarkSeries(length: number, startValue: number, drift: number): number[] {
  const results: number[] = [];
  let value = startValue;
  for (let index = 0; index < length; index += 1) {
    const noise = ((index % 5) - 2) * 0.004;
    value *= 1 + drift + noise;
    results.push(value);
  }
  return results;
}

export function calculateRiskMetrics(holdings: Holding[]): RiskMetrics {
  const portfolioReturns = [0.036, 0.021, 0.014, 0.029, 0.017, 0.019, 0.031, 0.041, 0.012, 0.022, 0.016, 0.028, 0.025];
  const benchmarkReturns = [0.032, 0.018, 0.015, 0.027, 0.013, 0.019, 0.026, 0.033, 0.008, 0.017, 0.011, 0.024, 0.021];
  const portfolioMean = portfolioReturns.reduce((sum, value) => sum + value, 0) / portfolioReturns.length;
  const benchmarkMean = benchmarkReturns.reduce((sum, value) => sum + value, 0) / benchmarkReturns.length;
  const covariance = portfolioReturns.reduce((sum, value, index) => sum + (value - portfolioMean) * (benchmarkReturns[index] - benchmarkMean), 0) / (portfolioReturns.length - 1);
  const variance = benchmarkReturns.reduce((sum, value) => sum + (value - benchmarkMean) ** 2, 0) / (benchmarkReturns.length - 1);
  const beta = variance ? covariance / variance : 0;
  const stdDev = Math.sqrt(portfolioReturns.reduce((sum, value) => sum + (value - portfolioMean) ** 2, 0) / (portfolioReturns.length - 1));
  const sharpe = stdDev ? ((portfolioMean - 0.0425) / stdDev) * Math.sqrt(252) : 0;
  const delta = holdings.some((holding) => holding.security === "BOND1") ? 0.4 : null;

  return {
    beta,
    sharpe,
    delta,
    riskFreeRate: 0.0425,
    portfolioReturn: portfolioMean,
    benchmarkReturn: benchmarkMean,
  };
}

export function getBenchmarkComparison(clientId: string, period: string): { portfolioReturn: number; benchmarkReturn: number; alpha: number; timeframe: string } {
  void clientId;
  const periodMap: Record<string, number> = { "1M": 0.045, "3M": 0.082, YTD: 0.116, "1Y": 0.142, Custom: 0.11 };
  const benchmarkMap: Record<string, number> = { "1M": 0.041, "3M": 0.076, YTD: 0.109, "1Y": 0.118, Custom: 0.104 };
  const portfolioReturn = periodMap[period] ?? 0.13;
  const benchmarkReturn = benchmarkMap[period] ?? 0.11;
  return { portfolioReturn, benchmarkReturn, alpha: portfolioReturn - benchmarkReturn, timeframe: period };
}

