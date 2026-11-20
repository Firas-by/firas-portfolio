import React, { useState } from 'react';
import { ArrowUpRight, Folder, FileCode, CheckCircle2, ExternalLink, X, Shield, Activity, Box, Sparkles } from 'lucide-react';

export default function ProjectFolders() {
  const [activeModal, setActiveModal] = useState(null);

  const projects = [
    {
      id: 'tunibill',
      title: 'TuniBill',
      category: 'Compliance & Distributed Systems',
      subtitle: 'Tunisian Elfatoora (TEIF v1.0) Standard Engine',
      tag: 'Applied Flagship',
      metrics: '1,000+ Permutations &middot; 100% Hash Invariant &middot; &lt;15ms Latency',
      description: 'National electronic invoicing prototype enforcing XML schema validation, canonicalization (C14N), arithmetic reconciliation on VAT and fiscal stamps, and deterministic SHA-256 hash output under high load.',
      tech: ['React', 'TypeScript', 'Node.js', 'C14N XML', 'SHA-256', 'Tailwind'],
      folderColor: 'bg-[#e5e1d6] dark:bg-[#1f2029]',
      tabColor: 'bg-[#d8d3c5] dark:bg-[#181922]',
      frontColor: 'bg-[#f0ebe0] dark:bg-[#252733]',
      link: 'https://github.com/firasby/TuniBill',
      demo: null
    },
    {
      id: 'sovereign-prime',
      title: 'Sovereign Prime',
      category: 'Algorithmic Trading & Risk Control',
      subtitle: 'Dual-Process Python & MQL5 Execution Platform',
      tag: 'Quant Engine',
      metrics: '50ms Heartbeat Watchdog &middot; 70%+ Monte Carlo Gate &middot; &lt;0.1ms IPC',
      description: 'Autonomous prop firm risk engine architected as a Python brain communicating over low-latency ZeroMQ TCP IPC with MetaTrader 5. Enforces hard 1% per-trade loss caps, automated daily drawdown circuit breakers, and forensic defect isolation.',
      tech: ['Python', 'MQL5', 'MetaTrader 5', 'ZeroMQ', 'Statistical Analysis'],
      folderColor: 'bg-[#e5e1d6] dark:bg-[#1f2029]',
      tabColor: 'bg-[#d8d3c5] dark:bg-[#181922]',
      frontColor: 'bg-[#f0ebe0] dark:bg-[#252733]',
      link: 'https://github.com/firasby',
      demo: null
    },
    {
      id: 'sahha',
      title: 'Sahha / BlediMenu',
      category: 'WebXR & 3D Interactive Design',
      subtitle: 'QR-Triggered Augmented Reality Restaurant Experience',
      tag: 'Interactive WebXR',
      metrics: 'Locked 60 FPS &middot; &lt;2s Load Time &middot; Draco GLTF Compression',
      description: 'Mobile WebXR prototype allowing restaurant diners to preview interactive 3D dishes before ordering directly in the mobile browser. Features Draco-compressed GLTF assets to respect low-bandwidth mobile 4G constraints.',
      tech: ['WebGL', 'Three.js', 'WebXR', 'Next.js', 'Draco Compression'],
      folderColor: 'bg-[#e5e1d6] dark:bg-[#1f2029]',
      tabColor: 'bg-[#d8d3c5] dark:bg-[#181922]',
      frontColor: 'bg-[#f0ebe0] dark:bg-[#252733]',
      link: 'https://github.com/firasby',
      demo: null
    },
    {
      id: 'freelance-web',
      title: 'Client Web Apps',
      category: 'Full-Stack Production Delivery',
      subtitle: 'Lamset Anaga & Atelier Rana E-Commerce Platforms',
      tag: 'Client Production',
      metrics: 'Locked 60 FPS &middot; &lt;1.2 MB Asset Budget &middot; Solo Delivery',
      description: 'Production web applications engineered and shipped for independent regional luxury and artisan brands. Built custom scroll-driven animation choreographies, responsive catalogs, and optimized asset delivery for mobile devices.',
      tech: ['Next.js', 'React', 'Framer Motion', 'OGL / WebGL', 'Tailwind CSS'],
      folderColor: 'bg-[#e5e1d6] dark:bg-[#1f2029]',
      tabColor: 'bg-[#d8d3c5] dark:bg-[#181922]',
      frontColor: 'bg-[#f0ebe0] dark:bg-[#252733]',
      link: 'https://github.com/firasby',
      demo: null
    }
  ];

  return (
    <section 
      id="projects" 
      data-sc-act="flow"
      className="py-24 px-6 md:px-16 border-t border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#66635c] dark:text-[#959086] block mb-2">
              Portfolio & Proof of Work
            </span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight uppercase text-[#111111] dark:text-[#f0ede6]">
              Featured Projects.
            </h2>
            <p className="mt-3 text-base text-[#666] dark:text-[#999] max-w-xl">
              Independent engineering systems and applied client architectures. Hover or click a folder to explore technical specifications.
            </p>
          </div>

          <a 
            href="https://github.com/firasby" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#111] dark:text-[#f0ede6] hover:underline"
          >
            <span>GitHub Profile</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* 3D Skeuomorphic Folders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map(p => (
            <div 
              key={p.id}
              onClick={() => setActiveModal(p)}
              className="folder-container group cursor-pointer relative h-[360px] flex flex-col justify-end"
            >
              {/* Back Folder Tab */}
              <div className={`absolute top-0 left-0 w-36 h-10 ${p.tabColor} folder-tab border-t border-l border-r border-black/10 dark:border-white/10 flex items-center px-4 gap-2 z-0`}>
                <Folder size={14} className="text-[#666] dark:text-[#aaa]" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider truncate text-[#333] dark:text-[#ccc]">
                  {p.tag}
                </span>
              </div>

              {/* Back Folder Body */}
              <div className={`absolute top-6 inset-x-0 bottom-0 ${p.folderColor} rounded-2xl border border-black/10 dark:border-white/10 z-0`} />

              {/* Document Sheet 2 (Tilted in background) */}
              <div className="folder-sheet-2 absolute top-10 inset-x-4 h-56 bg-white dark:bg-[#1a1c24] rounded-xl shadow-sm border border-black/10 dark:border-white/10 p-4 z-10 pointer-events-none">
                <div className="flex justify-between items-center pb-2 border-b border-black/5 dark:border-white/5 font-mono text-[9px] text-[#888]">
                  <span>SPEC_DOC_02</span>
                  <span>{p.title}</span>
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="h-1.5 bg-black/10 dark:bg-white/10 rounded w-4/5" />
                  <div className="h-1.5 bg-black/10 dark:bg-white/10 rounded w-full" />
                  <div className="h-1.5 bg-black/10 dark:bg-white/10 rounded w-2/3" />
                </div>
              </div>

              {/* Document Sheet 1 (Main interactive preview paper) */}
              <div className="folder-sheet-1 absolute top-14 inset-x-3 h-56 bg-[#faf8f4] dark:bg-[#1c1e28] rounded-xl shadow-md border border-black/10 dark:border-white/10 p-5 z-20 pointer-events-none flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center pb-2 border-b border-black/10 dark:border-white/10 font-mono text-[10px] text-[#555] dark:text-[#aaa]">
                    <span className="font-bold">{p.title}</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold">&bull; Active</span>
                  </div>
                  <p className="mt-3 text-xs font-medium text-[#444] dark:text-[#bbb] line-clamp-3 leading-relaxed">
                    {p.description}
                  </p>
                </div>
                <div className="font-mono text-[9px] text-[#777] dark:text-[#999] truncate pt-2 border-t border-black/5 dark:border-white/5">
                  {p.metrics}
                </div>
              </div>

              {/* Front Folder Flap (Physically opens forward on hover) */}
              <div className={`folder-front relative z-30 ${p.frontColor} rounded-2xl p-6 border-t border-l border-r border-black/10 dark:border-white/10 flex flex-col justify-between min-h-[170px]`}>
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="text-2xl font-black tracking-tight text-[#111] dark:text-[#f0ede6]">
                      {p.title}
                    </h3>
                    <div className="w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#666] dark:text-[#999] block line-clamp-1">
                    {p.subtitle}
                  </span>
                </div>

                <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#888]">{p.category}</span>
                  <span className="font-bold underline">Inspect &rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#f5f3ec] dark:bg-[#15161c] text-[#121212] dark:text-[#f0ede6] rounded-3xl max-w-2xl w-full border border-black/15 dark:border-white/15 p-8 md:p-10 shadow-2xl relative">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-6 right-6 p-2 rounded-full border border-black/10 dark:border-white/10 hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-2 font-mono text-xs text-[#888] mb-2 uppercase tracking-wider">
              <span>{activeModal.category}</span>
              <span>&middot;</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">{activeModal.tag}</span>
            </div>

            <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-2">
              {activeModal.title}
            </h3>
            <p className="text-sm font-medium text-[#555] dark:text-[#aaa] mb-6">
              {activeModal.subtitle}
            </p>

            <div className="p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 font-mono text-xs leading-relaxed mb-6">
              <span className="font-bold block text-black dark:text-white mb-1">Architectural Verification Metric:</span>
              {activeModal.metrics}
            </div>

            <p className="text-base leading-relaxed text-[#333] dark:text-[#ccc] mb-6">
              {activeModal.description}
            </p>

            <div className="mb-8">
              <span className="font-mono text-xs uppercase tracking-wider text-[#888] block mb-2">Technologies Used</span>
              <div className="flex flex-wrap gap-2">
                {activeModal.tech.map(t => (
                  <span key={t} className="px-3 py-1 rounded-md text-xs font-mono font-medium bg-[#dfdbd1] dark:bg-[#20222a]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t border-black/10 dark:border-white/10">
              {activeModal.link && (
                <a 
                  href={activeModal.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-black text-white dark:bg-white dark:text-black px-5 py-2.5 rounded-full font-mono text-xs font-bold hover:scale-105 transition-transform"
                >
                  <FileCode size={14} />
                  <span>View Repository</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
