import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] text-[#f5f3ec] dark:bg-[#090a0d] dark:text-[#f0ede6] pt-20 pb-28 md:pb-12 px-6 md:px-16 border-t border-black/10 dark:border-white/10">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Top Tier: Identity & Navigation Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <p className="text-3xl font-black tracking-tight">Firas Ben Yacoub</p>
            <p className="text-xs font-mono text-[#888] max-w-sm leading-relaxed">
              Applied AI &amp; Automation Developer specializing in prompt engineering pipelines, high-performance web applications, and algorithmic trading systems.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#666] block">Direct Links</span>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              <a href="#experience" className="hover:text-white transition-colors">Experience</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
              <a href="/Firas_Ben_Yacoub_Resume.pdf" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">Resume (PDF)</a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#666] block">Connect</span>
            <div className="flex items-center gap-3">
              <a 
                href="https://github.com/Firas-by" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black active:scale-95 transition-all"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a 
                href="https://linkedin.com/in/firas-ben-yacoub" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black active:scale-95 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="mailto:firasbenyacoub@gmail.com" 
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black active:scale-95 transition-all"
                aria-label="Email Contact"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Large Subtle Brutalist Sign-off */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-white/90">
            See you around.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider hover:text-white border border-white/20 hover:border-white px-4 py-2 rounded-full transition-all"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>

        {/* Bottom Legal / Versioning */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-[11px] font-mono text-[#666] pt-6 border-t border-white/5">
          <span>&copy; {new Date().getFullYear()} Firas Ben Yacoub. All rights reserved.</span>
          <span>Crafted with Vite, React & ScrollCraft</span>
        </div>

      </div>
    </footer>
  );
}
