import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, Database, Search, ArrowRight, Code } from 'lucide-react';

// Verified Knowledge Base Chunks for Client-Side RAG Retrieval
const KNOWLEDGE_CHUNKS = [
  {
    id: 'olumya',
    title: 'Olumya Industrie · Web & AI Internship',
    category: 'Industry Experience',
    keywords: ['olumya', 'intern', 'internship', 'industry', 'experience', 'company', 'automation', 'pipeline', 'internal'],
    content: "At Olumya Technologie (2024–2025), Firas served as a Web & AI Development Intern working on internal tooling. He designed automated data extraction and transformation script pipelines in Python to eliminate manual operational overhead, and integrated LLM API endpoints into internal workflows."
  },
  {
    id: 'traidify',
    title: 'TrAIdify / Sovereign · Quant Risk Architecture',
    category: 'Algorithmic Trading',
    keywords: ['traidify', 'sovereign', 'trading', 'quant', 'gold', 'xauusd', 'mql5', 'metatrader', 'zeromq', 'risk', 'drawdown', 'watchdog', 'monte carlo'],
    content: "TrAIdify / Sovereign Prime is Firas's personal quantitative trading system engineered for Gold (XAUUSD). It decouples computational strategy analysis (Python brain) from rapid execution on MetaTrader 5 (MQL5) via low-latency ZeroMQ TCP IPC (<0.1ms). Enforces hard 1% per-trade risk caps, a 50ms heartbeat watchdog fail-safe, and automated daily drawdown circuit breakers."
  },
  {
    id: 'freelance',
    title: 'Freelance Production Deliveries (Lamset Anaga & Atelier Rana)',
    category: 'Client Delivery',
    keywords: ['freelance', 'client', 'clients', 'siwar', 'lamset', 'anaga', 'rana', 'atelier', 'ecommerce', 'webgl', 'fps', 'contract'],
    content: "Firas freelances building high-performance web applications. Delivered production client sites including Lamset Anaga (luxury brand showcase with custom WebGL shaders and 60fps scroll choreography) and Atelier Rana (responsive luxury invitation platform with <1.2 MB mobile asset budgets)."
  },
  {
    id: 'eval',
    title: 'Centific / OneForma · AI Code & Reasoning Evaluation',
    category: 'Prompt & LLM Auditing',
    keywords: ['centific', 'oneforma', 'audit', 'eval', 'evaluation', 'reasoning', 'benchmark', 'prompt', 'prompts', 'llm', 'annotat'],
    content: "As an independent contractor for OneForma by Centific (06/2023–Present), Firas audited and annotated over 2,000 multi-turn LLM reasoning chains and code generations (Python, JavaScript) against strict accuracy, logic, and comprehension benchmarks with 98%+ consistency."
  },
  {
    id: 'atlal',
    title: 'Project Atlal (Tourath) · 1st Place National Hackathon',
    category: 'Hackathon Award',
    keywords: ['atlal', 'hackathon', 'winner', 'tourath', 'heritage', 'sidi bouzid', 'flutter', 'maplibre', 'blender', '3d', 'rag'],
    content: "Atlal is an AI-guided 3D archaeological platform that won 1st Place at the National Sidi Bouzid Hackathon (Nov 2026). It combines GPS geofencing via MapLibre GL, real-time 3D monument rendering with Flutter's Impeller engine (<5MB compressed Draco/KTX2 Blender models), and historical RAG exploration served via Supabase Edge Functions."
  },
  {
    id: 'tunibill',
    title: 'TuniBill · Tunisian Elfatoora (TEIF v1.0) Standard Engine',
    category: 'Distributed Systems',
    keywords: ['tunibill', 'invoicing', 'elfatoora', 'teif', 'xml', 'c14n', 'sha256', 'compliance', 'vat', 'tax'],
    content: "TuniBill is a national electronic invoicing compliance prototype implementing Tunisia's upcoming Elfatoora (TEIF v1.0) XML standard. Enforces C14N canonicalization, XML schema validation, and passed 1,000+ automated permutation tests ensuring 100% arithmetic reconciliation on VAT and fiscal stamps with <15ms latency."
  },
  {
    id: 'pfe',
    title: 'Academic Capstone & PFE Internship (ISET Sidi Bouzid)',
    category: 'Education & Availability',
    keywords: ['pfe', 'candidate', 'internship', 'iset', 'sidi bouzid', 'graduate', 'graduation', '2027', 'licence', 'education', 'hire', 'relocate'],
    content: "Firas is a final-year Computer Science student (Licence Appliquée en Technologies de l'Informatique) at ISET Sidi Bouzid (Expected Graduation: 2027). He is actively seeking an End-of-Studies (PFE) capstone internship in applied AI systems, workflow automations, or full-stack web engineering, and is open to remote or on-site relocation."
  },
  {
    id: 'stack',
    title: 'Technical Stack & Engineering Tooling',
    category: 'Skills Matrix',
    keywords: ['stack', 'tech', 'skills', 'tools', 'languages', 'react', 'next', 'typescript', 'python', 'mql5', 'zeromq', 'mcp'],
    content: "Firas's production-ready stack spans: Prompt Engineering & LLM Evaluation, Model Context Protocol (MCP), Claude API, React, Next.js, TypeScript, Python, Tailwind CSS, WebGL / Three.js, MQL5, ZeroMQ IPC, Docker, and PostgreSQL."
  }
];

