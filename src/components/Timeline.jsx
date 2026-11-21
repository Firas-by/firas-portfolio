import React from 'react';
import { Briefcase, GraduationCap, Award, Code2, Trophy } from 'lucide-react';

export default function Timeline() {
  const milestones = [
    {
      badge: 'Hackathon 1st Place',
      period: 'November 2026',
      role: '1st Place Winner &middot; Atlal Heritage',
      organization: 'National Hackathon &middot; Sidi Bouzid',
      description: 'Won 1st place with Atlal, an AI-guided 3D monument viewer and RAG exploration companion for Tunisia\'s forgotten archaeological sites, built in Flutter with MapLibre GL and Blender.',
      icon: Trophy,
      highlight: true,
      active: true,
      nodeY: 35
    },
    {
      badge: 'Contractor Role',
      period: '06/2023 &ndash; Present',
      role: 'AI Data & Code Evaluation Contractor',
      organization: 'OneForma by Centific &middot; Remote',
      description: 'Audited and annotated 2,000+ LLM-generated code samples (Python, JavaScript) and multi-turn reasoning chains against rigorous guidelines with 98%+ consistency.',
      icon: Code2,
      highlight: false,
      active: true,
      nodeY: 130
    },
    {
      badge: 'Client Delivery',
      period: '01/2023 &ndash; Present',
      role: 'Freelance Full-Stack Web Developer',
      organization: 'Self-Employed &middot; Remote',
      description: 'Engineered production web apps for independent luxury clients (Lamset Anaga, Atelier Rana). Maintained locked 60 FPS and <1.2 MB mobile WebGL asset budgets.',
      icon: Briefcase,
      highlight: false,
      active: false,
      nodeY: 50
    },
    {
      badge: 'Academic Capstone',
      period: '2023 &ndash; Expected 06/2026',
      role: "Licence Appliquée en Technologies de l'Informatique",
      organization: 'ISET Sidi Bouzid &middot; Tunisia',
      description: 'Final-Year Capstone Project (PFE) candidate focusing on full-stack architecture, deterministic compliance pipelines, and applied AI systems.',
      icon: GraduationCap,
      highlight: false,
      active: false,
      nodeY: 145
    },
    {
      badge: 'Verified Credentials',
      period: 'October 2026',
      role: '13x Anthropic Academy & MQM Evaluator',
      organization: 'Anthropic Academy & Centific / ISAAC',
      description: 'Certified in Model Context Protocol (Intro & Advanced), Claude API, Subagents Architecture, Claude Code in Action, and 100% MQM benchmark alignment.',
      icon: Award,
      highlight: false,
      active: false,
      nodeY: 60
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
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#66635c] dark:text-[#959086]">
                Chronology & Foundations
              </span>
              <span className="px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[10px] font-mono font-semibold">
                5 Key Milestones
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight uppercase text-[#111111] dark:text-[#f0ede6]">
              Experience.
            </h2>
            <p className="mt-3 text-base text-[#666] dark:text-[#999] max-w-xl">
              From winning 1st place at the national hackathon and scalable LLM code evaluation to production client apps and academic computer science foundations.
            </p>
          </div>
          <div className="font-mono text-xs text-[#888]">
            <span>Active &amp; recent &middot; Back to the foundations</span>
          </div>
        </div>

        {/* Desktop Curved SVG Wave Timeline (5 Connected Milestones) */}
        <div className="relative hidden xl:block pb-12">
          {/* Continuous Bézier Wave SVG connecting 5 nodes */}
          <div className="absolute top-0 inset-x-0 h-48 pointer-events-none z-0">
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 1000 200">
              {/* Background Glow Path */}
              <path 
                d="M 60,45 C 160,45 180,140 280,140 C 380,140 400,60 500,60 C 600,60 620,155 720,155 C 820,155 840,70 940,70" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="4" 
                className="text-black/5 dark:text-white/5"
              />
              {/* Main Dotted Wave */}
              <path 
                d="M 60,45 C 160,45 180,140 280,140 C 380,140 400,60 500,60 C 600,60 620,155 720,155 C 820,155 840,70 940,70" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                className="text-black/30 dark:text-white/30 timeline-path"
              />
            </svg>
          </div>

          {/* 5 Connected Milestone Columns */}
          <div className="grid grid-cols-5 gap-6 relative z-10 pt-4">
            {milestones.map((m, idx) => (
              <div key={m.role} className="flex flex-col group">
                {/* Node Dot on the Wave */}
                <div className="h-44 relative flex items-center">
                  <div 
                    style={{ top: `${m.nodeY}px` }}
                    className="absolute left-6 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                  >
                    {/* Animated Pulsing Ring */}
                    {m.active && (
                      <span className={`absolute w-12 h-12 rounded-full animate-ping opacity-40 ${
                        m.highlight ? 'bg-amber-400' : 'bg-emerald-400'
                      }`} />
                    )}

                    <div className={`relative w-10 h-10 rounded-full flex items-center justify-center border-2 transition-transform duration-300 group-hover:scale-125 cursor-pointer shadow-md ${
                      m.highlight
                        ? 'bg-amber-500 text-black border-amber-600 dark:border-yellow-300 ring-4 ring-amber-500/20'
                        : m.active 
                          ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white ring-4 ring-black/10 dark:ring-white/10' 
                          : 'bg-[#f5f3ec] text-black dark:bg-[#111215] dark:text-white border-black/40 dark:border-white/40'
                    }`}>
                      <m.icon size={16} />
                    </div>
                  </div>
                </div>

                {/* Milestone Details Card */}
                <div className={`p-5 rounded-2xl border space-y-2.5 transition-all duration-300 group-hover:-translate-y-2 ${
                  m.highlight
                    ? 'bg-[#f5ede0] dark:bg-[#1e1c18] border-amber-500/30 shadow-md shadow-amber-500/5'
                    : 'bg-[#ece8df] dark:bg-[#16171e] border-black/5 dark:border-white/5'
                }`}>
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      m.highlight 
                        ? 'bg-amber-500/20 text-amber-900 dark:text-yellow-300' 
                        : 'bg-black/10 dark:bg-white/10'
                    }`}>
                      {m.badge}
                    </span>
                    <span 
                      className="text-[#666] dark:text-[#999] text-[10px]"
                      dangerouslySetInnerHTML={{ __html: m.period }}
                    />
                  </div>
                  
                  <h3 className="font-bold text-base leading-snug tracking-tight text-[#111] dark:text-[#f0ede6]">
                    <span dangerouslySetInnerHTML={{ __html: m.role }} />
                  </h3>
                  
                  <span 
                    className={`text-[11px] font-mono font-semibold block ${
                      m.highlight ? 'text-amber-700 dark:text-yellow-400' : 'text-emerald-800 dark:text-emerald-400'
                    }`}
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

        {/* Tablet & Mobile Layout */}
        <div className="xl:hidden space-y-8 relative pl-8 border-l-2 border-dashed border-black/20 dark:border-white/20 ml-4">
          {milestones.map(m => (
            <div key={m.role} className="relative">
              {/* Vertical Milestone Node */}
              <div className={`absolute -left-[45px] top-1.5 w-8 h-8 rounded-full flex items-center justify-center ${
                m.highlight
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'bg-black text-white dark:bg-white dark:text-black'
              }`}>
                <m.icon size={14} />
              </div>

              <div className={`p-6 rounded-2xl border space-y-2 ${
                m.highlight 
                  ? 'bg-[#f5ede0] dark:bg-[#1e1c18] border-amber-500/30'
                  : 'bg-[#ece8df] dark:bg-[#16171e] border-black/5 dark:border-white/5'
              }`}>
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className={`font-bold uppercase tracking-wider ${
                    m.highlight ? 'text-amber-800 dark:text-yellow-300' : ''
                  }`}>
                    {m.badge}
                  </span>
                  <span 
                    className="text-[#666] dark:text-[#999]"
                    dangerouslySetInnerHTML={{ __html: m.period }}
                  />
                </div>
                
                <h3 className="font-bold text-lg text-[#111] dark:text-[#f0ede6]">
                  <span dangerouslySetInnerHTML={{ __html: m.role }} />
                </h3>
                
                <span 
                  className={`text-xs font-mono font-semibold block ${
                    m.highlight ? 'text-amber-700 dark:text-yellow-400' : 'text-emerald-700 dark:text-emerald-400'
                  }`}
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
    </section>
  );
}
