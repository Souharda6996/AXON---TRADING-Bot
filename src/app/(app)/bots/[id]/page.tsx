"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import AXCanvas, { AXState } from "@/components/ax/AXCanvas";
import AXSpeechPanel from "@/components/ax/AXSpeechPanel";
import { MOCK_BOTS, MOCK_TRADES } from "@/lib/mock-data";
import { formatINR, timeAgo } from "@/lib/utils";
import { ArrowLeft, Play, Pause, Trash2, Settings, ExternalLink } from "lucide-react";

function HealthRing({ value, label, size = 100 }: { value: number; label: string; size?: number }) {
  const r = (size - 12) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (value / 100) * circumference;
  const color = value > 70 ? "#00C9A7" : value > 40 ? "#F5A623" : "#FF4757";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={6} />
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={6}
            strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${color}60)`, transition: "stroke-dashoffset 1s var(--ease-out)" }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: size > 80 ? 22 : 14, fontWeight: 700, color: "var(--text-primary)" }}>{value}</div>
          {size > 80 && <div style={{ fontSize: 9, color: color, fontWeight: 600, textTransform: "uppercase" }}>
            {value > 70 ? "Healthy" : value > 40 ? "Warning" : "Critical"}
          </div>}
        </div>
      </div>
      <div style={{ fontSize: 11, color: "var(--text-tertiary)", textAlign: "center", textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</div>
    </div>
  );
}

export default function BotDetailPage() {
  const params = useParams();
  const bot = MOCK_BOTS.find(b => b.id === params.id) || MOCK_BOTS[0];
  const botTrades = MOCK_TRADES.filter(t => t.botId === bot.id);
  const pnlColor = bot.pnlPercent >= 0 ? "var(--teal-700)" : "var(--crimson-700)";
  const [axState, setAxState] = useState<AXState>(bot.health > 70 ? "idle" : bot.health > 40 ? "alert" : "danger");

  // Performance chart data
  const chartData = bot.sparkline.map((p, i) => ({ day: i, value: p.value, pnl: p.value - bot.sparkline[0].value }));

  const axMessages = [
    { text: `${bot.name} is ${bot.status === "active" ? "running well" : bot.status === "shield" ? "paused for macro protection" : "currently paused"}. Health score: ${bot.health}/100.`, state: axState, durationMs: 3500 },
    { text: bot.axComment, state: "talking" as AXState },
  ];

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Link href="/bots" style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--text-secondary)", textDecoration: "none" }}>
            <ArrowLeft size={14} /> Back
          </Link>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className={`status-dot ${bot.status === "active" ? "status-dot--active" : bot.status === "shield" ? "status-dot--shield" : "status-dot--paused"}`} />
              <h1 className="heading-xl" style={{ color: "var(--text-primary)" }}>{bot.name}</h1>
              <span className="badge badge--subtle">{bot.strategy}</span>
            </div>
            <div style={{ fontSize: 13, color: "var(--text-tertiary)", marginTop: 4, fontFamily: "var(--font-mono)" }}>
              {bot.pair} · {bot.exchange} · Created {timeAgo(bot.createdAt)}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn--ghost btn--sm"><Settings size={14} /> Settings</button>
          {bot.status === "active" ? (
            <button className="btn btn--ghost btn--sm"><Pause size={14} /> Pause</button>
          ) : (
            <button className="btn btn--primary btn--sm"><Play size={14} /> Resume</button>
          )}
          <button className="btn btn--sm" style={{ background: "rgba(255,71,87,0.1)", border: "1px solid rgba(255,71,87,0.25)", color: "var(--crimson-700)" }}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Top stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Total P&L", value: `${bot.pnlPercent >= 0 ? "+" : ""}${formatINR(bot.pnlINR)}`, sub: `${bot.pnlPercent >= 0 ? "+" : ""}${bot.pnlPercent.toFixed(1)}%`, color: pnlColor },
          { label: "Allocation", value: `${bot.allocation}%`, sub: formatINR(284500 * bot.allocation / 100) },
          { label: "Total Trades", value: bot.trades.toString(), sub: `${bot.winRate}% win rate` },
          { label: "Take Profit", value: `${bot.takeProfit}%`, sub: "per trade" },
          { label: "Stop Loss", value: `${bot.stopLoss}%`, sub: "per trade" },
        ].map(stat => (
          <div key={stat.label} className="card" style={{ padding: "16px 20px" }}>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 8 }}>{stat.label}</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 20, fontWeight: 700, color: stat.color || "var(--text-primary)", marginBottom: 2 }}>{stat.value}</div>
            <div style={{ fontSize: 12, color: "var(--text-tertiary)" }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20, marginBottom: 20 }}>
        {/* Performance chart */}
        <div className="card" style={{ padding: "24px" }}>
          <div className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 20 }}>Performance</div>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="botPerfGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={bot.pnlPercent >= 0 ? "#00C9A7" : "#FF4757"} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={bot.pnlPercent >= 0 ? "#00C9A7" : "#FF4757"} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: "var(--bg-raised)", border: "1px solid var(--border-default)", borderRadius: 8, fontSize: 12 }} formatter={(v: number) => [formatINR(v), "Value"]} />
                <Area type="monotone" dataKey="value" stroke={bot.pnlPercent >= 0 ? "#00C9A7" : "#FF4757"} strokeWidth={2} fill="url(#botPerfGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Health breakdown */}
        <div className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 20, textAlign: "center" }}>Health Score</div>
          <HealthRing value={bot.health} label="Overall" size={120} />
          <div style={{ width: "100%", marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "Drawdown", value: bot.healthBreakdown.drawdown, weight: "30%" },
              { label: "Signal Quality", value: bot.healthBreakdown.signalQuality, weight: "25%" },
              { label: "Regime Fitness", value: bot.healthBreakdown.regimeFitness, weight: "20%" },
              { label: "Fee Drag", value: bot.healthBreakdown.feeDrag, weight: "15%" },
              { label: "Win Trend", value: bot.healthBreakdown.winRateTrend, weight: "10%" },
            ].map(metric => {
              const c = metric.value > 70 ? "#00C9A7" : metric.value > 40 ? "#F5A623" : "#FF4757";
              return (
                <div key={metric.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12 }}>
                    <span style={{ color: "var(--text-secondary)" }}>{metric.label}</span>
                    <span style={{ fontFamily: "var(--font-mono)", color: c, fontWeight: 600 }}>{metric.value}</span>
                  </div>
                  <div style={{ height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 99 }}>
                    <div style={{ height: "100%", borderRadius: 99, background: c, width: `${metric.value}%`, transition: "width 1s var(--ease-out)" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AX + Trade history */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20 }}>
        {/* Trades */}
        <div className="card" style={{ overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-subtle)" }}>
            <div className="heading-md" style={{ color: "var(--text-primary)" }}>Trade History</div>
          </div>
          {botTrades.length > 0 ? (
            <table className="table">
              <thead>
                <tr>
                  <th>Type</th><th>Amount</th><th>Price</th><th>P&L</th><th>Signal</th><th>Time</th>
                </tr>
              </thead>
              <tbody>
                {botTrades.map(trade => (
                  <tr key={trade.id}>
                    <td><span className={`badge ${trade.type === "BUY" ? "badge--teal" : "badge--crimson"}`}>{trade.type}</span></td>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>{trade.amount} {trade.pair.split("/")[0]}</td>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}>${trade.price.toLocaleString()}</td>
                    <td>
                      {trade.pnlINR !== 0 ? (
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600, color: trade.pnlINR >= 0 ? "var(--teal-700)" : "var(--crimson-700)" }}>
                          {trade.pnlINR >= 0 ? "+" : ""}{formatINR(trade.pnlINR)}
                        </span>
                      ) : <span style={{ color: "var(--text-tertiary)" }}>Open</span>}
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 4 }}>
                        {trade.signalChain.slice(0, 3).map(s => (
                          <div key={s.step} style={{ width: 6, height: 6, borderRadius: "50%", background: s.result === "pass" ? "var(--teal-700)" : s.result === "warn" ? "var(--amber-700)" : "var(--crimson-700)" }} />
                        ))}
                      </div>
                    </td>
                    <td style={{ fontSize: 12 }}>{timeAgo(trade.timestamp)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div style={{ padding: 40, textAlign: "center", color: "var(--text-tertiary)", fontSize: 14 }}>
              No trades yet for this bot.
            </div>
          )}
        </div>

        {/* AX insight */}
        <div className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <AXCanvas state={axState} size={80} />
          <div style={{ width: "100%" }}>
            <AXSpeechPanel messages={axMessages} showInput />
          </div>
        </div>
      </div>
    </div>
  );
}
