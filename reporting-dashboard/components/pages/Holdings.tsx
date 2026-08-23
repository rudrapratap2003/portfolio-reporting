"use client";

import * as XLSX from "xlsx";
import { Holding, money } from "@/lib/portfolio";

type Props = {
  holdings: Holding[];
  total: number;
  selected: string;
  onSelect: (security: string) => void;
};

export function Holdings({
  holdings,
  total,
  selected,
  onSelect,
}: Props) {
  const detail =
    holdings.find((holding) => holding.security === selected) ??
    holdings[0];

  // Dummy previous holdings data
  const previousHoldings: Holding[] = [
    {
        security: "RELIANCE",
        sector: "Energy",
        qty: 100,
        buyValue: 237500,
        currentValue: 266000,
        gainLoss: 28500,
        gainLossPct: 12,
        holdingPeriodLabel: "1Y 10M",
        realized: 0,
        avg: 2375,
        market: 2660,
        accruedInterest: 0,
        name: "",
        currency: "USD",
        cost: 0,
        unrealized: 0,
        holdingPeriodDays: 0,
        shortTerm: false,
        lots: []
    },
    {
        security: "TCS",
        sector: "Information Technology",
        qty: 80,
        buyValue: 270000,
        currentValue: 282400,
        gainLoss: 12400,
        gainLossPct: 4.59,
        holdingPeriodLabel: "1Y 5M",
        realized: 0,
        avg: 3375,
        market: 3530,
        accruedInterest: 0,
        name: "",
        currency: "USD",
        cost: 0,
        unrealized: 0,
        holdingPeriodDays: 0,
        shortTerm: false,
        lots: []
    },
    {
        security: "HDFCBANK",
        sector: "Financials",
        qty: 130,
        buyValue: 195000,
        currentValue: 218400,
        gainLoss: 23400,
        gainLossPct: 12,
        holdingPeriodLabel: "11M",
        realized: 0,
        avg: 1500,
        market: 1680,
        accruedInterest: 0,
        name: "",
        currency: "USD",
        cost: 0,
        unrealized: 0,
        holdingPeriodDays: 0,
        shortTerm: false,
        lots: []
    },
    {
        security: "INFY",
        sector: "Information Technology",
        qty: 100,
        buyValue: 145000,
        currentValue: 151000,
        gainLoss: 6000,
        gainLossPct: 4.14,
        holdingPeriodLabel: "7M",
        realized: 0,
        avg: 1450,
        market: 1510,
        accruedInterest: 0,
        name: "",
        currency: "USD",
        cost: 0,
        unrealized: 0,
        holdingPeriodDays: 0,
        shortTerm: false,
        lots: []
    },
    {
        security: "ICICIBANK",
        sector: "Financials",
        qty: 100,
        buyValue: 95000,
        currentValue: 119000,
        gainLoss: 24000,
        gainLossPct: 25.26,
        holdingPeriodLabel: "1Y 1M",
        realized: 0,
        avg: 950,
        market: 1190,
        accruedInterest: 0,
        name: "",
        currency: "USD",
        cost: 0,
        unrealized: 0,
        holdingPeriodDays: 0,
        shortTerm: false,
        lots: []
    },
    {
        security: "ITC",
        sector: "Consumer Staples",
        qty: 150,
        buyValue: 66000,
        currentValue: 72000,
        gainLoss: 6000,
        gainLossPct: 9.09,
        holdingPeriodLabel: "1Y 8M",
        realized: 0,
        avg: 440,
        market: 480,
        accruedInterest: 0,
        name: "",
        currency: "USD",
        cost: 0,
        unrealized: 0,
        holdingPeriodDays: 0,
        shortTerm: false,
        lots: []
    },
  ];

  const exportToExcel = () => {
    const formatHoldings = (data: Holding[]) =>
      data.map((holding) => ({
        Security: holding.security,
        Sector: holding.sector,
        Quantity: holding.qty,
        "Buy Value": holding.buyValue,
        "Current Value": holding.currentValue,
        "Gain/Loss": holding.gainLoss,
        "Gain/Loss %": holding.gainLossPct,
        "Hold Period": holding.holdingPeriodLabel,
        "Weight %":
          data.reduce((sum, h) => sum + h.currentValue, 0) > 0
            ? (
                (holding.currentValue /
                  data.reduce((sum, h) => sum + h.currentValue, 0)) *
                100
              ).toFixed(2)
            : 0,
      }));

    const currentSheet = XLSX.utils.json_to_sheet(
      formatHoldings(holdings)
    );

    const previousSheet = XLSX.utils.json_to_sheet(
      formatHoldings(previousHoldings)
    );

    // Set column widths
    currentSheet["!cols"] = [
      { wch: 15 },
      { wch: 25 },
      { wch: 12 },
      { wch: 16 },
      { wch: 18 },
      { wch: 16 },
      { wch: 14 },
      { wch: 15 },
      { wch: 12 },
    ];

    previousSheet["!cols"] = currentSheet["!cols"];

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      currentSheet,
      "Current Holdings"
    );

    XLSX.utils.book_append_sheet(
      workbook,
      previousSheet,
      "Previous Holdings"
    );

    const today = new Date().toISOString().split("T")[0];

    XLSX.writeFile(
      workbook,
      `portfolio_holdings_${today}.xlsx`
    );
  };

  return (
    <>
      <div className="hero-row">
        <div>
          <h2>Portfolio holdings</h2>
          <p>
            Click a security to inspect its valuation and position history.
          </p>
        </div>

        <button
          className="primary"
          onClick={exportToExcel}
        >
          Export positions ↓
        </button>
      </div>

      <section className="panel holdings-full">
        <table>
          <thead>
            <tr>
              <th>Security</th>
              <th>Qty</th>
              <th>Buy Value</th>
              <th>Current Value</th>
              <th>Gain/Loss</th>
              <th>Hold Period</th>
              <th>Weight</th>
            </tr>
          </thead>

          <tbody>
            {holdings.map((holding) => (
              <tr
                key={holding.security}
                className={
                  selected === holding.security
                    ? "selected-row"
                    : ""
                }
                onClick={() =>
                  onSelect(holding.security)
                }
              >
                <td>
                  <strong>{holding.security}</strong>
                  <small> {holding.sector}</small>
                </td>

                <td>{holding.qty}</td>

                <td>{money(holding.buyValue)}</td>

                <td>{money(holding.currentValue)}</td>

                <td
                  className={
                    holding.gainLoss >= 0
                      ? "positive"
                      : "negative"
                  }
                >
                  {holding.gainLoss >= 0 ? "+" : "-"}
                  {money(Math.abs(holding.gainLoss))}
                </td>

                <td>{holding.holdingPeriodLabel}</td>

                <td>
                  {(
                    (holding.currentValue /
                      Math.max(total, 1)) *
                    100
                  ).toFixed(1)}
                  %
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="security-detail panel">
        <div>
          <p className="eyebrow">SECURITY DETAIL</p>

          <h2>
            {detail.security}{" "}
            <span
              className={
                detail.gainLoss >= 0
                  ? "positive"
                  : "negative"
              }
            >
              {detail.gainLoss >= 0 ? "+" : "-"}
              {Math.abs(detail.gainLossPct).toFixed(1)}%
            </span>
          </h2>

          <p>
            Holding period: {detail.holdingPeriodLabel} •
            Realized P&L: {money(detail.realized)}
          </p>
        </div>

        <div className="detail-stats">
          <span>
            Quantity <b>{detail.qty}</b>
          </span>

          <span>
            Average buy <b>{money(detail.avg)}</b>
          </span>

          <span>
            Current price <b>{money(detail.market)}</b>
          </span>

          <span>
            Accrued interest{" "}
            <b>{money(detail.accruedInterest)}</b>
          </span>
        </div>
      </section>
    </>
  );
}