"use client";

import { useEffect, useRef, useCallback } from "react";

export type AXState =
  | "idle" | "thinking" | "success" | "alert"
  | "danger" | "talking" | "sleeping" | "waking" | "hover";

interface AXColors {
  core: string;
  aura: string;
  particles: string;
}

const STATE_COLORS: Record<AXState, AXColors> = {
  idle:     { core: "#00C9A7", aura: "#00C9A7", particles: "#00FFC8" },
  thinking: { core: "#6C63FF", aura: "#6C63FF", particles: "#A855F7" },
  success:  { core: "#00FFC8", aura: "#00C9A7", particles: "#00FFC8" },
  alert:    { core: "#F5A623", aura: "#F5A623", particles: "#F5A623" },
  danger:   { core: "#FF4757", aura: "#FF4757", particles: "#FF4757" },
  talking:  { core: "#E8D5B0", aura: "#00C9A7", particles: "#00FFC8" },
  sleeping: { core: "#1A1A2A", aura: "#0A0A10", particles: "#1A1A2A" },
  waking:   { core: "#00C9A7", aura: "#00C9A7", particles: "#00FFC8" },
  hover:    { core: "#00FFC8", aura: "#00C9A7", particles: "#00FFC8" },
};

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  alpha: number;
  size: number;
  angle: number;
  orbitRadius: number;
  orbitSpeed: number;
}

interface AXCanvasProps {
  state: AXState;
  size?: number;
  className?: string;
}

