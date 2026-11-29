import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, Folder, FileCode, CheckCircle2, ExternalLink, X, Sparkles, Layers, Cpu, ShieldCheck } from 'lucide-react';

function FolderCard({ project, onOpenModal }) {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  // Mobile Touch Peek: Briefly lift papers when card enters viewport on touch screens
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (!isTouch || !cardRef.current) return;

    let peekTimeout;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setHovered(true);
          peekTimeout = setTimeout(() => {
            setHovered(false);
          }, 900);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.45 });

    observer.observe(cardRef.current);
    return () => {
      observer.disconnect();
      if (peekTimeout) clearTimeout(peekTimeout);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // ponytail: rAF frame-throttling avoids unthrottled 60-120fps state updates during mouse move
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setTilt({ x, y });
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div 
      ref={cardRef}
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
      className="folder-container group cursor-pointer relative h-[380px] flex flex-col justify-end rounded-2xl select-none active:scale-[0.98]"
    >
      {/* Folder Tab at Top Left */}
      <div 
        className={`absolute top-0 left-0 w-48 h-11 ${project.tabColor} folder-tab border-t border-l border-r border-black/10 dark:border-white/10 flex items-center px-4 gap-2 z-0 transition-colors`}
      >
        <Folder size={14} className="text-[#666] dark:text-[#aaa] shrink-0" />
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider truncate text-[#333] dark:text-[#ccc]">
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
            <span>SPEC_DOC // 02</span>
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
              {project.title}
            </span>
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
              &bull; Verified System
            </span>
          </div>
          <p className="mt-2.5 text-xs font-medium text-[#444] dark:text-[#bbb] line-clamp-3 leading-relaxed">
            {project.description}
          </p>
        </div>
        <div className="font-mono text-[9px] text-[#777] dark:text-[#aaa] truncate pt-2 border-t border-black/5 dark:border-white/5 flex items-center gap-1">
          <CheckCircle2 size={10} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{project.metrics}</span>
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
              <span className="font-mono text-[10px] text-[#777] dark:text-[#aaa] uppercase tracking-wider block mb-1">
                {project.category}
              </span>
              <h3 className="text-2xl font-black tracking-tight text-[#111] dark:text-[#f0ede6] leading-none">
                {project.title}
              </h3>
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform bg-black text-white dark:bg-white dark:text-black">
              <ArrowUpRight size={16} />
            </div>
          </div>
          <span className="text-xs font-mono text-[#666] dark:text-[#999] block line-clamp-1 mt-1">
            {project.subtitle}
          </span>
        </div>

        <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px] font-mono">
          <span className="text-[#888] truncate max-w-[150px]">{project.tag}</span>
          <span className="font-bold underline text-[#111] dark:text-[#f0ede6]">
            Inspect Spec &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}

