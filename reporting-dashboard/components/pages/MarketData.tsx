import { fxRates, prices } from "@/lib/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MarketData() {
  return (
    <>
      <div className="hero-row">
        <div><h2>Market data & price feed</h2><p>Closing prices and FX rates are reconciled before the daily client statement is generated.</p></div>
        <Button variant="default">Refresh closing prices ↻</Button>
      </div>

      <section className="panel integration-flow">
        <p className="eyebrow">DAILY VALUATION FLOW</p>
        <h3>External market data integrated with internal portfolio records</h3>
        <div className="flow">
          <article><span>1</span><strong>Bloomberg / Exchange</strong><small>Closing prices, FX rates, index levels</small></article>
          <i>→</i>
          <article><span>2</span><strong>Validation & mapping</strong><small>Quality checks, symbol and currency mapping</small></article>
          <i>→</i>
          <article><span>3</span><strong>Portfolio engine</strong><small>Trades, cash, cost basis and accrued interest</small></article>
          <i>→</i>
          <article><span>4</span><strong>Daily statement</strong><small>MTM valuation, P&L and benchmark comparison</small></article>
        </div>
      </section>

      <section className="panel daily-delivery">
        <div>
          <p className="eyebrow">CLIENT DELIVERY</p>
          <h3>Daily portfolio statements</h3>
          <p>Statements are queued after market-close validation and sent to the client at 17:30 ET.</p>
        </div>
        <div><span className="feed-status">● Scheduled</span><button className="outline">Preview today&apos;s report</button></div>
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <p className="eyebrow">PRICE QUALITY</p>
            <CardTitle>Validation status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between"><span className="text-sm text-slate-600">U.S. equity prices</span><Badge variant="success">Validated</Badge></div>
            <div className="flex items-center justify-between"><span className="text-sm text-slate-600">FX cross-rates</span><Badge variant="success">Validated</Badge></div>
            <div className="flex items-center justify-between"><span className="text-sm text-slate-600">Bond valuations</span><Badge variant="neutral">Watchlist</Badge></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <p className="eyebrow">REPORTING WINDOW</p>
            <CardTitle>Delivery schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-600">
            <div>Close: 16:00 ET</div>
            <div>Reconciliation: 16:20 ET</div>
            <div>Statement generation: 17:15 ET</div>
            <div>Client email: 17:30 ET</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <p className="eyebrow">DATA SOURCES</p>
            <CardTitle>Data integrity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-600">
            <div>Bloomberg/Exchange feed</div>
            <div>Internal security master</div>
            <div>Client cash ledger</div>
            <div>Benchmark index snapshot</div>
          </CardContent>
        </Card>
      </div>

      <div className="market-grid">
        <section className="panel">
          <div className="panel-head"><div><p className="eyebrow">LATEST CLOSING PRICES</p><h3>Exchange snapshot</h3></div><span className="feed-status">● Connected</span></div>
          <table>
            <thead><tr><th>Security</th><th>Price</th><th>Source</th><th>As of</th></tr></thead>
            <tbody>{Object.entries(prices).map(([ticker, price]) => <tr key={ticker}><td><strong>{ticker}</strong></td><td>${price.toFixed(2)}</td><td>NYSE / NASDAQ</td><td>Aug 19, 2026 16:00</td></tr>)}</tbody>
          </table>
        </section>

        <section className="panel">
          <div className="panel-head"><div><p className="eyebrow">FX CONVERSION RATES</p><h3>Base currency overlay</h3></div></div>
          <table>
            <thead><tr><th>Pair</th><th>Rate</th></tr></thead>
            <tbody>{Object.entries(fxRates).map(([currency, rate]) => <tr key={currency}><td>{currency}</td><td>{rate.toFixed(4)}</td></tr>)}</tbody>
          </table>
        </section>
      </div>
    </>
  );
}
