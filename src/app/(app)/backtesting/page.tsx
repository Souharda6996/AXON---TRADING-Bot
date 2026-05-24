"use client";

import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, ReferenceLine } from "recharts";
import AXCanvas, { AXState } from "@/components/ax/AXCanvas";
import AXSpeechPanel from "@/components/ax/AXSpeechPanel";
import { MOCK_BOTS } from "@/lib/mock-data";
import { formatINR } from "@/lib/utils";
import { Play, BarChart3, TrendingDown, Percent, Clock } from "lucide-react";

const SCENARIOS = [
  {
    id: "2008", name: "2008 Financial Crisis", period: "Sep–Dec 2008",
    icon: "🏦", description: "S&P 500 fell 40%. BTC didn't exist. Traditional safe-havens held.",
    results: { return: 8.2, maxDrawdown: -12.4, winRate: 61, trades: 34, sharpe: 1.2 },
    chartTrend: "mixed" as const,
  },
  {
    id: "covid", name: "COVID Crash 2020", period: "Feb–Apr 2020",
    icon: "😷", description: "BTC crashed 60% in March. Quick recovery followed.",
    results: { return: -12.4, maxDrawdown: -28.6, winRate: 42, trades: 67, sharpe: -0.4 },
    chartTrend: "down" as const,
  },
  {
    id: "bull2021", name: "2021 Crypto Bull Run", period: "Jan–Nov 2021",
    icon: "🚀", description: "BTC hit $69K. Altcoins pumped 1000%+. Momentum strategies thrived.",
    results: { return: 184.2, maxDrawdown: -18.3, winRate: 73, trades: 412, sharpe: 3.8 },
    chartTrend: "up" as const,
  },
  {
    id: "bear2022", name: "2022 Crypto Bear", period: "Jan–Dec 2022",
    icon: "🐻", description: "BTC fell from $48K to $16K. Luna collapsed. FTX imploded.",
    results: { return: -8.9, maxDrawdown: -34.2, winRate: 38, trades: 89, sharpe: -0.9 },
    chartTrend: "down" as const,
  },
];

function generateBacktestChart(trend: "up" | "down" | "mixed", points = 40) {
  const data = [];
  let value = 100000;
  for (let i = 0; i < points; i++) {
    const bias = trend === "up" ? 0.015 : trend === "down" ? -0.01 : (i < 20 ? -0.01 : 0.02);
    value *= 1 + bias + (Math.random() - 0.48) * 0.04;
    data.push({ i, value: Math.round(value) });
  }
  return data;
}

