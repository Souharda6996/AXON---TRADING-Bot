"use client";

import { useState, useEffect } from "react";
import { MOCK_MARKET_DATA, MOCK_REGIME } from "@/lib/mock-data";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

// Simulate live price updates
function useLivePrices() {
  const [prices, setPrices] = useState(MOCK_MARKET_DATA.map(m => ({ ...m })));
  useEffect(() => {
    const t = setInterval(() => {
      setPrices(prev => prev.map(m => ({
        ...m,
        price: m.price * (1 + (Math.random() - 0.5) * 0.002),
        change24h: m.change24h + (Math.random() - 0.5) * 0.05,
      })));
    }, 1500);
    return () => clearInterval(t);
  }, []);
  return prices;
}

const FEAR_GREED_COLORS = ["var(--crimson-700)", "var(--crimson-700)", "var(--amber-700)", "var(--amber-700)", "var(--teal-700)", "var(--teal-700)"];

export default function MarketsPage() {
  const prices = useLivePrices();
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setLastUpdate(new Date()), 1500);
    return () => clearInterval(t);
  }, []);

  const regimeClass = MOCK_REGIME.current === "TRENDING_BULLISH" ? "regime--bull" : MOCK_REGIME.current === "TRENDING_BEARISH" ? "regime--bear" : MOCK_REGIME.current === "RANGING_NEUTRAL" ? "regime--range" : "regime--vol";

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 className="heading-xl" style={{ color: "var(--text-primary)", marginBottom: 4 }}>Markets</h1>
          <p style={{ fontSize: 13, color: "var(--text-tertiary)" }}>
            Live prices · Updated {lastUpdate.toLocaleTimeString()}
            <span style={{ marginLeft: 8 }} className="status-dot status-dot--active" />
          </p>
        </div>
      </div>

      {/* Regime banner */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Market Regime", value: MOCK_REGIME.current.replace("_", " "), badgeClass: regimeClass },
          { label: "BTC Dominance", value: `${MOCK_REGIME.btcDominance}%`, color: "var(--text-primary)" },
          { label: "Fear & Greed", value: `${MOCK_REGIME.fearGreed} — ${MOCK_REGIME.fearGreedLabel}`, color: MOCK_REGIME.fearGreed > 60 ? "var(--teal-700)" : MOCK_REGIME.fearGreed > 40 ? "var(--amber-700)" : "var(--crimson-700)" },
          { label: "Altcoin Season", value: `${MOCK_REGIME.altcoinSeason}/100`, color: "var(--text-primary)" },
        ].map(stat => (
          <div key={stat.label} className="card" style={{ padding: "16px 20px" }}>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 8 }}>{stat.label}</div>
            {stat.badgeClass ? (
              <div className={`badge ${stat.badgeClass}`} style={{ fontSize: 12, padding: "4px 10px" }}>{stat.value}</div>
            ) : (
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 16, fontWeight: 700, color: stat.color }}>{stat.value}</div>
            )}
          </div>
        ))}
      </div>

      {/* Prices table */}
      <div className="card" style={{ overflow: "hidden" }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="heading-md" style={{ color: "var(--text-primary)" }}>Crypto Prices</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--teal-700)" }}>
            <div className="status-dot status-dot--active" style={{ width: 6, height: 6 }} /> Live
          </div>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Asset</th>
              <th>Price (USD)</th>
              <th>24h Change</th>
              <th>Volume 24h</th>
              <th>Market Cap</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {prices.map((coin, i) => {
              const positive = coin.change24h >= 0;
              return (
                <tr key={coin.symbol} style={{ transition: "background 0.5s" }}>
                  <td style={{ color: "var(--text-tertiary)", fontFamily: "var(--font-mono)", fontSize: 12 }}>{i + 1}</td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: "50%",
                        background: `linear-gradient(135deg, var(--teal-700), var(--violet-700))`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 700, color: "#fff", flexShrink: 0,
                      }}>{coin.symbol.slice(0, 2)}</div>
                      <div>
                        <div style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: 14 }}>{coin.symbol}</div>
                        <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{coin.symbol === "BTC" ? "Bitcoin" : coin.symbol === "ETH" ? "Ethereum" : coin.symbol === "SOL" ? "Solana" : coin.symbol}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>
                    ${coin.price.toLocaleString("en-US", { minimumFractionDigits: coin.price > 1000 ? 0 : coin.price > 1 ? 2 : 4, maximumFractionDigits: coin.price > 1000 ? 0 : coin.price > 1 ? 2 : 4 })}
                  </td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      {positive ? <TrendingUp size={12} style={{ color: "var(--teal-700)" }} /> : <TrendingDown size={12} style={{ color: "var(--crimson-700)" }} />}
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600, color: positive ? "var(--teal-700)" : "var(--crimson-700)" }}>
                        {positive ? "+" : ""}{coin.change24h.toFixed(2)}%
                      </span>
                    </div>
                  </td>
                  <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-secondary)" }}>
                    ${(coin.volume24h / 1e9).toFixed(1)}B
                  </td>
                  <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-secondary)" }}>
                    ${(coin.marketCap / 1e9).toFixed(0)}B
                  </td>
                  <td>
                    <button className="btn btn--ghost btn--sm" style={{ fontSize: 11, padding: "4px 12px" }}>Trade</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
