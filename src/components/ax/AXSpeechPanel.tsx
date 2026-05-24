"use client";

import { useState, useEffect, useRef } from "react";
import { AXState } from "./AXCanvas";

interface AXSpeechPanelProps {
  messages: Array<{ text: string; state?: AXState; durationMs?: number }>;
  currentIndex?: number;
  showInput?: boolean;
  onAsk?: (question: string) => void;
  className?: string;
}

const STATE_COLORS: Record<string, string> = {
  idle:     "rgba(0,201,167,0.2)",
  thinking: "rgba(108,99,255,0.2)",
  success:  "rgba(0,255,200,0.2)",
  alert:    "rgba(245,166,35,0.2)",
  danger:   "rgba(255,71,87,0.2)",
  talking:  "rgba(0,201,167,0.15)",
};

export default function AXSpeechPanel({ messages, currentIndex = 0, showInput, onAsk, className = "" }: AXSpeechPanelProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [msgIndex, setMsgIndex] = useState(currentIndex);
  const [inputVal, setInputVal] = useState("");
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const charRef = useRef(0);

  const currentMsg = messages[msgIndex] || messages[0];
  const borderColor = STATE_COLORS[currentMsg?.state || "idle"] || STATE_COLORS.idle;

  useEffect(() => {
    if (!currentMsg) return;
    setDisplayedText("");
    setIsTyping(true);
    charRef.current = 0;

    const text = currentMsg.text;
    const interval = setInterval(() => {
      charRef.current++;
      setDisplayedText(text.slice(0, charRef.current));
      if (charRef.current >= text.length) {
        clearInterval(interval);
        setIsTyping(false);
        // Auto-advance
        if (currentMsg.durationMs && msgIndex < messages.length - 1) {
          timerRef.current = setTimeout(() => {
            setMsgIndex(i => i + 1);
          }, currentMsg.durationMs);
        }
      }
    }, 28);

    return () => {
      clearInterval(interval);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [msgIndex, messages.length]);

  const handleAsk = () => {
    if (!inputVal.trim()) return;
    onAsk?.(inputVal.trim());
    setInputVal("");
  };

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div
        style={{
          background: borderColor,
          border: `1px solid ${borderColor.replace("0.2", "0.4")}`,
          borderRadius: "12px",
          padding: "14px 16px",
          minHeight: "80px",
          fontSize: "14px",
          lineHeight: "1.6",
          color: "rgba(255,255,255,0.85)",
          fontFamily: "var(--font-body)",
          position: "relative",
        }}
      >
        {displayedText}
        {isTyping && (
          <span style={{
            display: "inline-block",
            width: "2px",
            height: "14px",
            background: "var(--teal-700)",
            marginLeft: "2px",
            verticalAlign: "middle",
            animation: "typeCursor 0.7s infinite",
          }} />
        )}
        {messages.length > 1 && (
          <div style={{ position: "absolute", bottom: 8, right: 10, display: "flex", gap: 4 }}>
            {messages.map((_, i) => (
              <div
                key={i}
                onClick={() => setMsgIndex(i)}
                style={{
                  width: 6, height: 6, borderRadius: "50%",
                  background: i === msgIndex ? "var(--teal-700)" : "rgba(255,255,255,0.2)",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
              />
            ))}
          </div>
        )}
      </div>

      {showInput && (
        <div style={{ display: "flex", gap: 8 }}>
          <input
            className="input"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleAsk()}
            placeholder="Ask AX anything..."
            style={{ fontSize: "13px", padding: "9px 12px" }}
          />
          <button
            className="btn btn--primary btn--sm"
            onClick={handleAsk}
            style={{ flexShrink: 0 }}
          >
            Ask
          </button>
        </div>
      )}
    </div>
  );
}
