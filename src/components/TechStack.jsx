import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ponytail: hoisted static data outside component function to avoid repeated allocations on re-renders
const STACK_CATEGORIES = [
  {
    id: 'ai',
    title: 'Prompt Engineering & AI Pipelines',
    subtitle: 'Agentic workflows, prompt evaluation & MCP architecture',
    skills: [
      { name: 'Prompt Engineering', highlight: true, note: 'Chain-of-Thought, Few-Shot & Evals' },
      { name: 'Model Context Protocol (MCP)', highlight: true, note: 'Tooling & Agent Architecture' },
      { name: 'Claude API', highlight: true, note: 'Frontier LLM Integration' },
      { name: 'Agentic Workflows', highlight: true, note: 'Autonomous Multi-Step Pipelines' },
      { name: 'Subagents Architecture', highlight: true, note: 'Multi-Agent Task Routing' },
      { name: 'Reasoning & Code Auditing', highlight: true, note: '2,000+ Multi-Turn Annotations' },
      { name: 'RAG Architecture', highlight: false, note: 'Vector Embeddings & Retrieval' },
      { name: 'Antigravity AI Agent', highlight: false, note: 'Autonomous Terminal Workflows' }
    ]
  },
  {
    id: 'frontend',
    title: 'Full-Stack Web & Client Delivery',
    subtitle: 'Modern reactive interfaces, API integrations & freelance web apps',
    skills: [
      { name: 'React', highlight: true, note: 'Component Architecture & State' },
      { name: 'Next.js', highlight: true, note: 'App Router & Production Delivery' },
      { name: 'TypeScript', highlight: true, note: 'Strict Type Systems' },
      { name: 'JavaScript (ES6+)', highlight: false, note: 'Async Primitives & DOM' },
      { name: 'Python', highlight: true, note: 'Automations & Data Pipelines' },
      { name: 'Tailwind CSS', highlight: true, note: 'Modern Responsive Design' },
      { name: 'WebGL / Three.js', highlight: true, note: 'Interactive Shaders & 3D' },
      { name: 'Framer Motion', highlight: false, note: 'Spring Physics & Choreography' },
      { name: 'Node.js', highlight: false, note: 'Event-driven Services' },
      { name: 'Flutter & Dart', highlight: false, note: 'Cross-Platform Mobile (Atlal)' }
    ]
  },
  {
    id: 'infra',
    title: 'Quant Systems, Data & Infra',
    subtitle: 'Algorithmic trading risk controls, IPC, databases & containerization',
    skills: [
      { name: 'MQL5 / MetaTrader 5', highlight: true, note: 'Algorithmic Execution Engine' },
      { name: 'ZeroMQ TCP IPC', highlight: true, note: '<0.1ms Inter-Process Bus' },
      { name: 'Quant Risk Controls', highlight: true, note: 'Hard 1% Caps & Circuit Breakers' },
      { name: 'PostgreSQL & SQL', highlight: true, note: 'Relational Schemas & Queries' },
      { name: 'Docker', highlight: false, note: 'Containerization & Environments' },
      { name: 'Git & GitHub', highlight: true, note: 'Version Control & Workflows' },
      { name: 'XML / C14N', highlight: false, note: 'Tunisian TEIF Invoice Standard' },
      { name: 'Linux / Bash', highlight: false, note: 'Automation Scripts & CLI' },
      { name: 'MapLibre GL', highlight: false, note: 'Vector Geospatial Mapping' }
    ]
  }
];

export default function TechStack() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredCategories = activeTab === 'all' 
    ? STACK_CATEGORIES 
    : STACK_CATEGORIES.filter(c => c.id === activeTab);

  return (
    <section 
      id="skills" 
      data-sc-act="flow"
      className="py-24 px-6 md:px-16 border-t border-black/10 dark:border-white/10 paper-bg"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#66635c] dark:text-[#959086] block mb-2">
              Capabilities & Mastery
            </span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight uppercase text-[#111111] dark:text-[#f0ede6]">
              Tech Stack.
            </h2>
            <p className="mt-3 text-base text-[#666] dark:text-[#999] max-w-xl">
              Battle-tested technologies applied across production client applications, quant systems, and compliance prototypes.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {[
              { id: 'all', label: 'All Domains' },
              { id: 'ai', label: 'AI & Systems' },
              { id: 'frontend', label: 'Languages & UI' },
              { id: 'infra', label: 'Data & Infra' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 min-h-[38px] flex items-center justify-center rounded-full active:scale-95 transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-black text-white dark:bg-white dark:text-black font-bold shadow-md scale-105'
                    : 'bg-[#dfdbd1] dark:bg-[#1f2029] text-[#555] dark:text-[#aaa] hover:text-black dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stack Groups Grid with AnimatePresence */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredCategories.map((cat, idx) => (
              <motion.div 
                key={cat.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-8 rounded-2xl bg-[#ece8df] dark:bg-[#15161c] border border-black/5 dark:border-white/5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-xs text-[#888] font-bold">0{idx + 1}</span>
                    <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-bold uppercase">
                      Verified
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-[#111] dark:text-[#f0ede6]">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#666] dark:text-[#888] font-mono mt-1 mb-6">
                    {cat.subtitle}
                  </p>

                  {/* Badge Pills Matrix with Spring Hover */}
                  <div className="flex flex-wrap gap-2.5">
                    {cat.skills.map(skill => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className={`group relative px-3 py-1.5 rounded-lg text-xs font-mono font-medium cursor-default transition-colors ${
                          skill.highlight
                            ? 'bg-[#111111] text-[#f5f3ec] dark:bg-[#f0ede6] dark:text-[#111111] shadow-sm font-semibold'
                            : 'bg-[#dfdbd1] text-[#222] dark:bg-[#20222a] dark:text-[#ddd] border border-black/5 dark:border-white/5'
                        }`}
                      >
                        <span>{skill.name}</span>
                        {/* Micro Tooltip */}
                        <span className="absolute -top-7 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white text-[9px] px-2 py-0.5 rounded shadow whitespace-nowrap z-30">
                          {skill.note}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-black/10 dark:border-white/10 flex justify-between items-center text-[11px] font-mono text-[#777]">
                  <span>Status</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                    Production Ready
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
