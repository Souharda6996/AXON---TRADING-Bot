// ═══ AXON MOCK DATA LAYER ═══════════════════════════════════════
// Realistic mock data for all app pages

export type BotStatus = "active" | "paused" | "shield" | "error" | "inactive";
export type MarketRegime = "TRENDING_BULLISH" | "TRENDING_BEARISH" | "RANGING_NEUTRAL" | "HIGH_VOLATILITY";
export type AXState = "idle" | "thinking" | "success" | "alert" | "danger" | "talking" | "sleeping" | "waking" | "hover";
export type TradeType = "BUY" | "SELL";
export type AlertType = "macro" | "trade" | "health" | "regime" | "error";

export interface SparklinePoint { time: string; value: number; }

export interface Bot {
  id: string;
  name: string;
  pair: string;
  strategy: "DCA" | "GRID" | "MOMENTUM" | "MEAN_REVERSION" | "CUSTOM";
  status: BotStatus;
  pnlINR: number;
  pnlPercent: number;
  allocation: number;
  health: number;
  trades: number;
  winRate: number;
  lastActivity: Date;
  sparkline: SparklinePoint[];
  axComment: string;
  exchange: string;
  takeProfit: number;
  stopLoss: number;
  createdAt: Date;
  healthBreakdown: {
    drawdown: number;
    signalQuality: number;
    regimeFitness: number;
    feeDrag: number;
    winRateTrend: number;
  };
}

export interface Trade {
  id: string;
  botId: string;
  botName: string;
  pair: string;
  type: TradeType;
  amount: number;
  price: number;
  priceINR: number;
  pnlINR: number;
  pnlPercent: number;
  timestamp: Date;
  signalChain: SignalStep[];
  axExplanation: string;
}

export interface SignalStep {
  step: number;
  type: "signal" | "condition" | "risk_check" | "macro_check" | "decision";
  label: string;
  condition: string;
  result: "pass" | "fail" | "warn" | "info";
  plainEnglish: string;
}

export interface Alert {
  id: string;
  type: AlertType;
  title: string;
  axMessage: string;
  timestamp: Date;
  read: boolean;
  botId?: string;
  priority: "high" | "medium" | "low";
}

export interface MacroEvent {
  id: string;
  name: string;
  date: Date;
  impact: "HIGH" | "MEDIUM" | "LOW";
  shieldActive: boolean;
  botsAffected: number;
  description: string;
}

export interface MarketData {
  symbol: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
}

// ── Sparkline generator ───────────────────────────────────────
function generateSparkline(baseValue: number, trend: "up" | "down" | "flat", points = 20): SparklinePoint[] {
  const data: SparklinePoint[] = [];
  let value = baseValue;
  for (let i = 0; i < points; i++) {
    const trendBias = trend === "up" ? 0.006 : trend === "down" ? -0.006 : 0;
    value *= 1 + trendBias + (Math.random() - 0.48) * 0.02;
    data.push({ time: `${i}`, value: Math.round(value) });
  }
  return data;
}

