import React, { useRef } from 'react';
import { useInView } from 'framer-motion';

export default function Timeline() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const milestones = [
    {
      stepClass: 'journey-step-1 journey-now',
      badge: 'Internship',
      period: '2024 – 2025',
      title: 'Web & AI Development',
      subtitle: 'Intern',
      place: 'Olumya Technologie',
      placeSub: 'Internal Automation & Web Tools',
      description: 'Contributed to internal web platforms and automated data workflows. Engineered script pipelines to eliminate repetitive operational tasks and integrated LLM API endpoints.'
    },
    {
      stepClass: 'journey-step-2',
      badge: 'Ongoing',
      period: '2023 – Present',
      title: 'Freelance Web &',
      subtitle: 'Automation Developer',
      place: 'Independent Clients',
      placeSub: 'Lamset Anaga & Atelier Rana',
      description: 'Engineered production web applications for boutique and luxury clients. Built custom responsive catalogs, fluid scroll interactions, and optimized mobile asset delivery.'
    },
    {
      stepClass: 'journey-step-3',
      badge: 'Contractor',
      period: '06/2023 – Present',
      title: 'AI Code & Reasoning',
      subtitle: 'Evaluator',
      place: 'OneForma by Centific',
      placeSub: 'Remote',
      description: 'Audited and benchmarked 2,000+ LLM reasoning chains and multi-turn code generations across Python and JavaScript against strict quality and comprehension standards.'
    },
    {
      stepClass: 'journey-step-4',
      badge: 'Hackathon',
      period: 'November 2026',
      title: '1st Place Winner',
      subtitle: 'Project Atlal (Tourath)',
      place: 'National Hackathon',
      placeSub: 'Sidi Bouzid',
      description: 'Won 1st place building an AI-guided 3D monument viewer and RAG historical exploration companion for Tunisia\'s archaeological sites with Flutter and MapLibre GL.'
    },
    {
      stepClass: 'journey-step-5',
      badge: 'PFE Candidate',
      period: '2024 – Expected 2027',
      title: 'Licence Appliquée en',
      subtitle: "Technologies de l'Info",
      place: 'ISET Sidi Bouzid',
      placeSub: 'Tunisia',
      description: 'Final-year capstone student focusing on applied AI systems, deterministic web architecture, and workflow automations. Seeking End-of-Studies (PFE) internship.'
    }
  ];

  return (
    <section 
      id="experience" 
      data-sc-act="flow"
      className="py-24 px-6 md:px-16 border-t border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading matching Aswin Panengal exactly */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#111111] dark:text-[#f0ede6]">
              Experience.
            </h2>
          </div>
          <div>
            <p className="text-base sm:text-lg text-[#666] dark:text-[#999] leading-snug">
              Current work.<br className="hidden sm:inline" /> Back to the foundations.
            </p>
          </div>
        </div>

        {/* Journey Roadmap Container with animated SVG ink path */}
        <div 
          ref={containerRef}
          className="journey-roadmap"
          data-drawn={isInView ? "true" : "false"}
        >
          {/* Exact Spline SVG Road from aswinpanengal.me - Desktop only */}
          <svg 
            className="journey-road hidden lg:block" 
            viewBox="0 0 1180 455.8125" 
            preserveAspectRatio="none" 
            aria-hidden="true"
          >
            {/* Dashed Base Track */}
            <path 
              className="journey-road-base" 
              d="M 106.796875 43 C 227.59375 43, 227.59375 143, 348.390625 143 C 469.1875 143, 469.1875 63, 589.984375 63 C 710.7890625 63, 710.7890625 143, 831.59375 143 C 952.390625 143, 952.390625 63, 1073.1875 63"
            />
            {/* Animated Solid Ink Track */}
            <path 
              className="journey-road-ink" 
              d="M 106.796875 43 C 227.59375 43, 227.59375 143, 348.390625 143 C 469.1875 143, 469.1875 63, 589.984375 63 C 710.7890625 63, 710.7890625 143, 831.59375 143 C 952.390625 143, 952.390625 63, 1073.1875 63" 
              pathLength="1"
            />
          </svg>

          {/* 5 Milestone Stops */}
          {milestones.map((m, idx) => (
            <article 
              key={idx} 
              className={`journey-stop ${m.stepClass} group`}
            >
              {/* Bullseye / Concentric Circle Pin Marker */}
              <span className="journey-stop-marker" aria-hidden="true">
                <span />
              </span>

              {/* Stop Content */}
              <div className="journey-stop-content">
                {/* Date & Pill Badge */}
                <div className="flex flex-wrap items-center gap-2 mb-3 min-h-[28px]">
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-[#111111] text-[#f5f3ec] dark:bg-[#f0ede6] dark:text-[#111111]">
                    {m.badge}
                  </span>
                  <span className="text-xs font-mono text-[#666] dark:text-[#999]">
                    {m.period}
                  </span>
                </div>

                {/* Role Title */}
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-tight text-[#111111] dark:text-[#f0ede6] mb-2">
                  {m.title}<br />{m.subtitle}
                </h3>

                {/* Place / Entity */}
                <p className="text-sm font-semibold text-[#222] dark:text-[#ddd] mb-2 leading-snug">
                  {m.place}{' '}
                  <span className="font-normal text-xs text-[#777] dark:text-[#999] block mt-0.5">
                    {m.placeSub}
                  </span>
                </p>

                {/* Description */}
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#666] dark:text-[#999]">
                  {m.description}
                </p>
              </div>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
}