export default function AXCanvas({ state, size = 120, className = "" }: AXCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);
  const stateRef = useRef(state);
  const particlesRef = useRef<Particle[]>([]);
  const coreAlphaRef = useRef(1);
  const auraScaleRef = useRef(1);
  const eyeOpenRef = useRef(1);
  const coreBrightnessRef = useRef(1);
  const floatOffsetRef = useRef(0);

  // Update state ref
  useEffect(() => {
    stateRef.current = state;
    // Handle state-specific setup
    if (state === "success") {
      burstParticles();
    } else if (state === "sleeping") {
      eyeOpenRef.current = 0;
      coreBrightnessRef.current = 0.15;
    } else if (state === "waking") {
      eyeOpenRef.current = 1;
      coreBrightnessRef.current = 1;
      burstParticles();
    } else {
      eyeOpenRef.current = state === "danger" ? 0.2 : 1;
      coreBrightnessRef.current = state === "danger" ? 0.5 : 1;
    }
  }, [state]);

  const burstParticles = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cx = canvas.width / (2 * window.devicePixelRatio);
    const cy = canvas.height / (2 * window.devicePixelRatio);
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      particlesRef.current.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * (2 + Math.random() * 3),
        vy: Math.sin(angle) * (2 + Math.random() * 3),
        alpha: 1,
        size: 2 + Math.random() * 3,
        angle: 0,
        orbitRadius: 0,
        orbitSpeed: 0,
      });
    }
  }, []);

  const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r}, ${g}, ${b}`;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Init orbit particles for thinking state
    particlesRef.current = Array.from({ length: 6 }, (_, i) => ({
      x: 0, y: 0, vx: 0, vy: 0, alpha: 0.7,
      size: 2.5, angle: (i / 6) * Math.PI * 2,
      orbitRadius: size * 0.45, orbitSpeed: 0.025 + i * 0.003,
    }));

    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.32;

    const draw = (time: number) => {
      const dt = time - timeRef.current;
      timeRef.current = time;
      const s = stateRef.current;
      const colors = STATE_COLORS[s];
      const coreRgb = hexToRgb(colors.core);
      const auraRgb = hexToRgb(colors.aura);
      const particleRgb = hexToRgb(colors.particles);

      ctx.clearRect(0, 0, size, size);

      // Float animation
      const floatAmp = s === "danger" ? 3 : s === "sleeping" ? 0 : s === "thinking" ? 0 : 6;
      floatOffsetRef.current = Math.sin(time * 0.0008 * (s === "thinking" ? 0 : 1)) * floatAmp;
      const drawY = cy + floatOffsetRef.current;

      // Aura pulse
      const auraPulseFq = s === "thinking" ? 0.006 : s === "alert" ? 0.012 : 0.002;
      auraScaleRef.current = 1 + Math.sin(time * auraPulseFq) * 0.15;
      const auraAlpha = s === "sleeping" ? 0.1 : s === "danger" ? 0.3 : 0.5 + Math.sin(time * auraPulseFq) * 0.2;
      const auraRadius = radius * 1.35 * auraScaleRef.current; // Fit within canvas bounds

      // Draw outer glow
      const auraGrad = ctx.createRadialGradient(cx, drawY, radius * 0.5, cx, drawY, auraRadius);
      auraGrad.addColorStop(0, `rgba(${auraRgb}, ${auraAlpha * 0.5 * coreBrightnessRef.current})`);
      auraGrad.addColorStop(0.5, `rgba(${auraRgb}, ${auraAlpha * 0.2 * coreBrightnessRef.current})`);
      auraGrad.addColorStop(1, `rgba(${auraRgb}, 0)`);
      ctx.beginPath();
      ctx.arc(cx, drawY, auraRadius, 0, Math.PI * 2);
      ctx.fillStyle = auraGrad;
      ctx.fill();

      // Draw core sphere
      const coreAlpha = s === "sleeping" ? 0.15 : s === "danger" ? 0.5 : coreBrightnessRef.current;
      const sphereGrad = ctx.createRadialGradient(cx - radius * 0.25, drawY - radius * 0.3, radius * 0.05, cx, drawY, radius);
      sphereGrad.addColorStop(0, `rgba(255, 255, 255, ${0.9 * coreAlpha})`);
      sphereGrad.addColorStop(0.3, `rgba(${coreRgb}, ${0.95 * coreAlpha})`);
      sphereGrad.addColorStop(0.7, `rgba(${coreRgb}, ${0.7 * coreAlpha})`);
      sphereGrad.addColorStop(1, `rgba(0, 0, 0, ${0.3 * coreAlpha})`);
      ctx.beginPath();
      ctx.arc(cx, drawY, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Rim light
      ctx.beginPath();
      ctx.arc(cx, drawY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${coreRgb}, 0.6)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Inner glow
      const innerGrad = ctx.createRadialGradient(cx, drawY, 0, cx, drawY, radius * 0.6);
      innerGrad.addColorStop(0, `rgba(255, 255, 255, ${0.4 * coreAlpha})`);
      innerGrad.addColorStop(1, `rgba(${coreRgb}, 0)`);
      ctx.beginPath();
      ctx.arc(cx, drawY, radius * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = innerGrad;
      ctx.fill();

      // Eyes
      const eyeOpen = eyeOpenRef.current;
      if (eyeOpen > 0.05) {
        ctx.save();
        const eyeY = drawY - radius * 0.08;
        const eyeW = radius * 0.25;
        const eyeH = radius * 0.1 * eyeOpen;
        const blinkCycle = Math.sin(time * 0.001);
        const blink = blinkCycle > 0.95 ? 1 - (blinkCycle - 0.95) * 20 : 1;
        const eyeOpenActual = eyeH * blink;

        const drawEye = (ex: number) => {
          ctx.beginPath();
          ctx.ellipse(ex, eyeY, eyeW, eyeOpenActual, 0, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${0.9 * coreAlpha})`;
          ctx.fill();
        };
        drawEye(cx - radius * 0.3);
        drawEye(cx + radius * 0.3);
        ctx.restore();
      }

      // Particles
      particlesRef.current = particlesRef.current.filter(p => {
        if (p.orbitRadius > 0 && s === "thinking") {
          // Orbit particles
          p.angle += p.orbitSpeed;
          p.x = cx + Math.cos(p.angle) * p.orbitRadius;
          p.y = drawY + Math.sin(p.angle) * p.orbitRadius * 0.4;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${particleRgb}, ${p.alpha})`;
          ctx.fill();
          return true;
        } else if (p.vx !== 0 || p.vy !== 0) {
          // Burst particles
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.15;
          p.alpha -= 0.025;
          if (p.alpha <= 0) return false;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${particleRgb}, ${p.alpha})`;
          ctx.fill();
          return true;
        }
        return false;
      });

      // Drift particles in danger state
      if (s === "danger" && Math.random() < 0.05) {
        const angle = Math.PI / 2 + (Math.random() - 0.5) * 1;
        particlesRef.current.push({
          x: cx + (Math.random() - 0.5) * radius, y: drawY,
          vx: (Math.random() - 0.5) * 0.5, vy: 1 + Math.random(),
          alpha: 0.8, size: 1.5 + Math.random(), angle, orbitRadius: 0, orbitSpeed: 0,
        });
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(rafRef.current); };
  }, [size]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className={className}
    />
  );
}
