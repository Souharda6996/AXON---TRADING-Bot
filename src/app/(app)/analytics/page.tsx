"use client";

import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, BarChart, Bar, LineChart, Line } from "recharts";
import { MOCK_PORTFOLIO, MOCK_BOTS, MOCK_TRADES } from "@/lib/mock-data";
import { formatINR, formatPercent } from "@/lib/utils";
import { TrendingUp, TrendingDown, BarChart3, Calendar } from "lucide-react";

const generateDailyData = (days: number) => {
  const data = [];
  let value = 240000;
  for (let i = days; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    value *= 1 + (Math.random() - 0.42) * 0.03;
    data.push({
      date: d.toLocaleDateString("en-IN", { month: "short", day: "numeric" }),
      portfolio: Math.round(value),
      pnl: Math.round(value - 240000),
      drawdown: Math.min(0, Math.round((Math.random() - 0.7) * 15000)),
    });
  }
  return data;
};

const DAILY_DATA = generateDailyData(30);
const WEEKLY_WIN_RATE = Array.from({ length: 8 }, (_, i) => ({
  week: `W${i + 1}`,
  winRate: 50 + Math.random() * 30,
  trades: 5 + Math.floor(Math.random() * 20),
}));

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("30d");
  const data = DAILY_DATA.slice(period === "7d" ? -7 : period === "30d" ? -30 : -90);

  const totalPnl = MOCK_TRADES.reduce((sum, t) => sum + t.pnlINR, 0);
  const winTrades = MOCK_TRADES.filter(t => t.pnlINR > 0).length;
  const winRate = Math.round((winTrades / Math.max(MOCK_TRADES.filter(t => t.pnlINR !== 0).length, 1)) * 100);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 className="heading-xl" style={{ color: "var(--text-primary)", marginBottom: 4 }}>Analytics</h1>
          <p style={{ fontSize: 13, color: "var(--text-tertiary)" }}>Performance breakdown across all bots</p>
        </div>
        <div style={{ display: "flex", gap: 4, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: 10, padding: 4 }}>
          {(["7d", "30d", "90d"] as const).map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              padding: "5px 14px", borderRadius: 7, fontSize: 12, fontWeight: 600,
              background: period === p ? "rgba(0,201,167,0.15)" : "transparent",
              color: period === p ? "var(--teal-700)" : "var(--text-secondary)",
              border: "none", cursor: "pointer", transition: "all 0.15s",
            }}>{p}</button>
          ))}
        </div>
      </div>

      {/* Summary stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Portfolio Value", value: formatINR(MOCK_PORTFOLIO.totalINR), sub: `${formatPercent(MOCK_PORTFOLIO.totalPnlPercent)} all-time`, color: "var(--teal-700)", icon: <TrendingUp size={16} /> },
          { label: "Total P&L", value: formatINR(totalPnl), sub: "Net profit", color: totalPnl >= 0 ? "var(--teal-700)" : "var(--crimson-700)", icon: <BarChart3 size={16} /> },
          { label: "Win Rate", value: `${winRate}%`, sub: `${winTrades}/${MOCK_TRADES.filter(t => t.pnlINR !== 0).length} trades`, color: "var(--teal-700)", icon: <TrendingUp size={16} /> },
          { label: "Total Trades", value: MOCK_TRADES.length.toString(), sub: "All bots", color: "var(--text-primary)", icon: <Calendar size={16} /> },
        ].map(stat => (
          <div key={stat.label} className="card" style={{ padding: "18px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{stat.label}</div>
              <span style={{ color: "var(--text-tertiary)" }}>{stat.icon}</span>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 22, fontWeight: 700, color: stat.color, marginBottom: 4 }}>{stat.value}</div>
            <div style={{ fontSize: 12, color: "var(--text-tertiary)" }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Portfolio chart */}
      <div className="card" style={{ padding: "24px", marginBottom: 20 }}>
        <div className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 20 }}>Portfolio Value</div>
        <div style={{ height: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="analyticsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00C9A7" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#00C9A7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} interval={Math.floor(data.length / 6)} />
              <YAxis tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip contentStyle={{ background: "var(--bg-raised)", border: "1px solid var(--border-default)", borderRadius: 8, fontSize: 12 }} formatter={(v: number) => [formatINR(v), "Portfolio"]} />
              <Area type="monotone" dataKey="portfolio" stroke="#00C9A7" strokeWidth={2} fill="url(#analyticsGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom 2 charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Win rate trend */}
        <div className="card" style={{ padding: "24px" }}>
          <div className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 20 }}>Weekly Win Rate</div>
          <div style={{ height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={WEEKLY_WIN_RATE}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                <Tooltip contentStyle={{ background: "var(--bg-raised)", border: "1px solid var(--border-default)", borderRadius: 8, fontSize: 12 }} formatter={(v: number) => [`${v.toFixed(1)}%`, "Win Rate"]} />
                <Line type="monotone" dataKey="winRate" stroke="#00C9A7" strokeWidth={2} dot={{ fill: "#00C9A7", r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bot comparison */}
        <div className="card" style={{ padding: "24px" }}>
          <div className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 20 }}>Bot Performance</div>
          <div style={{ height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_BOTS.map(b => ({ name: b.name.split(" ")[0], pnl: b.pnlPercent }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                <Tooltip contentStyle={{ background: "var(--bg-raised)", border: "1px solid var(--border-default)", borderRadius: 8, fontSize: 12 }} formatter={(v: number) => [`${v.toFixed(1)}%`, "P&L"]} />
                <Bar dataKey="pnl" fill="#00C9A7" radius={[4, 4, 0, 0]}
                  label={false}
                  {...({ cells: MOCK_BOTS.map(b => ({ fill: b.pnlPercent >= 0 ? "#00C9A7" : "#FF4757" })) })} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
