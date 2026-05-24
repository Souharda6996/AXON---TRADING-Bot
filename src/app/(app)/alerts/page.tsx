"use client";

import { useState } from "react";
import Link from "next/link";
import AXCanvas, { AXState } from "@/components/ax/AXCanvas";
import { MOCK_ALERTS, Alert } from "@/lib/mock-data";
import { timeAgo } from "@/lib/utils";
import { Bell, Shield, TrendingUp, AlertTriangle, Zap, Check, X, Bot, ExternalLink } from "lucide-react";

const ALERT_ICONS: Record<Alert["type"], React.ReactNode> = {
  macro: <Shield size={16} />,
  trade: <TrendingUp size={16} />,
  health: <AlertTriangle size={16} />,
  regime: <Zap size={16} />,
  error: <X size={16} />,
};

const ALERT_COLORS: Record<Alert["priority"], string> = {
  high:   "var(--crimson-700)",
  medium: "var(--amber-700)",
  low:    "var(--teal-700)",
};

const AX_STATES: Record<Alert["type"], AXState> = {
  macro: "alert",
  trade: "success",
  health: "alert",
  regime: "talking",
  error: "danger",
};

export default function AlertsPage() {
  const [alerts, setAlerts] = useState(MOCK_ALERTS);
  const [filter, setFilter] = useState<"all" | "unread" | Alert["type"]>("all");

  const markRead = (id: string) => setAlerts(a => a.map(alert => alert.id === id ? { ...alert, read: true } : alert));
  const markAllRead = () => setAlerts(a => a.map(alert => ({ ...alert, read: true })));

  const filtered = alerts.filter(a => {
    if (filter === "unread") return !a.read;
    if (filter === "all") return true;
    return a.type === filter;
  });

  const unreadCount = alerts.filter(a => !a.read).length;

  // Group by time
  const unread = filtered.filter(a => !a.read);
  const today = filtered.filter(a => a.read && (Date.now() - a.timestamp.getTime()) < 86400000);
  const older = filtered.filter(a => a.read && (Date.now() - a.timestamp.getTime()) >= 86400000);

  const AlertCard = ({ alert }: { alert: Alert }) => (
    <div style={{
      background: alert.read ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.04)",
      border: `1px solid ${alert.read ? "var(--border-subtle)" : ALERT_COLORS[alert.priority] + "40"}`,
      borderLeft: `3px solid ${ALERT_COLORS[alert.priority]}`,
      borderRadius: 12, padding: "20px 24px", marginBottom: 8,
      transition: "all 0.2s",
    }}>
      <div style={{ display: "flex", gap: 16 }}>
        {/* AX */}
        <div style={{ flexShrink: 0, paddingTop: 4 }}>
          <AXCanvas state={AX_STATES[alert.type]} size={48} />
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: ALERT_COLORS[alert.priority] }}>{ALERT_ICONS[alert.type]}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{alert.title}</span>
              {!alert.read && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--crimson-700)", animation: "pulse-crimson 1.5s infinite" }} />}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{timeAgo(alert.timestamp)}</span>
              {!alert.read && (
                <button onClick={() => markRead(alert.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-tertiary)", padding: 4 }}>
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* AX Message as speech bubble */}
          <div style={{
            background: `rgba(${alert.type === "error" ? "255,71,87" : alert.type === "macro" ? "245,166,35" : alert.type === "trade" ? "0,201,167" : "108,99,255"},0.06)`,
            border: `1px solid rgba(${alert.type === "error" ? "255,71,87" : alert.type === "macro" ? "245,166,35" : alert.type === "trade" ? "0,201,167" : "108,99,255"},0.15)`,
            borderRadius: 10, padding: "12px 14px", marginBottom: 14,
            fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6,
          }}>
            "{alert.axMessage}"
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 8 }}>
            {alert.botId && (
              <Link href={`/bots/${alert.botId}`} style={{ textDecoration: "none" }}>
                <button className="btn btn--ghost btn--sm"><Bot size={12} /> View Bot</button>
              </Link>
            )}
            <button className="btn btn--ghost btn--sm"><Bell size={12} /> Ask AX</button>
            {!alert.read && (
              <button className="btn btn--ghost btn--sm" onClick={() => markRead(alert.id)}>
                <Check size={12} /> Dismiss
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const SectionHeader = ({ title, count }: { title: string; count: number }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 24, marginBottom: 12 }}>
      <div className="label-sm" style={{ color: "var(--text-tertiary)" }}>{title}</div>
      <div style={{ fontSize: 11, background: "rgba(255,255,255,0.08)", color: "var(--text-tertiary)", borderRadius: 99, padding: "2px 8px", fontFamily: "var(--font-mono)" }}>{count}</div>
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 className="heading-xl" style={{ color: "var(--text-primary)", marginBottom: 4 }}>Alerts</h1>
          <p style={{ fontSize: 13, color: "var(--text-tertiary)" }}>{unreadCount} unread · {alerts.length} total</p>
        </div>
        {unreadCount > 0 && (
          <button className="btn btn--ghost btn--sm" onClick={markAllRead}><Check size={14} /> Mark all read</button>
        )}
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {(["all", "unread", "macro", "trade", "health", "regime", "error"] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: "5px 12px", borderRadius: 8, fontSize: 12, fontWeight: 500,
            border: `1px solid ${filter === f ? "var(--teal-700)" : "var(--border-subtle)"}`,
            background: filter === f ? "rgba(0,201,167,0.1)" : "transparent",
            color: filter === f ? "var(--teal-700)" : "var(--text-secondary)",
            cursor: "pointer", textTransform: "capitalize", transition: "all 0.15s",
          }}>{f}</button>
        ))}
      </div>

      {/* Alert groups */}
      {unread.length > 0 && (
        <>
          <SectionHeader title="Unread" count={unread.length} />
          {unread.map(a => <AlertCard key={a.id} alert={a} />)}
        </>
      )}
      {today.length > 0 && (
        <>
          <SectionHeader title="Today" count={today.length} />
          {today.map(a => <AlertCard key={a.id} alert={a} />)}
        </>
      )}
      {older.length > 0 && (
        <>
          <SectionHeader title="Earlier" count={older.length} />
          {older.map(a => <AlertCard key={a.id} alert={a} />)}
        </>
      )}
      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "80px 0", color: "var(--text-tertiary)" }}>
          <Bell size={40} style={{ opacity: 0.3, marginBottom: 16 }} />
          <div style={{ fontSize: 16, color: "var(--text-secondary)" }}>No alerts</div>
          <div style={{ fontSize: 13, marginTop: 6 }}>AX will notify you here when something needs your attention.</div>
        </div>
      )}
    </div>
  );
}
