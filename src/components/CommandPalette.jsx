import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, CornerDownLeft, Sparkles, Folder, User, Mail, Sun, Moon } from 'lucide-react';

export default function CommandPalette({ isDark, setIsDark }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [outputHistory, setOutputHistory] = useState([
    { type: 'system', text: "Firas Shell v1.0 [Ready] — Type 'help' or select a command below." }
  ]);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  // Global Keyboard Trigger (⌘K / Ctrl+K) & Custom DOM Event for Mobile Dock Trigger
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const handleOpenTerminal = () => setOpen(true);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-terminal', handleOpenTerminal);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-terminal', handleOpenTerminal);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [open, outputHistory]);

  const runCommand = (cmdText) => {
    const cmd = cmdText.trim().toLowerCase();
    if (!cmd) return;

    const newOutputs = [...outputHistory, { type: 'user', text: `$ ${cmdText}` }];

    if (cmd === 'help') {
      newOutputs.push({
        type: 'system',
        text: "Available commands:\n• whoami       : Candidate positioning and bio summary\n• projects     : List of 5 verified production systems\n• skills       : AI, Full-Stack, and Quant capabilities\n• resume       : Open PDF resume in new tab\n• traidify     : Inspect Sovereign Prime quant system\n• theme        : Toggle dark / light mode\n• contact      : Email, Phone, and LinkedIn links\n• architecture : Technical breakdown of this portfolio\n• clear        : Clear shell history\n• exit         : Close command palette"
      });
    } else if (cmd === 'resume' || cmd === 'cv') {
      window.open('/Firas_Ben_Yacoub_Resume.pdf', '_blank');
      newOutputs.push({
        type: 'system',
        text: "Opening Firas_Ben_Yacoub_Resume.pdf in a new tab..."
      });
    } else if (cmd === 'whoami') {
      newOutputs.push({
        type: 'system',
        text: "FIRAS BEN YACOUB\nApplied AI & Automation Developer · PFE Candidate (ISET Sidi Bouzid · Expected 2027)\nDjerba / Tunis, Tunisia · Open to Remote & Relocation"
      });
    } else if (cmd === 'projects' || cmd === 'ls' || cmd === 'ls projects') {
      newOutputs.push({
        type: 'system',
        text: "Verified Systems in Workspace:\n1. traidify-sovereign/  [Python / MQL5 / ZeroMQ TCP IPC / MetaTrader 5]\n2. ai-pipelines/        [MCP Protocol / Claude API / 2,000+ LLM Audits]\n3. client-web-apps/     [Next.js / WebGL 60 FPS / Lamset Anaga & Atelier Rana]\n4. tunibill/            [Tunisian Elfatoora XML / C14N / SHA-256]\n5. atlal-heritage/      [Flutter Impeller 3D / MapLibre GL / 1st Place Hackathon]"
      });
    } else if (cmd === 'traidify' || cmd === 'sovereign') {
      newOutputs.push({
        type: 'system',
        text: "TRAIDIFY / SOVEREIGN PRIME TOPOLOGY:\n[Python Intelligence Brain] <---> ZeroMQ TCP (<0.1ms IPC) <---> [MetaTrader 5 MQL5 Execution]\n• Safety Watchdog: 50ms heartbeat ping\n• Risk Envelope: Hard 1% per-trade stop loss\n• Verification: Monte Carlo permutation testing & holdout validation"
      });
    } else if (cmd === 'skills') {
      newOutputs.push({
        type: 'system',
        text: "CORE CAPABILITIES:\n• Prompt Engineering & Evals (Few-shot, Chain-of-Thought, MQM 100%)\n• Model Context Protocol (MCP) & Claude API Subagents\n• Full-Stack: React, Next.js, TypeScript, Python, Node.js, Tailwind, WebGL\n• Systems & Quant: MQL5, ZeroMQ IPC, Docker, PostgreSQL, C14N XML"
      });
    } else if (cmd === 'theme') {
      setIsDark(!isDark);
      newOutputs.push({
        type: 'system',
        text: `Theme switched to: ${!isDark ? 'Dark' : 'Light'}`
      });
    } else if (cmd === 'contact') {
      newOutputs.push({
        type: 'system',
        text: "Direct Dispatch Channels:\n• Email    : firasbenyacoub@gmail.com / firasby2002@gmail.com\n• Phone    : +216 99 995 260\n• GitHub   : https://github.com/Firas-by\n• LinkedIn : https://linkedin.com/in/firas-ben-yacoub"
      });
    } else if (cmd === 'architecture') {
      newOutputs.push({
        type: 'system',
        text: "PORTFOLIO ARCHITECTURE SPEC:\n• Framework : React 19 + Vite 6 + Tailwind CSS\n• Shaders   : WebGL Alphanumeric Glyph Atlas Canvas (@animate-ui/react)\n• 3D Motion : Scroll-driven multi-axis pitch/roll/lift arc (PortraitJourney)\n• Physics   : GSAP gravitational falling-letters navigation modal\n• AI Engine : Client-side TF-IDF / BM25 semantic RAG assistant\n• Zero Speculation & 100% Defensible Code"
      });
    } else if (cmd === 'clear') {
      setOutputHistory([{ type: 'system', text: "Terminal cleared." }]);
      setInput('');
      return;
    } else if (cmd === 'exit' || cmd === 'quit') {
      setOpen(false);
      setInput('');
      return;
    } else {
      newOutputs.push({
        type: 'error',
        text: `Command not recognized: '${cmdText}'. Type 'help' to see valid commands.`
      });
    }

    setOutputHistory(newOutputs);
    setInput('');
  };

  return (
    <>
      {/* Floating Shortcut Pill Hint in bottom-left */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:block">
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 border border-black/10 dark:border-white/10 font-mono text-[11px] text-[#666] dark:text-[#aaa] transition-colors shadow-sm"
          title="Open Developer Terminal (⌘K)"
        >
          <Terminal size={13} />
          <span>Press <kbd className="px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/15 text-[10px] font-bold text-black dark:text-white">⌘K</kbd> for terminal</span>
        </button>
      </div>

      {/* Terminal Command Modal */}
      {open && (
        <div 
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
          onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
        >
          <div 
            className="bg-[#15161c] text-[#e0ded6] rounded-t-3xl sm:rounded-2xl w-full max-w-2xl border-t sm:border border-white/15 shadow-2xl flex flex-col overflow-hidden max-h-[88dvh] sm:max-h-[80vh] font-mono text-xs"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            {/* Terminal Titlebar */}
            <div className="px-4 py-3 bg-[#0d0e12] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-[11px] font-bold text-white/80 ml-2 flex items-center gap-1.5">
                  <Terminal size={12} className="text-emerald-400" />
                  firas@portfolio:~
                </span>
              </div>
              <button 
                onClick={() => setOpen(false)}
                className="p-1 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                aria-label="Close terminal"
              >
                <X size={15} />
              </button>
            </div>

            {/* Terminal Output Stream */}
            <div className="flex-1 p-4 overflow-y-auto space-y-2 bg-[#121318] text-[#c9c6bd] min-h-[220px]">
              {outputHistory.map((item, idx) => (
                <div key={idx} className="leading-relaxed whitespace-pre-wrap">
                  {item.type === 'user' ? (
                    <span className="text-emerald-400 font-bold">{item.text}</span>
                  ) : item.type === 'error' ? (
                    <span className="text-red-400">{item.text}</span>
                  ) : (
                    <span className="text-[#bbb]">{item.text}</span>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Quick Action Chips (Touch-Optimized for Mobile Thumb Input) */}
            <div className="px-4 py-2.5 bg-[#0e0f14] border-t border-white/5 flex gap-2 overflow-x-auto text-[10px] no-scrollbar">
              {['whoami', 'projects', 'resume', 'skills', 'traidify', 'architecture', 'theme', 'help'].map(c => (
                <button
                  key={c}
                  onClick={() => runCommand(c)}
                  className="px-3 py-1.5 min-h-[34px] rounded-lg bg-white/5 hover:bg-white/15 active:scale-95 text-white/80 hover:text-white transition-all shrink-0 font-mono font-medium flex items-center"
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Command Input Prompt */}
            <form 
              onSubmit={(e) => { e.preventDefault(); runCommand(input); }}
              className="px-4 py-3 bg-[#0d0e12] border-t border-white/10 flex items-center gap-2"
            >
              <span className="text-emerald-400 font-bold">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command ('whoami', 'projects', 'help')..."
                className="flex-1 bg-transparent text-white focus:outline-none text-xs font-mono"
              />
              <button type="submit" className="text-white/40 hover:text-white transition-colors">
                <CornerDownLeft size={14} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