// ── Bots ─────────────────────────────────────────────────────
export const MOCK_BOTS: Bot[] = [
  {
    id: "bot-1",
    name: "ETH Momentum Pro",
    pair: "ETH/USDT",
    strategy: "MOMENTUM",
    status: "active",
    pnlINR: 21480,
    pnlPercent: 12.4,
    allocation: 10,
    health: 87,
    trades: 47,
    winRate: 68,
    lastActivity: new Date(Date.now() - 2 * 3600000),
    sparkline: generateSparkline(160000, "up"),
    axComment: "Looking strong — ETH momentum is building. MACD crossed bullishly 2h ago.",
    exchange: "Binance",
    takeProfit: 8,
    stopLoss: 4,
    createdAt: new Date(Date.now() - 45 * 86400000),
    healthBreakdown: { drawdown: 88, signalQuality: 74, regimeFitness: 85, feeDrag: 92, winRateTrend: 80 },
  },
  {
    id: "bot-2",
    name: "BTC Grid Master",
    pair: "BTC/USDT",
    strategy: "GRID",
    status: "shield",
    pnlINR: -1840,
    pnlPercent: -0.8,
    allocation: 20,
    health: 62,
    trades: 234,
    winRate: 71,
    lastActivity: new Date(Date.now() - 6 * 3600000),
    sparkline: generateSparkline(230000, "flat"),
    axComment: "I've paused this bot — FOMC is in 14 hours. Better safe than sorry.",
    exchange: "Coinbase",
    takeProfit: 2,
    stopLoss: 1,
    createdAt: new Date(Date.now() - 90 * 86400000),
    healthBreakdown: { drawdown: 72, signalQuality: 65, regimeFitness: 58, feeDrag: 88, winRateTrend: 55 },
  },
  {
    id: "bot-3",
    name: "SOL DCA Weekly",
    pair: "SOL/USDT",
    strategy: "DCA",
    status: "active",
    pnlINR: 8920,
    pnlPercent: 7.2,
    allocation: 8,
    health: 91,
    trades: 12,
    winRate: 100,
    lastActivity: new Date(Date.now() - 24 * 3600000),
    sparkline: generateSparkline(120000, "up"),
    axComment: "Dollar cost averaging perfectly. Next buy scheduled in 6 days.",
    exchange: "WazirX",
    takeProfit: 0,
    stopLoss: 15,
    createdAt: new Date(Date.now() - 12 * 86400000),
    healthBreakdown: { drawdown: 95, signalQuality: 90, regimeFitness: 88, feeDrag: 95, winRateTrend: 92 },
  },
  {
    id: "bot-4",
    name: "AVAX Mean Rev",
    pair: "AVAX/USDT",
    strategy: "MEAN_REVERSION",
    status: "paused",
    pnlINR: 3200,
    pnlPercent: 4.1,
    allocation: 5,
    health: 55,
    trades: 18,
    winRate: 56,
    lastActivity: new Date(Date.now() - 18 * 3600000),
    sparkline: generateSparkline(78000, "down"),
    axComment: "Win rate dropped below my comfort zone. Paused for review.",
    exchange: "Kraken",
    takeProfit: 6,
    stopLoss: 3,
    createdAt: new Date(Date.now() - 30 * 86400000),
    healthBreakdown: { drawdown: 60, signalQuality: 45, regimeFitness: 52, feeDrag: 78, winRateTrend: 40 },
  },
  {
    id: "bot-5",
    name: "MATIC Scalper",
    pair: "MATIC/USDT",
    strategy: "CUSTOM",
    status: "error",
    pnlINR: -560,
    pnlPercent: -1.2,
    allocation: 3,
    health: 28,
    trades: 89,
    winRate: 48,
    lastActivity: new Date(Date.now() - 30 * 60000),
    sparkline: generateSparkline(45000, "down"),
    axComment: "Exchange API returned an error. Check your Bybit connection.",
    exchange: "Bybit",
    takeProfit: 1.5,
    stopLoss: 0.8,
    createdAt: new Date(Date.now() - 7 * 86400000),
    healthBreakdown: { drawdown: 25, signalQuality: 30, regimeFitness: 28, feeDrag: 45, winRateTrend: 22 },
  },
];

// ── Signal Chain Examples ─────────────────────────────────────
export const SIGNAL_CHAIN_ETH_BUY: SignalStep[] = [
  { step: 1, type: "signal", label: "RSI Check", condition: "RSI(4H) = 24.6", result: "pass", plainEnglish: "ETH is oversold on the 4-hour chart — typically a reversal signal" },
  { step: 2, type: "signal", label: "MACD Crossover", condition: "MACD line crossed signal (bullish)", result: "pass", plainEnglish: "Momentum is turning bullish — buyers are taking control" },
  { step: 3, type: "condition", label: "Volume Confirm", condition: "Volume 1.8× 20-period avg", result: "pass", plainEnglish: "Strong buying volume confirms the signal — not a false breakout" },
  { step: 4, type: "macro_check", label: "Macro Shield", condition: "No events in 48h window", result: "pass", plainEnglish: "No major economic events coming — clear to trade" },
  { step: 5, type: "risk_check", label: "Portfolio Risk", condition: "Position < 10% of portfolio", result: "pass", plainEnglish: "Trade stays within your risk limits" },
  { step: 6, type: "decision", label: "Execute BUY", condition: "All checks passed", result: "pass", plainEnglish: "Bought ETH because it was oversold with bullish momentum — conditions were ideal" },
];

export const SIGNAL_CHAIN_BTC_HOLD: SignalStep[] = [
  { step: 1, type: "signal", label: "RSI Check", condition: "RSI(1H) = 52.3", result: "info", plainEnglish: "RSI is neutral — neither overbought nor oversold" },
  { step: 2, type: "macro_check", label: "Macro Shield", condition: "FOMC in 14 hours", result: "warn", plainEnglish: "Fed meeting too close — high volatility risk" },
  { step: 3, type: "decision", label: "HOLD — No Action", condition: "Macro risk blocks entry", result: "warn", plainEnglish: "Holding position — macro risk too high to enter new trades" },
];

