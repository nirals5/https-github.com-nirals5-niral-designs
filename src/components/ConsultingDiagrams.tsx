import React from "react";
import { motion } from "motion/react";

// Minimal line-art diagrams for the Consulting page.
// Ink (#7C4A35) for structure, lilac (#B4A6AC) for construction lines.
const INK = "var(--color-ink)";
const LILAC = "var(--color-lilac)";

interface DiagramProps {
  className?: string;
}

const draw = (delay = 0) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

function Frame({ children, className = "", label }: DiagramProps & { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 320 220" fill="none" className={className} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

// 01 · Opportunity map & user journey
export function StrategyDiagram({ className }: DiagramProps) {
  const nodes = [[40, 150], [100, 90], [165, 120], [225, 60], [280, 95]];
  return (
    <Frame className={className} label="Opportunity map with a user journey path">
      <motion.line x1="20" y1="190" x2="300" y2="190" stroke={LILAC} strokeWidth="1" {...draw(0)} />
      <motion.line x1="20" y1="190" x2="20" y2="20" stroke={LILAC} strokeWidth="1" {...draw(0.05)} />
      <motion.rect x="190" y="25" width="110" height="70" rx="6" stroke={LILAC} strokeDasharray="3 4" {...draw(0.1)} />
      <text x="198" y="40" fill={LILAC} fontSize="9" fontFamily="Inter">OPPORTUNITY</text>
      <motion.path
        d={`M${nodes.map((n) => n.join(" ")).join(" L")}`}
        stroke={INK}
        strokeWidth="1.5"
        {...draw(0.2)}
      />
      {nodes.map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r="5" fill="var(--color-paper)" stroke={INK} strokeWidth="1.5"
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + i * 0.08 }} />
      ))}
    </Frame>
  );
}

// 02 · Multi-screen flow & prototype wireframes
export function ProductDesignDiagram({ className }: DiagramProps) {
  const screens = [30, 125, 220];
  return (
    <Frame className={className} label="Three linked screen wireframes forming a user flow">
      {screens.map((x, i) => (
        <g key={x}>
          <motion.rect x={x} y="30" width="70" height="140" rx="10" stroke={INK} strokeWidth="1.5" {...draw(i * 0.12)} />
          <motion.line x1={x + 12} y1="55" x2={x + 58} y2="55" stroke={LILAC} {...draw(0.2 + i * 0.12)} />
          <motion.rect x={x + 12} y="68" width="46" height="34" rx="4" stroke={LILAC} {...draw(0.25 + i * 0.12)} />
          <motion.line x1={x + 12} y1="114" x2={x + 48} y2="114" stroke={LILAC} {...draw(0.3 + i * 0.12)} />
          <motion.rect x={x + 12} y="140" width="46" height="14" rx="7" stroke={INK} {...draw(0.35 + i * 0.12)} />
        </g>
      ))}
      <motion.path d="M100 147 C112 147 112 100 125 100" stroke={INK} strokeDasharray="3 3" {...draw(0.5)} />
      <motion.path d="M195 147 C207 147 207 100 220 100" stroke={INK} strokeDasharray="3 3" {...draw(0.6)} />
    </Frame>
  );
}

// 03 · Human-in-the-loop conversational loop with confidence states
export function AIExperienceDiagram({ className }: DiagramProps) {
  return (
    <Frame className={className} label="Conversation loop between a person and an AI with a confidence check">
      <motion.circle cx="160" cy="110" r="70" stroke={LILAC} strokeDasharray="2 5" {...draw(0)} />
      <motion.rect x="40" y="40" width="96" height="30" rx="15" stroke={INK} strokeWidth="1.5" {...draw(0.1)} />
      <text x="88" y="59" textAnchor="middle" fill={INK} fontSize="10" fontFamily="Inter">Person asks</text>
      <motion.rect x="184" y="40" width="96" height="30" rx="15" stroke={INK} strokeWidth="1.5" {...draw(0.2)} />
      <text x="232" y="59" textAnchor="middle" fill={INK} fontSize="10" fontFamily="Inter">AI suggests</text>
      <motion.rect x="184" y="150" width="96" height="30" rx="15" stroke={INK} strokeWidth="1.5" {...draw(0.3)} />
      <text x="232" y="169" textAnchor="middle" fill={INK} fontSize="10" fontFamily="Inter">Explains why</text>
      <motion.rect x="40" y="150" width="96" height="30" rx="15" stroke={INK} strokeWidth="1.5" {...draw(0.4)} />
      <text x="88" y="169" textAnchor="middle" fill={INK} fontSize="10" fontFamily="Inter">Accept · adjust</text>
      {[0.35, 0.65, 0.9].map((w, i) => (
        <motion.rect key={i} x="135" y={96 + i * 10} width={50 * w} height="5" rx="2.5" fill={i === 2 ? INK : LILAC}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ originX: 0 }} transition={{ delay: 0.5 + i * 0.1 }} />
      ))}
    </Frame>
  );
}

