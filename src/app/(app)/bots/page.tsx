"use client";

import { useState } from "react";
import Link from "next/link";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { MOCK_BOTS, Bot } from "@/lib/mock-data";
import { formatINR, timeAgo } from "@/lib/utils";
import { Plus, Filter, Search, SortAsc } from "lucide-react";
import AXCanvas, { AXState } from "@/components/ax/AXCanvas";

type FilterStatus = "all" | Bot["status"];

export default function BotsPage() {
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [search, setSearch] = useState("");

  const filtered = MOCK_BOTS.filter(b => {
    if (filter !== "all" && b.status !== filter) return false;
    if (search && !b.name.toLowerCase().includes(search.toLowerCase()) && !b.pair.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const statusCounts = {
    all: MOCK_BOTS.length,
    active: MOCK_BOTS.filter(b => b.status === "active").length,
    paused: MOCK_BOTS.filter(b => b.status === "paused").length,
    shield: MOCK_BOTS.filter(b => b.status === "shield").length,
    error: MOCK_BOTS.filter(b => b.status === "error").length,
    inactive: MOCK_BOTS.filter(b => b.status === "inactive").length,
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 className="heading-xl" style={{ color: "var(--text-primary)", marginBottom: 4 }}>My Bots</h1>
          <p style={{ fontSize: 13, color: "var(--text-tertiary)" }}>{MOCK_BOTS.length} bots · {statusCounts.active} active</p>
        </div>
        <Link href="/bots/new">
          <button className="btn btn--primary"><Plus size={16} /> Create Bot</button>
        </Link>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {(["all", "active", "paused", "shield", "error"] as FilterStatus[]).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600,
              border: `1px solid ${filter === f ? "var(--teal-700)" : "var(--border-subtle)"}`,
              background: filter === f ? "rgba(0,201,167,0.1)" : "transparent",
              color: filter === f ? "var(--teal-700)" : "var(--text-secondary)",
              cursor: "pointer", transition: "all 0.15s",
              textTransform: "uppercase", letterSpacing: "0.5px",
            }}
          >
            {f === "shield" ? "🛡️ " : ""}{f} ({statusCounts[f]})
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.04)", border: "1px solid var(--border-subtle)", borderRadius: 8, padding: "6px 12px" }}>
          <Search size={13} style={{ color: "var(--text-tertiary)" }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search bots..."
            style={{ background: "none", border: "none", color: "var(--text-primary)", fontSize: 13, outline: "none", width: 140 }}
          />
        </div>
      </div>

      {/* Bot grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
        {filtered.map(bot => {
          const statusDotClass = bot.status === "active" ? "status-dot--active" : bot.status === "paused" ? "status-dot--paused" : bot.status === "shield" ? "status-dot--shield" : bot.status === "error" ? "status-dot--error" : "status-dot--offline";
          const statusClass = bot.status === "active" ? "bot-card--active" : bot.status === "paused" ? "bot-card--paused" : bot.status === "shield" ? "bot-card--shield" : bot.status === "error" ? "bot-card--error" : "";
          const pnlColor = bot.pnlPercent >= 0 ? "var(--teal-700)" : "var(--crimson-700)";

          return (
            <Link key={bot.id} href={`/bots/${bot.id}`} style={{ textDecoration: "none" }}>
              <div className={`card ${statusClass}`} style={{ padding: "20px 24px", cursor: "pointer", height: "100%" }}
                onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)")}
                onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.transform = "translateY(0)")}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div className={`status-dot ${statusDotClass}`} />
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>{bot.name}</div>
                      <div style={{ fontSize: 12, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{bot.pair}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end" }}>
                    <span className="badge badge--subtle">{bot.strategy}</span>
                    <span style={{ fontSize: 10, color: "var(--text-tertiary)" }}>{bot.exchange}</span>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 20, fontWeight: 700, color: pnlColor }}>
                      {bot.pnlPercent >= 0 ? "+" : ""}{formatINR(bot.pnlINR)}
                    </div>
                    <div style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: pnlColor }}>{bot.pnlPercent >= 0 ? "+" : ""}{bot.pnlPercent.toFixed(1)}%</div>
                  </div>
                  <div style={{ height: 36, width: 80 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={bot.sparkline.slice(-10)}>
                        <Area type="monotone" dataKey="value" stroke={bot.pnlPercent >= 0 ? "#00C9A7" : "#FF4757"} strokeWidth={1.5} fill="none" dot={false} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-tertiary)", borderTop: "1px solid var(--border-subtle)", paddingTop: 10 }}>
                  <span>Health: <strong style={{ color: bot.health > 70 ? "var(--teal-700)" : bot.health > 40 ? "var(--amber-700)" : "var(--crimson-700)" }}>{bot.health}</strong></span>
                  <span>Win: <strong style={{ color: "var(--text-secondary)" }}>{bot.winRate}%</strong></span>
                  <span>Trades: <strong style={{ color: "var(--text-secondary)" }}>{bot.trades}</strong></span>
                </div>
              </div>
            </Link>
          );
        })}

        {/* Create new bot card */}
        <Link href="/bots/new" style={{ textDecoration: "none" }}>
          <div className="card" style={{
            padding: "20px 24px", cursor: "pointer", minHeight: 200,
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12,
            border: "2px dashed var(--border-default)", background: "rgba(255,255,255,0.01)",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--teal-700)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(0,201,167,0.03)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border-default)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.01)"; }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(0,201,167,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Plus size={22} style={{ color: "var(--teal-700)" }} />
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>Create New Bot</div>
              <div style={{ fontSize: 12, color: "var(--text-tertiary)" }}>Describe your strategy to AX</div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
