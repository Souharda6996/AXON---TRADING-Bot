"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AXCanvas, { AXState } from "@/components/ax/AXCanvas";
import AXSpeechPanel from "@/components/ax/AXSpeechPanel";
import {
  LayoutDashboard, Bot, TrendingUp, Bell, BarChart3,
  FlaskConical, Settings, ChevronRight, X, Menu,
  Search, HelpCircle, LogOut, Crown, Zap
} from "lucide-react";
import { MOCK_ALERTS, MOCK_BOTS } from "@/lib/mock-data";

const NAV_ITEMS = [
  { href: "/dashboard", icon: <LayoutDashboard size={16} />, label: "Dashboard" },
  { href: "/bots", icon: <Bot size={16} />, label: "My Bots" },
  { href: "/markets", icon: <TrendingUp size={16} />, label: "Markets" },
  { href: "/alerts", icon: <Bell size={16} />, label: "Alerts", badge: MOCK_ALERTS.filter(a => !a.read).length },
  { href: "/analytics", icon: <BarChart3 size={16} />, label: "Analytics" },
  { href: "/backtesting", icon: <FlaskConical size={16} />, label: "Backtesting" },
];

const AX_MESSAGES = [
  { text: "ETH bot is up +12.4% this month. MACD is looking strong — momentum building.", state: "talking" as AXState, durationMs: 5000 },
  { text: "FOMC tomorrow. I've paused BTC Grid automatically. All safe.", state: "alert" as AXState, durationMs: 4000 },
  { text: "Market is in TRENDING BULLISH regime. Your momentum bots are perfectly positioned.", state: "success" as AXState },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [axPanelOpen, setAxPanelOpen] = useState(true);
  const [axState] = useState<AXState>("idle");

  const currentPage = NAV_ITEMS.find(n => pathname.startsWith(n.href))?.label || "Dashboard";
  const unreadCount = MOCK_ALERTS.filter(a => !a.read).length;

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: "var(--bg-deep)" }}>
      {/* Sidebar */}
      <aside style={{
        width: sidebarOpen ? 240 : 0,
        minWidth: sidebarOpen ? 240 : 0,
        background: "var(--bg-surface)",
        borderRight: "1px solid var(--border-subtle)",
        display: "flex", flexDirection: "column",
        overflow: "hidden",
        transition: "width 0.3s var(--ease-out), min-width 0.3s var(--ease-out)",
        flexShrink: 0,
      }}>
        {/* Logo */}
        <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid var(--border-subtle)" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{ fontSize: 20, fontWeight: 800, fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
              AX<span style={{ background: "linear-gradient(135deg, #00C9A7, #6C63FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>ON</span>
            </div>
          </Link>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: "12px 12px", overflowY: "auto", display: "flex", flexDirection: "column", gap: 2 }}>
          {NAV_ITEMS.map(item => {
            const active = pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} style={{ textDecoration: "none" }}>
                <div className={`nav-item ${active ? "nav-item--active" : ""}`}>
                  {item.icon}
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge ? (
                    <div style={{
                      background: "var(--crimson-700)", color: "#fff",
                      fontSize: 10, fontWeight: 700, borderRadius: 99,
                      padding: "2px 6px", minWidth: 18, textAlign: "center",
                    }}>{item.badge}</div>
                  ) : null}
                </div>
              </Link>
            );
          })}

          <div className="divider" style={{ margin: "8px 0" }} />

          <Link href="/settings" style={{ textDecoration: "none" }}>
            <div className={`nav-item ${pathname.startsWith("/settings") ? "nav-item--active" : ""}`}>
              <Settings size={16} />
              <span>Settings</span>
            </div>
          </Link>
        </nav>

        {/* AX nav icon */}
        <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border-subtle)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <AXCanvas state={axState} size={32} />
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-primary)" }}>AX is active</div>
              <div style={{ fontSize: 10, color: "var(--teal-700)" }}>Watching markets</div>
            </div>
          </div>

          {/* Plan badge */}
          <div style={{
            background: "rgba(108,99,255,0.1)", border: "1px solid rgba(108,99,255,0.2)",
            borderRadius: 8, padding: "8px 12px", marginBottom: 12,
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Crown size={13} style={{ color: "var(--violet-700)" }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--violet-700)" }}>PRO Plan</span>
            </div>
            <button className="btn btn--primary btn--sm" style={{ padding: "3px 10px", fontSize: 11 }}>Upgrade</button>
          </div>

          {/* User */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: "linear-gradient(135deg, var(--teal-700), var(--violet-700))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 700, color: "#fff", flexShrink: 0,
            }}>R</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)", truncate: "true" }}>Rahul Sharma</div>
              <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>rahul@example.com</div>
            </div>
            <LogOut size={14} style={{ color: "var(--text-tertiary)", cursor: "pointer", flexShrink: 0 }} />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <header style={{
          height: 60, display: "flex", alignItems: "center",
          padding: "0 24px", gap: 16,
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--bg-surface)", flexShrink: 0,
        }}>
          <button
            className="btn btn--ghost btn--icon"
            onClick={() => setSidebarOpen(o => !o)}
            style={{ padding: 8 }}
          >
            <Menu size={16} />
          </button>

          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)" }}>{currentPage}</div>
          </div>

          {/* Search */}
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "rgba(255,255,255,0.04)", border: "1px solid var(--border-subtle)",
            borderRadius: 8, padding: "6px 12px", cursor: "pointer",
            width: 200,
          }}>
            <Search size={13} style={{ color: "var(--text-tertiary)" }} />
            <span style={{ fontSize: 13, color: "var(--text-tertiary)" }}>Search... ⌘K</span>
          </div>

          {/* Alerts bell */}
          <Link href="/alerts" style={{ position: "relative", textDecoration: "none" }}>
            <button className="btn btn--ghost btn--icon">
              <Bell size={16} />
            </button>
            {unreadCount > 0 && (
              <div style={{
                position: "absolute", top: 4, right: 4,
                width: 16, height: 16, borderRadius: "50%",
                background: "var(--crimson-700)", fontSize: 9, fontWeight: 700,
                color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
                animation: "pulse-crimson 1.5s infinite",
              }}>{unreadCount}</div>
            )}
          </Link>

          <button className="btn btn--ghost btn--icon"><HelpCircle size={16} /></button>

          {/* Avatar */}
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: "linear-gradient(135deg, var(--teal-700), var(--violet-700))",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 700, color: "#fff", cursor: "pointer",
            border: "2px solid var(--border-default)",
          }}>R</div>

          {/* AX Panel toggle */}
          <button
            className="btn btn--ghost btn--icon"
            onClick={() => setAxPanelOpen(o => !o)}
            title="Toggle AX Panel"
          >
            <Zap size={16} style={{ color: axPanelOpen ? "var(--teal-700)" : "var(--text-tertiary)" }} />
          </button>
        </header>

        {/* Page content + AX panel */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* Page */}
          <main style={{ flex: 1, overflowY: "auto", padding: "28px" }}>
            {children}
          </main>

          {/* AX Panel */}
          <aside style={{
            width: axPanelOpen ? 280 : 0,
            minWidth: axPanelOpen ? 280 : 0,
            background: "var(--bg-surface)",
            borderLeft: "1px solid var(--border-subtle)",
            overflow: "hidden",
            transition: "width 0.3s var(--ease-out), min-width 0.3s var(--ease-out)",
            flexShrink: 0,
            display: "flex", flexDirection: "column",
          }}>
            <div style={{ padding: "20px", overflowY: "auto", flex: 1 }}>
              {/* AX */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 20 }}>
                <AXCanvas state={axState} size={80} />
                <div style={{ fontSize: 11, color: "var(--teal-700)", marginTop: 8, fontWeight: 600 }}>AX IS WATCHING</div>
              </div>

              {/* Speech */}
              <AXSpeechPanel messages={AX_MESSAGES} showInput onAsk={(q) => console.log("Ask AX:", q)} />

              {/* Recent signals */}
              <div style={{ marginTop: 24 }}>
                <div className="label-sm" style={{ color: "var(--text-tertiary)", marginBottom: 12 }}>Recent Signals</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {MOCK_BOTS.slice(0, 4).map(bot => (
                    <Link key={bot.id} href={`/bots/${bot.id}`} style={{ textDecoration: "none" }}>
                      <div style={{
                        display: "flex", justifyContent: "space-between", alignItems: "center",
                        padding: "8px 12px", borderRadius: 8,
                        background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-subtle)",
                        cursor: "pointer", transition: "background 0.15s",
                      }}
                        onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
                        onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}>
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text-primary)" }}>{bot.pair}</div>
                          <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{bot.strategy}</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{
                            fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 600,
                            color: bot.pnlPercent >= 0 ? "var(--teal-700)" : "var(--crimson-700)",
                          }}>
                            {bot.pnlPercent >= 0 ? "+" : ""}{bot.pnlPercent.toFixed(1)}%
                          </div>
                          <div style={{ fontSize: 10, color: "var(--text-tertiary)" }}>
                            {bot.status === "active" ? "🟢" : bot.status === "shield" ? "🟣" : bot.status === "paused" ? "🟡" : "🔴"} {bot.status}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
