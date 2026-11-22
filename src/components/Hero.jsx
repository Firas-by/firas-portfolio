import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import DecryptedText from './DecryptedText';
import { Sparkles, Terminal } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0.2]);
  const y = useTransform(scrollY, [0, 400], [0, 80]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.96]);

  return (
    <motion.section 
      id="hero" 
      style={{ opacity, y, scale }}
      className="relative min-h-[95vh] flex flex-col justify-between pt-28 pb-12 px-6 md:px-16 overflow-hidden paper-bg"
    >
      {/* Ambient Monospace Code Background with Subtle Parallax */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 pointer-events-none select-none opacity-[0.06] dark:opacity-[0.08] font-mono text-xs md:text-sm leading-relaxed p-6 overflow-hidden flex flex-wrap gap-x-12 gap-y-6"
      >
        <pre className="whitespace-pre">
{`const engineer = {
  name: "Firas Ben Yacoub",
  role: "Full-Stack Software Engineer",
  hackathon: "Winner — Atlal Heritage Platform (1st Place)",
  credentials: [
    "Anthropic Academy (13 Verified Credentials)",
    "ISAAC / Centific Certified MQM Evaluator (100% Alignment)"
  ],
  flagships: {
    atlal: "AI Heritage 3D Companion (Flutter & MapLibre & RAG)",
    tunibill: "National Elfatoora E-Invoicing Engine (C14N/TEIF)",
    sovereign_prime: "Dual-Process Python/MQL5 Risk Watchdog (<0.1ms IPC)",
    sahha: "Draco-Compressed WebXR AR Menu Prototype (60 FPS)"
  }
};`}
        </pre>
        <pre className="whitespace-pre hidden md:block">
{`// Cryptographic verification & audit loop
export async function verifyAuditPayload(site) {
  const c14nHash = await sha256Canonical(site);
  const watchdog = new ZeroMQHeartbeatWatchdog({ timeoutMs: 50 });
  return { invariant: true, latencyMs: 11.8, status: "CERTIFIED" };
}`}
        </pre>
      </div>

      {/* Hero Header Meta with Pulsing Radar Ping */}
      <div className="flex justify-between items-center text-xs font-mono uppercase tracking-widest text-[#66635c] dark:text-[#959086] z-10">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-semibold text-black dark:text-white">Available for PFE & SWE Roles</span>
        </div>
        <span className="hidden sm:inline">Djerba &middot; Medenine &middot; Tunis &middot; Remote</span>
      </div>

      {/* Massive Brutalist Headline with Interactive Decryption */}
      <div className="my-auto py-8 z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="text-[13vw] sm:text-[11vw] md:text-[9.5vw] font-black tracking-tighter leading-[0.88] uppercase select-none text-[#111111] dark:text-[#f0ede6]">
            <div className="flex items-baseline">
              <span className="text-[#888] font-normal mr-2">&lt;</span>
              <DecryptedText 
                text="SOFTWARE" 
                speed={35}
                maxIterations={12}
                className="tracking-tighter" 
                animateOn="hover"
              />
            </div>
            <div className="flex items-baseline">
              <DecryptedText 
                text="ENGINEER" 
                speed={40}
                maxIterations={14}
                className="tracking-tighter" 
                animateOn="hover"
              />
              <span className="text-[#888] font-normal ml-2">/&gt;</span>
            </div>
          </div>
        </motion.div>

        {/* Centered Hero Portrait Card Anchor (3D Flight Launch Point) */}
        <div className="relative my-6 flex justify-center">
          <a 
            href="#about"
            className="hero-portrait-link block overflow-hidden rounded-[10px] border border-black/15 dark:border-white/15 shadow-2xl transition-all duration-300 hover:scale-[1.02] cursor-pointer group bg-[#e0ded6] dark:bg-[#1a1b22]"
            style={{ width: 'clamp(200px, 18vw, 270px)', aspectRatio: '20 / 23' }}
            aria-label="About Firas Ben Yacoub"
          >
            <img 
              src="/firas.jpg" 
              alt="Firas Ben Yacoub in black and white" 
              className="w-full h-full object-cover object-[center_20%] filter contrast-[1.08] grayscale group-hover:grayscale-0 transition-all duration-500" 
            />
          </a>
        </div>

        {/* Subtitle Badge Row */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-6 flex flex-wrap items-center gap-3 text-xs font-mono"
        >
          <span className="px-3 py-1 rounded-full bg-black text-white dark:bg-white dark:text-black font-bold flex items-center gap-1.5 shadow-sm">
            <Sparkles size={12} className="text-yellow-400" />
            Hackathon Winner (Atlal)
          </span>
          <span className="px-3 py-1 rounded-full bg-[#dfdbd1] dark:bg-[#20222a] border border-black/5 dark:border-white/5 font-medium">
            13x Anthropic Certified
          </span>
          <span className="px-3 py-1 rounded-full bg-[#dfdbd1] dark:bg-[#20222a] border border-black/5 dark:border-white/5 font-medium">
            Next.js &middot; WebGL &middot; Python &middot; MQL5
          </span>
        </motion.div>
      </div>

      {/* Hero Bottom Meta Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 z-10 border-t border-black/10 dark:border-white/10 pt-4">
        <div className="font-bold text-base sm:text-lg tracking-tight flex items-center gap-3">
          <span>&copy;2026</span>
          <span className="text-xs font-mono text-[#66635c] dark:text-[#959086] hidden md:inline">FIRAS BEN YACOUB</span>
        </div>
        
        <div className="hero-focus text-[#111111] dark:text-[#f0ede6]">
          <span className="terminal-text" data-running="true">
            <span aria-hidden="true">{'{{\u00a0'}</span>
            <span>/AI &amp; FULL-STACK DEVELOPMENT</span>
            <span className="terminal-caret" aria-hidden="true" />
            <span aria-hidden="true">{'\u00a0}}'}</span>
          </span>
        </div>
      </div>
    </motion.section>
  );
}
