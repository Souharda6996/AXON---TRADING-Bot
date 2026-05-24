"use client";

import { useState, useEffect, Fragment } from "react";
import Link from "next/link";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import AXCanvas, { AXState } from "@/components/ax/AXCanvas";
import { MOCK_PORTFOLIO, MOCK_BOTS, MOCK_TRADES, MOCK_ALERTS, MOCK_MACRO_EVENTS, MOCK_REGIME } from "@/lib/mock-data";
import { formatINR, formatPercent, timeAgo, countdown } from "@/lib/utils";
import { Bot, Plus, Shield, TrendingUp, Activity, Bell, ChevronDown, ChevronRight, ExternalLink } from "lucide-react";

// ── Portfolio Summary Card ────────────────────────────────────
function PortfolioCard() {
  const [displayValue, setDisplayValue] = useState(0);
  const target = MOCK_PORTFOLIO.totalINR;

  useEffect(() => {
    const duration = 1200;
    const start = Date.now();
    const animate = () => {
      const p = Math.min((Date.now() - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setDisplayValue(Math.floor(target * ease));
      if (p < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, []);

  return (
    <div className="card" style={{ padding: "28px 32px", marginBottom: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 32, alignItems: "center" }}>
        {/* Portfolio value */}
        <div>
          <div className="label-sm" style={{ color: "var(--text-tertiary)", marginBottom: 12 }}>Total Portfolio</div>
          <div className="num-xl" style={{ color: "var(--text-primary)", marginBottom: 6 }}>{formatINR(displayValue)}</div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span className="num-md" style={{ color: "var(--teal-700)" }}>
              +{formatINR(MOCK_PORTFOLIO.dailyPnlINR)} today
            </span>
            <span style={{
              padding: "2px 8px", borderRadius: 6, background: "rgba(0,201,167,0.12)",
              color: "var(--teal-700)", fontSize: 12, fontFamily: "var(--font-mono)", fontWeight: 600,
            }}>+{MOCK_PORTFOLIO.dailyPnlPercent.toFixed(2)}%</span>
          </div>
        </div>

        {/* Sparkline */}
        <div style={{ height: 70 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_PORTFOLIO.sparkline7d}>
              <defs>
                <linearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00C9A7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00C9A7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="value" stroke="#00C9A7" strokeWidth={2} fill="url(#portfolioGrad)" dot={false} />
              <Tooltip
                contentStyle={{ background: "var(--bg-raised)", border: "1px solid var(--border-default)", borderRadius: 8, fontSize: 12 }}
                formatter={(v: number) => [formatINR(v), "Portfolio"]}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 32 }}>
          {[
            { label: "Active Bots", value: `${MOCK_PORTFOLIO.activeBots}/${MOCK_PORTFOLIO.totalBots}`, color: "var(--teal-700)" },
            { label: "Overall Health", value: `${MOCK_PORTFOLIO.overallHealth}/100`, color: MOCK_PORTFOLIO.overallHealth > 70 ? "var(--teal-700)" : MOCK_PORTFOLIO.overallHealth > 40 ? "var(--amber-700)" : "var(--crimson-700)" },
            { label: "Total P&L", value: formatPercent(MOCK_PORTFOLIO.totalPnlPercent), color: "var(--teal-700)" },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 20, fontWeight: 700, color: stat.color, marginBottom: 4 }}>{stat.value}</div>
              <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Bot Card ─────────────────────────────────────────────────
function BotCard({ bot }: { bot: typeof MOCK_BOTS[0] }) {
  const statusClass = bot.status === "active" ? "bot-card--active" : bot.status === "paused" ? "bot-card--paused" : bot.status === "shield" ? "bot-card--shield" : bot.status === "error" ? "bot-card--error" : "";
  const statusDotClass = bot.status === "active" ? "status-dot--active" : bot.status === "paused" ? "status-dot--paused" : bot.status === "shield" ? "status-dot--shield" : bot.status === "error" ? "status-dot--error" : "status-dot--offline";
  const pnlColor = bot.pnlPercent >= 0 ? "var(--teal-700)" : "var(--crimson-700)";

  return (
    <Link href={`/bots/${bot.id}`} style={{ textDecoration: "none" }}>
      <div className={`card ${statusClass}`} style={{ padding: "20px 24px", cursor: "pointer", transition: "transform 0.2s var(--ease-spring), box-shadow 0.2s" }}
        onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div className={`status-dot ${statusDotClass}`} />
            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              {bot.status === "shield" ? "🛡️ SHIELDED" : bot.status.toUpperCase()}
            </span>
          </div>
          <span className="badge badge--subtle">{bot.strategy}</span>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>{bot.name}</div>
          <div style={{ fontSize: 13, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{bot.pair} · {bot.exchange}</div>
        </div>

        {/* P&L + Sparkline */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 22, fontWeight: 700, color: pnlColor }}>
              {bot.pnlPercent >= 0 ? "+" : ""}{formatINR(bot.pnlINR)}
            </div>
            <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: pnlColor, fontWeight: 600 }}>
              {bot.pnlPercent >= 0 ? "+" : ""}{bot.pnlPercent.toFixed(1)}%
            </div>
          </div>
          <div style={{ height: 40, width: 100 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={bot.sparkline}>
                <defs>
                  <linearGradient id={`grad-${bot.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={bot.pnlPercent >= 0 ? "#00C9A7" : "#FF4757"} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={bot.pnlPercent >= 0 ? "#00C9A7" : "#FF4757"} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="value" stroke={bot.pnlPercent >= 0 ? "#00C9A7" : "#FF4757"} strokeWidth={1.5} fill={`url(#grad-${bot.id})`} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Health bar */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>Health</span>
            <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", fontWeight: 600, color: bot.health > 70 ? "var(--teal-700)" : bot.health > 40 ? "var(--amber-700)" : "var(--crimson-700)" }}>{bot.health}/100</span>
          </div>
          <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 99, overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 99,
              background: bot.health > 70 ? "var(--teal-700)" : bot.health > 40 ? "var(--amber-700)" : "var(--crimson-700)",
              width: `${bot.health}%`, transition: "width 1s var(--ease-out)",
            }} />
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text-tertiary)", borderTop: "1px solid var(--border-subtle)", paddingTop: 10, marginBottom: 10 }}>
          <span>Win: <strong style={{ color: "var(--text-secondary)" }}>{bot.winRate}%</strong></span>
          <span>Alloc: <strong style={{ color: "var(--text-secondary)" }}>{bot.allocation}%</strong></span>
          <span>Trades: <strong style={{ color: "var(--text-secondary)" }}>{bot.trades}</strong></span>
          <span>Last: <strong style={{ color: "var(--text-secondary)" }}>{timeAgo(bot.lastActivity)}</strong></span>
        </div>

        {/* AX Comment */}
        <div style={{ fontSize: 12, color: "var(--text-secondary)", background: "rgba(0,201,167,0.05)", border: "1px solid rgba(0,201,167,0.12)", borderRadius: 8, padding: "8px 10px", lineHeight: 1.5 }}>
          <span style={{ color: "var(--teal-700)", fontWeight: 600, marginRight: 4 }}>AX:</span>"{bot.axComment}"
        </div>
      </div>
    </Link>
  );
}

// ── Recent Trades ─────────────────────────────────────────────
function RecentTradesTable() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="card" style={{ overflow: "hidden" }}>
      <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div className="heading-md" style={{ color: "var(--text-primary)" }}>Recent Trades</div>
        <Link href="/analytics" style={{ fontSize: 12, color: "var(--teal-700)", textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>View all <ExternalLink size={11} /></Link>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Pair</th><th>Type</th><th>Amount</th><th>Price</th><th>P&L</th><th>Time</th><th></th>
          </tr>
        </thead>
        <tbody>
          {MOCK_TRADES.map(trade => (
            <Fragment key={trade.id}>
              <tr onClick={() => setExpanded(expanded === trade.id ? null : trade.id)} style={{ cursor: "pointer" }}>
                <td>
                  <div style={{ fontWeight: 500, color: "var(--text-primary)" }}>{trade.pair}</div>
                  <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{trade.botName}</div>
                </td>
                <td>
                  <span className={`badge ${trade.type === "BUY" ? "badge--teal" : "badge--crimson"}`}>{trade.type}</span>
                </td>
                <td style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>{trade.amount} {trade.pair.split("/")[0]}</td>
                <td style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>${trade.price.toLocaleString()}</td>
                <td>
                  {trade.pnlINR !== 0 ? (
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600, color: trade.pnlINR >= 0 ? "var(--teal-700)" : "var(--crimson-700)" }}>
                      {trade.pnlINR >= 0 ? "+" : ""}{formatINR(trade.pnlINR)}
                    </div>
                  ) : <span style={{ color: "var(--text-tertiary)" }}>Open</span>}
                </td>
                <td style={{ fontSize: 12 }}>{timeAgo(trade.timestamp)}</td>
                <td><ChevronDown size={14} style={{ color: "var(--text-tertiary)", transform: expanded === trade.id ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} /></td>
              </tr>
              {expanded === trade.id && (
                <tr>
                  <td colSpan={7} style={{ background: "rgba(0,201,167,0.04)", padding: "16px 24px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                      <div>
                        <div className="label-sm" style={{ color: "var(--text-tertiary)", marginBottom: 12 }}>Signal Chain</div>
                        {trade.signalChain.map(step => (
                          <div key={step.step} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                            <div className={`signal-icon signal-icon--${step.result}`} style={{ width: 20, height: 20, fontSize: 10 }}>
                              {step.result === "pass" ? "✓" : step.result === "warn" ? "!" : "✗"}
                            </div>
                            <div>
                              <div style={{ fontSize: 12, color: "var(--text-primary)", fontWeight: 500 }}>{step.label}</div>
                              <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{step.plainEnglish}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                        <AXCanvas state={trade.pnlINR > 0 ? "success" : trade.pnlINR < 0 ? "danger" : "talking"} size={56} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 12, color: "var(--teal-700)", fontWeight: 600, marginBottom: 6 }}>AX Explains:</div>
                          <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>"{trade.axExplanation}"</div>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Market Regime + Macro Events ──────────────────────────────
function MarketOverviewRow() {
  const regime = MOCK_REGIME;
  const regimeClass = regime.current === "TRENDING_BULLISH" ? "regime--bull" : regime.current === "TRENDING_BEARISH" ? "regime--bear" : regime.current === "RANGING_NEUTRAL" ? "regime--range" : "regime--vol";

  const [times, setTimes] = useState(MOCK_MACRO_EVENTS.map(e => countdown(e.date)));
  useEffect(() => {
    const t = setInterval(() => setTimes(MOCK_MACRO_EVENTS.map(e => countdown(e.date))), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      {/* Regime card */}
      <div className="card" style={{ padding: "24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div className="heading-md" style={{ color: "var(--text-primary)" }}>Market Regime</div>
          <Activity size={16} style={{ color: "var(--text-tertiary)" }} />
        </div>
        <div className={`badge ${regimeClass}`} style={{ fontSize: 13, padding: "6px 14px", marginBottom: 20 }}>
          {regime.current.replace("_", " ")}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { label: "BTC Dominance", value: `${regime.btcDominance}%` },
            { label: "Fear & Greed", value: `${regime.fearGreed} — ${regime.fearGreedLabel}` },
            { label: "Altcoin Season", value: `${regime.altcoinSeason}/100` },
          ].map(item => (
            <div key={item.label} style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 13, color: "var(--text-tertiary)" }}>{item.label}</span>
              <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", color: "var(--text-primary)", fontWeight: 500 }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Macro Events card */}
      <div className="card" style={{ padding: "24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div className="heading-md" style={{ color: "var(--text-primary)" }}>Upcoming Events</div>
          <Shield size={16} style={{ color: "var(--amber-700)" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {MOCK_MACRO_EVENTS.slice(0, 3).map((event, i) => {
            const t = times[i];
            const isImminent = t.days === 0 && t.hours < 24;
            return (
              <div key={event.id} className={isImminent ? "macro-banner" : ""} style={{ padding: isImminent ? undefined : "10px 0", borderBottom: i < 2 ? "1px solid var(--border-subtle)" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)", marginBottom: 2 }}>{event.name}</div>
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <span className={`badge ${event.impact === "HIGH" ? "badge--crimson" : "badge--amber"}`}>{event.impact}</span>
                      {event.shieldActive && <span className="badge badge--violet">🛡️ Shield Active</span>}
                    </div>
                  </div>
                  <div style={{ textAlign: "right", fontFamily: "var(--font-mono)", fontSize: 12 }}>
                    {t.days > 0 ? <><strong style={{ color: "var(--text-primary)" }}>{t.days}d </strong></> : ""}
                    <strong style={{ color: isImminent ? "var(--amber-700)" : "var(--text-primary)" }}>{t.hours}h</strong>
                    {" "}<strong style={{ color: "var(--text-secondary)" }}>{t.minutes}m</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Dashboard Page ────────────────────────────────────────────
export default function DashboardPage() {
  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 className="heading-xl" style={{ color: "var(--text-primary)", marginBottom: 4 }}>Good evening, Rahul 👋</h1>
          <p style={{ fontSize: 13, color: "var(--text-tertiary)" }}>
            {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
        <Link href="/bots/new">
          <button className="btn btn--primary">
            <Plus size={16} /> Create Bot
          </button>
        </Link>
      </div>

      <PortfolioCard />

      {/* Bot grid */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div className="heading-md" style={{ color: "var(--text-primary)" }}>Your Bots</div>
          <Link href="/bots" style={{ fontSize: 12, color: "var(--teal-700)", textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
            View all <ChevronRight size={12} />
          </Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
          {MOCK_BOTS.slice(0, 4).map(bot => <BotCard key={bot.id} bot={bot} />)}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <RecentTradesTable />
      </div>

      <MarketOverviewRow />
    </div>
  );
}
