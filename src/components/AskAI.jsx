import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';

export default function AskAI() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I'm Firas's AI Copilot. Ask me anything about his technical stack, projects (TuniBill, Sovereign Prime), or PFE internship availability!"
    }
  ]);
  const [input, setInput] = useState('');

  const quickPrompts = [
    "What is TuniBill?",
    "Anthropic Certifications?",
    "PFE Internship Details?"
  ];

  const handleSend = (userText) => {
    const query = (userText || input).trim();
    if (!query) return;

    const newMessages = [...messages, { sender: 'user', text: query }];
    setMessages(newMessages);
    if (!userText) setInput('');

    // Generate intelligent response based on verified knowledge base
    setTimeout(() => {
      let reply = "I'm equipped to share details on Firas's engineering background. You can reach him directly at firasbenyacoub@gmail.com!";
      const q = query.toLowerCase();

      if (q.includes('tunibill') || q.includes('invoicing') || q.includes('elfatoora') || q.includes('teif')) {
        reply = "TuniBill is Firas's national e-invoicing prototype implementing Tunisia's Elfatoora (TEIF v1.0) standard. It features C14N canonicalization, XML schema validation, and passed 1,000+ automated permutation tests ensuring 100% arithmetic reconciliation on VAT and fiscal stamps with <15ms latency.";
      } else if (q.includes('anthropic') || q.includes('certif') || q.includes('credential') || q.includes('mqm')) {
        reply = "Firas holds 13 verified Anthropic Academy certifications (October 2026) covering Model Context Protocol (Intro & Advanced), Building with Claude API, Subagents Architecture, and Claude Code in Action. He is also a certified MQM (Multilingual Quality Metric) evaluator with 100% grammar and comprehension ratings.";
      } else if (q.includes('pfe') || q.includes('intern') || q.includes('availab') || q.includes('hire')) {
        reply = "Firas is in his final year of Licence Appliquée en Technologies de l'Informatique at ISET Sidi Bouzid and is actively seeking a PFE (End-of-Studies) internship in full-stack web architecture and applied AI systems. He is available for remote or on-site relocation.";
      } else if (q.includes('sovereign') || q.includes('trading') || q.includes('quant') || q.includes('risk')) {
        reply = "Sovereign Prime is a dual-process algorithmic risk engine: a Python intelligence service communicating over sub-millisecond ZeroMQ TCP IPC with an MQL5 execution layer on MetaTrader 5, fortified with a 50 ms heartbeat fail-safe watchdog and 1% per-trade risk caps.";
      } else if (q.includes('stack') || q.includes('tech') || q.includes('skill')) {
        reply = "Firas's core stack includes React, Next.js, TypeScript, Python, Node.js, PostgreSQL, Docker, ZeroMQ, WebGL / Three.js, and Model Context Protocol (MCP).";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    }, 600);
  };

  return (
    <>
      {/* Floating Pill Trigger */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 bg-[#111111] text-[#f5f3ec] dark:bg-[#f0ede6] dark:text-[#111111] px-4 py-2.5 rounded-full shadow-2xl border border-white/10 font-mono text-xs font-bold tracking-tight hover:scale-105 transition-all duration-200"
        >
          <Bot size={15} />
          <span>Ask AI</span>
        </button>
      </div>

      {/* Slide-in Chat Drawer */}
      {open && (
        <div className="fixed bottom-20 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[480px] bg-[#f5f3ec] dark:bg-[#15161c] text-[#121212] dark:text-[#f0ede6] rounded-2xl border border-black/15 dark:border-white/15 shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
          {/* Drawer Header */}
          <div className="p-4 bg-black text-white dark:bg-[#1c1d25] flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-yellow-400" />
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
                <div className={`p-3 rounded-xl max-w-[80%] leading-relaxed ${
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
              placeholder="Ask a technical question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg bg-white/80 dark:bg-black/40 text-xs border border-black/10 dark:border-white/10 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white"
            />
            <button
              type="submit"
              className="p-2 rounded-lg bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition-opacity"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
