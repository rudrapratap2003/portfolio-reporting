"use client";

import { FormEvent, useMemo, useState } from "react";
import { AppShell, Tab } from "@/components/layout/AppShell";
import { Architecture } from "@/components/pages/Architecture";
import { Dashboard } from "@/components/pages/Dashboard";
import { Holdings } from "@/components/pages/Holdings";
import { MarketData } from "@/components/pages/MarketData";
import { Performance as Metrics } from "@/components/pages/Metrics";
import { PortfolioStatement } from "@/components/pages/PortfolioStatement";
import { RiskAnalytics } from "@/components/pages/RiskAnalytics";
import { TradeEntry } from "@/components/pages/TradeEntry";
import { generateClientStatement, getBenchmarkComparison, mockClients, Trade, calculateRiskMetrics } from "@/lib/portfolio";

export default function Home() {
  const [tab, setTab] = useState<Tab>("Dashboard");
  const [selectedClientId, setSelectedClientId] = useState("arjun");
  const [date, setDate] = useState("2026-08-19");
  const [trades, setTrades] = useState<Trade[]>([
    { id: 1, date: "2026-01-10", type: "BUY", security: "AAPL", quantity: 100, price: 180, currency: "USD", clientId: "arjun" },
    { id: 2, date: "2026-02-15", type: "BUY", security: "MSFT", quantity: 50, price: 350, currency: "USD", clientId: "arjun" },
    { id: 3, date: "2026-04-20", type: "SELL", security: "AAPL", quantity: 15, price: 196, currency: "USD", clientId: "arjun" },
    { id: 4, date: "2026-06-10", type: "BUY", security: "NVDA", quantity: 20, price: 780, currency: "USD", clientId: "arjun" },
    { id: 5, date: "2026-06-10", type: "BUY", security: "BOND1", quantity: 200, price: 98.5, currency: "USD", clientId: "arjun" },
    { id: 6, date: "2026-07-08", type: "BUY", security: "VOD", quantity: 250, price: 7.2, currency: "GBP", clientId: "arjun" },
    { id: 7, date: "2026-08-13", type: "BUY", security: "AAPL", quantity: 30, price: 198, currency: "USD", clientId: "arjun" },
    { id: 8, date: "2026-08-10", type: "BUY", security: "MSFT", quantity: 10, price: 410, currency: "USD", clientId: "priya" },
    { id: 9, date: "2026-08-11", type: "BUY", security: "NVDA", quantity: 15, price: 820, currency: "USD", clientId: "priya" },
  ]);
  const [selectedSecurity, setSelectedSecurity] = useState("AAPL");
  const [period, setPeriod] = useState("1Y");
  const [notice, setNotice] = useState("Live prices updated 2 minutes ago");

  const client = mockClients.find((entry) => entry.id === selectedClientId) ?? mockClients[0];
  const clientTrades = useMemo(() => trades.filter((trade) => trade.clientId === selectedClientId), [selectedClientId, trades]);
  const statement = useMemo(() => generateClientStatement(selectedClientId, date, clientTrades), [date, clientTrades, selectedClientId]);
  const holdings = statement.holdings;
  const benchmark = getBenchmarkComparison(selectedClientId, period);
  const risk = calculateRiskMetrics(holdings);

  function addTrade(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const nextTrade: Trade = {
      id: Date.now(),
      type: form.get("type") as Trade["type"],
      security: String(form.get("security")),
      quantity: Number(form.get("quantity")),
      price: Number(form.get("price")),
      date: String(form.get("date")),
      currency: String(form.get("currency")) as Trade["currency"],
      clientId: selectedClientId,
      isBackdated: String(form.get("date")) < "2026-08-19",
    };

    setTrades((previous) => [...previous, nextTrade]);
    setNotice(`${nextTrade.type} ${nextTrade.quantity} ${nextTrade.security} booked for ${nextTrade.date}. Portfolio has been recalculated.`);
    event.currentTarget.reset();
    setTab("Holdings");
  }

  const totalValue = statement.totalValue;

  const page = {
    Dashboard: (
      <Dashboard
        total={totalValue}
        marketValue={statement.portfolioValue}
        cash={Object.values(statement.cashBalances).reduce((sum, value) => sum + value, 0)}
        unrealized={statement.unrealizedPnL}
        holdings={holdings}
        onViewHoldings={() => setTab("Holdings")}
      />
    ),
    "Portfolio Statement": (
      <PortfolioStatement
        client={client.name}
        clientId={selectedClientId}
        onClientChange={setSelectedClientId}
        date={date}
        onDateChange={setDate}
        statement={statement}
      />
    ),
    Holdings: <Holdings holdings={holdings} total={totalValue} selected={selectedSecurity} onSelect={setSelectedSecurity} />,
    "Trade Entry": <TradeEntry clientId={selectedClientId} onSubmit={addTrade} />,
    "Risk & Analytics": <RiskAnalytics holdingSet={holdings} risk={risk} total={totalValue} benchmark={benchmark} />,
    Performance: <Metrics period={period} onPeriodChange={setPeriod} benchmark={benchmark} />,
    "Market Data": <MarketData />,
    Architecture: <Architecture />,
  } satisfies Record<Tab, React.ReactNode>;

  return (
    <AppShell
      tab={tab}
      onTabChange={setTab}
      notice={notice}
      onDismissNotice={() => setNotice("Portfolio data is current.")}
      clientId={selectedClientId}
      onClientChange={setSelectedClientId}
      clients={mockClients}
    >
      {page[tab]}
    </AppShell>
  );
}