// ponytail: hoisted static project specifications outside component function to avoid repeated allocations
const PROJECTS = [
  {
    id: 'traidify',
    title: 'TrAIdify / Sovereign',
    category: 'Algorithmic Trading & Risk Control',
    subtitle: 'Dual-Process Python & MQL5 Execution System',
    tag: 'Quant Risk Engine',
    metrics: 'ZeroMQ TCP IPC · Hard 1% Loss Cap · 50ms Watchdog · MetaTrader 5',
    description: 'Personal quantitative trading platform engineered for gold (XAUUSD). Decouples computational strategy analysis (Python brain) from rapid execution (MQL5 on MetaTrader 5) via sub-millisecond ZeroMQ TCP IPC. Features an automated daily drawdown circuit breaker, strict 1% risk position sizing, and Monte Carlo trade verification.',
    tech: ['Python', 'MQL5', 'MetaTrader 5', 'ZeroMQ', 'Statistical Modeling', 'Risk Controls'],
    folderColor: 'bg-[#e5e1d6] dark:bg-[#1f2029]',
    tabColor: 'bg-[#d8d3c5] dark:bg-[#181922]',
    frontColor: 'bg-[#f0ebe0] dark:bg-[#252733]',
    link: 'https://github.com/Firas-by/Traidify-Sovereign',
    demo: null
  },
  {
    id: 'ai-pipelines',
    title: 'AI Pipelines & Automations',
    category: 'Applied AI & Prompt Engineering',
    subtitle: 'Agentic Workflows, MCP Tooling & Reasoning Auditing',
    tag: 'Applied AI Workflows',
    metrics: '2,000+ Reasoning Audits · Model Context Protocol · Stealth Scrapers',
    description: 'Production prompt engineering and agentic automation pipelines. Built custom multi-source research agents using MCP servers, audited 2,000+ multi-turn code reasoning samples with 98%+ guideline consistency, and automated end-to-end data workflows without expensive third-party APIs.',
    tech: ['Prompt Engineering', 'MCP Protocol', 'Claude API', 'Python', 'Agentic Automation'],
    folderColor: 'bg-[#e5e1d6] dark:bg-[#1f2029]',
    tabColor: 'bg-[#d8d3c5] dark:bg-[#181922]',
    frontColor: 'bg-[#f0ebe0] dark:bg-[#252733]',
    link: 'https://github.com/Firas-by',
    demo: null
  },
  {
    id: 'freelance-web',
    title: 'Client Web Apps',
    category: 'Freelance Production Delivery',
    subtitle: 'Lamset Anaga & Atelier Rana E-Commerce Platforms',
    tag: 'Freelance Production',
    metrics: 'Locked 60 FPS · <1.2 MB Asset Budget · Solo Production Delivery',
    description: 'Production web applications engineered and shipped for independent luxury and artisan clients. Shipped custom responsive product catalogs, optimized WebGL shaders, fluid scroll-driven animations, and lightweight mobile-first architectures.',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'WebGL / Three.js'],
    folderColor: 'bg-[#e5e1d6] dark:bg-[#1f2029]',
    tabColor: 'bg-[#d8d3c5] dark:bg-[#181922]',
    frontColor: 'bg-[#f0ebe0] dark:bg-[#252733]',
    link: null,
    note: 'Client Production (Private Repositories)',
    demo: null
  },
  {
    id: 'tunibill',
    title: 'TuniBill',
    category: 'Compliance & Distributed Systems',
    subtitle: 'Tunisian Elfatoora (TEIF v1.0) Standard Engine',
    tag: 'Compliance Engine',
    metrics: '1,000+ Permutations · 100% Hash Invariant · <15ms Latency',
    description: 'National electronic invoicing prototype enforcing XML schema validation, canonicalization (C14N), arithmetic reconciliation on VAT and fiscal stamps, and deterministic SHA-256 hash output under high load.',
    tech: ['React', 'TypeScript', 'Node.js', 'C14N XML', 'SHA-256', 'Tailwind'],
    folderColor: 'bg-[#e5e1d6] dark:bg-[#1f2029]',
    tabColor: 'bg-[#d8d3c5] dark:bg-[#181922]',
    frontColor: 'bg-[#f0ebe0] dark:bg-[#252733]',
    link: 'https://github.com/Firas-by/TuniBill',
    demo: null
  },
  {
    id: 'atlal',
    title: 'Project Atlal (أطلال)',
    category: 'Mobile 3D & AI Heritage',
    subtitle: '3D Monument Viewer & Historical Exploration',
    tag: 'Hackathon 1st Place',
    metrics: '1st Place Sidi Bouzid · Impeller 3D Engine · Draco/KTX2 <5MB · MapLibre GL',
    description: '1st Place Hackathon-winning platform reviving Tunisia\'s overlooked archaeological heritage. Combines real-time MapLibre GL geofencing with high-fidelity Impeller 3D monument rendering (<5MB compressed Draco/KTX2 Blender pipeline) and historical RAG exploration served via Supabase Edge Functions.',
    tech: ['Flutter', 'MapLibre GL', 'Blender / 3D', 'Draco / KTX2', 'RAG / Vector', 'Supabase'],
    folderColor: 'bg-[#e5e1d6] dark:bg-[#1f2029]',
    tabColor: 'bg-[#d8d3c5] dark:bg-[#181922]',
    frontColor: 'bg-[#f0ebe0] dark:bg-[#252733]',
    link: 'https://github.com/Firas-by',
    demo: null
  }
];

