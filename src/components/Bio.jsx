import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, Trophy, ShieldCheck, Cpu, Code2 } from 'lucide-react';

export default function Bio() {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  // ponytail: Direct DOM transform avoids 60fps React state re-renders during mouse tracking
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rx = -y * 0.08;
    const ry = x * 0.08;
    cardRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    if (glareRef.current) {
      glareRef.current.style.transform = `translateX(${ry * 2}px) translateY(${rx * 2}px)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
    if (glareRef.current) {
      glareRef.current.style.transform = 'translateX(0px) translateY(0px)';
    }
  };

  return (
    <div 
      id="biography" 
      data-sc-act="flow"
      className="biography relative py-24 px-6 md:px-16 border-t border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
        
        {/* Left Column: Greeting & Current Roles */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="md:col-span-4 flex flex-col justify-center space-y-6 md:space-y-8 order-1"
        >
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-[#111111] dark:text-[#f0ede6]">
              Hi, I'm <br />
              <span className="underline decoration-wavy decoration-black/20 dark:decoration-white/20 underline-offset-8">
                Firas.
              </span>
            </h2>
            <p className="mt-4 text-lg sm:text-xl font-medium text-[#444] dark:text-[#bbb]">
              Applied AI &amp; Automation Developer · PFE Candidate
            </p>
          </div>

          {/* Desktop Roles list */}
          <div className="hidden md:block space-y-4 pt-4 border-t border-black/10 dark:border-white/10 font-mono text-xs">
            <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
              <span className="text-[#888] uppercase tracking-wider block mb-1 text-[10px]">Industry Internship</span>
              <span className="font-bold text-sm block">Olumya Technologie</span>
              <span className="text-[#666] dark:text-[#aaa]">Web &amp; AI Development Intern · Internal Tools</span>
            </div>

            <div>
              <span className="text-[#888] uppercase tracking-wider block mb-1 text-[10px]">Freelance Delivery</span>
              <span className="font-bold text-sm block">Independent Developer</span>
              <span className="text-[#666] dark:text-[#aaa]">Client Web Apps &middot; Lamset Anaga, Atelier Rana</span>
            </div>

            <div>
              <span className="text-[#888] uppercase tracking-wider block mb-1 text-[10px]">Contractor Role</span>
              <span className="font-bold text-sm block">OneForma by Centific</span>
              <span className="text-[#666] dark:text-[#aaa]">AI Code &amp; Reasoning Evaluation (2,000+ Audits)</span>
            </div>

            <div>
              <span className="text-[#888] uppercase tracking-wider block mb-1 text-[10px]">Academic Degree</span>
              <span className="font-bold text-sm block">ISET Sidi Bouzid</span>
              <span className="text-[#666] dark:text-[#aaa]">Licence Appliquée en Informatique · Expected 2027 (PFE Candidate)</span>
            </div>
          </div>
        </motion.div>

        {/* Center Column: Interactive 3D Parallax Tilt Avatar Card (Mobile Order 2: lands right under Greeting) */}
        <div className="md:col-span-4 flex justify-center perspective-[1000px] order-2 my-2 md:my-0">
          <div 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transition: 'transform 0.15s ease-out'
            }}
            className="bio-portrait relative group w-60 h-[20rem] sm:w-68 sm:h-[23rem] md:w-72 md:h-96 rounded-2xl overflow-hidden bg-[#e0ded6] dark:bg-[#1a1b22] border-2 border-black/10 dark:border-white/10 shadow-xl cursor-pointer"
          >
            {/* Real Photographic Portrait with 3D Parallax & Gradient Scrim */}
            <div className="absolute inset-0 select-none overflow-hidden">
              <picture>
                <source srcSet="/firas.webp" type="image/webp" />
                <img 
                  src="/firas.jpg" 
                  alt="Firas Ben Yacoub — Applied AI &amp; Full-Stack Developer" 
                  width="288"
                  height="384"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[center_20%] filter contrast-[1.05] brightness-[0.98] group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </picture>
              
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
              </div>
            </div>

            {/* Subtle Glare Highlight */}
            <div 
              ref={glareRef}
              className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-60" 
            />
          </div>
        </div>

        {/* Mobile Roles List (Order 3: flows naturally beneath the landed avatar) */}
        <div className="block md:hidden order-3 space-y-4 pt-4 border-t border-black/10 dark:border-white/10 font-mono text-xs">
          <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
            <span className="text-[#888] uppercase tracking-wider block mb-1 text-[10px]">Industry Internship</span>
            <span className="font-bold text-sm block">Olumya Technologie</span>
            <span className="text-[#666] dark:text-[#aaa]">Web &amp; AI Development Intern · Internal Tools</span>
          </div>

          <div>
            <span className="text-[#888] uppercase tracking-wider block mb-1 text-[10px]">Freelance Delivery</span>
            <span className="font-bold text-sm block">Independent Developer</span>
            <span className="text-[#666] dark:text-[#aaa]">Client Web Apps &middot; Lamset Anaga, Atelier Rana</span>
          </div>

          <div>
            <span className="text-[#888] uppercase tracking-wider block mb-1 text-[10px]">Contractor Role</span>
            <span className="font-bold text-sm block">OneForma by Centific</span>
            <span className="text-[#666] dark:text-[#aaa]">AI Code &amp; Reasoning Evaluation (2,000+ Audits)</span>
          </div>

          <div>
            <span className="text-[#888] uppercase tracking-wider block mb-1 text-[10px]">Academic Degree</span>
            <span className="font-bold text-sm block">ISET Sidi Bouzid</span>
            <span className="text-[#666] dark:text-[#aaa]">Licence Appliquée en Informatique · Expected 2027 (PFE Candidate)</span>
          </div>
        </div>

        {/* Right Column: Narrative & Primary CTA (Order 4 on mobile, Order 3 on desktop) */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="md:col-span-4 flex flex-col justify-center space-y-6 order-4 md:order-3"
        >
          <p className="text-lg md:text-xl font-normal leading-relaxed text-[#333] dark:text-[#ccc]">
            I build <strong>prompt engineering pipelines, agentic workflows, and practical automations</strong>. While finishing my Computer Science degree, I freelance building high-performance web applications and engineer quantitative trading systems with Python and MQL5.
          </p>

          <p className="text-sm font-normal text-[#666] dark:text-[#aaa] leading-relaxed">
            I believe in evidence-gated engineering: no bloated frameworks, zero speculation, and systems I can defend line by line in production.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a 
              href="#projects"
              className="inline-flex items-center gap-2 bg-[#111111] text-[#f5f3ec] dark:bg-[#f0ede6] dark:text-[#111111] px-6 py-3.5 rounded-full font-bold text-sm tracking-tight hover:scale-[1.03] transition-all duration-200 shadow-lg"
            >
              <span>Explore projects</span>
              <ArrowUpRight size={17} />
            </a>

            <a 
              href="/Firas_Ben_Yacoub_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-transparent text-[#111111] dark:text-[#f0ede6] border border-black/20 dark:border-white/20 hover:border-black dark:hover:border-white px-5 py-3.5 rounded-full font-mono text-xs font-bold tracking-tight hover:scale-[1.03] transition-all duration-200"
            >
              <FileText size={15} />
              <span>Resume PDF</span>
            </a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
