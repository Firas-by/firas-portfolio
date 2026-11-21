import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TechStack() {
  const [activeTab, setActiveTab] = useState('all');

  const stackCategories = [
    {
      id: 'ai',
      title: 'AI Systems & Architecture',
      subtitle: 'Agentic workflows, model context protocol & evaluation',
      skills: [
        { name: 'Model Context Protocol (MCP)', highlight: true, note: 'Advanced Topics Certified' },
        { name: 'Claude API', highlight: true, note: 'Frontier LLM Integration' },
        { name: 'Subagents Architecture', highlight: true, note: 'Autonomous Orchestration' },
        { name: 'Claude Code in Action', highlight: true, note: 'Terminal Agent Workflows' },
        { name: 'Prompt Engineering', highlight: false, note: 'Chain-of-Thought & Evals' },
        { name: 'MQM Linguistic Evaluation', highlight: true, note: '100% Quality Alignment' },
        { name: 'Antigravity AI Agent', highlight: true, note: 'Autonomous Engineering' },
        { name: 'RAG Architecture', highlight: false, note: 'Context Retrieval' }
      ]
    },
    {
      id: 'frontend',
      title: 'Languages & Core Frameworks',
      subtitle: 'Modern reactive interfaces and robust backend logic',
      skills: [
        { name: 'TypeScript', highlight: true, note: 'Strict Type Systems' },
        { name: 'JavaScript (ES6+)', highlight: false, note: 'Asynchronous Primitives' },
        { name: 'React', highlight: true, note: 'Hooks & Concurrent Mode' },
        { name: 'Next.js', highlight: true, note: 'App Router & Turbopack' },
        { name: 'Python', highlight: true, note: 'FastAPI & Data Processing' },
        { name: 'Flutter & Dart', highlight: true, note: 'Cross-Platform Native' },
        { name: 'Node.js', highlight: false, note: 'Event-driven I/O' },
        { name: 'Express', highlight: false, note: 'REST Services' },
        { name: 'Tailwind CSS', highlight: true, note: 'Utility-first Architecture' },
        { name: 'WebGL / Three.js', highlight: true, note: 'Interactive 3D Shaders' },
        { name: 'Blender 3D Pipeline', highlight: true, note: 'Draco / KTX2 LOD' },
        { name: 'Framer Motion', highlight: false, note: 'Spring Physics' },
        { name: 'MQL5', highlight: false, note: 'MetaTrader Algorithmic Bridge' },
      ]
    },
    {
      id: 'infra',
      title: 'Tools, Data & Infrastructure',
      subtitle: 'Databases, validation standards, IPC and CI/CD pipelines',
      skills: [
        { name: 'PostgreSQL', highlight: true, note: 'Relational Schemas' },
        { name: 'SQL', highlight: false, note: 'Queries & Indexing' },
        { name: 'Docker', highlight: true, note: 'Containerization' },
        { name: 'Git & GitHub', highlight: true, note: 'Version Architecture' },
        { name: 'ZeroMQ IPC', highlight: true, note: '<0.1ms Message Bus' },
        { name: 'RESTful APIs', highlight: false, note: 'Idempotent Endpoints' },
        { name: 'Linux / Bash', highlight: false, note: 'Server Administration' },
        { name: 'XML / C14N', highlight: true, note: 'Canonical Standard TEIF' },
        { name: 'MapLibre GL', highlight: false, note: 'Vector Maps Pipeline' },
        { name: 'Unit Testing (Jest)', highlight: false, note: 'Property Permutations' },
        { name: 'Vercel / Netlify', highlight: false, note: 'Edge CDN' }
      ]
    }
  ];

  const filteredCategories = activeTab === 'all' 
    ? stackCategories 
    : stackCategories.filter(c => c.id === activeTab);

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
                className={`px-3.5 py-1.5 rounded-full transition-all duration-200 ${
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
