import React from 'react';

export default function Hero() {
  return (
    <section 
      id="hero" 
      data-sc-act="flow"
      className="relative min-h-[92vh] flex flex-col justify-between pt-28 pb-12 px-6 md:px-16 overflow-hidden paper-bg"
    >
      {/* Ambient Monospace Code Background */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 pointer-events-none select-none opacity-[0.055] dark:opacity-[0.07] font-mono text-xs md:text-sm leading-relaxed p-6 overflow-hidden flex flex-wrap gap-x-12 gap-y-6"
      >
        <pre className="whitespace-pre">
{`const engineer = {
  name: "Firas Ben Yacoub",
  role: "Full-Stack Software Engineer",
  credentials: [
    "Anthropic Academy (13 Verified Credentials)",
    "ISAAC / Centific Certified MQM Evaluator"
  ],
  stack: {
    frontend: ["React", "Next.js", "TypeScript", "Tailwind", "WebGL"],
    backend: ["Node.js", "Python", "PostgreSQL", "ZeroMQ"],
    ai_engineering: ["MCP Protocol", "Claude API", "Subagent Architectures"]
  },
  flagships: {
    tunibill: "National Elfatoora E-Invoicing Engine (C14N/TEIF)",
    sovereign_prime: "Dual-Process Python/MQL5 Trading Risk Watchdog",
    sahha: "Draco-Compressed WebXR AR Menu Prototype"
  }
};`}
        </pre>
        <pre className="whitespace-pre hidden md:block">
{`// Cryptographic reconciliation check
export function reconcileInvoice(payload) {
  const hash = sha256CanonicalXML(payload);
  const reconciled = verifyVATAndFiscalStamp(payload);
  return { invariant: true, latency_ms: 12.4, status: "CERTIFIED" };
}`}
        </pre>
      </div>

      {/* Hero Header Meta */}
      <div className="flex justify-between items-center text-xs font-mono uppercase tracking-widest text-[#66635c] dark:text-[#959086] z-10">
        <span>Available for PFE & Engineering Roles</span>
        <span className="hidden sm:inline">Djerba &middot; Medenine &middot; Tunis &middot; Remote</span>
      </div>

      {/* Massive Brutalist Headline */}
      <div className="my-auto py-8 z-10">
        <h1 className="text-[13vw] sm:text-[11vw] md:text-[9.5vw] font-black tracking-tighter leading-[0.88] uppercase select-none text-[#111111] dark:text-[#f0ede6]">
          <span className="inline-block text-[#66635c] dark:text-[#77746c] font-normal">&lt;</span>{' '}
          SOFTWARE
          <br />
          ENGINEER{' '}
          <span className="inline-block text-[#66635c] dark:text-[#77746c] font-normal">/&gt;</span>
        </h1>
      </div>

      {/* Hero Bottom Meta Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 text-xs font-mono z-10 border-t border-black/10 dark:border-white/10 pt-4">
        <div className="font-bold text-base tracking-tight">
          &copy;2026 FIRAS BEN YACOUB
        </div>
        <div className="text-[#66635c] dark:text-[#959086] uppercase tracking-wider">
          {'{ /FULL-STACK ARCHITECTURE & APPLIED AI SYSTEMS }'}
        </div>
      </div>
    </section>
  );
}