export default function ProjectFolders() {
  const [activeModal, setActiveModal] = useState(null);

  // Lock body scroll and handle Escape key when modal is open
  useEffect(() => {
    if (!activeModal) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModal]);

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
                Portfolio &amp; Verified Systems
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight uppercase text-[#111111] dark:text-[#f0ede6]">
              Featured Projects &amp; Systems.
            </h2>
            <p className="mt-3 text-base text-[#666] dark:text-[#999] max-w-xl">
              From algorithmic trading risk engines and applied AI pipelines to freelance client deliverables, compliance prototypes, and our hackathon-winning 3D app. Click any folder to inspect specifications.
            </p>
          </div>

          <a 
            href="https://github.com/Firas-by" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#111] dark:text-[#f0ede6] hover:underline"
          >
            <span>GitHub Profile</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* 3D Skeuomorphic Folders Grid (5 Balanced Projects) */}
        <div className="space-y-8">
          {/* Top Row: TrAIdify (Quant Trading) & AI Pipelines */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FolderCard project={PROJECTS[0]} onOpenModal={setActiveModal} />
            <FolderCard project={PROJECTS[1]} onOpenModal={setActiveModal} />
          </div>

          {/* Bottom Row: Client Web Apps, TuniBill, and Atlal */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FolderCard project={PROJECTS[2]} onOpenModal={setActiveModal} />
            <FolderCard project={PROJECTS[3]} onOpenModal={setActiveModal} />
            <FolderCard project={PROJECTS[4]} onOpenModal={setActiveModal} />
          </div>
        </div>

      </div>

      {/* Project Detail Modal */}
      {activeModal && (
        <div 
          onClick={() => setActiveModal(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-label={activeModal.title}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#f5f3ec] dark:bg-[#15161c] text-[#121212] dark:text-[#f0ede6] rounded-t-3xl sm:rounded-3xl max-w-2xl w-full max-h-[88dvh] sm:max-h-[85vh] overflow-y-auto overscroll-contain border border-black/15 dark:border-white/15 p-6 sm:p-8 md:p-10 shadow-2xl relative flex flex-col"
            style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 24px)' }}
          >
            <button 
              onClick={() => setActiveModal(null)}
              aria-label="Close project modal"
              className="sticky top-0 self-end -mr-2 -mt-2 sm:absolute sm:top-6 sm:right-6 w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-[#f5f3ec]/95 dark:bg-[#15161c]/95 backdrop-blur-md hover:bg-black/10 dark:hover:bg-white/10 active:scale-90 transition-all z-30"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2 font-mono text-xs text-[#888] mb-2 uppercase tracking-wider">
              <span>{activeModal.category}</span>
              <span>&middot;</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">
                {activeModal.tag}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-2 pr-8 sm:pr-0">
              {activeModal.title}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-[#555] dark:text-[#aaa] mb-6">
              {activeModal.subtitle}
            </p>

            <div className="p-4 rounded-xl border font-mono text-xs leading-relaxed mb-6 bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10">
              <span className="font-bold block text-black dark:text-white mb-1">Architectural Verification Metric:</span>
              <span>{activeModal.metrics}</span>
            </div>

            {/* Sovereign Topology & IPC Diagram */}
            {activeModal.id === 'traidify' && (
              <div className="mb-6 p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 font-mono text-[11px]">
                <span className="font-bold uppercase tracking-wider text-xs block mb-3 text-black dark:text-white flex items-center gap-1.5">
                  <Cpu size={14} className="text-emerald-600 dark:text-emerald-400" />
                  <span>Dual-Process Topology &amp; IPC Architecture</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-center">
                  <div className="p-3 rounded-lg bg-white dark:bg-[#1a1b22] border border-black/10 dark:border-white/10">
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold block text-xs">Python Brain</span>
                    <span className="text-[10px] text-[#666] dark:text-[#aaa] block mt-1">LightGBM Signal Inference &middot; Monte Carlo Verification</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-[#dfdbd1] dark:bg-[#20222a] border border-black/5 dark:border-white/5">
                    <span className="font-bold text-[10px] text-black dark:text-white hidden sm:block">&larr; ZeroMQ TCP &rarr;</span>
                    <span className="font-bold text-[10px] text-black dark:text-white sm:hidden block">&uarr; &darr; ZeroMQ TCP IPC</span>
                    <span className="text-[9px] text-[#666] dark:text-[#aaa] mt-0.5">&lt;0.1ms IPC &middot; 50ms Watchdog</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white dark:bg-[#1a1b22] border border-black/10 dark:border-white/10">
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold block text-xs">MetaTrader 5</span>
                    <span className="text-[10px] text-[#666] dark:text-[#aaa] block mt-1">MQL5 Execution Engine &middot; Hard 1% Loss Cap</span>
                  </div>
                </div>
              </div>
            )}

            <p className="text-sm sm:text-base leading-relaxed text-[#333] dark:text-[#ccc] mb-6">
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

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-black/10 dark:border-white/10 font-mono text-xs mt-auto">
              {activeModal.link ? (
                <a 
                  href={activeModal.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-black text-white dark:bg-white dark:text-black px-5 py-2.5 rounded-full font-bold hover:scale-105 transition-transform"
                >
                  <FileCode size={14} />
                  <span>View Repository</span>
                </a>
              ) : activeModal.note ? (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 dark:bg-white/10 text-[#666] dark:text-[#bbb] font-medium text-xs">
                  <ShieldCheck size={14} className="text-emerald-600 dark:text-emerald-400" />
                  <span>{activeModal.note}</span>
                </span>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
