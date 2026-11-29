import React, { useState, useEffect } from 'react';
import { Bot, Terminal, FileText, Sun, Moon, Compass, X, Mail, ArrowUpRight } from 'lucide-react';

export default function MobileBottomDock({ isDark, setIsDark }) {
  const [navMenuOpen, setNavMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);

  // Dynamic intelligent scroll: auto-hide on rapid scroll down, reveal on slight scroll up
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          if (currentY > 180 && currentY > lastY + 20) {
            // Rapid scroll down: give reader full immersion
            setVisible(false);
          } else if (currentY < lastY - 8 || currentY <= 60) {
            // Slight scroll up or near top: immediately reveal thumb controls
            setVisible(true);
          }
          lastY = currentY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openAskAI = () => {
    setNavMenuOpen(false);
    window.dispatchEvent(new CustomEvent('open-ask-ai'));
  };

  const openTerminal = () => {
    setNavMenuOpen(false);
    window.dispatchEvent(new CustomEvent('open-terminal'));
  };

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  const openResume = () => {
    window.open('/Firas_Ben_Yacoub_Resume.pdf', '_blank');
  };

  const scrollToSection = (id) => {
    setNavMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Quick Jump Bottom Sheet Menu for Mobile */}
      {navMenuOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden flex flex-col justify-end animate-fadeIn"
          onClick={() => setNavMenuOpen(false)}
        >
          <div 
            className="bg-[#f5f3ec] dark:bg-[#15161c] text-[#111] dark:text-[#f0ede6] rounded-t-3xl border-t border-black/15 dark:border-white/15 p-6 shadow-2xl space-y-4 max-h-[80dvh] overflow-y-auto"
            style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 24px)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-3 border-b border-black/10 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Compass size={16} className="text-amber-500 animate-spin-slow" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">Quick Navigation</span>
              </div>
              <button 
                onClick={() => setNavMenuOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/5 active:scale-90 transition-transform"
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
              <button 
                onClick={() => scrollToSection('about')}
                className="p-3 rounded-xl bg-black/5 dark:bg-white/5 text-left font-semibold active:scale-95 transition-transform flex items-center justify-between"
              >
                <span>// 01 ABOUT</span>
                <span className="text-[10px] text-slate-400">Bio</span>
              </button>
              <button 
                onClick={() => scrollToSection('skills')}
                className="p-3 rounded-xl bg-black/5 dark:bg-white/5 text-left font-semibold active:scale-95 transition-transform flex items-center justify-between"
              >
                <span>// 02 STACK</span>
                <span className="text-[10px] text-slate-400">Skills</span>
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className="p-3 rounded-xl bg-black/5 dark:bg-white/5 text-left font-semibold active:scale-95 transition-transform flex items-center justify-between"
              >
                <span>// 03 WORK</span>
                <span className="text-[10px] text-slate-400">Systems</span>
              </button>
              <button 
                onClick={() => scrollToSection('experience')}
                className="p-3 rounded-xl bg-black/5 dark:bg-white/5 text-left font-semibold active:scale-95 transition-transform flex items-center justify-between"
              >
                <span>// 04 TIMELINE</span>
                <span className="text-[10px] text-slate-400">PFE</span>
              </button>
            </div>

            <button 
              onClick={() => scrollToSection('contact')}
              className="w-full py-3 px-4 rounded-xl bg-[#111111] text-[#f5f3ec] dark:bg-[#f0ede6] dark:text-[#111111] font-mono text-xs font-bold tracking-tight active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <Mail size={14} />
              <span>Initiate Direct Contact</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Floating Steven Hoober Thumb Zone Dock */}
      <div 
        className={`fixed bottom-2 inset-x-0 z-40 px-3 flex justify-center pointer-events-none md:hidden transition-all duration-300 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
        }`}
        style={{ paddingBottom: 'max(10px, env(safe-area-inset-bottom))' }}
      >
        <div 
          className="pointer-events-auto flex items-center gap-1.5 p-1.5 bg-[#f5f3ec]/95 dark:bg-[#121318]/95 backdrop-blur-xl rounded-full border border-black/15 dark:border-white/15 shadow-[0_8px_30px_rgb(0,0,0,0.25)]"
          role="navigation"
          aria-label="Mobile Bottom Actions"
        >
          {/* 1. Quick Navigation Jump */}
          <button
            onClick={() => setNavMenuOpen(true)}
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#333] dark:text-[#ccc] hover:bg-black/5 dark:hover:bg-white/5 active:scale-90 transition-transform"
            aria-label="Open Navigation Jump"
            title="Sections"
          >
            <Compass size={18} />
          </button>

          {/* 2. Ask AI Copilot (Hero thumb CTA) */}
          <button
            onClick={openAskAI}
            className="flex items-center gap-1.5 px-3.5 h-11 min-h-[44px] rounded-full bg-[#111111] text-white dark:bg-[#f0ede6] dark:text-[#111111] font-mono text-xs font-bold tracking-tight shadow-md active:scale-95 transition-transform"
            aria-label="Open AI Copilot"
          >
            <Bot size={15} />
            <span className="text-[11px]">Ask AI</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
          </button>

          {/* 3. Developer Terminal (Replaces impossible Ctrl+K on phone) */}
          <button
            onClick={openTerminal}
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#333] dark:text-[#ccc] hover:bg-black/5 dark:hover:bg-white/5 active:scale-90 transition-transform relative"
            aria-label="Open Developer Shell"
            title="Terminal Shell"
          >
            <Terminal size={18} />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-amber-500" />
          </button>

          {/* 4. Resume PDF Quick View */}
          <button
            onClick={openResume}
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#333] dark:text-[#ccc] hover:bg-black/5 dark:hover:bg-white/5 active:scale-90 transition-transform"
            aria-label="View Resume PDF"
            title="Resume PDF"
          >
            <FileText size={17} />
          </button>

          {/* 5. Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#333] dark:text-[#ccc] hover:bg-black/5 dark:hover:bg-white/5 active:scale-90 transition-transform"
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title="Theme"
          >
            {isDark ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} />}
          </button>
        </div>
      </div>
    </>
  );
}
