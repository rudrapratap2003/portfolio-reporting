"use client";

import { FormEvent, useMemo, useState } from "react";
import { AppShell, Tab } from "@/components/layout/AppShell";
import { Dashboard } from "@/components/pages/Dashboard";
import { Holdings } from "@/components/pages/Holdings";
import { MarketData } from "@/components/pages/MarketData";
import { Performance } from "@/components/pages/Performance";
import { PortfolioStatement } from "@/components/pages/PortfolioStatement";
import { RiskAnalytics } from "@/components/pages/RiskAnalytics";
import { TradeEntry } from "@/components/pages/TradeEntry";
import { calculateHoldings, initialTrades, Trade } from "@/lib/portfolio";

export default function Home() {
  const [tab, setTab] = useState<Tab>("Dashboard");
  const [client, setClient] = useState("Arjun Mehta");
  const [date, setDate] = useState("2026-08-19");
  const [trades, setTrades] = useState<Trade[]>(initialTrades);
  const [selectedSecurity, setSelectedSecurity] = useState("AAPL");
  const [period, setPeriod] = useState("1Y");
  const [notice, setNotice] = useState("Live prices updated 2 minutes ago");

  const holdings = useMemo(() => calculateHoldings(trades), [trades]);
  const invested = holdings.reduce((total, holding) => total + holding.cost, 0);
  const marketValue = holdings.reduce((total, holding) => total + holding.market, 0);
  const realized = holdings.reduce((total, holding) => total + holding.realized, 0);
  const unrealized = marketValue - invested;
  const cash = 22_140;
  const total = marketValue + cash;

  function addTrade(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const trade: Trade = {
      id: Date.now(), type: form.get("type") as Trade["type"], security: String(form.get("security")),
      quantity: Number(form.get("quantity")), price: Number(form.get("price")), date: String(form.get("date")), currency: String(form.get("currency")),
    };
    setTrades((previous) => [...previous, trade]);
    setNotice(`${trade.type} ${trade.quantity} ${trade.security} booked for ${trade.date}. Portfolio has been recalculated.`);
    event.currentTarget.reset();
    setTab("Holdings");
  }

  const page = {
    Dashboard: <Dashboard total={total} marketValue={marketValue} cash={cash} unrealized={unrealized} holdings={holdings} onViewHoldings={() => setTab("Holdings")} />,
    "Portfolio Statement": <PortfolioStatement client={client} onClientChange={setClient} date={date} onDateChange={setDate} total={total} invested={invested} cash={cash} realized={realized} unrealized={unrealized} />,
    Holdings: <Holdings holdings={holdings} total={total} selected={selectedSecurity} onSelect={setSelectedSecurity} />,
    "Trade Entry": <TradeEntry onSubmit={addTrade} />,
    "Risk & Analytics": <RiskAnalytics total={total} />,
    Performance: <Performance period={period} onPeriodChange={setPeriod} />,
    "Market Data": <MarketData />,
  } satisfies Record<Tab, React.ReactNode>;

  return <AppShell tab={tab} onTabChange={setTab} notice={notice} onDismissNotice={() => setNotice("Portfolio data is current.")}>{page[tab]}</AppShell>;
}
