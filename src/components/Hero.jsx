import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import DecryptedText from './DecryptedText';
import { Sparkles, Terminal } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 450], [1, 0.4]);

  return (
    <motion.section 
      id="hero" 
      style={{ opacity }}
      className="relative min-h-[95vh] flex flex-col justify-between pt-28 pb-12 px-6 md:px-16 overflow-hidden paper-bg"
    >
      {/* Ambient Monospace Code Background with Subtle Parallax */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 pointer-events-none select-none opacity-[0.06] dark:opacity-[0.08] font-mono text-xs md:text-sm leading-relaxed p-6 overflow-hidden flex flex-wrap gap-x-12 gap-y-6"
      >
        <pre className="whitespace-pre">
{`const developer = {
  name: "Firas Ben Yacoub",
  role: "Applied AI & Automation Developer",
  internship: "Olumya Technologie (Web & AI Intern)",
  freelance: "Client Web Apps (Lamset Anaga, Atelier Rana)",
  systems: {
    traidify: "Dual-Process Python/MQL5 Risk Watchdog (<0.1ms IPC)",
    ai_pipelines: "2,000+ LLM Reasoning Audits & Custom MCP Tooling",
    tunibill: "National Elfatoora E-Invoicing Engine (C14N/TEIF)",
    atlal: "1st Place Sidi Bouzid Hackathon (Flutter & MapLibre)"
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
          <span className="font-semibold text-black dark:text-white">Available for PFE &amp; Applied AI Roles</span>
        </div>
        <span className="hidden sm:inline">Djerba &middot; Medenine &middot; Tunis &middot; Remote</span>
      </div>

      {/* Massive Brutalist Headline with Portrait to the right */}
      <div className="my-auto py-6 z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-[12vw] sm:text-[10vw] lg:text-[7.8vw] font-black tracking-tighter leading-[0.88] uppercase select-none text-[#111111] dark:text-[#f0ede6]">
              <span className="sr-only">Firas Ben Yacoub — Applied AI &amp; Automation Developer</span>
              <span aria-hidden="true" className="block">
                <span className="flex items-baseline">
                  <span className="text-[#888] font-normal mr-2">&lt;</span>
                  <DecryptedText 
                    text="APPLIED AI" 
                    speed={35}
                    maxIterations={12}
                    className="tracking-tighter" 
                    animateOn="hover"
                  />
                </span>
                <span className="flex items-baseline">
                  <DecryptedText 
                    text="DEVELOPER" 
                    speed={40}
                    maxIterations={14}
                    className="tracking-tighter" 
                    animateOn="hover"
                  />
                  <span className="text-[#888] font-normal ml-2">/&gt;</span>
                </span>
              </span>
            </h1>
          </motion.div>

          {/* Subtitle Badge Row */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 flex flex-wrap items-center gap-3 text-xs font-mono"
          >
            <span className="px-3 py-1 rounded-full bg-black text-white dark:bg-white dark:text-black font-bold flex items-center gap-1.5 shadow-sm">
              <Sparkles size={12} className="text-yellow-400" />
              Prompt Engineering &amp; AI Pipelines
            </span>
            <span className="px-3 py-1 rounded-full bg-[#dfdbd1] dark:bg-[#20222a] border border-black/5 dark:border-white/5 font-medium">
              Freelance &amp; Workflow Automations
            </span>
            <span className="px-3 py-1 rounded-full bg-[#dfdbd1] dark:bg-[#20222a] border border-black/5 dark:border-white/5 font-medium">
              Python &middot; Next.js &middot; MQL5 &middot; MCP
            </span>
          </motion.div>
        </div>

        {/* Hero Portrait Card Anchor positioned to the right of the Title */}
        <div className="shrink-0 flex justify-center lg:justify-end">
          <a 
            href="#about"
            className="hero-portrait-link block overflow-hidden rounded-[14px] border border-black/15 dark:border-white/15 shadow-2xl transition-all duration-300 hover:scale-[1.02] cursor-pointer group bg-[#e0ded6] dark:bg-[#1a1b22]"
            style={{ width: 'clamp(200px, 19vw, 280px)', aspectRatio: '20 / 24' }}
            aria-label="About Firas Ben Yacoub — Navigate to biography"
          >
            <picture>
              <source srcSet="/firas.webp" type="image/webp" />
              <img 
                src="/firas.jpg" 
                alt="Portrait of Firas Ben Yacoub — Applied AI &amp; Automation Developer" 
                width="280"
                height="336"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-[center_20%] filter contrast-[1.08] grayscale group-hover:grayscale-0 transition-all duration-500" 
              />
            </picture>
          </a>
        </div>
      </div>

      {/* Hero Bottom Meta Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 z-10 border-t border-black/10 dark:border-white/10 pt-4">
        <div className="font-bold text-base sm:text-lg tracking-tight flex items-center gap-3">
          <span>&copy;2026</span>
          <span className="text-xs font-mono text-[#66635c] dark:text-[#959086] hidden md:inline">FIRAS BEN YACOUB</span>
        </div>
        
        <div className="hero-focus text-[#111111] dark:text-[#f0ede6] text-xs sm:text-sm max-w-full overflow-hidden">
          <span className="terminal-text" data-running="true">
            <span aria-hidden="true">{'{{\u00a0'}</span>
            <span>/AI PIPELINES &amp; AUTOMATION</span>
            <span className="terminal-caret" aria-hidden="true" />
            <span aria-hidden="true">{'\u00a0}}'}</span>
          </span>
        </div>
      </div>
    </motion.section>
  );
}
