import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const API = 'http://localhost:8000';
const formatINR = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

function App() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ portfolio_id: 'PF-001', security_id: 'AAPL', type: 'BUY', trade_date: '2026-08-19', quantity: '1', price: '220.50', currency: 'USD' });

  const load = async () => {
    try {
      const response = await fetch(`${API}/api/portfolios/PF-001/summary`);
      if (!response.ok) throw new Error('Could not load the portfolio. Is the API running?');
      setSummary(await response.json());
      setError('');
    } catch (err) { setError(err.message); }
  };
  useEffect(() => { load(); }, []);
  const submit = async (event) => {
    event.preventDefault();
    const response = await fetch(`${API}/api/trades`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, quantity: Number(form.quantity), price: Number(form.price) }) });
    if (!response.ok) { const data = await response.json(); setError(data.detail || 'Trade could not be saved'); return; }
    await load();
  };
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  if (!summary) return <main><h1>Portfolio Reporting</h1><p>{error || 'Loading portfolio…'}</p></main>;
  return <main>
    <header><div><p className="eyebrow">WEALTH MANAGEMENT</p><h1>Portfolio Reporting</h1><p>PF-001 · Reporting currency: INR</p></div><button onClick={load}>Refresh data</button></header>
    {error && <p className="error">{error}</p>}
    <section className="cards"><Metric label="Portfolio value" value={formatINR.format(summary.total_value_inr)} /><Metric label="Unrealised P&L" value={formatINR.format(summary.unrealised_pnl_inr)} positive={summary.unrealised_pnl_inr >= 0} /><Metric label="Estimated daily P&L" value={formatINR.format(summary.daily_pnl_inr)} positive /></section>
    <section className="panel"><h2>Holdings</h2><table><thead><tr><th>Security</th><th>Asset class</th><th>Quantity</th><th>Close price</th><th>Market value (INR)</th><th>Unrealised P&L</th></tr></thead><tbody>{summary.holdings.map((holding) => <tr key={holding.security_id}><td><strong>{holding.security_id}</strong><br/><span>{holding.name}</span></td><td>{holding.asset_class}</td><td>{holding.quantity}</td><td>{holding.currency} {holding.close_price}</td><td>{formatINR.format(holding.market_value_inr)}</td><td className={holding.unrealised_pnl_inr >= 0 ? 'positive' : 'negative'}>{formatINR.format(holding.unrealised_pnl_inr)}</td></tr>)}</tbody></table></section>
    <section className="panel"><h2>Enter trade</h2><p className="hint">Historic trade dates are accepted and trigger a revised portfolio calculation.</p><form onSubmit={submit}>{[['security_id','Security (AAPL / MSFT / INFY)'],['trade_date','Trade date'],['quantity','Quantity'],['price','Price'],['currency','Currency']].map(([name,label]) => <label key={name}>{label}<input name={name} value={form[name]} type={name === 'trade_date' ? 'date' : name === 'quantity' || name === 'price' ? 'number' : 'text'} step="any" onChange={update} required /></label>)}<label>Type<select name="type" value={form.type} onChange={update}><option>BUY</option><option>SELL</option></select></label><button type="submit">Save approved trade</button></form></section>
  </main>;
}
function Metric({ label, value, positive }) { return <article><p>{label}</p><strong className={positive === undefined ? '' : positive ? 'positive' : 'negative'}>{value}</strong></article>; }
createRoot(document.getElementById('root')).render(<App />);
