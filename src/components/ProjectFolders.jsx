import React, { useState } from 'react';
import { ArrowUpRight, Folder, FileCode, CheckCircle2, ExternalLink, X, Trophy, Sparkles, Box, Shield, Layers } from 'lucide-react';

function FolderCard({ project, onOpenModal }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const isAtlal = project.id === 'atlal';

  return (
    <div 
      onClick={() => onOpenModal(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: hovered 
          ? `perspective(1000px) rotateX(${-tilt.y * 10}deg) rotateY(${tilt.x * 10}deg) translateY(-4px)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: hovered ? 'transform 0.1s ease-out' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      className={`folder-container group cursor-pointer relative h-[380px] flex flex-col justify-end rounded-2xl select-none ${
        isAtlal ? 'ring-1 ring-amber-500/30 dark:ring-yellow-400/30 shadow-lg shadow-amber-500/5' : ''
      }`}
    >
      {/* Folder Tab at Top Left */}
      <div 
        className={`absolute top-0 left-0 w-44 h-11 ${project.tabColor} folder-tab border-t border-l border-r border-black/10 dark:border-white/10 flex items-center px-4 gap-2 z-0 transition-colors`}
      >
        {isAtlal ? (
          <Trophy size={14} className="text-amber-600 dark:text-yellow-400 shrink-0" />
        ) : (
          <Folder size={14} className="text-[#666] dark:text-[#aaa] shrink-0" />
        )}
        <span className={`font-mono text-[10px] font-bold uppercase tracking-wider truncate ${
          isAtlal ? 'text-amber-800 dark:text-yellow-300' : 'text-[#333] dark:text-[#ccc]'
        }`}>
          {project.tag}
        </span>
      </div>

      {/* Back Folder Body */}
      <div className={`absolute top-7 inset-x-0 bottom-0 ${project.folderColor} rounded-2xl border border-black/10 dark:border-white/10 z-0 transition-colors`} />

      {/* Document Sheet 2 (Tilted in background) */}
      <div 
        style={{
          transform: hovered
            ? `translateY(-22px) translateX(${-tilt.x * 14}px) rotate(${2.5 - tilt.x * 3}deg)`
            : 'translateY(0px) rotate(0deg)',
          transition: hovered ? 'transform 0.15s ease-out' : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        className="absolute top-10 inset-x-4 h-60 bg-white dark:bg-[#1a1c24] rounded-xl shadow-sm border border-black/10 dark:border-white/10 p-4 z-10 pointer-events-none"
      >
        <div className="flex justify-between items-center pb-2 border-b border-black/5 dark:border-white/5 font-mono text-[9px] text-[#888]">
          <span className="flex items-center gap-1">
            <Layers size={10} />
            <span>ARCH_SPEC // 02</span>
          </span>
          <span className="font-semibold">{project.title}</span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="h-1.5 bg-black/10 dark:bg-white/10 rounded w-4/5" />
          <div className="h-1.5 bg-black/10 dark:bg-white/10 rounded w-full" />
          <div className="h-1.5 bg-black/10 dark:bg-white/10 rounded w-2/3" />
          <div className="h-1.5 bg-black/10 dark:bg-white/10 rounded w-5/6" />
        </div>
      </div>

      {/* Document Sheet 1 (Main interactive preview paper) */}
      <div 
        style={{
          transform: hovered
            ? `translateY(-38px) translateX(${tilt.x * 16}px) rotate(${-2 + tilt.x * 4}deg)`
            : 'translateY(0px) rotate(0deg)',
          transition: hovered ? 'transform 0.12s ease-out' : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        className="absolute top-14 inset-x-3 h-60 bg-[#faf8f4] dark:bg-[#1c1e28] rounded-xl shadow-md border border-black/10 dark:border-white/10 p-5 z-20 pointer-events-none flex flex-col justify-between"
      >
        <div>
          <div className="flex justify-between items-center pb-2 border-b border-black/10 dark:border-white/10 font-mono text-[10px]">
            <span className="font-black text-[#111] dark:text-[#f0ede6] flex items-center gap-1.5">
              {isAtlal && <Sparkles size={12} className="text-amber-500 fill-amber-500" />}
              {project.title}
            </span>
            <span className={`font-semibold flex items-center gap-1 ${
              isAtlal ? 'text-amber-600 dark:text-yellow-400 font-bold' : 'text-emerald-700 dark:text-emerald-400'
            }`}>
              &bull; {isAtlal ? '1st Place' : 'Verified'}
            </span>
          </div>
          <p className="mt-2.5 text-xs font-medium text-[#444] dark:text-[#bbb] line-clamp-3 leading-relaxed">
            {project.description}
          </p>
        </div>
        <div className="font-mono text-[9px] text-[#777] dark:text-[#aaa] truncate pt-2 border-t border-black/5 dark:border-white/5 flex items-center gap-1">
          <CheckCircle2 size={10} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span dangerouslySetInnerHTML={{ __html: project.metrics }} />
        </div>
      </div>

      {/* Front Folder Flap (Physically opens forward in 3D perspective) */}
      <div 
        style={{
          transformOrigin: 'bottom center',
          transform: hovered 
            ? `rotateX(${-20 + tilt.y * 8}deg) translateY(${6 - tilt.y * 4}px)`
            : 'rotateX(0deg) translateY(0px)',
          transition: hovered ? 'transform 0.15s ease-out' : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        className={`relative z-30 ${project.frontColor} rounded-2xl p-6 border-t border-l border-r border-black/10 dark:border-white/10 flex flex-col justify-between min-h-[175px] shadow-lg`}
      >
        <div>
          <div className="flex justify-between items-start gap-2 mb-2">
            <div>
              {isAtlal && (
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 font-mono text-[9px] font-bold text-amber-800 dark:text-yellow-300 mb-1.5">
                  <Trophy size={10} />
                  <span>1ST PLACE WINNER</span>
                </div>
              )}
              <h3 className="text-2xl font-black tracking-tight text-[#111] dark:text-[#f0ede6] leading-none">
                {project.title}
              </h3>
            </div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform ${
              isAtlal 
                ? 'bg-amber-600 text-white dark:bg-yellow-400 dark:text-black shadow-md shadow-amber-500/20'
                : 'bg-black text-white dark:bg-white dark:text-black'
            }`}>
              <ArrowUpRight size={16} />
            </div>
          </div>
          <span className="text-xs font-mono text-[#666] dark:text-[#999] block line-clamp-1 mt-1">
            {project.subtitle}
          </span>
        </div>

        <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px] font-mono">
          <span className="text-[#888] truncate max-w-[150px]">{project.category}</span>
          <span className={`font-bold underline ${
            isAtlal ? 'text-amber-700 dark:text-yellow-400' : 'text-[#111] dark:text-[#f0ede6]'
          }`}>
            Explore &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectFolders() {
  const [activeModal, setActiveModal] = useState(null);

  const projects = [
    {
      id: 'atlal',
      title: 'Atlal (أطلال)',
      category: 'Mobile 3D & AI Heritage',
      subtitle: 'Gamified 3D Monument Viewer & RAG Historical Companion',
      tag: '🏆 Hackathon Winner',
      metrics: '1st Place Sidi Bouzid &middot; Impeller 3D Engine &middot; Draco/KTX2 &lt;5MB &middot; MapLibre GL',
      description: '1st Place Hackathon-winning platform reviving Tunisia\'s overlooked archaeological heritage. Combines real-time MapLibre GL geofencing with high-fidelity Impeller 3D monument rendering (<5MB compressed Draco/KTX2 Blender pipeline) and historical RAG exploration served via Supabase Edge Functions.',
      tech: ['Flutter', 'MapLibre GL', 'Blender / 3D', 'Draco / KTX2', 'RAG / Vector', 'Supabase'],
      folderColor: 'bg-[#ede5d5] dark:bg-[#23201d]',
      tabColor: 'bg-[#e2d6bf] dark:bg-[#2c261e]',
      frontColor: 'bg-[#f5ede0] dark:bg-[#2f281e]',
      link: 'https://github.com/firasby',
      demo: null
    },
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
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#66635c] dark:text-[#959086]">
                Portfolio & Proof of Work
              </span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-mono font-bold text-amber-800 dark:text-yellow-300">
                🏆 Hackathon Winner
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight uppercase text-[#111111] dark:text-[#f0ede6]">
              Featured Projects.
            </h2>
            <p className="mt-3 text-base text-[#666] dark:text-[#999] max-w-xl">
              From our 1st-place winning 3D heritage platform to deterministic national e-invoicing pipelines and algorithmic quant systems. Hover or click a folder to inspect specs.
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

        {/* 3D Skeuomorphic Folders Grid (5 Projects: Top 2 Flagships, Bottom 3 Innovations) */}
        <div className="space-y-8">
          {/* Top Flagship Row: Atlal (1st Place Hackathon) & TuniBill (National Standard) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FolderCard project={projects[0]} onOpenModal={setActiveModal} />
            <FolderCard project={projects[1]} onOpenModal={setActiveModal} />
          </div>

          {/* Bottom Row: Sovereign Prime, Sahha/BlediMenu, Client Web Apps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FolderCard project={projects[2]} onOpenModal={setActiveModal} />
            <FolderCard project={projects[3]} onOpenModal={setActiveModal} />
            <FolderCard project={projects[4]} onOpenModal={setActiveModal} />
          </div>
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
              <span className={`font-bold ${
                activeModal.id === 'atlal' ? 'text-amber-600 dark:text-yellow-400' : 'text-emerald-700 dark:text-emerald-400'
              }`}>
                {activeModal.tag}
              </span>
            </div>

            <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-2">
              {activeModal.title}
            </h3>
            <p className="text-sm font-medium text-[#555] dark:text-[#aaa] mb-6">
              {activeModal.subtitle}
            </p>

            <div className={`p-4 rounded-xl border font-mono text-xs leading-relaxed mb-6 ${
              activeModal.id === 'atlal'
                ? 'bg-amber-500/10 border-amber-500/20 text-[#222] dark:text-[#ddd]'
                : 'bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10'
            }`}>
              <span className="font-bold block text-black dark:text-white mb-1">Architectural Verification Metric:</span>
              <span dangerouslySetInnerHTML={{ __html: activeModal.metrics }} />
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