// 04 · Token matrix across TV, mobile and web
export function DesignSystemDiagram({ className }: DiagramProps) {
  const cols = [{ x: 30, w: 110, h: 64, label: "TV · 10-FT" }, { x: 160, w: 40, h: 72, label: "MOBILE" }, { x: 220, w: 70, h: 52, label: "WEB" }];
  return (
    <Frame className={className} label="Shared design tokens feeding TV, mobile and web layouts">
      {[0, 1, 2, 3].map((i) => (
        <motion.circle key={i} cx={95 + i * 45} cy="40" r="10" fill={i % 2 ? LILAC : INK} fillOpacity={i % 2 ? 0.5 : 0.85}
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.08 }} />
      ))}
      <text x="160" y="72" textAnchor="middle" fill={LILAC} fontSize="9" fontFamily="Inter">SHARED TOKENS</text>
      {cols.map((c, i) => (
        <g key={c.label}>
          <motion.line x1="160" y1="80" x2={c.x + c.w / 2} y2="110" stroke={LILAC} {...draw(0.2 + i * 0.1)} />
          <motion.rect x={c.x} y="110" width={c.w} height={c.h} rx="5" stroke={INK} strokeWidth="1.5" {...draw(0.3 + i * 0.1)} />
          <motion.line x1={c.x + 8} y1="124" x2={c.x + c.w - 8} y2="124" stroke={LILAC} {...draw(0.4 + i * 0.1)} />
          <text x={c.x + c.w / 2} y="200" textAnchor="middle" fill={INK} fontSize="9" fontFamily="Inter">{c.label}</text>
        </g>
      ))}
    </Frame>
  );
}

// 05 · Logo construction grid with colour and type specimen
export function BrandDiagram({ className }: DiagramProps) {
  return (
    <Frame className={className} label="Logo construction grid with colour swatches and a type specimen">
      <motion.rect x="40" y="30" width="140" height="140" stroke={LILAC} {...draw(0)} />
      <motion.line x1="40" y1="100" x2="180" y2="100" stroke={LILAC} strokeDasharray="2 4" {...draw(0.05)} />
      <motion.line x1="110" y1="30" x2="110" y2="170" stroke={LILAC} strokeDasharray="2 4" {...draw(0.05)} />
      <motion.circle cx="110" cy="100" r="70" stroke={LILAC} {...draw(0.1)} />
      <motion.circle cx="110" cy="100" r="43" stroke={LILAC} {...draw(0.15)} />
      <motion.path d="M70 140 V60 L150 140 V60" stroke={INK} strokeWidth="3" strokeLinejoin="round" {...draw(0.25)} />
      {["var(--color-ink-deep)", "var(--color-ink)", "var(--color-lilac)", "var(--color-paper-deep)"].map((c, i) => (
        <motion.rect key={c} x="210" y={30 + i * 26} width="70" height="18" rx="4" fill={c} stroke={INK} strokeOpacity="0.2"
          initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.07 }} />
      ))}
      <text x="210" y="160" fill={INK} fontSize="22" fontFamily="Fraunces">Aa</text>
      <text x="246" y="160" fill={LILAC} fontSize="14" fontFamily="Inter">Aa</text>
    </Frame>
  );
}

// 06 · Team cadence: critique, mentorship and hiring around a shared bar
export function LeadershipDiagram({ className }: DiagramProps) {
  const people = [[160, 40], [250, 110], [160, 180], [70, 110]];
  const labels = ["CRITIQUE", "MENTORSHIP", "HIRING BAR", "ADVISORY"];
  return (
    <Frame className={className} label="Leadership cadence connecting critique, mentorship, hiring and advisory">
      <motion.circle cx="160" cy="110" r="70" stroke={LILAC} {...draw(0)} />
      <motion.polygon points="160,62 208,110 160,158 112,110" stroke={INK} strokeWidth="1.5" fill={INK} fillOpacity="0.06" {...draw(0.15)} />
      {people.map(([x, y], i) => (
        <g key={i}>
          <motion.circle cx={x} cy={y} r="9" fill="var(--color-paper)" stroke={INK} strokeWidth="1.5"
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.25 + i * 0.08 }} />
          <text x={x} y={i === 0 ? y - 16 : i === 2 ? y + 24 : y + 26} textAnchor="middle" fill={INK} fontSize="9" fontFamily="Inter">{labels[i]}</text>
        </g>
      ))}
    </Frame>
  );
}

// Hero: construction geometry drawn around Kalamkari line-work
export function HeroGeometry({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden="true">
      <motion.circle cx="200" cy="200" r="170" stroke={LILAC} strokeWidth="1" {...draw(0)} />
      <motion.circle cx="200" cy="200" r="105" stroke={LILAC} strokeWidth="1" strokeDasharray="2 5" {...draw(0.15)} />
      <motion.circle cx="265" cy="200" r="65" stroke={LILAC} strokeWidth="1" {...draw(0.3)} />
      <motion.line x1="20" y1="200" x2="380" y2="200" stroke={LILAC} strokeWidth="1" strokeDasharray="1 6" {...draw(0.2)} />
      <motion.line x1="200" y1="20" x2="200" y2="380" stroke={LILAC} strokeWidth="1" strokeDasharray="1 6" {...draw(0.2)} />
      {[[200, 30], [370, 200], [200, 370], [30, 200], [330, 200]].map(([x, y], i) => (
        <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.08 }}>
          <circle cx={x} cy={y} r="4" fill="var(--color-paper)" stroke={INK} strokeWidth="1.25" />
          <line x1={x - 8} y1={y} x2={x + 8} y2={y} stroke={INK} strokeWidth="0.75" />
          <line x1={x} y1={y - 8} x2={x} y2={y + 8} stroke={INK} strokeWidth="0.75" />
        </motion.g>
      ))}
    </svg>
  );
}
