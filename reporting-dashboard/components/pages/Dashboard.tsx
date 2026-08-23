import { Holding, money } from "@/lib/portfolio";
import { MetricCard } from "@/components/ui/MetricCard";
import { PerformanceChart } from "@/components/ui/PerformanceChart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type DashboardProps = { total: number; marketValue: number; cash: number; unrealized: number; holdings: Holding[]; onViewHoldings: () => void };

export function Dashboard({ total, marketValue, cash, unrealized, holdings, onViewHoldings }: DashboardProps) {
  const equityWeight = holdings.reduce((sum, holding) => sum + holding.currentValue, 0) / Math.max(total, 1);
  const bondWeight = (holdings.find((item) => item.security === "BOND1")?.currentValue ?? 0) / Math.max(total, 1);
  const sectorMix = [
    { name: "Technology", value: holdings.filter((h) => h.sector === "Technology").reduce((sum, h) => sum + h.currentValue, 0), color: "bg-blue-500" },
    { name: "Telecom", value: holdings.filter((h) => h.sector === "Telecom").reduce((sum, h) => sum + h.currentValue, 0), color: "bg-violet-500" },
    { name: "Government", value: holdings.filter((h) => h.sector === "Government").reduce((sum, h) => sum + h.currentValue, 0), color: "bg-amber-500" },
    { name: "Cash", value: cash, color: "bg-emerald-500" },
  ];
  const reportItems = [
    { label: "Client report pack", status: "Sent" },
    { label: "Benchmark commentary", status: "Prepared" },
    { label: "Risk review", status: "Reviewed" },
  ];
  const liquidity = [
    { label: "Available to trade", value: money(15000) },
    { label: "Cash reserve", value: money(22000) },
    { label: "2-week liquidity runway", value: "24.6 days" },
  ];
  const alerts = [
    { text: "FX hedge review required for GBP exposure", severity: "warning" as const },
    { text: "Bond coupon accrual updated for next cycle", severity: "success" as const },
    { text: "Performance vs. benchmark is tracking above target", severity: "neutral" as const },
  ];

  return (
    <div className="space-y-6">
      <div className="hero-row">
        <div>
          <h2>Portfolio reporting snapshot</h2>
          <p>Daily client reporting summary with performance, attribution, liquidity, and compliance signals.</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="success">Report cycle: on track</Badge>
          <Button variant="outline" size="sm">Export briefing</Button>
          <Button variant="default" size="sm" onClick={onViewHoldings}>View holdings</Button>
        </div>
      </div>

      <div className="filters">
        <label>Client<select defaultValue="Arjun Mehta"><option>Arjun Mehta</option><option>Priya Shah</option></select></label>
        <label>Portfolio<select defaultValue="Global Growth"><option>Global Growth</option><option>Income Strategy</option></select></label>
        <label>Base currency<select defaultValue="USD"><option>USD</option><option>INR</option></select></label>
        <button className="outline">As of Aug 19, 2026⌄</button>
      </div>

      <div className="metric-grid">
        <MetricCard label="Net portfolio value" value={money(total)} change="↑ 8.4%" />
        <MetricCard label="Invested assets" value={money(marketValue)} change="↑ 9.1%" />
        <MetricCard label="Unrealized P&L" value={money(unrealized)} change="↑ 12.7%" positive />
        <MetricCard label="Cash balance" value={money(cash)} sub="Across 5 currencies" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <p className="eyebrow">PORTFOLIO PERFORMANCE</p>
              <CardTitle>Growth of $100,000</CardTitle>
            </div>
            <select defaultValue="1Y" className="rounded-md border border-slate-200 bg-white px-2 py-1 text-sm">
              <option>1 Year</option>
            </select>
          </CardHeader>
          <CardContent className="space-y-4 pt-5">
            <div className="chart-key"><span><i className="dot blue"/>Portfolio <b>+14.2%</b></span><span><i className="dot gray"/>NASDAQ <b>+11.8%</b></span></div>
            <PerformanceChart />
            <div className="chart-axis"><span>Aug 25</span><span>Nov 25</span><span>Feb 26</span><span>May 26</span><span>Aug 26</span></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <p className="eyebrow">REPORT PACK</p>
            <CardTitle>Latest reporting signals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {reportItems.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                <span className="text-sm font-medium text-slate-700">{item.label}</span>
                <Badge variant="success">{item.status}</Badge>
              </div>
            ))}
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-3 py-4 text-sm text-slate-600">
              Last client briefing was sent to Arjun Mehta on 2026-08-19 at 17:30 ET.
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <p className="eyebrow">ASSET ALLOCATION</p>
                <CardTitle>Exposure by sector</CardTitle>
              </div>
              <Button variant="ghost" size="sm" onClick={onViewHoldings}>Details</Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {sectorMix.map((sector) => {
              const weight = total > 0 ? (sector.value / total) * 100 : 0;
              return (
                <div key={sector.name}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{sector.name}</span>
                    <span className="text-slate-500">{weight.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${sector.color}`} style={{ width: `${Math.min(weight, 100)}%` }} />
                  </div>
                </div>
              );
            })}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs uppercase tracking-[0.08em] text-slate-500">Equities</div>
                <div className="mt-2 text-lg font-semibold text-slate-900">{(equityWeight * 100).toFixed(1)}%</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs uppercase tracking-[0.08em] text-slate-500">Fixed income</div>
                <div className="mt-2 text-lg font-semibold text-slate-900">{(bondWeight * 100).toFixed(1)}%</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs uppercase tracking-[0.08em] text-slate-500">Cash</div>
                <div className="mt-2 text-lg font-semibold text-slate-900">{((cash / Math.max(total, 1)) * 100).toFixed(1)}%</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <p className="eyebrow">REPORTING NOTES</p>
            <CardTitle>Client attention items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.text} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <span className={`mt-1 h-2.5 w-2.5 rounded-full ${alert.severity === "warning" ? "bg-amber-500" : alert.severity === "success" ? "bg-emerald-500" : "bg-slate-400"}`} />
                <p className="text-sm text-slate-600">{alert.text}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <p className="eyebrow">LIQUIDITY</p>
                <CardTitle>Cash and liquidity overview</CardTitle>
              </div>
              <Badge variant="neutral">Updated 2 min ago</Badge>
            </div>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-3">
            {liquidity.map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-xs uppercase tracking-[0.08em] text-slate-500">{item.label}</div>
                <div className="mt-2 text-lg font-semibold text-slate-900">{item.value}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <p className="eyebrow">TOP HOLDINGS</p>
            <CardTitle>Largest positions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {holdings.slice(0, 4).map((holding) => (
              <div key={holding.security} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div>
                  <div className="font-medium text-slate-800">{holding.security}</div>
                  <div className="text-xs text-slate-500">{holding.sector}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-slate-900">{money(holding.currentValue)}</div>
                  <div className={holding.gainLoss >= 0 ? "text-emerald-600" : "text-red-600"}>{holding.gainLoss >= 0 ? "+" : "-"}{money(Math.abs(holding.gainLoss))}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
