import React from 'react';
import { Briefcase, GraduationCap, Award, Code2 } from 'lucide-react';

export default function Timeline() {
  const milestones = [
    {
      badge: 'Contractor Role',
      period: '06/2023 &ndash; Present',
      role: 'AI Data & Code Evaluation Contractor',
      organization: 'OneForma by Centific &middot; Remote',
      description: 'Audited and annotated 2,000+ LLM-generated code samples (Python, JavaScript) and multi-turn reasoning chains against rigorous guidelines with 98%+ consistency.',
      icon: Code2,
      active: true,
      nodeY: 40
    },
    {
      badge: 'Client Delivery',
      period: '01/2023 &ndash; Present',
      role: 'Freelance Full-Stack Web Developer',
      organization: 'Self-Employed &middot; Remote',
      description: 'Engineered production web apps for independent luxury clients (Lamset Anaga, Atelier Rana). Maintained locked 60 FPS and <1.2 MB mobile WebGL asset budgets.',
      icon: Briefcase,
      active: false,
      nodeY: 130
    },
    {
      badge: 'Academic Capstone',
      period: '2023 &ndash; Expected 06/2026',
      role: "Licence Appliquée en Technologies de l'Informatique",
      organization: 'ISET Sidi Bouzid &middot; Tunisia',
      description: 'Final-Year Capstone Project (PFE) candidate focusing on full-stack architecture, deterministic compliance pipelines, and applied AI systems.',
      icon: GraduationCap,
      active: false,
      nodeY: 70
    },
    {
      badge: 'Verified Credentials',
      period: 'October 2026',
      role: '13x Anthropic Academy & MQM Evaluator',
      organization: 'Anthropic Academy & Centific / ISAAC',
      description: 'Certified in Model Context Protocol (Intro & Advanced), Claude API, Subagents Architecture, Claude Code in Action, and 100% MQM benchmark alignment.',
      icon: Award,
      active: false,
      nodeY: 140
    }
  ];

  return (
    <section 
      id="experience" 
      data-sc-act="flow"
      className="py-24 px-6 md:px-16 border-t border-black/10 dark:border-white/10 paper-bg"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#66635c] dark:text-[#959086] block mb-2">
              Chronology & Foundations
            </span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight uppercase text-[#111111] dark:text-[#f0ede6]">
              Experience.
            </h2>
            <p className="mt-3 text-base text-[#666] dark:text-[#999] max-w-xl">
              From foundational engineering studies to production client deployments and frontier LLM evaluation at scale.
            </p>
          </div>
          <div className="font-mono text-xs text-[#888]">
            <span>Current work &middot; Back to the foundations</span>
          </div>
        </div>

        {/* Desktop Curved SVG Wave Timeline */}
        <div className="relative hidden lg:block pb-12">
          {/* Continuous Bézier Wave SVG */}
          <div className="absolute top-0 inset-x-0 h-48 pointer-events-none z-0">
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 1000 200">
              <path 
                d="M 50,60 C 180,60 180,150 350,150 C 500,150 500,80 650,80 C 800,80 820,160 950,160" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                className="text-black/30 dark:text-white/30 timeline-path"
              />
            </svg>
          </div>

          {/* 4 Connected Milestone Columns */}
          <div className="grid grid-cols-4 gap-8 relative z-10 pt-4">
            {milestones.map((m, idx) => (
              <div key={m.role} className="flex flex-col">
                {/* Node Dot on the Wave */}
                <div className="h-44 relative flex items-center">
                  <div 
                    style={{ top: `${m.nodeY}px` }}
                    className="absolute left-6 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                  >
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-transform duration-300 hover:scale-125 cursor-pointer shadow-md ${
                      m.active 
                        ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white ring-4 ring-black/10 dark:ring-white/10' 
                        : 'bg-[#f5f3ec] text-black dark:bg-[#111215] dark:text-white border-black/40 dark:border-white/40'
                    }`}>
                      <m.icon size={15} />
                    </div>
                  </div>
                </div>

                {/* Milestone Details Card */}
                <div className="p-6 rounded-2xl bg-[#ece8df] dark:bg-[#16171e] border border-black/5 dark:border-white/5 space-y-3 hover:-translate-y-1 transition-transform">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="px-2 py-0.5 rounded bg-black/10 dark:bg-white/10 font-bold">
                      {m.badge}
                    </span>
                    <span 
                      className="text-[#666] dark:text-[#999]"
                      dangerouslySetInnerHTML={{ __html: m.period }}
                    />
                  </div>
                  
                  <h3 className="font-bold text-lg leading-snug tracking-tight text-[#111] dark:text-[#f0ede6]">
                    {m.role}
                  </h3>
                  
                  <span 
                    className="text-xs font-mono text-emerald-800 dark:text-emerald-400 font-semibold block"
                    dangerouslySetInnerHTML={{ __html: m.organization }}
                  />

                  <p className="text-xs leading-relaxed text-[#555] dark:text-[#aaa] pt-2 border-t border-black/5 dark:border-white/5">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden space-y-8 relative pl-8 border-l-2 border-dashed border-black/20 dark:border-white/20 ml-4">
          {milestones.map(m => (
            <div key={m.role} className="relative">
              {/* Vertical Milestone Node */}
              <div className="absolute -left-[45px] top-1.5 w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center">
                <m.icon size={14} />
              </div>

              <div className="p-6 rounded-2xl bg-[#ece8df] dark:bg-[#16171e] border border-black/5 dark:border-white/5 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="font-bold uppercase tracking-wider">{m.badge}</span>
                  <span dangerouslySetInnerHTML={{ __html: m.period }} />
                </div>
                <h3 className="font-bold text-lg">{m.role}</h3>
                <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 block" dangerouslySetInnerHTML={{ __html: m.organization }} />
                <p className="text-xs leading-relaxed text-[#666] dark:text-[#aaa]">{m.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
