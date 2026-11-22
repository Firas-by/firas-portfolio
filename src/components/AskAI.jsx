import React, { useState, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles, Trophy } from 'lucide-react';

export default function AskAI() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I'm Firas's AI Copilot. Ask me anything about his prompt engineering & AI pipelines, his internship at Olumya Technologie, freelance client work, algorithmic trading system, or PFE internship availability!"
    }
  ]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 220);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const quickPrompts = [
    "Olumya Internship",
    "Trading System (TrAIdify)",
    "Freelance Client Work",
    "PFE Candidate Info"
  ];

  const handleSend = (userText) => {
    const query = (userText || input).trim();
    if (!query) return;

    const newMessages = [...messages, { sender: 'user', text: query }];
    setMessages(newMessages);
    if (!userText) setInput('');

    // Generate intelligent response based on verified knowledge base
    setTimeout(() => {
      let reply = "I'm equipped to share verified details on Firas's engineering background. You can reach him directly at firasbenyacoub@gmail.com or via LinkedIn!";
      const q = query.toLowerCase();

      if (q.includes('olumya') || q.includes('intern') && !q.includes('pfe')) {
        reply = "Firas worked as a Web & AI Development Intern at Olumya Technologie, contributing to internal web tooling and automating repetitive workflows using Python scripts and LLM API integrations.";
      } else if (q.includes('traidify') || q.includes('trading') || q.includes('quant') || q.includes('sovereign') || q.includes('mql5') || q.includes('gold')) {
        reply = "TrAIdify / Sovereign Prime is Firas's personal quantitative trading system for Gold (XAUUSD). It decouples strategy analysis (Python brain) from rapid execution (MQL5 on MetaTrader 5) via sub-millisecond ZeroMQ TCP IPC, fortified with a hard 1% risk cap, 50ms heartbeat watchdog, and automated daily drawdown circuit breakers.";
      } else if (q.includes('freelance') || q.includes('client') || q.includes('lamset') || q.includes('rana')) {
        reply = "Firas freelances building production web applications for independent clients, including luxury and boutique brands like Lamset Anaga and Atelier Rana. He builds responsive product catalogs, fluid scroll interactions, and lightweight mobile asset delivery under strict bandwidth budgets.";
      } else if (q.includes('prompt') || q.includes('pipeline') || q.includes('centific') || q.includes('oneforma') || q.includes('reasoning') || q.includes('mcp')) {
        reply = "Firas specializes in applied prompt engineering, agentic workflows, and LLM evaluation. As a contractor for OneForma by Centific, he audited over 2,000 multi-turn code reasoning chains and prompt outputs (Python, JavaScript). He also builds custom autonomous agents using Model Context Protocol (MCP) and Claude API.";
      } else if (q.includes('atlal') || q.includes('hackathon') || q.includes('winner') || q.includes('heritage') || q.includes('tourath') || q.includes('sidi bouzid')) {
        reply = "Atlal won 1st Place at the National Sidi Bouzid Hackathon (Nov 2026). It's an AI-guided 3D monument viewer and RAG exploration companion for Tunisia's historical ruins, built with Flutter, MapLibre GL for GPS geofencing, and Blender 3D models.";
      } else if (q.includes('pfe') || q.includes('candidate') || q.includes('iset') || q.includes('education') || q.includes('hire') || q.includes('availab')) {
        reply = "Firas is a final-year Computer Science student (Licence Appliquée en Technologies de l'Informatique) at ISET Sidi Bouzid, actively seeking an End-of-Studies (PFE) internship in applied AI, automation pipelines, or modern full-stack development.";
      } else if (q.includes('tunibill') || q.includes('invoicing') || q.includes('elfatoora') || q.includes('teif')) {
        reply = "TuniBill is Firas's electronic invoicing compliance prototype implementing Tunisia's upcoming Elfatoora (TEIF v1.0) standard with C14N XML canonicalization, arithmetic reconciliation, and SHA-256 verification with <15ms latency.";
      } else if (q.includes('stack') || q.includes('tech') || q.includes('skill')) {
        reply = "Firas's core stack covers: Prompt Engineering, Agentic Pipelines, Claude API, MCP, React, Next.js, TypeScript, Python, Tailwind CSS, WebGL, MQL5, and ZeroMQ.";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    }, 500);
  };

  return (
    <>
      {/* Floating Pill Trigger (Hidden on initial hero, fades in on scroll) */}
      <div 
        className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
          visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 bg-[#111111] text-[#f5f3ec] dark:bg-[#f0ede6] dark:text-[#111111] px-4 py-2.5 rounded-full shadow-2xl border border-white/10 font-mono text-xs font-bold tracking-tight hover:scale-105 transition-all duration-200"
        >
          <Bot size={15} />
          <span>Ask AI Copilot</span>
        </button>
      </div>

      {/* Slide-in Chat Drawer */}
      {open && (
        <div className="fixed bottom-20 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[500px] bg-[#f5f3ec] dark:bg-[#15161c] text-[#121212] dark:text-[#f0ede6] rounded-2xl border border-black/15 dark:border-white/15 shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
          {/* Drawer Header */}
          <div className="p-4 bg-black text-white dark:bg-[#1c1d25] flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-amber-400" />
              <span className="font-bold text-sm">Firas AI Copilot</span>
            </div>
            <button 
              onClick={() => setOpen(false)}
              className="p-1 rounded-full hover:bg-white/20 transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 font-sans text-xs">
            {messages.map((m, idx) => (
              <div 
                key={idx}
                className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0 mt-0.5">
                    <Bot size={12} />
                  </div>
                )}
                <div className={`p-3 rounded-xl max-w-[85%] leading-relaxed ${
                  m.sender === 'user' 
                    ? 'bg-black text-white dark:bg-white dark:text-black font-medium' 
                    : 'bg-[#ece8df] dark:bg-[#20222a] text-[#222] dark:text-[#ddd] border border-black/5 dark:border-white/5'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompt Suggestions */}
          <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
            {quickPrompts.map(qp => (
              <button
                key={qp}
                onClick={() => handleSend(qp)}
                className="text-[10px] font-mono whitespace-nowrap px-2.5 py-1 rounded-full bg-[#dfdbd1] dark:bg-[#20222a] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="p-3 border-t border-black/10 dark:border-white/10 flex gap-2 bg-[#eae6dc] dark:bg-[#121318]"
          >
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, stack, or PFE..."
              className="flex-1 bg-white dark:bg-[#1c1d25] border border-black/10 dark:border-white/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white font-sans text-black dark:text-white"
            />
            <button 
              type="submit"
              className="p-2 rounded-xl bg-black text-white dark:bg-white dark:text-black hover:scale-105 transition-transform"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
