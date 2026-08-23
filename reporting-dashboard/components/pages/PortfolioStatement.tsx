import { MetricCard } from "@/components/ui/MetricCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClientStatement, money } from "@/lib/portfolio";

type Props = {
  client: string;
  clientId: string;
  onClientChange: (value: string) => void;
  date: string;
  onDateChange: (value: string) => void;
  statement: ClientStatement;
};

export function PortfolioStatement({ client, clientId, onClientChange, date, onDateChange, statement }: Props) {
  const exportStatement = () => {
    const content = `Portfolio Statement\nClient: ${client}\nAs of: ${date}\nTotal Value: ${money(statement.totalValue)}\nInvested Value: ${money(statement.investedValue)}\nUnrealized P&L: ${money(statement.unrealizedPnL)}\nAccrued Interest: ${money(statement.accruedInterest)}`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `portfolio-statement-${clientId}.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="hero-row">
        <div><h2>Portfolio statement</h2><p>Generate a consolidated valuation for your client.</p></div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">Email report</Button>
          <Button variant="default" size="sm" onClick={exportStatement}>Download PDF <span>↓</span></Button>
        </div>
      </div>

      <div className="statement-filters">
        <label>Client<select value={clientId} onChange={(event) => onClientChange(event.target.value)}>
          <option value="arjun">Arjun Mehta</option>
          <option value="priya">Priya Shah</option>
        </select></label>
        <label>Portfolio<select defaultValue="Global Growth"><option>Global Growth</option></select></label>
        <label>Statement date<input type="date" value={date} onChange={(event) => onDateChange(event.target.value)} /></label>
        <button className="primary">Generate statement</button>
      </div>

      <section className="statement panel">
        <div className="statement-brand">ORION<span>WEALTH</span><small>PRIVATE WEALTH MANAGEMENT</small></div>
        <div className="statement-title">
          <div>
            <p>PORTFOLIO STATEMENT</p>
            <h2>{client}</h2>
            <span>Global Growth Portfolio • As of {new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
          </div>
          <div className="text-right">
            <Badge variant="success">Verified</Badge>
            <strong className="mt-2 block">{money(statement.totalValue)}</strong>
          </div>
        </div>
        <div className="statement-numbers">
          <MetricCard label="Total invested value" value={money(statement.investedValue)} />
          <MetricCard label="Unrealized P&L" value={money(statement.unrealizedPnL)} change={statement.unrealizedPnL >= 0 ? "+12.7%" : "-12.7%"} positive={statement.unrealizedPnL >= 0} />
          <MetricCard label="Realized P&L" value={money(statement.realizedPnL)} change={statement.realizedPnL >= 0 ? "+8.9%" : "-8.9%"} positive={statement.realizedPnL >= 0} />
          <MetricCard label="Cash balance" value={money(Object.values(statement.cashBalances).reduce((sum, amount) => sum + amount, 0))} />
        </div>
        <div className="statement-footer">
          <span>Accrued interest <b>{money(statement.accruedInterest)}</b></span>
          <span>FX base currency <b>USD</b></span>
          <span>Net portfolio value <b>{money(statement.totalValue)}</b></span>
        </div>
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <p className="eyebrow">REPORT DELIVERY</p>
            <CardTitle>Reporting summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs text-slate-500 uppercase tracking-[0.08em]">Income YTD</div>
                <div className="mt-2 text-lg font-semibold text-slate-900">{money(21950)}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs text-slate-500 uppercase tracking-[0.08em]">Liquidity</div>
                <div className="mt-2 text-lg font-semibold text-slate-900">{money(15000)}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs text-slate-500 uppercase tracking-[0.08em]">Risk budget</div>
                <div className="mt-2 text-lg font-semibold text-slate-900">62%</div>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              This statement reflects the current value of client holdings, cash allocations, project income, and benchmark-adjusted return data for the selected reporting date.
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <p className="eyebrow">REPORTING FLAGS</p>
            <CardTitle>Notes for client</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-600">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">FX exposure in GBP remains appropriate under current threshold limits.</div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">Bond accrual and coupon cash flow were reconciled successfully.</div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">No compliance exceptions were identified for this review cycle.</div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
