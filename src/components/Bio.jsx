import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Trophy, ShieldCheck, Cpu, Code2 } from 'lucide-react';

export default function Bio() {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX(-y * 0.08);
    setRotateY(x * 0.08);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <section 
      id="about" 
      data-sc-act="flow"
      className="py-24 px-6 md:px-16 border-t border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Greeting & Current Roles */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="md:col-span-4 flex flex-col justify-center space-y-8"
        >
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
            <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
              <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-bold mb-1">
                <Trophy size={14} />
                <span>Hackathon Winner &middot; 1st Place</span>
              </div>
              <span className="font-bold text-sm block">Project Atlal (Tourath)</span>
              <span className="text-[#666] dark:text-[#aaa]">AI-Guided 3D Heritage Discovery (Flutter & RAG)</span>
            </div>

            <div>
              <span className="text-[#888] uppercase tracking-wider block mb-1">Academic Pathway</span>
              <span className="font-bold text-sm block">ISET Sidi Bouzid</span>
              <span className="text-[#666] dark:text-[#aaa]">Final-Year Capstone Project (PFE) Candidate</span>
            </div>

            <div>
              <span className="text-[#888] uppercase tracking-wider block mb-1">Contractor Role</span>
              <span className="font-bold text-sm block">OneForma by Centific</span>
              <span className="text-[#666] dark:text-[#aaa]">AI Data & Code Evaluation (2,000+ LLM Audits)</span>
            </div>
          </div>
        </motion.div>

        {/* Center Column: Interactive 3D Parallax Tilt Avatar Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="md:col-span-4 flex justify-center perspective-[1000px]"
        >
          <div 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
              transition: 'transform 0.15s ease-out'
            }}
            className="relative group w-64 h-84 sm:w-72 sm:h-96 rounded-2xl overflow-hidden bg-[#e0ded6] dark:bg-[#1a1b22] border-2 border-black/10 dark:border-white/10 shadow-xl cursor-pointer"
          >
            {/* Visual Avatar Pattern / Kinetic Geometric Core */}
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-200 via-stone-300 to-neutral-400 dark:from-neutral-800 dark:via-stone-900 dark:to-neutral-950 flex flex-col items-center justify-center p-6 text-center select-none">
              
              {/* Central Kinetic Badge */}
              <div className="w-24 h-24 rounded-full border-2 border-black/20 dark:border-white/20 flex items-center justify-center mb-4 bg-white/40 dark:bg-black/40 backdrop-blur-sm group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500 shadow-inner">
                <Cpu size={44} className="text-[#111] dark:text-[#f0ede6]" />
              </div>
              
              <span className="font-bold tracking-tight text-xl">FIRAS BEN YACOUB</span>
              <span className="font-mono text-xs text-[#666] dark:text-[#999] mt-1">Djerba &middot; Tunisia</span>
              
              {/* Badges Stack */}
              <div className="mt-6 flex flex-col gap-2 w-full max-w-[200px]">
                <div className="flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-white/60 dark:bg-black/60 border border-black/10 dark:border-white/10 text-[11px] font-mono shadow-sm">
                  <ShieldCheck size={13} className="text-emerald-600 dark:text-emerald-400" />
                  <span>13x Anthropic Verified</span>
                </div>
                <div className="flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-white/60 dark:bg-black/60 border border-black/10 dark:border-white/10 text-[11px] font-mono shadow-sm">
                  <Code2 size={13} className="text-blue-600 dark:text-blue-400" />
                  <span>Full-Stack & Systems</span>
                </div>
              </div>
            </div>

            {/* Subtle Glare Highlight */}
            <div 
              style={{
                transform: `translateX(${rotateY * 2}px) translateY(${rotateX * 2}px)`,
              }}
              className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-60" 
            />
          </div>
        </motion.div>

        {/* Right Column: Narrative & Primary CTA */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="md:col-span-4 flex flex-col justify-center space-y-6"
        >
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
        </motion.div>

      </div>
    </section>
  );
}
