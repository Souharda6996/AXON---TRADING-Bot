"use client";

import { useState } from "react";
import { Shield, Key, Bell, User, Palette, Lock, ChevronRight, Check, Eye, EyeOff } from "lucide-react";

const EXCHANGES = [
  { id: "binance", name: "Binance", connected: true, key: "axon_Bk7...x9mQ", lastTest: "2h ago", status: "ok" },
  { id: "coinbase", name: "Coinbase", connected: true, key: "axon_Cb2...jL4K", lastTest: "6h ago", status: "ok" },
  { id: "kraken", name: "Kraken", connected: false, key: "", lastTest: "", status: "none" },
  { id: "bybit", name: "Bybit", connected: true, key: "axon_By9...eR2p", lastTest: "30m ago", status: "error" },
  { id: "wazirx", name: "WazirX", connected: false, key: "", lastTest: "", status: "none" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"profile" | "exchanges" | "notifications" | "shield" | "security">("profile");
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [riskLevel, setRiskLevel] = useState(3);
  const [notifications, setNotifications] = useState({
    trades: true, health: true, macro: true, regime: false, email: true, push: false,
  });
  const [shieldSettings, setShieldSettings] = useState({
    fomc: true, cpi: true, earnings: false, pauseHours: 2, resumeHours: 6, autoPause: true,
  });

  const tabs = [
    { id: "profile", label: "Profile", icon: <User size={15} /> },
    { id: "exchanges", label: "Exchanges", icon: <Key size={15} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={15} /> },
    { id: "shield", label: "Macro Shield", icon: <Shield size={15} /> },
    { id: "security", label: "Security", icon: <Lock size={15} /> },
  ] as const;

  const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
    <div onClick={() => onChange(!value)} style={{
      width: 40, height: 22, borderRadius: 99,
      background: value ? "var(--teal-700)" : "rgba(255,255,255,0.1)",
      cursor: "pointer", position: "relative", transition: "background 0.25s", flexShrink: 0,
    }}>
      <div style={{
        position: "absolute", top: 3, left: value ? 21 : 3,
        width: 16, height: 16, borderRadius: "50%", background: "#fff",
        transition: "left 0.25s var(--ease-spring)",
      }} />
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 className="heading-xl" style={{ color: "var(--text-primary)", marginBottom: 4 }}>Settings</h1>
        <p style={{ fontSize: 13, color: "var(--text-tertiary)" }}>Manage your account, exchanges, and preferences</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 20 }}>
        {/* Tab nav */}
        <div className="card" style={{ padding: "12px", height: "fit-content" }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              display: "flex", alignItems: "center", gap: 10, width: "100%",
              padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer",
              background: activeTab === tab.id ? "rgba(0,201,167,0.1)" : "transparent",
              color: activeTab === tab.id ? "var(--teal-700)" : "var(--text-secondary)",
              fontSize: 13, fontWeight: activeTab === tab.id ? 600 : 400,
              transition: "all 0.15s", textAlign: "left", marginBottom: 2,
            }}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div>
          {activeTab === "profile" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div className="card" style={{ padding: "28px" }}>
                <div className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 24 }}>Personal Information</div>
                <div style={{ display: "flex", gap: 16, marginBottom: 24, alignItems: "center" }}>
                  <div style={{
                    width: 72, height: 72, borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--teal-700), var(--violet-700))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 28, fontWeight: 700, color: "#fff",
                  }}>R</div>
                  <button className="btn btn--ghost btn--sm">Change Photo</button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {[
                    { label: "Full Name", value: "Rahul Sharma" },
                    { label: "Email", value: "rahul@example.com" },
                    { label: "Phone", value: "+91 98765 43210" },
                    { label: "Timezone", value: "Asia/Kolkata (IST)" },
                  ].map(field => (
                    <div key={field.label}>
                      <div style={{ fontSize: 12, color: "var(--text-tertiary)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{field.label}</div>
                      <input className="input" defaultValue={field.value} style={{ fontSize: 14 }} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: "28px" }}>
                <div className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 20 }}>Trading Profile</div>
                <div>
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                      <span style={{ color: "var(--text-secondary)" }}>Risk Tolerance</span>
                      <span style={{ fontFamily: "var(--font-mono)", color: "var(--text-primary)" }}>
                        {riskLevel === 1 ? "Conservative" : riskLevel === 2 ? "Moderate-Low" : riskLevel === 3 ? "Moderate" : riskLevel === 4 ? "Aggressive" : "Very Aggressive"}
                      </span>
                    </div>
                    <input type="range" min={1} max={5} value={riskLevel} onChange={e => setRiskLevel(parseInt(e.target.value))} style={{ width: "100%", accentColor: "var(--teal-700)" }} />
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--text-tertiary)", marginTop: 4 }}>
                      <span>Conservative</span><span>Very Aggressive</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {["Crypto", "DeFi", "Large Caps", "Altcoins"].map(tag => (
                      <div key={tag} className="badge badge--teal" style={{ cursor: "pointer" }}>{tag}</div>
                    ))}
                  </div>
                </div>
              </div>

              <button className="btn btn--primary" style={{ alignSelf: "flex-start" }} onClick={() => alert("Settings saved successfully!")}><Check size={14} /> Save Changes</button>
            </div>
          )}

          {activeTab === "exchanges" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {EXCHANGES.map(ex => (
                <div key={ex.id} className={`card ${ex.status === "error" ? "card--crimson" : ex.connected ? "card--active" : ""}`} style={{ padding: "20px 24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{
                        width: 40, height: 40, borderRadius: 10,
                        background: ex.connected ? "rgba(0,201,167,0.1)" : "rgba(255,255,255,0.05)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 12, fontWeight: 700, color: ex.connected ? "var(--teal-700)" : "var(--text-tertiary)",
                        border: `1px solid ${ex.connected ? "rgba(0,201,167,0.25)" : "var(--border-subtle)"}`,
                      }}>{ex.name.slice(0, 2).toUpperCase()}</div>
                      <div>
                        <div style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: 15 }}>{ex.name}</div>
                        {ex.connected ? (
                          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 2 }}>
                            <div className={`status-dot ${ex.status === "error" ? "status-dot--error" : "status-dot--active"}`} style={{ width: 6, height: 6 }} />
                            <span style={{ fontSize: 11, color: ex.status === "error" ? "var(--crimson-700)" : "var(--text-tertiary)" }}>
                              {ex.status === "error" ? "Connection error" : `Last tested: ${ex.lastTest}`}
                            </span>
                          </div>
                        ) : (
                          <div style={{ fontSize: 11, color: "var(--text-tertiary)", marginTop: 2 }}>Not connected</div>
                        )}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      {ex.connected && (
                        <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "rgba(255,255,255,0.04)", borderRadius: 8, border: "1px solid var(--border-subtle)" }}>
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-secondary)" }}>
                            {showKeys[ex.id] ? ex.key : ex.key.slice(0, 10) + "••••••"}
                          </span>
                          <button onClick={() => setShowKeys(k => ({ ...k, [ex.id]: !k[ex.id] }))} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-tertiary)", padding: 2 }}>
                            {showKeys[ex.id] ? <EyeOff size={12} /> : <Eye size={12} />}
                          </button>
                        </div>
                      )}
                      <button className={`btn btn--sm ${ex.connected ? "btn--ghost" : "btn--primary"}`}>
                        {ex.connected ? "Reconnect" : "Connect"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <div style={{ fontSize: 12, color: "var(--text-tertiary)", marginTop: 8, padding: "0 4px" }}>
                🔒 API keys are AES-256-GCM encrypted at rest. Only trade-permission keys are supported — we cannot withdraw funds.
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="card" style={{ padding: "28px" }}>
              <div className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 24 }}>Notification Preferences</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {[
                  { key: "trades" as const, label: "Trade Executions", desc: "Every BUY and SELL with AX explanation" },
                  { key: "health" as const, label: "Bot Health Alerts", desc: "When health score drops below 60" },
                  { key: "macro" as const, label: "Macro Shield Events", desc: "When bots are paused/resumed" },
                  { key: "regime" as const, label: "Regime Changes", desc: "When market regime shifts" },
                ].map((item, i, arr) => (
                  <div key={item.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--border-subtle)" : "none" }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)", marginBottom: 2 }}>{item.label}</div>
                      <div style={{ fontSize: 12, color: "var(--text-tertiary)" }}>{item.desc}</div>
                    </div>
                    <Toggle value={notifications[item.key]} onChange={v => setNotifications(n => ({ ...n, [item.key]: v }))} />
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 24, paddingTop: 24, borderTop: "1px solid var(--border-subtle)" }}>
                <div className="heading-sm" style={{ color: "var(--text-tertiary)", marginBottom: 16 }}>Delivery Methods</div>
                {[
                  { key: "email" as const, label: "Email Notifications" },
                  { key: "push" as const, label: "Push Notifications (App)" },
                ].map(item => (
                  <div key={item.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0" }}>
                    <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{item.label}</span>
                    <Toggle value={notifications[item.key]} onChange={v => setNotifications(n => ({ ...n, [item.key]: v }))} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "shield" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="card card--amber" style={{ padding: "28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <Shield size={20} style={{ color: "var(--amber-700)" }} />
                  <div className="heading-md" style={{ color: "var(--text-primary)" }}>Macro Shield Settings</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                  {[
                    { key: "autoPause" as const, label: "Auto-Pause Bots", desc: "Automatically pause all active bots before macro events" },
                    { key: "fomc" as const, label: "FOMC Meetings", desc: "Federal Reserve interest rate decisions" },
                    { key: "cpi" as const, label: "CPI Data Releases", desc: "Consumer Price Index inflation reports" },
                    { key: "earnings" as const, label: "Major Earnings", desc: "Coinbase, MicroStrategy, and crypto-related earnings" },
                  ].map((item, i, arr) => (
                    <div key={item.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--border-subtle)" : "none" }}>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)", marginBottom: 2 }}>{item.label}</div>
                        <div style={{ fontSize: 12, color: "var(--text-tertiary)" }}>{item.desc}</div>
                      </div>
                      <Toggle value={shieldSettings[item.key]} onChange={v => setShieldSettings(s => ({ ...s, [item.key]: v }))} />
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 8 }}>Pause {shieldSettings.pauseHours}h before event</div>
                    <input type="range" min={1} max={24} value={shieldSettings.pauseHours} onChange={e => setShieldSettings(s => ({ ...s, pauseHours: parseInt(e.target.value) }))} style={{ width: "100%", accentColor: "var(--amber-700)" }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 8 }}>Resume {shieldSettings.resumeHours}h after event</div>
                    <input type="range" min={1} max={24} value={shieldSettings.resumeHours} onChange={e => setShieldSettings(s => ({ ...s, resumeHours: parseInt(e.target.value) }))} style={{ width: "100%", accentColor: "var(--teal-700)" }} />
                  </div>
                </div>
              </div>

              <button className="btn btn--primary" style={{ alignSelf: "flex-start" }} onClick={() => alert("Macro Shield settings updated!")}><Check size={14} /> Save Shield Settings</button>
            </div>
          )}

          {activeTab === "security" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="card" style={{ padding: "28px" }}>
                <div className="heading-md" style={{ color: "var(--text-primary)", marginBottom: 20 }}>Change Password</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 400 }}>
                  <input className="input" type="password" placeholder="Current password" />
                  <input className="input" type="password" placeholder="New password" />
                  <input className="input" type="password" placeholder="Confirm new password" />
                  <button className="btn btn--primary" style={{ alignSelf: "flex-start" }} onClick={() => alert("Password update link sent to email.")}>Update Password</button>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", background: "rgba(255,255,255,0.02)", border: "1px solid var(--border-subtle)", borderRadius: 12, marginTop: 24 }}>
                  <div>
                    <div style={{ fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>Two-Factor Authentication</div>
                    <div style={{ fontSize: 13, color: "var(--text-tertiary)" }}>Add an extra layer of security</div>
                  </div>
                  <button className="btn btn--primary btn--sm" onClick={() => alert("2FA setup initiated.")}>Enable 2FA</button>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", background: "rgba(255,71,87,0.05)", border: "1px solid rgba(255,71,87,0.2)", borderRadius: 12, marginTop: 16 }}>
                  <div>
                    <div style={{ fontWeight: 600, color: "var(--crimson-700)", marginBottom: 4 }}>Delete Account</div>
                    <div style={{ fontSize: 13, color: "var(--text-tertiary)" }}>Permanently delete your account and data</div>
                  </div>
                  <button className="btn btn--sm" style={{ background: "rgba(255,71,87,0.1)", border: "1px solid rgba(255,71,87,0.3)", color: "var(--crimson-700)" }} onClick={() => confirm("Are you sure you want to delete your account?")}>Delete Account</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
