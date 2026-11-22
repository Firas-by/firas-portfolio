import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Trophy, ShieldCheck, Cpu, Code2 } from 'lucide-react';
import PortraitJourney from './PortraitJourney';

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
      className="relative py-24 px-6 md:px-16 border-t border-black/10 dark:border-white/10"
    >
      {/* 3D Flying Avatar Card from Hero to Bio */}
      <PortraitJourney />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
        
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
            className="bio-portrait relative group w-64 h-[22rem] sm:w-72 sm:h-96 rounded-2xl overflow-hidden bg-[#e0ded6] dark:bg-[#1a1b22] border-2 border-black/10 dark:border-white/10 shadow-xl cursor-pointer my-4 md:my-0"
          >
            {/* Real Photographic Portrait with 3D Parallax & Gradient Scrim */}
            <div className="absolute inset-0 select-none overflow-hidden">
              <img 
                src="/firas.jpg" 
                alt="Firas Ben Yacoub" 
                className="w-full h-full object-cover object-[center_20%] filter contrast-[1.05] brightness-[0.98] group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              
              {/* Bottom Gradient Scrim for Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

              {/* Foreground Floating Metadata */}
              <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col items-center text-center text-white z-10">
                <span className="font-black tracking-tight text-xl leading-tight">
                  FIRAS BEN YACOUB
                </span>
                <span className="font-mono text-xs text-white/80 mt-0.5">
                  Djerba &middot; Tunisia
                </span>
                
                {/* Status Badges */}
                <div className="mt-3 flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-[10px] font-mono shadow-sm">
                  <ShieldCheck size={12} className="text-emerald-400" />
                  <span>13x Anthropic Verified &middot; SWE</span>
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