export default function BacktestingPage() {
  const [selectedBot, setSelectedBot] = useState(MOCK_BOTS[0].id);
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<typeof SCENARIOS[0]["results"] | null>(null);
  const [chartData, setChartData] = useState<Array<{ i: number; value: number }>>([]);
  const [axState, setAxState] = useState<AXState>("idle");

  const runBacktest = async () => {
    if (!selectedScenario) return;
    const scenario = SCENARIOS.find(s => s.id === selectedScenario)!;

    setRunning(true);
    setAxState("thinking");
    setResults(null);
    setChartData([]);

    await new Promise(r => setTimeout(r, 2500));

    const data = generateBacktestChart(scenario.chartTrend);
    setChartData(data);
    setResults(scenario.results);
    setAxState(scenario.results.return >= 0 ? "success" : "danger");
    setRunning(false);
  };

  const scenario = SCENARIOS.find(s => s.id === selectedScenario);
  const positive = results ? results.return >= 0 : true;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 className="heading-xl" style={{ color: "var(--text-primary)", marginBottom: 4 }}>Backtesting</h1>
        <p style={{ fontSize: 13, color: "var(--text-tertiary)" }}>Test your bot's strategy against historical market scenarios</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 20 }}>
        {/* Config panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Bot selector */}
          <div className="card" style={{ padding: "20px" }}>
            <div className="label-sm" style={{ color: "var(--text-tertiary)", marginBottom: 12 }}>Select Bot</div>
            {MOCK_BOTS.filter(b => b.status !== "error").map(bot => (
              <div key={bot.id} onClick={() => setSelectedBot(bot.id)} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "10px 12px", borderRadius: 8, marginBottom: 6, cursor: "pointer",
                background: selectedBot === bot.id ? "rgba(0,201,167,0.08)" : "rgba(255,255,255,0.02)",
                border: `1px solid ${selectedBot === bot.id ? "var(--border-accent)" : "var(--border-subtle)"}`,
                transition: "all 0.15s",
              }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>{bot.name}</div>
                  <div style={{ fontSize: 11, color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>{bot.strategy} · {bot.pair}</div>
                </div>
                {selectedBot === bot.id && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--teal-700)" }} />}
              </div>
            ))}
          </div>

          {/* Scenario selector */}
          <div className="card" style={{ padding: "20px" }}>
            <div className="label-sm" style={{ color: "var(--text-tertiary)", marginBottom: 12 }}>Select Scenario</div>
            {SCENARIOS.map(s => (
              <div key={s.id} onClick={() => setSelectedScenario(s.id)} style={{
                padding: "12px", borderRadius: 8, marginBottom: 6, cursor: "pointer",
                background: selectedScenario === s.id ? "rgba(0,201,167,0.06)" : "rgba(255,255,255,0.02)",
                border: `1px solid ${selectedScenario === s.id ? "var(--border-accent)" : "var(--border-subtle)"}`,
                transition: "all 0.15s",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{s.icon} {s.name}</div>
                </div>
                <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{s.period}</div>
              </div>
            ))}
          </div>

          <button
            className="btn btn--primary"
            onClick={runBacktest}
            disabled={!selectedScenario || running}
            style={{ width: "100%" }}
          >
            <Play size={14} />
            {running ? "Running Backtest..." : "Run Backtest"}
          </button>
        </div>

        {/* Results */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {!results && !running && (
            <div className="card" style={{ padding: 60, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
              <AXCanvas state="idle" size={100} />
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)", marginBottom: 8 }}>Select a scenario and run backtest</div>
                <div style={{ fontSize: 13, color: "var(--text-tertiary)" }}>I'll show you exactly how your strategy would have performed historically.</div>
              </div>
            </div>
          )}

          {running && (
            <div className="card" style={{ padding: 60, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
              <AXCanvas state="thinking" size={100} />
              <AXSpeechPanel messages={[
                { text: "Simulating your strategy against historical data...", state: "thinking", durationMs: 1500 },
                { text: "Calculating signal triggers, P&L, drawdowns...", state: "thinking" },
              ]} className="w-full max-w-xs" />
            </div>
          )}

          {results && !running && scenario && (
            <>
              {/* Result cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                {[
                  { label: "Total Return", value: `${results.return >= 0 ? "+" : ""}${results.return}%`, icon: <Percent size={14} />, color: positive ? "var(--teal-700)" : "var(--crimson-700)" },
                  { label: "Max Drawdown", value: `${results.maxDrawdown}%`, icon: <TrendingDown size={14} />, color: "var(--crimson-700)" },
                  { label: "Win Rate", value: `${results.winRate}%`, icon: <BarChart3 size={14} />, color: "var(--text-primary)" },
                  { label: "Sharpe Ratio", value: results.sharpe.toFixed(1), icon: <Clock size={14} />, color: results.sharpe > 1 ? "var(--teal-700)" : results.sharpe > 0 ? "var(--amber-700)" : "var(--crimson-700)" },
                ].map(stat => (
                  <div key={stat.label} className={`card ${positive ? "" : "card--crimson"}`} style={{ padding: "16px 18px" }}>
                    <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 8, color: "var(--text-tertiary)", fontSize: 11 }}>
                      {stat.icon} {stat.label}
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 22, fontWeight: 700, color: stat.color }}>{stat.value}</div>
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div className="card" style={{ padding: "24px" }}>
                <div style={{ marginBottom: 16 }}>
                  <div className="heading-md" style={{ color: "var(--text-primary)" }}>{scenario.icon} {scenario.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-tertiary)", marginTop: 4 }}>{scenario.period} · {scenario.description}</div>
                </div>
                <div style={{ height: 220 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="btGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={positive ? "#00C9A7" : "#FF4757"} stopOpacity={0.25} />
                          <stop offset="95%" stopColor={positive ? "#00C9A7" : "#FF4757"} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="i" tick={false} axisLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                      <Tooltip contentStyle={{ background: "var(--bg-raised)", border: "1px solid var(--border-default)", borderRadius: 8, fontSize: 12 }} formatter={(v: number) => [formatINR(v), "Portfolio"]} />
                      <ReferenceLine y={100000} stroke="rgba(255,255,255,0.15)" strokeDasharray="4 4" label={{ value: "Start", fill: "rgba(255,255,255,0.3)", fontSize: 11 }} />
                      <Area type="monotone" dataKey="value" stroke={positive ? "#00C9A7" : "#FF4757"} strokeWidth={2} fill="url(#btGrad)" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* AX explanation */}
              <div className="card" style={{ padding: "24px", display: "flex", gap: 20, alignItems: "flex-start" }}>
                <AXCanvas state={axState} size={80} />
                <div style={{ flex: 1 }}>
                  <AXSpeechPanel messages={positive ? [
                    { text: `Your ${MOCK_BOTS.find(b => b.id === selectedBot)?.strategy} strategy would have returned +${results.return}% during ${scenario.name}!`, state: "success", durationMs: 3000 },
                    { text: `The Macro Shield would have paused the bot during the most volatile moments, reducing max drawdown to ${results.maxDrawdown}%.`, state: "talking" },
                  ] : [
                    { text: `Your strategy struggled during ${scenario.name} — returning ${results.return}%.`, state: "danger", durationMs: 3000 },
                    { text: `However, the Macro Shield significantly reduced losses. Without it, drawdown could have been much worse. Consider adding more defensive signals.`, state: "alert" },
                  ]} />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
