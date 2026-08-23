import { FormEvent } from "react";
type Props = { clientId: string; onSubmit: (event: FormEvent<HTMLFormElement>) => void };

export function TradeEntry({ clientId, onSubmit }: Props) {
  return (
    <>
      <div className="hero-row"><div><h2>Trade entry</h2><p>Book a historical transaction. Positions and P&L will recalculate automatically.</p></div></div>
      <form className="trade-form panel" onSubmit={onSubmit}>
        <div className="form-title"><p className="eyebrow">NEW TRANSACTION</p><h2>Record a trade</h2></div>
        <div className="form-grid">
          <label>Client<select value={clientId} disabled><option value={clientId}>Current client</option></select></label>
          <label>Transaction type<select name="type"><option value="BUY">BUY</option><option value="SELL">SELL</option></select></label>
          <label>Security<select name="security"><option>AAPL</option><option>MSFT</option><option>NVDA</option><option>VOD</option><option>BOND1</option></select></label>
          <label>Quantity<input required name="quantity" type="number" min="1" defaultValue="100" /></label>
          <label>Price<input required name="price" type="number" min="0.01" step="0.01" defaultValue="180" /></label>
          <label>Trade date<input required name="date" type="date" defaultValue="2026-03-15" /></label>
          <label>Settlement date<input name="settlementDate" type="date" defaultValue="2026-03-17" /></label>
          <label>Currency<select name="currency"><option>USD</option><option>EUR</option><option>GBP</option><option>INR</option><option>CHF</option></select></label>
        </div>
        <div className="trade-note">Entries are processed in trade-date order. A backdated trade recalculates positions and P&L from the earliest affected date forward.</div>
        <button className="primary" type="submit">Book & recalculate portfolio →</button>
      </form>
    </>
  );
}
