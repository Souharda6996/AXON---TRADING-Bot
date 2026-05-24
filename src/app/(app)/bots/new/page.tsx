"use client";

import { useState } from "react";
import AXCanvas, { AXState } from "@/components/ax/AXCanvas";
import AXSpeechPanel from "@/components/ax/AXSpeechPanel";
import { useRouter } from "next/navigation";
import {
  Check, X, ChevronRight, Shield, Zap, TrendingUp,
  AlertTriangle, Bot, Wallet, RefreshCw
} from "lucide-react";

// Node graph types
interface BotConfig {
  strategy: string;
  pair: string;
  entry: string;
  takeProfit: number;
  stopLoss: number;
  allocation: number;
  macroShield: boolean;
}

// Pre-launch checks
const LAUNCH_CHECKS = [
  { id: "exchange", label: "Exchange connected", icon: <Wallet size={14} /> },
  { id: "balance", label: "Sufficient balance", icon: <Wallet size={14} /> },
  { id: "pair", label: "Trading pair valid", icon: <TrendingUp size={14} /> },
  { id: "macro", label: "No imminent macro events", icon: <Shield size={14} /> },
  { id: "strategy", label: "Strategy validated", icon: <Bot size={14} /> },
  { id: "risk", label: "Risk parameters set", icon: <AlertTriangle size={14} /> },
  { id: "api", label: "API permissions OK", icon: <Zap size={14} /> },
];

type BuildStep = "describe" | "interpret" | "configure" | "launch" | "success";

