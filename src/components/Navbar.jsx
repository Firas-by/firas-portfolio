import React, { useState, useRef, useEffect } from 'react';
import { Moon, Sun, MoreHorizontal, X, ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import gsap from 'gsap';

// Helper component that splits text into individual gravity-physics pieces
function NavPieceText({ children, className = "" }) {
  const text = String(children);
  return (
    <span className={`inline-block select-none ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-block">
        {Array.from(text).map((char, idx) => (
          <span 
            key={idx} 
            className="nav-menu-piece inline-block origin-[50%_80%]"
          >
            {char === " " ? "\u00a0" : char}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function Navbar({ isDark, setIsDark }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const modalRef = useRef(null);
  const pillRef = useRef(null);

  // Close with Falling Letters Gravitational Physics Animation
  const handleCloseMenu = (targetHash) => {
    console.log("=== handleCloseMenu CALLED ===", { isClosing, targetHash });
    if (isClosing) return;
    setIsClosing(true);

    const dialog = modalRef.current;
    const pill = pillRef.current;
    console.log("dialog:", dialog, "pill:", pill);
    if (!dialog) {
      setMenuOpen(false);
      setIsClosing(false);
      if (targetHash) window.location.hash = targetHash;
      return;
    }

    const pieces = Array.from(dialog.querySelectorAll(".nav-menu-piece"));
    const dialogRect = dialog.getBoundingClientRect();
    const pillRect = pill ? pill.getBoundingClientRect() : null;
    console.log("Found pieces:", pieces.length, "dialogRect:", dialogRect);

    // Calculate vertical fall distance for each piece to drop past dialog bottom
    const fallDistances = pieces.map(p => {
      const rect = p.getBoundingClientRect();
      return dialogRect.bottom - rect.top + 80;
    });

    console.log("First fall distance:", fallDistances[0]);

    const tl = gsap.timeline({
      onComplete: () => {
        console.log("=== TIMELINE ON COMPLETE ===");
        setMenuOpen(false);
        setIsClosing(false);
        if (targetHash) {
          window.location.hash = targetHash;
        }
      }
    });

    // 1. Letters tumble and drop with gravitational acceleration
    tl.set(pieces, { willChange: "transform,opacity" }, 0.1)
      .to(pieces, {
        y: (i) => `+=${fallDistances[i]}`,
        x: (i) => `+=${(31 * i) % 89 - 44}`,
        rotation: (i) => (37 * i) % 97 - 48,
        duration: 0.75,
        stagger: { amount: 0.22, from: "random" },
        ease: "power2.in"
      }, 0.1)
      // 2. Letters fade out as they reach the bottom
      .to(pieces, {
        opacity: 0,
        duration: 0.18,
        stagger: { amount: 0.18 },
        ease: "power1.in"
      }, 0.65)
      // 3. Modal card collapses back up toward floating pill AFTER letters have fallen
      .to(dialog, {
        scale: 0.06,
        opacity: 0,
        y: pillRect ? pillRect.top - dialogRect.top : -120,
        duration: 0.38,
        ease: "power3.inOut"
      }, 0.82);
  };

  const handleOpenMenu = () => {
    if (menuOpen || isClosing) return;
    setMenuOpen(true);
  };

  // When modal mounts, animate in cleanly and reset any previous transform, handle Escape key & focus management
  useEffect(() => {
    if (menuOpen && modalRef.current) {
      const dialog = modalRef.current;
      const pieces = Array.from(dialog.querySelectorAll(".nav-menu-piece"));
      gsap.killTweensOf([dialog, ...pieces]);
      gsap.set(dialog, { scale: 0.9, opacity: 0, y: 20 });
      gsap.set(pieces, { clearProps: "all" });

      gsap.to(dialog, {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power3.out"
      });

      const onKeyDown = (e) => {
        if (e.key === 'Escape') {
          handleCloseMenu();
        }
      };
      document.addEventListener('keydown', onKeyDown);
      const prevActiveElement = document.activeElement;
      dialog.querySelector('a, button')?.focus();

      return () => {
        document.removeEventListener('keydown', onKeyDown);
        prevActiveElement?.focus?.();
      };
    }
  }, [menuOpen]);

  return (
    <>
      {/* Floating Island Pill Navbar */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <div 
          ref={pillRef}
          className="flex items-center gap-3 bg-[#111111] text-[#f5f3ec] dark:bg-[#18191f] dark:text-[#f0ede6] px-5 py-2.5 rounded-full shadow-2xl border border-white/10 backdrop-blur-md transition-all duration-300 hover:scale-[1.02]"
        >
          <a href="#hero" aria-label="Firas Ben Yacoub - Return to top" className="flex items-center gap-2 font-bold text-sm tracking-tight px-1 hover:text-white group">
            <div className="w-6 h-6 rounded-full overflow-hidden border border-white/30 shrink-0 shadow-sm">
              <picture>
                <source srcSet="/avatar.webp" type="image/webp" />
                <img 
                  src="/avatar.jpg" 
                  alt="Firas Ben Yacoub avatar" 
                  width="24"
                  height="24"
                  className="w-full h-full object-cover" 
                />
              </picture>
            </div>
            <span>Firas</span>
          </a>
          
          <div className="h-4 w-[1px] bg-white/20" />
          
          <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle dark mode"
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white/80 hover:text-white cursor-pointer"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            onClick={menuOpen ? () => handleCloseMenu() : handleOpenMenu}
            aria-label="Open navigation menu"
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white/80 hover:text-white cursor-pointer"
          >
            {menuOpen ? <X size={16} /> : <MoreHorizontal size={16} />}
          </button>
        </div>
      </header>

      {/* Fullscreen Brutalist Modal Menu with Falling Letters Physics */}
      {menuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseMenu();
          }}
        >
          <div 
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
            tabIndex={-1}
            className="bg-[#faf8f5] dark:bg-[#15161c] text-[#121212] dark:text-[#f0ede6] p-6 sm:p-10 md:p-14 rounded-3xl max-w-xl w-full border border-black/10 dark:border-white/10 shadow-2xl relative overflow-y-auto overscroll-contain flex flex-col justify-between max-h-[92vh] min-h-[460px] sm:min-h-[520px]"
          >
            {/* Top Bar with 'close' Text and Circular [X] Icon */}
            <div className="flex justify-end items-center mb-8">
              <button 
                onClick={() => handleCloseMenu()}
                className="group flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[#111] dark:text-[#eee] cursor-pointer hover:opacity-80 transition-opacity"
              >
                <NavPieceText className="font-bold">close</NavPieceText>
                <span className="nav-close-circle nav-menu-piece w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center transition-transform group-hover:rotate-90">
                  <X size={15} />
                </span>
              </button>
            </div>

            {/* Giant Primary Navigation Links */}
            <nav className="flex flex-col gap-3 my-auto">
              <a 
                href="#projects" 
                onClick={(e) => { e.preventDefault(); handleCloseMenu('#projects'); }}
                className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#111111] dark:text-[#f0ede6] hover:translate-x-2 transition-transform duration-200 block"
              >
                <NavPieceText>Projects</NavPieceText>
              </a>
              <a 
                href="#about" 
                onClick={(e) => { e.preventDefault(); handleCloseMenu('#about'); }}
                className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#111111] dark:text-[#f0ede6] hover:translate-x-2 transition-transform duration-200 block"
              >
                <NavPieceText>About</NavPieceText>
              </a>
              <a 
                href="#contact" 
                onClick={(e) => { e.preventDefault(); handleCloseMenu('#contact'); }}
                className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#111111] dark:text-[#f0ede6] hover:translate-x-2 transition-transform duration-200 block"
              >
                <NavPieceText>Contact</NavPieceText>
              </a>
            </nav>

            {/* Secondary Navigation Row */}
            <div className="pt-8 pb-6 border-b border-black/10 dark:border-white/10 flex flex-wrap items-center gap-6 text-sm font-medium text-[#555] dark:text-[#aaa]">
              <a 
                href="#skills" 
                onClick={(e) => { e.preventDefault(); handleCloseMenu('#skills'); }}
                className="hover:text-black dark:hover:text-white transition-colors"
              >
                <NavPieceText>Skills</NavPieceText>
              </a>
              <a 
                href="#experience" 
                onClick={(e) => { e.preventDefault(); handleCloseMenu('#experience'); }}
                className="hover:text-black dark:hover:text-white transition-colors"
              >
                <NavPieceText>Experience</NavPieceText>
              </a>
              <a 
                href="#projects" 
                onClick={(e) => { e.preventDefault(); handleCloseMenu('#projects'); }}
                className="hover:text-black dark:hover:text-white transition-colors"
              >
                <NavPieceText>Freelance</NavPieceText>
              </a>
              <a 
                href="/Firas_Ben_Yacoub_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer" 
                className="hover:text-black dark:hover:text-white transition-colors font-bold text-emerald-700 dark:text-emerald-400"
              >
                <NavPieceText>Resume (PDF)</NavPieceText>
              </a>
              <a 
                href="https://github.com/Firas-by"
                target="_blank"
                rel="noopener noreferrer" 
                className="hover:text-black dark:hover:text-white transition-colors"
              >
                <NavPieceText>World of Firas</NavPieceText>
              </a>
            </div>

            {/* Footer with Email and Socials */}
            <div className="pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <a 
                href="mailto:firasbenyacoub@gmail.com"
                className="font-mono text-xs text-[#666] dark:text-[#999] hover:text-black dark:hover:text-white transition-colors"
              >
                <NavPieceText>firasbenyacoub@gmail.com</NavPieceText>
              </a>

              <div className="flex items-center gap-2">
                <a 
                  href="https://github.com/Firas-by" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="nav-menu-piece w-9 h-9 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black flex items-center justify-center transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={16} />
                </a>
                <a 
                  href="https://linkedin.com/in/firas-ben-yacoub" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="nav-menu-piece w-9 h-9 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a 
                  href="mailto:firasbenyacoub@gmail.com"
                  className="nav-menu-piece w-9 h-9 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black flex items-center justify-center transition-colors"
                  aria-label="Email"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