// ── Trades ────────────────────────────────────────────────────
export const MOCK_TRADES: Trade[] = [
  {
    id: "t1", botId: "bot-1", botName: "ETH Momentum Pro", pair: "ETH/USDT",
    type: "BUY", amount: 0.42, price: 2840, priceINR: 236640,
    pnlINR: 0, pnlPercent: 0, timestamp: new Date(Date.now() - 2 * 3600000),
    signalChain: SIGNAL_CHAIN_ETH_BUY,
    axExplanation: "I bought ETH because RSI hit oversold territory at 24.6 and MACD was crossing bullishly. Volume confirmed the move. All risk checks passed.",
  },
  {
    id: "t2", botId: "bot-1", botName: "ETH Momentum Pro", pair: "ETH/USDT",
    type: "SELL", amount: 0.38, price: 3020, priceINR: 251667,
    pnlINR: 7560, pnlPercent: 6.3, timestamp: new Date(Date.now() - 18 * 3600000),
    signalChain: SIGNAL_CHAIN_ETH_BUY,
    axExplanation: "Take-profit triggered at 6.3% gain. ETH hit overbought RSI at 71. I locked in profits before a potential reversal.",
  },
  {
    id: "t3", botId: "bot-2", botName: "BTC Grid Master", pair: "BTC/USDT",
    type: "BUY", amount: 0.008, price: 67200, priceINR: 5599680,
    pnlINR: 0, pnlPercent: 0, timestamp: new Date(Date.now() - 6 * 3600000),
    signalChain: SIGNAL_CHAIN_BTC_HOLD,
    axExplanation: "Grid bot placed buy order at the lower grid line. This is automatic — part of the grid strategy.",
  },
  {
    id: "t4", botId: "bot-3", botName: "SOL DCA Weekly", pair: "SOL/USDT",
    type: "BUY", amount: 8.5, price: 142, priceINR: 11830,
    pnlINR: 2840, pnlPercent: 8.2, timestamp: new Date(Date.now() - 24 * 3600000),
    signalChain: SIGNAL_CHAIN_ETH_BUY,
    axExplanation: "Weekly DCA buy executed. Averaging into SOL at $142. Long-term accumulation strategy — price doesn't matter much short-term.",
  },
  {
    id: "t5", botId: "bot-1", botName: "ETH Momentum Pro", pair: "ETH/USDT",
    type: "SELL", amount: 0.25, price: 2640, priceINR: 219900,
    pnlINR: -3200, pnlPercent: -3.8, timestamp: new Date(Date.now() - 36 * 3600000),
    signalChain: SIGNAL_CHAIN_BTC_HOLD,
    axExplanation: "Stop-loss triggered at -3.8%. ETH broke below support. I cut the loss to protect your capital.",
  },
];

// ── Alerts ────────────────────────────────────────────────────
export const MOCK_ALERTS: Alert[] = [
  {
    id: "a1", type: "macro", title: "FOMC Rate Decision — Tomorrow",
    axMessage: "I've paused your BTC Grid Master bot to protect it from potential FOMC volatility. The Fed decision is in 14 hours. I'll resume automatically once the market stabilizes.",
    timestamp: new Date(Date.now() - 30 * 60000), read: false, botId: "bot-2", priority: "high",
  },
  {
    id: "a2", type: "trade", title: "ETH/USDT BUY Executed",
    axMessage: "I bought 0.42 ETH at $2,840. RSI was at 24.6 (oversold) and MACD just crossed bullishly. All risk checks passed. Looking good!",
    timestamp: new Date(Date.now() - 2 * 3600000), read: false, botId: "bot-1", priority: "medium",
  },
  {
    id: "a3", type: "health", title: "AVAX Bot Health Dropped to 55",
    axMessage: "Your AVAX Mean Reversion bot's health score dropped to 55 — mostly due to declining win rate over the last 7 days. I've paused it for your review.",
    timestamp: new Date(Date.now() - 5 * 3600000), read: true, botId: "bot-4", priority: "medium",
  },
  {
    id: "a4", type: "error", title: "Bybit API Connection Error",
    axMessage: "Your MATIC Scalper can't reach Bybit's API. This might be a temporary issue or your API key might have expired. Please check your connection in Settings.",
    timestamp: new Date(Date.now() - 30 * 60000), read: false, botId: "bot-5", priority: "high",
  },
  {
    id: "a5", type: "regime", title: "Market Regime: Trending Bullish",
    axMessage: "BTC dominance is falling and Fear & Greed index hit 68. The market has shifted to TRENDING BULLISH. Your momentum bots are perfectly positioned for this.",
    timestamp: new Date(Date.now() - 8 * 3600000), read: true, priority: "low",
  },
  {
    id: "a6", type: "trade", title: "SOL DCA Buy Executed",
    axMessage: "Weekly DCA buy: 8.5 SOL at $142. Your SOL position is growing nicely. Long-term accumulation is on track.",
    timestamp: new Date(Date.now() - 24 * 3600000), read: true, botId: "bot-3", priority: "low",
  },
  {
    id: "a7", type: "macro", title: "CPI Data Release — 5 Days",
    axMessage: "US CPI data drops in 5 days. I'll start assessing whether to pause your bots 48 hours before. I'll keep you updated.",
    timestamp: new Date(Date.now() - 2 * 86400000), read: true, priority: "medium",
  },
];

