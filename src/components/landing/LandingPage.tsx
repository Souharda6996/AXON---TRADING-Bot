"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import AXCanvas, { AXState } from "@/components/ax/AXCanvas";
import AXSpeechPanel from "@/components/ax/AXSpeechPanel";
import { MOCK_COLLECTIVE_INTEL, MOCK_MACRO_EVENTS } from "@/lib/mock-data";
import { formatINR } from "@/lib/utils";
import {
  Shield, Zap, TrendingUp, BarChart3, Brain, Activity,
  ChevronDown, Check, Star, ArrowRight, Play, Lock,
  Globe, Users, Award, ExternalLink
} from "lucide-react";

// ── Hero Section ──────────────────────────────────────────────
function HeroSection() {
  const [axState, setAxState] = useState<AXState>("idle");
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered) setAxState("talking");
    else setAxState("idle");
  }, [hovered]);

  const heroMessages = [
    { text: "Hi! I'm AX — your AI trading brain.", state: "talking" as AXState, durationMs: 2500 },
    { text: "I explain every trade I make. No black boxes.", state: "talking" as AXState, durationMs: 2500 },
    { text: "Ready to trade smarter?", state: "idle" as AXState },
  ];

  return (
    <section style={{ minHeight: "100vh", background: "var(--bg-void)", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
      {/* Mesh background */}
      <div className="mesh-bg">
        <div className="mesh-blob mesh-blob--teal" style={{ width: "60vw", height: "60vw", top: "-20%", left: "-10%", animationDelay: "0s" }} />
        <div className="mesh-blob mesh-blob--violet" style={{ width: "50vw", height: "50vw", bottom: "-10%", right: "-5%", animationDelay: "-4s" }} />
        <div className="mesh-blob mesh-blob--teal" style={{ width: "30vw", height: "30vw", top: "20%", right: "20%", animationDelay: "-8s" }} />
      </div>

      {/* Grid lines */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
        backgroundSize: "80px 80px",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: 100, paddingBottom: 100 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
          {/* Left: Headline */}
          <div>
            {/* Badge */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 99, background: "rgba(0,201,167,0.1)", border: "1px solid rgba(0,201,167,0.25)", marginBottom: 32, fontSize: 12, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", color: "var(--teal-700)" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--teal-700)", boxShadow: "0 0 8px rgba(0,201,167,0.8)", animation: "pulse-teal 2s infinite" }} />
              Now Live — Beta Access Open
            </div>

            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-3px", marginBottom: 24 }}>
              <span style={{ display: "block", fontSize: "clamp(48px, 6vw, 88px)", color: "var(--text-primary)", marginBottom: 4 }}>Trade</span>
              <span className="gradient-hero" style={{ display: "block", fontSize: "clamp(52px, 7vw, 96px)", marginBottom: 4 }}>SMARTER</span>
              <span style={{ display: "block", fontSize: "clamp(48px, 6vw, 88px)", color: "var(--text-primary)", marginBottom: 4 }}>Sleep</span>
              <span className="gradient-hero" style={{ display: "block", fontSize: "clamp(52px, 7vw, 96px)" }}>BETTER</span>
            </h1>

            <p style={{ fontSize: 18, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 40, maxWidth: 480 }}>
              AX explains every trade. Protects you from macro events. Learns your style. Your portfolio — finally explained.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/dashboard">
                <button className="btn btn--primary btn--lg" style={{ fontSize: 16 }}>
                  Start for Free <ArrowRight size={18} />
                </button>
              </Link>
              <button className="btn btn--ghost btn--lg" style={{ fontSize: 16 }}>
                <Play size={16} fill="currentColor" /> Watch AX Trade
              </button>
            </div>

            <div style={{ display: "flex", gap: 24, marginTop: 40 }}>
              {[
                { icon: <Lock size={14} />, text: "AES-256 Encrypted" },
                { icon: <Shield size={14} />, text: "Macro Protected" },
                { icon: <Zap size={14} />, text: "Instant Setup" },
              ].map(item => (
                <div key={item.text} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-tertiary)" }}>
                  <span style={{ color: "var(--teal-700)" }}>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          {/* Right: AX */}
          <div
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, cursor: "pointer" }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div style={{
              position: "relative",
              transform: hovered ? "perspective(800px) rotateY(0deg) scale(1.05)" : "perspective(800px) rotateY(-8deg)",
              transition: "transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}>
              <AXCanvas state={axState} size={200} />
              {/* Glow ring behind AX */}
              <div style={{
                position: "absolute",
                inset: -20,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(0,201,167,0.12) 0%, transparent 70%)",
                pointerEvents: "none",
              }} />
            </div>

            <div style={{ width: "100%", maxWidth: 340 }}>
              <AXSpeechPanel messages={heroMessages} />
            </div>

            {/* Signal chain preview */}
            <div className="card" style={{ width: "100%", maxWidth: 340, padding: "16px 20px" }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", color: "var(--text-tertiary)", marginBottom: 12 }}>Live Signal Chain</div>
              {[
                { label: "RSI(4H) = 24.6", result: "Oversold ✓", pass: true },
                { label: "MACD crossover", result: "Bullish ✓", pass: true },
                { label: "Macro Shield", result: "Clear ✓", pass: true },
              ].map((step, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: i < 2 ? "1px solid var(--border-subtle)" : "none" }}>
                  <span style={{ fontSize: 12, color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>{step.label}</span>
                  <span style={{ fontSize: 11, color: step.pass ? "var(--teal-700)" : "var(--crimson-700)", fontWeight: 600 }}>{step.result}</span>
                </div>
              ))}
              <div style={{ marginTop: 12, padding: "8px 12px", background: "rgba(0,201,167,0.1)", borderRadius: 8, fontSize: 12, color: "var(--teal-700)", fontWeight: 600, textAlign: "center" }}>
                → BUY ETH/USDT — 0.42 ETH @ $2,840
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.4, animation: "fadeInUp 1s 2s both" }}>
        <span style={{ fontSize: 11, letterSpacing: "1px", textTransform: "uppercase", color: "var(--text-tertiary)" }}>Scroll to explore</span>
        <ChevronDown size={18} style={{ color: "var(--text-tertiary)", animation: "blobFloat 2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}

// ── Social Proof ──────────────────────────────────────────────
function SocialProofSection() {
  const [counts, setCounts] = useState({ volume: 0, bots: 0, winrate: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      const duration = 2000;
      const start = Date.now();
      const targets = { volume: 247, bots: 12400, winrate: 73 };

      const update = () => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        setCounts({
          volume: Math.floor(targets.volume * ease),
          bots: Math.floor(targets.bots * ease),
          winrate: Math.floor(targets.winrate * ease),
        });
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const exchanges = ["Binance", "Coinbase", "Kraken", "Bybit", "WazirX"];

  return (
    <section style={{ background: "var(--bg-raised)", padding: "64px 0", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 48, marginBottom: 64, textAlign: "center" }}>
          {[
            { value: `₹${counts.volume} Cr+`, label: "Total Volume Traded", color: "var(--teal-700)" },
            { value: `${counts.bots.toLocaleString()}+`, label: "Active Bots", color: "var(--teal-700)" },
            { value: `${counts.winrate}%`, label: "Average Win Rate", color: "var(--teal-700)" },
            { value: "0", label: "API Keys Leaked", color: "var(--teal-700)", badge: "🔒 Secure" },
          ].map(stat => (
            <div key={stat.label}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(28px, 3vw, 44px)", fontWeight: 700, color: stat.color, marginBottom: 8, fontVariantNumeric: "tabular-nums" }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 13, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.6px" }}>{stat.label}</div>
              {stat.badge && <div style={{ marginTop: 6 }} className="badge badge--teal">{stat.badge}</div>}
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", color: "var(--text-tertiary)", marginBottom: 24 }}>Works with your exchange</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap" }}>
            {exchanges.map(ex => (
              <div key={ex} style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.3)", letterSpacing: "0.5px", transition: "color 0.2s", cursor: "pointer" }}
                onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.85)")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.3)")}>
                {ex}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── How It Works ──────────────────────────────────────────────
function HowItWorksSection() {
  const steps = [
    { n: "01", title: "Connect", desc: "Securely link your exchange. AES-256 encrypted. Read-only by default — we can never withdraw funds.", icon: <Lock size={28} />, color: "var(--teal-700)" },
    { n: "02", title: "Describe", desc: "Tell AX your strategy in plain English. 'Buy ETH when RSI is oversold.' AX builds the logic automatically.", icon: <Brain size={28} />, color: "var(--violet-700)" },
    { n: "03", title: "Launch", desc: "AX trades 24/7, explains every decision, and pauses automatically before high-impact events.", icon: <Zap size={28} />, color: "var(--teal-700)" },
  ];

  return (
    <section id="how-it-works" className="section" style={{ background: "var(--bg-deep)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div className="label-md" style={{ color: "var(--teal-700)", marginBottom: 16 }}>How It Works</div>
          <h2 className="display-sm" style={{ color: "var(--text-primary)", marginBottom: 16 }}>From idea to live bot in 3 steps</h2>
          <p className="body-lg" style={{ color: "var(--text-secondary)", maxWidth: 500, margin: "0 auto" }}>
            No coding. No charts to monitor. AX handles everything.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2, position: "relative" }}>
          {/* Connecting line */}
          <div style={{
            position: "absolute",
            top: "80px",
            left: "calc(33.33% - 24px)",
            right: "calc(33.33% - 24px)",
            height: 2,
            background: "linear-gradient(90deg, var(--teal-700), var(--violet-700), var(--teal-700))",
            opacity: 0.3,
          }} />

          {steps.map((step, i) => (
            <div key={step.n} className="card" style={{ padding: "40px 32px", textAlign: "center", margin: "0 8px" }}>
              <div style={{
                width: 64, height: 64, borderRadius: 16,
                background: `rgba(${step.color === "var(--teal-700)" ? "0,201,167" : "108,99,255"},0.12)`,
                border: `1px solid rgba(${step.color === "var(--teal-700)" ? "0,201,167" : "108,99,255"},0.25)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 20px",
                color: step.color,
                boxShadow: `0 0 24px rgba(${step.color === "var(--teal-700)" ? "0,201,167" : "108,99,255"},0.15)`,
              }}>
                {step.icon}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, color: "var(--text-tertiary)", letterSpacing: "1px", marginBottom: 8 }}>{step.n}</div>
              <h3 className="heading-lg" style={{ color: "var(--text-primary)", marginBottom: 12 }}>{step.title}</h3>
              <p className="body-md" style={{ color: "var(--text-secondary)" }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Features Bento Grid ───────────────────────────────────────
function FeaturesSection() {
  const [regimeIdx, setRegimeIdx] = useState(0);
  const regimes = [
    { label: "TRENDING BULLISH", color: "var(--regime-bull)", bg: "rgba(0,201,167,0.1)" },
    { label: "RANGING NEUTRAL", color: "var(--regime-range)", bg: "rgba(108,99,255,0.1)" },
    { label: "HIGH VOLATILITY", color: "var(--regime-vol)", bg: "rgba(245,166,35,0.1)" },
    { label: "TRENDING BEARISH", color: "var(--regime-bear)", bg: "rgba(255,71,87,0.1)" },
  ];

  useEffect(() => {
    const t = setInterval(() => setRegimeIdx(i => (i + 1) % regimes.length), 2000);
    return () => clearInterval(t);
  }, []);

  const signalSteps = [
    { label: "RSI(4H) = 24.6", pass: true, text: "Oversold" },
    { label: "MACD crossover", pass: true, text: "Bullish" },
    { label: "Macro Shield", pass: true, text: "Clear" },
    { label: "Execute BUY", pass: true, text: "→ ETH" },
  ];

  return (
    <section id="features" className="section" style={{ background: "var(--bg-void)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div className="label-md" style={{ color: "var(--teal-700)", marginBottom: 16 }}>Everything You Need</div>
          <h2 className="display-sm" style={{ color: "var(--text-primary)", marginBottom: 16 }}>Intelligence at every layer</h2>
        </div>

        {/* Bento Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "auto auto auto", gap: 16 }}>

          {/* AX Explains — 2×1 large */}
          <div className="card card--active" style={{ gridColumn: "1 / 3", padding: "40px", position: "relative", overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "center" }}>
              <div>
                <div className="badge badge--teal" style={{ marginBottom: 16 }}>✦ Core Feature</div>
                <h3 className="heading-xl" style={{ color: "var(--text-primary)", marginBottom: 12 }}>AX Explains Every Trade</h3>
                <p className="body-md" style={{ color: "var(--text-secondary)", marginBottom: 20 }}>
                  No black boxes. AX shows you exactly why it made each decision — in plain English you can understand.
                </p>
                <div className="ax-speech">
                  I bought ETH because RSI hit oversold at 24.6, MACD was crossing bullish, and no macro events were in the 48-hour window. All conditions aligned.
                </div>
              </div>
              <div>
                {signalSteps.map((step, i) => (
                  <div key={i} className="signal-step" style={{ padding: "8px 0" }}>
                    <div className="signal-icon signal-icon--pass">✓</div>
                    <div>
                      <div style={{ fontSize: 13, fontFamily: "var(--font-mono)", color: "var(--text-primary)" }}>{step.label}</div>
                      <div style={{ fontSize: 12, color: "var(--teal-700)", fontWeight: 500 }}>{step.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Macro Shield — 1×1 */}
          <div className="card card--amber" style={{ padding: "32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Shield size={20} style={{ color: "var(--amber-700)" }} />
              <div className="badge badge--amber">Macro Shield</div>
            </div>
            <h3 className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 8 }}>Auto-Protected</h3>
            <div style={{ background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.2)", borderRadius: 10, padding: 16, marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: "var(--amber-700)", fontWeight: 600, marginBottom: 4 }}>FOMC — Tomorrow</div>
              <div style={{ fontSize: 22, fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text-primary)" }}>14h 32m</div>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 4 }}>2 bots auto-paused</div>
            </div>
            <p style={{ fontSize: 13, color: "var(--text-secondary)" }}>Bot paused. I'll resume when safe.</p>
          </div>

          {/* Regime Detection — 1×1 */}
          <div className="card" style={{ padding: "32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <Activity size={20} style={{ color: "var(--violet-700)" }} />
              <div className="badge badge--violet">Regime AI</div>
            </div>
            <h3 className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 16 }}>Market Regime</h3>
            <div style={{
              padding: "12px 16px", borderRadius: 10,
              background: regimes[regimeIdx].bg,
              border: `1px solid ${regimes[regimeIdx].color}40`,
              transition: "all 0.5s ease",
              textAlign: "center",
            }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: regimes[regimeIdx].color, letterSpacing: "0.5px" }}>
                {regimes[regimeIdx].label}
              </div>
            </div>
            <p style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 12 }}>Detected every 15 min. Strategies auto-adapt.</p>
          </div>

          {/* Collective Intel — 2×1 */}
          <div className="card card--violet" style={{ gridColumn: "2 / 4", padding: "32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <Users size={20} style={{ color: "var(--violet-700)" }} />
              <div className="badge badge--violet">Collective Intel</div>
            </div>
            <h3 className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 20 }}>Hive Mind Intelligence</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {MOCK_COLLECTIVE_INTEL.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  {item.live && <div className="status-dot status-dot--active" />}
                  <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{item.icon} {item.stat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bot Health Score — 1×1 */}
          <div className="card" style={{ padding: "32px", textAlign: "center" }}>
            <div className="badge badge--teal" style={{ marginBottom: 16, display: "inline-flex" }}>Health Score</div>
            <div style={{ position: "relative", width: 100, height: 100, margin: "0 auto 16px" }}>
              <svg width="100" height="100" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--teal-700)" strokeWidth="8"
                  strokeDasharray="263.9" strokeDashoffset="46" strokeLinecap="round"
                  style={{ filter: "drop-shadow(0 0 6px rgba(0,201,167,0.5))" }} />
              </svg>
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 22, fontWeight: 700, color: "var(--text-primary)" }}>87</div>
                <div style={{ fontSize: 10, color: "var(--teal-700)", fontWeight: 600, textTransform: "uppercase" }}>Healthy</div>
              </div>
            </div>
            <p style={{ fontSize: 12, color: "var(--text-secondary)" }}>5 real-time metrics. Auto-pause if unhealthy.</p>
          </div>

          {/* Backtesting — 1×1 */}
          <div className="card" style={{ padding: "32px" }}>
            <div className="badge badge--subtle" style={{ marginBottom: 16, display: "inline-flex" }}>
              <BarChart3 size={12} style={{ marginRight: 4 }} /> Backtesting
            </div>
            <h3 className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 12 }}>Test Before You Trade</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {["2008 Financial Crisis", "COVID Crash 2020", "2021 Crypto Bull Run"].map((scenario, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", borderRadius: 8, background: "rgba(255,255,255,0.03)", fontSize: 12 }}>
                  <span style={{ color: "var(--text-secondary)" }}>{scenario}</span>
                  <span style={{ color: i === 1 ? "var(--crimson-700)" : "var(--teal-700)", fontFamily: "var(--font-mono)", fontWeight: 600 }}>
                    {i === 1 ? "-12.4%" : i === 0 ? "+8.2%" : "+184%"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── AX In Action ─────────────────────────────────────────────
function AXInActionSection() {
  const [visibleSteps, setVisibleSteps] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let step = 0;
        const interval = setInterval(() => {
          step++;
          setVisibleSteps(step);
          if (step >= 6) clearInterval(interval);
        }, 500);
      }
    }, { threshold: 0.3 });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const steps = [
    { icon: "📊", label: "RSI(4H) = 24.6", detail: "Oversold — reversal signal", pass: true },
    { icon: "📈", label: "MACD crossover detected", detail: "Momentum turning bullish", pass: true },
    { icon: "📦", label: "Volume 1.8× average", detail: "Buying pressure confirmed", pass: true },
    { icon: "🛡️", label: "Macro Shield check", detail: "No events in 48h window", pass: true },
    { icon: "⚖️", label: "Portfolio risk check", detail: "Position < 10% of portfolio", pass: true },
    { icon: "✅", label: "BUY ETH/USDT — 0.42 ETH @ $2,840", detail: "All conditions met", pass: true },
  ];

  return (
    <section ref={sectionRef} className="section" style={{ background: "var(--bg-surface)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div className="label-md" style={{ color: "var(--teal-700)", marginBottom: 16 }}>Transparency</div>
          <h2 className="display-sm" style={{ color: "var(--text-primary)" }}>Watch AX think in real-time</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          {/* Signal chain */}
          <div>
            <div className="card" style={{ padding: "32px" }}>
              <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", color: "var(--text-tertiary)", marginBottom: 20 }}>
                ETH/USDT — BUY Signal — 2h ago
              </div>
              {steps.map((step, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "flex-start", gap: 12,
                  padding: "10px 0",
                  borderBottom: i < steps.length - 1 ? "1px solid var(--border-subtle)" : "none",
                  opacity: visibleSteps > i ? 1 : 0,
                  transform: visibleSteps > i ? "translateX(0)" : "translateX(-12px)",
                  transition: "all 0.4s cubic-bezier(0.0, 0.0, 0.2, 1)",
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: i === steps.length - 1 ? "rgba(0,201,167,0.2)" : "rgba(0,201,167,0.1)",
                    border: "1px solid rgba(0,201,167,0.3)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, fontSize: 14,
                  }}>
                    {i < steps.length - 1 ? "✓" : "→"}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontFamily: "var(--font-mono)", color: i === steps.length - 1 ? "var(--teal-900)" : "var(--text-primary)", fontWeight: i === steps.length - 1 ? 700 : 400 }}>
                      {step.label}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 2 }}>{step.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AX side */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
            <AXCanvas state={visibleSteps >= 6 ? "success" : visibleSteps > 0 ? "talking" : "idle"} size={140} />
            <div style={{ width: "100%" }}>
              <AXSpeechPanel messages={[
                { text: "I've analyzed 5 conditions before making this trade. Every single one passed.", state: "talking", durationMs: 3000 },
                { text: "RSI was at 24.6 — extreme oversold. MACD started crossing bullish. Volume confirmed the move.", state: "talking", durationMs: 3500 },
                { text: "No macro events in the 48-hour window. All risk checks passed. I bought ETH.", state: "success" },
              ]} />
            </div>
            <div className="card" style={{ width: "100%", padding: "20px 24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 12, color: "var(--text-tertiary)", marginBottom: 4 }}>Current P&L on this trade</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 24, fontWeight: 700, color: "var(--teal-700)" }}>+₹7,560</div>
                  <div style={{ fontSize: 12, color: "var(--teal-700)", fontWeight: 600 }}>+6.3% since entry</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, color: "var(--text-tertiary)", marginBottom: 4 }}>Entry Price</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 16, color: "var(--text-primary)" }}>$2,840</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Macro Shield Timeline ─────────────────────────────────────
function MacroShieldSection() {
  const events = [
    { time: "T−48h", label: "AX detects FOMC", state: "info", desc: "Alert sent to you" },
    { time: "T−12h", label: "Warning escalated", state: "warn", desc: "Bots under watch" },
    { time: "T−2h", label: "Bots auto-paused", state: "alert", desc: "4 bots protected" },
    { time: "T+0h", label: "Fed announces rates", state: "danger", desc: "±5% BTC move" },
    { time: "T+6h", label: "Market stabilizes", state: "success", desc: "Bots resume" },
  ];

  const stateColors: Record<string, string> = {
    info: "var(--teal-700)", warn: "var(--amber-700)",
    alert: "var(--amber-700)", danger: "var(--crimson-700)", success: "var(--teal-700)",
  };

  return (
    <section className="section" style={{ background: "var(--bg-deep)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div className="label-md" style={{ color: "var(--amber-700)", marginBottom: 16 }}>
            <Shield size={12} style={{ display: "inline", marginRight: 6 }} />Macro Shield
          </div>
          <h2 className="display-sm" style={{ color: "var(--text-primary)", marginBottom: 16 }}>Protection before it hits</h2>
          <p className="body-lg" style={{ color: "var(--text-secondary)", maxWidth: 520, margin: "0 auto" }}>
            AX monitors FOMC, CPI, earnings, and 20+ other events. Your bots auto-pause before volatility strikes.
          </p>
        </div>

        <div style={{ position: "relative", padding: "40px 0" }}>
          {/* Timeline line */}
          <div style={{
            position: "absolute", top: "50%", left: "5%", right: "5%",
            height: 2, background: "linear-gradient(90deg, var(--teal-700), var(--amber-700), var(--crimson-700), var(--amber-700), var(--teal-700))",
            opacity: 0.4, transform: "translateY(-50%)",
          }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, position: "relative" }}>
            {events.map((event, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: `rgba(${stateColors[event.state] === "var(--teal-700)" ? "0,201,167" : stateColors[event.state] === "var(--amber-700)" ? "245,166,35" : "255,71,87"}, 0.15)`,
                  border: `2px solid ${stateColors[event.state]}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 14, zIndex: 1,
                  boxShadow: `0 0 16px ${stateColors[event.state]}40`,
                  animation: event.state === "alert" ? "pulse-teal 2s infinite" : undefined,
                }}>
                  {i === 2 ? <Shield size={16} style={{ color: stateColors[event.state] }} /> :
                    i === 3 ? "⚡" : i === 4 ? "✓" : "●"}
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: stateColors[event.state], fontWeight: 700, marginBottom: 4 }}>{event.time}</div>
                  <div style={{ fontSize: 13, color: "var(--text-primary)", fontWeight: 500, marginBottom: 4 }}>{event.label}</div>
                  <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{event.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 48, textAlign: "center" }}>
          <div className="card" style={{ display: "inline-flex", alignItems: "center", gap: 32, padding: "24px 48px" }}>
            <AXCanvas state="alert" size={60} />
            <div style={{ textAlign: "left" }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>Next Protected Event</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 22, color: "var(--amber-700)", fontWeight: 700 }}>FOMC — 14h 32m</div>
              <div style={{ fontSize: 12, color: "var(--text-tertiary)", marginTop: 4 }}>2 bots will auto-pause in 12h 32m</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Pricing ───────────────────────────────────────────────────
function PricingSection() {
  const [annual, setAnnual] = useState(false);

  const plans = [
    {
      name: "Starter", price: "Free", annualPrice: "Free",
      desc: "Perfect to get started",
      color: "var(--border-subtle)", glowClass: "",
      features: ["1 Active Bot", "AX Explanations", "Macro Shield", "Bot Health Score", "Paper Trading", "Community Support"],
      cta: "Start Free", ctaClass: "btn--ghost",
    },
    {
      name: "Pro", price: "₹999", annualPrice: "₹799",
      desc: "For serious traders", badge: "Most Popular",
      color: "var(--border-accent)", glowClass: "card--active",
      features: ["5 Active Bots", "AX Explanations", "Macro Shield", "5 Backtest Scenarios", "Collective Intel", "Regime Detection", "Health Alerts", "24h Email Support"],
      cta: "Start Pro", ctaClass: "btn--primary",
    },
    {
      name: "Elite", price: "₹2,999", annualPrice: "₹2,399",
      desc: "For professional traders",
      color: "var(--border-violet)", glowClass: "card--violet",
      features: ["Unlimited Bots", "AX Explanations", "Macro Shield", "All + Custom Backtests", "Collective Intel", "Regime Detection", "Full Analytics", "API Access", "Dedicated Support"],
      cta: "Go Elite", ctaClass: "btn--violet",
    },
  ];

  return (
    <section id="pricing" className="section" style={{ background: "var(--bg-void)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="label-md" style={{ color: "var(--teal-700)", marginBottom: 16 }}>Pricing</div>
          <h2 className="display-sm" style={{ color: "var(--text-primary)", marginBottom: 24 }}>Start free. Scale when ready.</h2>

          {/* Annual toggle */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "var(--bg-raised)", border: "1px solid var(--border-subtle)", borderRadius: 99, padding: "6px 16px" }}>
            <span style={{ fontSize: 13, color: !annual ? "var(--text-primary)" : "var(--text-secondary)", fontWeight: !annual ? 600 : 400 }}>Monthly</span>
            <div
              onClick={() => setAnnual(a => !a)}
              style={{
                width: 40, height: 22, borderRadius: 99,
                background: annual ? "var(--teal-700)" : "rgba(255,255,255,0.1)",
                cursor: "pointer", position: "relative", transition: "background 0.25s",
              }}
            >
              <div style={{
                position: "absolute", top: 3, left: annual ? 21 : 3,
                width: 16, height: 16, borderRadius: "50%", background: "#fff",
                transition: "left 0.25s var(--ease-spring)",
              }} />
            </div>
            <span style={{ fontSize: 13, color: annual ? "var(--text-primary)" : "var(--text-secondary)", fontWeight: annual ? 600 : 400 }}>Annual</span>
            {annual && <span className="badge badge--teal">Save 20%</span>}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {plans.map(plan => (
            <div key={plan.name} className={`card ${plan.glowClass}`} style={{ padding: "36px", position: "relative" }}>
              {plan.badge && (
                <div style={{
                  position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                  background: "var(--teal-700)", color: "#000", padding: "4px 16px",
                  borderRadius: 99, fontSize: 11, fontWeight: 700, letterSpacing: "0.5px", whiteSpace: "nowrap",
                }}>
                  ⭐ {plan.badge}
                </div>
              )}
              <div className="heading-sm" style={{ color: "var(--text-tertiary)", marginBottom: 8 }}>{plan.name}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 36, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
                {annual ? plan.annualPrice : plan.price}
                {plan.price !== "Free" && <span style={{ fontSize: 14, fontWeight: 400, color: "var(--text-tertiary)" }}>/mo</span>}
              </div>
              <div style={{ fontSize: 13, color: "var(--text-tertiary)", marginBottom: 28 }}>{plan.desc}</div>
              <Link href="/auth/signup" style={{ textDecoration: "none" }}>
                <button className={`btn ${plan.ctaClass}`} style={{ width: "100%", marginBottom: 28 }}>{plan.cta} →</button>
              </Link>
              <div className="divider" style={{ marginBottom: 24 }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {plan.features.map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Check size={14} style={{ color: "var(--teal-700)", flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p style={{ textAlign: "center", fontSize: 13, color: "var(--text-tertiary)", marginTop: 32 }}>
          No credit card required · Cancel anytime · INR billing available
        </p>
      </div>
    </section>
  );
}

// ── Final CTA ─────────────────────────────────────────────────
function FinalCTASection() {
  return (
    <section className="section" style={{ background: "var(--bg-void)", textAlign: "center" }}>
      <div className="container">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 32 }}>
          <AXCanvas state="idle" size={160} />
          <div>
            <h2 className="display-sm" style={{ color: "var(--text-primary)", marginBottom: 16 }}>Ready to trade smarter?</h2>
            <p className="body-lg" style={{ color: "var(--text-secondary)", marginBottom: 40 }}>
              Join 12,000+ traders who let AX handle the complexity.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <Link href="/dashboard">
                <button className="btn btn--primary btn--lg">Start for Free →</button>
              </Link>
              <button className="btn btn--ghost btn--lg" onClick={() => alert("Demo scheduling modal would open here!")}>Book a Demo</button>
            </div>
            <p style={{ marginTop: 20, fontSize: 12, color: "var(--text-tertiary)" }}>
              No credit card · No commitment · Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "var(--bg-void)", borderTop: "1px solid var(--border-subtle)", padding: "64px 0 40px" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 64 }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "var(--text-primary)", fontFamily: "var(--font-display)", marginBottom: 12 }}>
              AX<span className="gradient-teal">ON</span>
            </div>
            <p style={{ fontSize: 13, color: "var(--text-tertiary)", lineHeight: 1.7, maxWidth: 280 }}>
              The AI trading bot platform that explains every decision. Trade smarter, sleep better.
            </p>
          </div>
          {[
            { title: "Product", links: ["Features", "Pricing", "Backtesting", "API Docs", "Changelog"] },
            { title: "Exchanges", links: ["Binance", "Coinbase", "Kraken", "Bybit", "WazirX"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Contact", "Privacy Policy"] },
          ].map(col => (
            <div key={col.title}>
              <div className="label-sm" style={{ color: "var(--text-tertiary)", marginBottom: 16 }}>{col.title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map(link => (
                  <a key={link} href="#" style={{ fontSize: 13, color: "var(--text-secondary)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}>
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="divider" style={{ marginBottom: 28 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 12, color: "var(--text-tertiary)" }}>© 2025 AXON Technologies. Not financial advice. Trade at your own risk.</div>
          <div style={{ display: "flex", gap: 16 }}>
            {["Twitter", "Discord", "Telegram"].map(s => (
              <a key={s} href="#" style={{ fontSize: 12, color: "var(--text-tertiary)", textDecoration: "none" }}>{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── Nav ───────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(5,5,8,0.9)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border-subtle)" : "1px solid transparent",
      padding: "0 40px",
      height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
      transition: "all 0.3s",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
          AX<span className="gradient-teal">ON</span>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {[
            { label: "Features", href: "#features" },
            { label: "How it Works", href: "#how-it-works" },
            { label: "Pricing", href: "#pricing" }
          ].map(item => (
            <a key={item.label} href={item.href} style={{ fontSize: 13, color: "var(--text-secondary)", textDecoration: "none", padding: "6px 12px", borderRadius: 8, transition: "background 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Link href="/auth/login">
          <button className="btn btn--ghost btn--sm">Log In</button>
        </Link>
        <Link href="/dashboard">
          <button className="btn btn--primary btn--sm">Start Free →</button>
        </Link>
      </div>
    </nav>
  );
}

// ── Main Landing Page ─────────────────────────────────────────
export default function LandingPage() {
  return (
    <div style={{ background: "var(--bg-void)" }}>
      <Nav />
      <HeroSection />
      <SocialProofSection />
      <HowItWorksSection />
      <FeaturesSection />
      <AXInActionSection />
      <MacroShieldSection />
      <PricingSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
}
