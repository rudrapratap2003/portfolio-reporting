# Copilot Prompt — Portfolio Reporting System (Next.js)

Paste everything below into Copilot (Chat or inline) as a single prompt. It's written to be self-contained — it restates the business context so Copilot doesn't need extra back-and-forth.

---

## PROMPT START

I'm building a **Portfolio Reporting System** in Next.js (App Router, TypeScript) for a wealth management client-servicing desk. The desk sends a **daily portfolio statement** to global clients based on their holdings and trades. I already have a partial implementation — treat existing routes/components as the base and **extend, don't rewrite from scratch** unless a file is clearly a stub.

Do the following, in order, and for each item generate real working logic (state, calculations, API routes/mock services) — **no placeholder buttons, no static dummy text pretending to be a value**. Every number shown in the UI must be computed from actual state/data, even if that data is seeded/mocked.

### 1. Client Portfolio Statement Engine
- Build a `generateClientStatement(clientId, asOfDate)` function that assembles a statement object from: holdings, that day's trades, cash balances, and closing prices.
- Statement should be renderable as an in-app view **and** exportable (PDF or print-friendly view) — add an "Export Statement" action that actually triggers a download, not a no-op button.
- Add a scheduler stub (e.g. a `/api/statements/run-daily` route) that represents the "daily send" job — explain in a comment how this would hook into a real cron/queue (e.g. Vercel Cron, node-cron) in production.

### 2. Portfolio Holdings Table (per security)
For each security in a client's portfolio, compute and display, live from state:
- **Buy Value** = sum(quantity × buy price) across all open lots (support multiple lots per security, not just one average).
- **Current Value** = quantity × latest close price.
- **Gain/Loss** = Current Value − Buy Value, shown as both absolute (currency) and % — color-coded (green/red), not just plain text.
- **Holding Period** = days between earliest open-lot trade date and `asOfDate`; label as short-term/long-term based on a configurable threshold (e.g. 365 days) since that affects how it should visually flag in the UI.
- Table should be sortable/filterable by security, sector, currency, gain/loss.

### 3. Manual Trade Entry (with back-dated support)
- Build a trade entry form (buy/sell) with fields: security, quantity, price, trade date, settlement date, currency.
- **Critical**: allow trade date to be in the past (back-dated entry). When a back-dated trade is inserted, the system must **recompute all downstream state** as of that date forward — holdings, cash balance, MTM, gain/loss — not just append to a list. Implement this as a re-run of the position-calculation pipeline from the earliest affected date.
- Validate: can't back-date before the client's account inception date; can't sell more than held quantity as of that date (or explicitly allow short positions and flag it).
- Show a trade blotter/history view with an indicator for which trades were entered late/back-dated vs same-day.

### 4. Multi-Currency Cash Balances
- Track cash balance per currency per client (e.g. USD, GBP, EUR, INR — whatever set makes sense).
- Every trade debits/credits the correct currency cash bucket; dividends/interest should too if you're modeling accrued interest (see #5).
- Add an FX conversion layer: a `convertToBaseCurrency(amount, fromCcy, toCcy, rateDate)` helper (mock FX rates are fine, but structure it like a pluggable rate source) so the statement can show both **local currency** and **client base currency** totals.
- UI: a currency-balance panel per client showing each currency bucket + converted total, not just a single number.

### 5. Mark-to-Market (MTM) Calculations
- Implement `calculateMTM(position, closePrice)` = quantity × closePrice, and roll this up to portfolio level.
- Include **accrued interest** for interest-bearing instruments (bonds): accrued interest = face value × coupon rate × (days since last coupon / days in period). Add it as a separate line item in the statement, not folded silently into MTM.
- Price feed: build a mock "price feed" service/API route that returns closing prices per security per date, structured so it's a drop-in replacement point for a real feed later (see #8).
- Show MTM change day-over-day (today's MTM vs previous close) as its own metric.

### 6. Risk Measures (Delta, Beta, Sharpe Ratio)
Implement real formulas, not hardcoded numbers:
- **Beta**: covariance(portfolio returns, benchmark returns) / variance(benchmark returns), computed from a return series you generate from historical MTM values (mock a daily price history array per security if you don't have one).
- **Sharpe Ratio**: (mean portfolio return − risk-free rate) / standard deviation of portfolio returns, annualized (× √252 for daily data). Make the risk-free rate a configurable input.
- **Delta**: only meaningful for derivatives/options positions — if the portfolio has no options, either omit it gracefully or model a simple options position type with a Black-Scholes delta calc so the metric has real meaning. Don't fake a delta number for equities.
- Put these in a "Risk Metrics" panel with short inline explanations (tooltips) of what each number means for the client — this is a finance-literacy touch that will read well in a review.

### 7. Benchmark Comparison
- Let the user pick a benchmark index (e.g. NASDAQ, FTSE 100, S&P 500 — mock historical index values).
- Compute portfolio return vs benchmark return over selectable periods (1M, 3M, YTD, 1Y, custom range) — this needs an actual date-range picker driving the recalculation, not a static chart.
- Show as both a comparison chart (cumulative return lines) and a table (portfolio return, benchmark return, alpha = portfolio − benchmark).
- Use a charting lib already in the project if there is one (e.g. Recharts) — keep it consistent with existing UI.

### 8. External Data Integration Flowchart + Architecture Stub
- Add a documentation page/component (`/architecture` or similar) with a flowchart (Mermaid.js is fine in a Next.js app, or an SVG diagram) showing:
  `Bloomberg/external price feed → ingestion/normalization layer → internal static reference data (security master, client holdings) → merge/reconciliation → portfolio calc engine → statement generation`.
- Alongside the diagram, add a short written explanation of: how often the feed would refresh, how you'd handle a missing/stale price (fallback to last close, flag on statement), and how static internal data (security master, client account data) stays authoritative for identifiers while the external feed is only authoritative for prices.
- This should be a real page in the app, not just a comment in code — it's an evaluation criterion ("conceptual understanding of the logic"), so it needs to be visible and presentable.

---

## UI/UX Requirements (apply across all of the above)

- Replace any static/placeholder buttons or numbers currently in the app with functional versions wired to real state and handlers.
- Use a consistent design system already present in the project (check for Tailwind config, shadcn/ui, or similar) — don't introduce a second competing style.
- Every data table should support loading and empty states, not just the happy path.
- Add a client-switcher (dropdown) at the top level so all views (holdings, cash, risk, benchmark) react to the selected client — this makes the demo feel like a real multi-client desk tool.
- Use color and iconography meaningfully: gains/losses, stale prices, back-dated trades, and risk thresholds should all have a clear visual language, but keep it professional/finance-grade (muted palette, not garish).
- Add a top-level dashboard/summary view that surfaces: total portfolio value across clients, today's aggregate gain/loss, and any flagged issues (stale price, unsettled trade, negative cash balance) — this ties requirements 1–8 together into one coherent product rather than 8 disconnected screens.

## Constraints
- Keep calculations in well-named, testable pure functions (separate from UI components) so they can be unit tested and reused across the statement, dashboard, and risk panel.
- Mock data/services should be structured so swapping in a real Bloomberg feed or FX rate API later is a matter of implementing one interface, not rewriting the app.
- Comment the trickier finance formulas (Sharpe, beta, accrued interest, back-dated recompute) briefly so a non-finance reviewer can follow the logic.

## PROMPT END