import { MetricCard } from "@/components/ui/MetricCard";
import { Holding, RiskMetrics } from "@/lib/portfolio";

type Props = { holdingSet: Holding[]; risk: RiskMetrics; total: number; benchmark: { portfolioReturn: number; benchmarkReturn: number; alpha: number; timeframe: string } };

export function RiskAnalytics({ holdingSet, risk, total, benchmark }: Props) {
  const largestHolding = holdingSet.reduce((largest, holding) => holding.currentValue > largest.currentValue ? holding : largest, holdingSet[0]);
  const largestWeight = largestHolding && total > 0 ? (largestHolding.currentValue / total) * 100 : 0;

  return (
    <>
      <div className="hero-row">
        <div><h2>Risk & analytics</h2><p>Portfolio sensitivity and risk-adjusted performance.</p></div>
        <button className="outline">Methodology ↗</button>
      </div>

      <div className="risk-grid">
        <MetricCard label="Portfolio beta" value={risk.beta.toFixed(2)} sub="vs. NASDAQ Composite" />
        <MetricCard label="Sharpe ratio" value={risk.sharpe.toFixed(2)} sub={`Risk-free rate: ${(risk.riskFreeRate * 100).toFixed(2)}%`} />
        <MetricCard label="Delta exposure" value={risk.delta == null ? "n/a" : risk.delta.toFixed(2)} sub={risk.delta == null ? "No options positions" : "Options delta"} />
      </div>

      <section className="panel methodology">
        <p className="eyebrow">CALCULATION NOTES</p>
        <div>
          <article><h3>Delta</h3><p>Measures options sensitivity to the underlying asset. If the portfolio has no options, we omit the metric gracefully.</p></article>
          <article><h3>Beta</h3><p>Beta is covariance between portfolio and benchmark returns, divided by benchmark variance. This tells us how much the portfolio moves with the market.</p></article>
          <article><h3>Sharpe ratio</h3><p>Sharpe is annualized excess return over the risk-free rate, divided by portfolio volatility. A higher value means better risk-adjusted performance.</p></article>
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <div><p className="eyebrow">BENCHMARK IMPACT</p><h3>Performance summary</h3></div>
        </div>
        <div className="comparison-stats">
          <span>Portfolio return <b>{(benchmark.portfolioReturn * 100).toFixed(1)}%</b></span>
          <span>Benchmark return <b>{(benchmark.benchmarkReturn * 100).toFixed(1)}%</b></span>
          <span>Alpha <b>{(benchmark.alpha * 100).toFixed(1)}%</b></span>
          <span>Largest position <b>{largestHolding?.security ?? "n/a"} ({largestWeight.toFixed(1)}%)</b></span>
        </div>
      </section>
    </>
  );
}
