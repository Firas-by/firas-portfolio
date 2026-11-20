import React from 'react';
import { ArrowUpRight, Terminal, ShieldCheck, Cpu } from 'lucide-react';

export default function Bio() {
  return (
    <section 
      id="about" 
      data-sc-act="flow"
      className="py-24 px-6 md:px-16 border-t border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Greeting & Current Engagements */}
        <div className="md:col-span-4 flex flex-col justify-center space-y-8">
          <div>
            <h2 className="text-5xl sm:text-6xl font-black tracking-tight leading-none text-[#111111] dark:text-[#f0ede6]">
              Hi, I'm <br />
              <span className="underline decoration-wavy decoration-black/20 dark:decoration-white/20 underline-offset-8">
                Firas.
              </span>
            </h2>
            <p className="mt-4 text-xl font-medium text-[#444] dark:text-[#bbb]">
              Full-Stack Software Engineer & Applied AI Developer.
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-black/10 dark:border-white/10 font-mono text-xs">
            <div>
              <span className="text-[#888] uppercase tracking-wider block mb-1">Academic Pathway</span>
              <span className="font-bold text-sm block">ISET Sidi Bouzid</span>
              <span className="text-[#666] dark:text-[#aaa]">Final-Year Capstone (PFE) Candidate</span>
            </div>
            <div>
              <span className="text-[#888] uppercase tracking-wider block mb-1">Contractor Role</span>
              <span className="font-bold text-sm block">OneForma by Centific</span>
              <span className="text-[#666] dark:text-[#aaa]">AI Data & Code Evaluation (2,000+ LLM Audits)</span>
            </div>
          </div>
        </div>

        {/* Center Column: Portrait / Kinetic Visual Avatar */}
        <div className="md:col-span-4 flex justify-center">
          <div className="relative group w-64 h-80 sm:w-72 sm:h-96 rounded-2xl overflow-hidden bg-[#e0ded6] dark:bg-[#1a1b22] border-2 border-black/10 dark:border-white/10 shadow-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
            {/* Visual Avatar Pattern / Kinetic Geometric Core */}
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-200 via-stone-300 to-neutral-400 dark:from-neutral-800 dark:via-stone-900 dark:to-neutral-950 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-24 h-24 rounded-full border-2 border-black/20 dark:border-white/20 flex items-center justify-center mb-4 bg-white/40 dark:bg-black/40 backdrop-blur-sm group-hover:rotate-45 transition-transform duration-700">
                <Cpu size={44} className="text-[#111] dark:text-[#f0ede6]" />
              </div>
              <span className="font-bold tracking-tight text-lg">FIRAS BEN YACOUB</span>
              <span className="font-mono text-xs text-[#666] dark:text-[#999] mt-1">Djerba &middot; Tunisia</span>
              
              <div className="mt-6 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[11px] font-mono">
                <ShieldCheck size={13} className="text-emerald-600 dark:text-emerald-400" />
                <span>13x Anthropic Verified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Mission Statement & CTA */}
        <div className="md:col-span-4 flex flex-col justify-center space-y-6">
          <p className="text-lg md:text-xl font-normal leading-relaxed text-[#333] dark:text-[#ccc]">
            I design and ship production <strong>Next.js and WebGL</strong> web applications (locked 60 FPS, mobile-budgeted 3D), build regulatory e-invoicing compliance engines, and evaluate frontier LLM code reasoning.
          </p>

          <p className="text-sm font-normal text-[#666] dark:text-[#aaa] leading-relaxed">
            Focused on robust systems engineering: deterministic hash invariants, sub-millisecond ZeroMQ IPC watchdog risk gating, and clean modular full-stack architecture.
          </p>

          <div className="pt-2">
            <a 
              href="#projects"
              className="inline-flex items-center gap-2 bg-[#111111] text-[#f5f3ec] dark:bg-[#f0ede6] dark:text-[#111111] px-6 py-3.5 rounded-full font-bold text-sm tracking-tight hover:scale-[1.03] transition-all duration-200 shadow-lg"
            >
              <span>Explore projects</span>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