// ── Macro Events ──────────────────────────────────────────────
export const MOCK_MACRO_EVENTS: MacroEvent[] = [
  {
    id: "m1", name: "FOMC Rate Decision",
    date: new Date(Date.now() + 14 * 3600000),
    impact: "HIGH", shieldActive: true, botsAffected: 2,
    description: "Federal Reserve interest rate decision. Historically causes ±5% BTC move.",
  },
  {
    id: "m2", name: "US CPI Data Release",
    date: new Date(Date.now() + 5 * 86400000),
    impact: "HIGH", shieldActive: false, botsAffected: 0,
    description: "Consumer Price Index — key inflation indicator watched by all markets.",
  },
  {
    id: "m3", name: "Coinbase Earnings",
    date: new Date(Date.now() + 8 * 86400000),
    impact: "MEDIUM", shieldActive: false, botsAffected: 0,
    description: "Coinbase Q2 earnings. Usually moves BTC and ETH ±2-3%.",
  },
];

// ── Market Data ───────────────────────────────────────────────
export const MOCK_MARKET_DATA: MarketData[] = [
  { symbol: "BTC", price: 67842, change24h: 2.4, volume24h: 28400000000, marketCap: 1340000000000 },
  { symbol: "ETH", price: 2847, change24h: 3.8, volume24h: 14200000000, marketCap: 342000000000 },
  { symbol: "SOL", price: 142.4, change24h: 5.2, volume24h: 3800000000, marketCap: 65000000000 },
  { symbol: "AVAX", price: 28.6, change24h: -1.4, volume24h: 820000000, marketCap: 11800000000 },
  { symbol: "MATIC", price: 0.52, change24h: -2.1, volume24h: 460000000, marketCap: 4800000000 },
  { symbol: "BNB", price: 384, change24h: 1.2, volume24h: 1900000000, marketCap: 57000000000 },
  { symbol: "ADA", price: 0.41, change24h: -0.8, volume24h: 380000000, marketCap: 14500000000 },
  { symbol: "DOT", price: 6.42, change24h: 2.8, volume24h: 290000000, marketCap: 8400000000 },
];

// ── Portfolio Summary ─────────────────────────────────────────
export const MOCK_PORTFOLIO = {
  totalINR: 284500,
  dailyPnlINR: 12840,
  dailyPnlPercent: 4.72,
  weeklyPnlPercent: 8.3,
  monthlyPnlPercent: 22.1,
  totalPnlINR: 47200,
  totalPnlPercent: 19.9,
  activeBots: 2,
  totalBots: 5,
  overallHealth: 74,
  sparkline7d: generateSparkline(284500, "up", 7).map((p, i) => ({
    day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
    value: p.value,
  })),
};

// ── Market Regime ─────────────────────────────────────────────
export const MOCK_REGIME: {
  current: MarketRegime;
  btcDominance: number;
  fearGreed: number;
  fearGreedLabel: string;
  altcoinSeason: number;
} = {
  current: "TRENDING_BULLISH",
  btcDominance: 54.2,
  fearGreed: 68,
  fearGreedLabel: "Greed",
  altcoinSeason: 62,
};

// ── Collective Intel ──────────────────────────────────────────
export const MOCK_COLLECTIVE_INTEL = [
  { stat: "73% of bots reducing ETH exposure", icon: "📉", live: true },
  { stat: "Macro Shield active on 2,341 bots", icon: "🛡️", live: true },
  { stat: "Average bot health: 71/100", icon: "💓", live: false },
  { stat: "12,847 trades executed today", icon: "⚡", live: true },
  { stat: "Top strategy: DCA (38% of bots)", icon: "🎯", live: false },
];
