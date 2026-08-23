export function Architecture() {
  return (
    <section className="panel architecture-panel">
      <div className="hero-row">
        <div>
          <h2>Portfolio data architecture</h2>
          <p>External pricing and static reference data converge into a single statement-generation pipeline.</p>
        </div>
      </div>

      <div className="architecture-flow">
        <div className="flow-card">
          <span>1</span>
          <strong>Bloomberg / External Price Feed</strong>
          <small>Closing prices, FX, and benchmark index data are refreshed daily after market close.</small>
        </div>
        <div className="flow-arrow">→</div>
        <div className="flow-card">
          <span>2</span>
          <strong>Ingestion & Normalization</strong>
          <small>Symbol mapping, stale-price detection, and FX conversion logic are applied before valuation.</small>
        </div>
        <div className="flow-arrow">→</div>
        <div className="flow-card">
          <span>3</span>
          <strong>Static Reference Data</strong>
          <small>Security master, client holdings, and account inception dates remain authoritative for identifiers and trade history.</small>
        </div>
        <div className="flow-arrow">→</div>
        <div className="flow-card">
          <span>4</span>
          <strong>Merge & Reconciliation</strong>
          <small>Trade ledger, cash balances, and price snapshots are merged by client and as-of date.</small>
        </div>
        <div className="flow-arrow">→</div>
        <div className="flow-card">
          <span>5</span>
          <strong>Portfolio Calculation Engine</strong>
          <small>MTM, accrued interest, cost basis, risk metrics, and benchmark attribution are recalculated.</small>
        </div>
        <div className="flow-arrow">→</div>
        <div className="flow-card">
          <span>6</span>
          <strong>Statement Generation</strong>
          <small>Final client statement is produced with flagged exceptions for stale or back-dated data.</small>
        </div>
      </div>

      <div className="architecture-grid">
        <div className="panel muted-panel">
          <p className="eyebrow">FEED REFRESH</p>
          <h3>Market data cadence</h3>
          <p>In production this would refresh on a cron schedule such as Vercel Cron or node-cron after each market close, then reconcile against the internal trade ledger before statement generation.</p>
        </div>
        <div className="panel muted-panel">
          <p className="eyebrow">MISSING OR STALE PRICE</p>
          <h3>Fallback policy</h3>
          <p>If a price is missing or stale, the engine falls back to the last validated close and tags the holding or statement with a stale-price flag so the client can review.</p>
        </div>
        <div className="panel muted-panel">
          <p className="eyebrow">AUTHORITATIVE DATA</p>
          <h3>Source-of-truth split</h3>
          <p>Static tables such as the security master and client account records remain authoritative for identifiers, while external feeds remain authoritative only for market prices and FX quotes.</p>
        </div>
      </div>
    </section>
  );
}
