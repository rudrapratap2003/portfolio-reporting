type MetricCardProps = { label: string; value: string; change?: string; sub?: string; positive?: boolean };

export function MetricCard({ label, value, change, sub, positive }: MetricCardProps) {
  return <article className="metric"><p>{label}</p><h2>{value}</h2>{change && <span className={positive ? "positive" : "change"}>{change} <small>vs. last month</small></span>}{sub && <span className="muted">{sub}</span>}</article>;
}