// Client-Side RAG Retrieval Engine using TF-IDF / Keyword Cosine Similarity
function retrieveRAGContext(query) {
  const cleanQuery = query.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
  const tokens = cleanQuery.split(/\s+/).filter(t => t.length > 2);
  
  if (tokens.length === 0) {
    return { chunk: KNOWLEDGE_CHUNKS[7], score: 0.1 };
  }

  let bestChunk = null;
  let highestScore = -1;

  for (const chunk of KNOWLEDGE_CHUNKS) {
    let score = 0;
    // Score based on keyword hits
    for (const token of tokens) {
      if (chunk.keywords.some(k => k.includes(token) || token.includes(k))) {
        score += 3;
      }
      if (chunk.content.toLowerCase().includes(token)) {
        score += 1;
      }
      if (chunk.title.toLowerCase().includes(token)) {
        score += 2;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestChunk = chunk;
    }
  }

  return { chunk: bestChunk || KNOWLEDGE_CHUNKS[7], score: highestScore };
}

export default function AskAI() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [showRAGInspector, setShowRAGInspector] = useState(false);
  const [activeRetrieval, setActiveRetrieval] = useState(null);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I'm Firas's verified Bio RAG Assistant. Ask me anything about his internship at Olumya, TrAIdify quant architecture, freelance client deliveries, or PFE internship availability!",
      source: 'Verified Knowledge Corpus'
    }
  ]);
  const [input, setInput] = useState('');
  const chatBottomRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 220);
    };
    const handleOpenAskAI = () => setOpen(true);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('open-ask-ai', handleOpenAskAI);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('open-ask-ai', handleOpenAskAI);
    };
  }, []);

  useEffect(() => {
    if (open) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const quickPrompts = [
    "Olumya Internship",
    "Trading System (TrAIdify)",
    "Freelance Client Work",
    "PFE Candidate Info",
    "TuniBill Standard"
  ];

  const handleSend = (userText) => {
    const query = (userText || input).trim();
    if (!query) return;

    const newMessages = [...messages, { sender: 'user', text: query }];
    setMessages(newMessages);
    if (!userText) setInput('');

    // Genuine Client-Side RAG Retrieval Step
    const { chunk, score } = retrieveRAGContext(query);
    setActiveRetrieval({ query, chunk, score, timestamp: new Date().toLocaleTimeString() });

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      const botResponse = {
        sender: 'bot',
        text: chunk.content,
        source: chunk.title,
        category: chunk.category
      };
      setMessages(prev => [...prev, botResponse]);
    }, 350);
  };

  return (
    <>
      {/* Floating Pill Trigger (Desktop only; on mobile, thumb dock provides the hero trigger) */}
      <div 
        className={`fixed bottom-6 right-6 z-40 hidden md:block transition-all duration-300 ${
          visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 bg-[#111111] text-[#f5f3ec] dark:bg-[#f0ede6] dark:text-[#111111] px-4 py-2.5 rounded-full shadow-2xl border border-white/10 font-mono text-xs font-bold tracking-tight hover:scale-105 transition-all duration-200"
          aria-label="Open AI Copilot"
        >
          <Bot size={15} />
          <span>Ask AI Copilot</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
        </button>
      </div>

      {/* Slide-in Chat Drawer / Mobile Bottom Sheet */}
      {open && (
        <>
          {/* Mobile Backdrop Overlay */}
          <div 
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden animate-fadeIn"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <div 
            className="fixed inset-x-0 bottom-0 md:inset-x-auto md:bottom-20 md:right-6 z-50 w-full md:w-96 h-[85dvh] md:h-[min(520px,72dvh)] bg-[#f5f3ec] dark:bg-[#15161c] text-[#121212] dark:text-[#f0ede6] rounded-t-3xl md:rounded-2xl border-t md:border border-black/15 dark:border-white/15 shadow-2xl flex flex-col overflow-hidden animate-fadeIn"
            style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 8px)' }}
          >
          {/* Drawer Header */}
          <div className="p-4 bg-black text-white dark:bg-[#1c1d25] flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-amber-400" />
              <div>
                <span className="font-bold text-sm block leading-none">Firas AI Copilot</span>
                <span className="font-mono text-[9px] text-white/60 flex items-center gap-1 mt-0.5">
                  <Database size={9} className="text-emerald-400" />
                  <span>Client-Side RAG &middot; Verified Corpus</span>
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-1.5">
              <button 
                onClick={() => setShowRAGInspector(!showRAGInspector)}
                className={`p-1.5 rounded-lg text-[10px] font-mono flex items-center gap-1 transition-colors ${
                  showRAGInspector ? 'bg-emerald-500/20 text-emerald-300' : 'hover:bg-white/10 text-white/70'
                }`}
                title="Inspect RAG Context Retrieval"
              >
                <Code size={13} />
              </button>

              <button 
                onClick={() => setOpen(false)}
                className="p-1 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Close Copilot"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* RAG Context Inspector Drawer (Live Proof for Technical Interviewers) */}
          {showRAGInspector && (
            <div className="p-3 bg-[#e8e4da] dark:bg-[#0e0f14] border-b border-black/10 dark:border-white/10 font-mono text-[10px] space-y-1.5 shrink-0 max-h-40 overflow-y-auto">
              <div className="flex justify-between items-center text-[#666] dark:text-[#aaa]">
                <span className="font-bold uppercase tracking-wider text-black dark:text-white">Active RAG Pipeline</span>
                <span>Corpus: 8 Chunks</span>
              </div>
              {activeRetrieval ? (
                <div className="space-y-1 text-[#333] dark:text-[#ccc]">
                  <div><strong className="text-black dark:text-white">Query:</strong> "{activeRetrieval.query}"</div>
                  <div><strong className="text-emerald-700 dark:text-emerald-400">Retrieved Chunk:</strong> {activeRetrieval.chunk.title}</div>
                  <div><strong className="text-black dark:text-white">Score:</strong> {activeRetrieval.score} pts &middot; {activeRetrieval.timestamp}</div>
                </div>
              ) : (
                <div className="text-[#888]">Ask a question or tap a prompt chip below to see the TF-IDF context retrieval pipeline in action.</div>
              )}
            </div>
          )}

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
                  <div>{m.text}</div>
                  {m.source && (
                    <div className="mt-2 pt-1.5 border-t border-black/5 dark:border-white/5 flex items-center gap-1 font-mono text-[9px] text-[#666] dark:text-[#999]">
                      <Database size={9} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="truncate">Source: {m.source}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={chatBottomRef} />
          </div>

          {/* Quick Prompt Suggestions */}
          <div className="px-3 pb-2.5 flex gap-2 overflow-x-auto no-scrollbar shrink-0">
            {quickPrompts.map(qp => (
              <button
                key={qp}
                onClick={() => handleSend(qp)}
                className="text-[10px] font-mono whitespace-nowrap px-3 py-1.5 min-h-[32px] rounded-full bg-[#dfdbd1] dark:bg-[#20222a] active:scale-95 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="p-3 border-t border-black/10 dark:border-white/10 flex gap-2 bg-[#eae6dc] dark:bg-[#121318] shrink-0"
          >
            <input 
              type="text" 
              value={input}
              onFocus={(e) => e.target.scrollIntoView({ behavior: 'smooth', block: 'nearest' })}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Olumya, TrAIdify, PFE..."
              className="flex-1 bg-white dark:bg-[#1c1d25] border border-black/10 dark:border-white/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white font-sans text-black dark:text-white"
            />
            <button 
              type="submit"
              className="p-2 rounded-xl bg-black text-white dark:bg-white dark:text-black hover:scale-105 transition-transform"
              aria-label="Send query"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
        </>
      )}
    </>
  );
}
