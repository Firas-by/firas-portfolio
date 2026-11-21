import React, { useState, useEffect } from 'react';
import { Moon, Sun, MoreHorizontal, X, ArrowUpRight, FileText } from 'lucide-react';

export default function Navbar({ isDark, setIsDark }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Floating Island Pill Navbar */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center gap-3 bg-[#111111] text-[#f5f3ec] dark:bg-[#18191f] dark:text-[#f0ede6] px-5 py-2.5 rounded-full shadow-2xl border border-white/10 backdrop-blur-md transition-all duration-300 hover:scale-[1.02]">
          <a href="#" className="flex items-center gap-2 font-bold text-sm tracking-tight px-1 hover:text-white group">
            <div className="w-6 h-6 rounded-full overflow-hidden border border-white/30 shrink-0 shadow-sm">
              <img src="/avatar.jpg" alt="Firas" className="w-full h-full object-cover" />
            </div>
            <span>Firas</span>
          </a>
          
          <div className="h-4 w-[1px] bg-white/20" />
          
          <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle dark mode"
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white/80 hover:text-white"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open navigation menu"
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white/80 hover:text-white"
          >
            {menuOpen ? <X size={16} /> : <MoreHorizontal size={16} />}
          </button>
        </div>
      </header>

      {/* Fullscreen Brutalist Slide-over Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md flex items-center justify-center animate-fadeIn">
          <div className="bg-[#f5f3ec] dark:bg-[#111215] text-[#121212] dark:text-[#f0ede6] p-8 md:p-12 rounded-3xl max-w-md w-[90%] border border-black/10 dark:border-white/10 shadow-2xl relative">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-black/10 dark:border-white/10">
              <span className="font-mono text-xs uppercase tracking-widest text-[#66635c] dark:text-[#959086]">
                Navigation Index
              </span>
              <button 
                onClick={() => setMenuOpen(false)}
                className="text-xs uppercase font-mono px-2 py-1 rounded border border-black/20 dark:border-white/20 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
              >
                Close [esc]
              </button>
            </div>

            <nav className="flex flex-col gap-4">
              {navItems.map((item, idx) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between text-2xl md:text-3xl font-bold tracking-tight py-1 hover:translate-x-2 transition-transform duration-200"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#888] font-normal">0{idx + 1}</span>
                    {item.label}
                  </span>
                  <ArrowUpRight size={20} className="text-[#888]" />
                </a>
              ))}
              
              <div className="mt-6 pt-6 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-[#66635c] dark:text-[#959086]">Curriculum Vitae</span>
                <a 
                  href="/Firas_Ben_Yacoub_Resume.pdf" 
                  target="_blank"
                  className="inline-flex items-center gap-1.5 text-xs font-bold font-mono bg-black text-white dark:bg-white dark:text-black px-3 py-1.5 rounded-full"
                >
                  <FileText size={12} />
                  Download PDF
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