export default function BotBuilderPage() {
  const router = useRouter();
  const [step, setStep] = useState<BuildStep>("describe");
  const [input, setInput] = useState("");
  const [axState, setAxState] = useState<AXState>("idle");
  const [config, setConfig] = useState<BotConfig>({
    strategy: "MOMENTUM", pair: "ETH/USDT",
    entry: "RSI(4H) < 30 AND MACD bullish cross",
    takeProfit: 8, stopLoss: 4, allocation: 10, macroShield: true,
  });
  const [checksComplete, setChecksComplete] = useState<number>(0);
  const [launching, setLaunching] = useState(false);

  const exampleStrategies = [
    "Buy ETH when RSI drops below 30 on the 4H chart and MACD is crossing bullishly. Sell at 8% profit or 4% loss.",
    "Grid trade BTC between $60,000 and $75,000 with 20 levels. Auto-pause before major events.",
    "DCA into SOL every week with $100. Hold long term, stop-loss at 20% from average.",
  ];

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setAxState("thinking");
    setStep("interpret");

    // Simulate AI parsing
    setTimeout(() => {
      setAxState("talking");
      setTimeout(() => {
        setStep("configure");
        setAxState("idle");
      }, 2000);
    }, 2500);
  };

  const handleLaunch = async () => {
    setLaunching(true);
    setStep("launch");
    setAxState("thinking");

    // Simulate pre-launch checks
    for (let i = 0; i <= LAUNCH_CHECKS.length; i++) {
      await new Promise(r => setTimeout(r, 400));
      setChecksComplete(i);
    }

    setAxState("success");
    setTimeout(() => {
      setStep("success");
    }, 800);
  };

  // Node graph (AX interpretation)
  const NodeGraph = () => (
    <div className="card" style={{ padding: "24px", height: "100%", minHeight: 280 }}>
      <div className="label-sm" style={{ color: "var(--text-tertiary)", marginBottom: 20 }}>AX Interpretation</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {[
          { label: "Entry Conditions", nodes: ["RSI(4H) < 30", "MACD Bullish Cross"], color: "var(--teal-700)" },
          { label: "Risk Controls", nodes: ["Take Profit: 8%", "Stop Loss: 4%"], color: "var(--amber-700)" },
          { label: "Protection", nodes: ["Macro Shield ✓", "Position: 10%"], color: "var(--violet-700)" },
          { label: "Action", nodes: ["BUY ETH/USDT"], color: "var(--teal-900)" },
        ].map((group, gi) => (
          <div key={gi} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ fontSize: 10, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>{group.label}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: 6 }}>
              {group.nodes.map(node => (
                <div key={node} style={{
                  padding: "6px 12px", borderRadius: 8, fontSize: 12, fontFamily: "var(--font-mono)",
                  background: `rgba(${group.color === "var(--teal-700)" ? "0,201,167" : group.color === "var(--amber-700)" ? "245,166,35" : group.color === "var(--violet-700)" ? "108,99,255" : "0,255,200"},0.12)`,
                  border: `1px solid rgba(${group.color === "var(--teal-700)" ? "0,201,167" : group.color === "var(--amber-700)" ? "245,166,35" : group.color === "var(--violet-700)" ? "108,99,255" : "0,255,200"},0.3)`,
                  color: group.color,
                  opacity: step === "describe" ? 0 : 1,
                  transform: step === "describe" ? "translateY(8px)" : "translateY(0)",
                  transition: `all 0.4s ${0.1 + gi * 0.15}s`,
                }}>
                  {node}
                </div>
              ))}
            </div>
            {gi < 3 && <div style={{ width: 2, height: 16, background: "var(--border-subtle)", margin: "0 auto 6px" }} />}
          </div>
        ))}
      </div>
    </div>
  );

  if (step === "success") {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: 32, textAlign: "center" }}>
        <AXCanvas state="success" size={160} />
        <div>
          <h1 className="heading-xl" style={{ color: "var(--text-primary)", marginBottom: 12 }}>🎉 Bot is Live!</h1>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", marginBottom: 32 }}>
            Your <strong>{config.pair}</strong> bot is now trading. AX is watching the market 24/7.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button className="btn btn--primary" onClick={() => router.push("/bots")}>View My Bots →</button>
            <button className="btn btn--ghost" onClick={() => { setStep("describe"); setInput(""); setAxState("idle"); setChecksComplete(0); }}>Create Another</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 className="heading-xl" style={{ color: "var(--text-primary)", marginBottom: 8 }}>Create a Bot</h1>
        <p style={{ fontSize: 14, color: "var(--text-secondary)" }}>Describe your strategy in plain English — AX will build the logic.</p>
      </div>

      {/* Step indicator */}
      <div style={{ display: "flex", gap: 0, marginBottom: 32 }}>
        {(["describe", "interpret", "configure", "launch"] as BuildStep[]).map((s, i) => {
          const labels = ["Describe", "AX Interprets", "Configure", "Launch"];
          const isDone = ["describe", "interpret", "configure", "launch"].indexOf(step) > i;
          const isActive = s === step;
          return (
            <div key={s} style={{ display: "flex", alignItems: "center", flex: 1 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flex: 1 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700,
                  background: isDone ? "var(--teal-700)" : isActive ? "rgba(0,201,167,0.15)" : "rgba(255,255,255,0.06)",
                  border: isActive ? "2px solid var(--teal-700)" : isDone ? "none" : "2px solid var(--border-subtle)",
                  color: isDone || isActive ? (isDone ? "#000" : "var(--teal-700)") : "var(--text-tertiary)",
                }}>
                  {isDone ? <Check size={14} /> : i + 1}
                </div>
                <div style={{ fontSize: 11, color: isActive ? "var(--text-primary)" : "var(--text-tertiary)", fontWeight: isActive ? 600 : 400 }}>{labels[i]}</div>
              </div>
              {i < 3 && <div style={{ height: 2, flex: 0.5, background: isDone ? "var(--teal-700)" : "var(--border-subtle)", marginBottom: 20, transition: "background 0.3s" }} />}
            </div>
          );
        })}
      </div>

      {/* 3-column layout */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, alignItems: "start" }}>
        {/* Step 1: Describe */}
        <div className="card" style={{ padding: "24px", minHeight: 400 }}>
          <div className="label-sm" style={{ color: "var(--text-tertiary)", marginBottom: 16 }}>Step 1 — Describe Your Strategy</div>
          <textarea
            className="input textarea"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="e.g. Buy ETH when RSI drops below 30 on the 4H chart and MACD is crossing bullishly. Sell when up 8% or down 4%."
            style={{ minHeight: 140, marginBottom: 12, fontSize: 14 }}
          />

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px" }}>Quick examples:</div>
            {exampleStrategies.map((ex, i) => (
              <div key={i} onClick={() => setInput(ex)} style={{
                fontSize: 12, color: "var(--text-secondary)", padding: "8px 10px", borderRadius: 8,
                background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-subtle)",
                cursor: "pointer", marginBottom: 6, lineHeight: 1.5, transition: "all 0.15s",
              }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,201,167,0.05)")}
                onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}>
                {ex.slice(0, 80)}...
              </div>
            ))}
          </div>

          <button
            className="btn btn--primary"
            style={{ width: "100%" }}
            onClick={handleAnalyze}
            disabled={!input.trim() || step !== "describe"}
          >
            {step === "describe" ? "Analyze with AX →" : <><RefreshCw size={14} style={{ animation: step === "interpret" ? "spin 1s linear infinite" : "none" }} /> Analyzing...</>}
          </button>
        </div>

        {/* Step 2: AX Interprets */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, minHeight: 400 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <AXCanvas state={axState} size={80} />
            <AXSpeechPanel messages={
              step === "describe" ? [{ text: "Describe your strategy and I'll analyze it.", state: "idle" }] :
                step === "interpret" ? [
                  { text: "Let me parse that...", state: "thinking", durationMs: 1000 },
                  { text: "I see a momentum strategy on ETH. Checking the entry conditions...", state: "thinking" },
                ] : [
                  { text: "I've built your strategy! Here's what it does:", state: "talking", durationMs: 2000 },
                  { text: "Enter when RSI hits oversold (< 30) and momentum turns bullish. Exit at 8% profit or 4% loss.", state: "talking" },
                ]
            } />
          </div>
          <NodeGraph />
        </div>

        {/* Step 3: Configure + Launch */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card" style={{ padding: "24px", opacity: step === "describe" || step === "interpret" ? 0.4 : 1, transition: "opacity 0.3s" }}>
            <div className="label-sm" style={{ color: "var(--text-tertiary)", marginBottom: 16 }}>Step 3 — Configure</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { label: "Take Profit", value: config.takeProfit, key: "takeProfit", unit: "%" },
                { label: "Stop Loss", value: config.stopLoss, key: "stopLoss", unit: "%" },
                { label: "Allocation", value: config.allocation, key: "allocation", unit: "%" },
              ].map(ctrl => (
                <div key={ctrl.key}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8 }}>
                    <span style={{ color: "var(--text-secondary)" }}>{ctrl.label}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: "var(--text-primary)" }}>{ctrl.value}{ctrl.unit}</span>
                  </div>
                  <input
                    type="range"
                    min={ctrl.key === "allocation" ? 1 : 0.5}
                    max={ctrl.key === "allocation" ? 50 : 20}
                    step={ctrl.key === "allocation" ? 1 : 0.5}
                    value={ctrl.value}
                    onChange={e => setConfig(c => ({ ...c, [ctrl.key]: parseFloat(e.target.value) }))}
                    disabled={step === "describe" || step === "interpret"}
                    style={{ width: "100%", accentColor: "var(--teal-700)" }}
                  />
                </div>
              ))}

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: "rgba(108,99,255,0.08)", border: "1px solid rgba(108,99,255,0.2)", borderRadius: 10 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>🛡️ Macro Shield</div>
                  <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>Auto-pause before events</div>
                </div>
                <div
                  onClick={() => setConfig(c => ({ ...c, macroShield: !c.macroShield }))}
                  style={{
                    width: 40, height: 22, borderRadius: 99,
                    background: config.macroShield ? "var(--teal-700)" : "rgba(255,255,255,0.1)",
                    cursor: "pointer", position: "relative", transition: "background 0.25s",
                  }}>
                  <div style={{
                    position: "absolute", top: 3, left: config.macroShield ? 21 : 3,
                    width: 16, height: 16, borderRadius: "50%", background: "#fff",
                    transition: "left 0.25s var(--ease-spring)",
                  }} />
                </div>
              </div>
            </div>
          </div>

          {/* Launch checks */}
          {step === "launch" || step === "success" ? (
            <div className="card" style={{ padding: "20px" }}>
              <div className="label-sm" style={{ color: "var(--text-tertiary)", marginBottom: 12 }}>Pre-Launch Checks</div>
              {LAUNCH_CHECKS.map((check, i) => (
                <div key={check.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0" }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: "50%",
                    background: checksComplete > i ? "rgba(0,201,167,0.2)" : "rgba(255,255,255,0.06)",
                    border: `1px solid ${checksComplete > i ? "var(--teal-700)" : "var(--border-subtle)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.3s",
                  }}>
                    {checksComplete > i ? <Check size={11} style={{ color: "var(--teal-700)" }} /> :
                      checksComplete === i ? <RefreshCw size={10} style={{ color: "var(--text-tertiary)", animation: "spin 1s linear infinite" }} /> : null}
                  </div>
                  <span style={{ fontSize: 12, color: checksComplete > i ? "var(--text-primary)" : "var(--text-tertiary)", transition: "color 0.3s" }}>{check.label}</span>
                </div>
              ))}
            </div>
          ) : (
            <button
              className="btn btn--primary btn--lg"
              style={{ width: "100%" }}
              onClick={handleLaunch}
              disabled={step !== "configure"}
            >
              <Zap size={16} /> Launch Bot
            </button>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
