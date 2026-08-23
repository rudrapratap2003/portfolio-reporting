import { ReactNode } from "react";

export const tabs = ["Dashboard", "Portfolio Statement", "Holdings", "Trade Entry", "Risk & Analytics", "Performance", "Market Data", "Architecture"] as const;
export type Tab = (typeof tabs)[number];
const icons: Record<Tab, string> = { Dashboard: "⌘", "Portfolio Statement": "▤", Holdings: "◫", "Trade Entry": "↔", "Risk & Analytics": "◌", Performance: "⌁", "Market Data": "◉", Architecture: "◈" };

type AppShellProps = {
  tab: Tab;
  onTabChange: (tab: Tab) => void;
  notice: string;
  onDismissNotice: () => void;
  clientId: string;
  onClientChange: (id: string) => void;
  clients: Array<{ id: string; name: string }>;
  children: ReactNode;
};

export function AppShell({ tab, onTabChange, notice, onDismissNotice, clientId, onClientChange, clients, children }: AppShellProps) {
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">◈</span><span>ORION<span>WEALTH</span></span></div>
        <div className="workspace"><span>WORKSPACE</span><strong>Private Wealth Desk</strong></div>
        <nav>
          {tabs.map((item) => (
            <button key={item} className={tab === item ? "nav-item active" : "nav-item"} onClick={() => onTabChange(item)}>
              <span>{icons[item]}</span>{item}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><span>⚙</span>Settings</button>
          <div className="user">
            <div className="avatar">AM</div>
            <div><strong>Alex Morgan</strong><small>Portfolio Manager</small></div>
            <span>⌄</span>
          </div>
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">PRIVATE WEALTH MANAGEMENT</p>
            <h1>{tab}</h1>
          </div>
          <div className="top-actions">
            <label className="client-switcher">
              Client
              <select value={clientId} onChange={(event) => onClientChange(event.target.value)}>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>{client.name}</option>
                ))}
              </select>
            </label>
            <button className="icon-button" aria-label="Notifications">♧</button>
            <button className="help" aria-label="Help">?</button>
          </div>
        </header>

        <div className="notice"><span>●</span>{notice}<button onClick={onDismissNotice} aria-label="Dismiss notification">×</button></div>
        {children}
      </section>
    </main>
  );
}
