import React, { useRef, useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';

export default function PortraitJourney() {
  const containerRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const journeyEl = containerRef.current;
    const cardEl = cardRef.current;
    const aboutSection = journeyEl?.closest('#about') || document.getElementById('about');
    const heroLink = document.querySelector('.hero-portrait-link');
    const bioCard = document.querySelector('.bio-portrait');

    if (!journeyEl || !cardEl || !aboutSection || !heroLink || !bioCard) {
      return;
    }

    const noPrefMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const isMobileCoarse = window.matchMedia('(max-width: 700px) and (pointer: coarse)');
    const stickyStage = journeyEl.querySelector('.portrait-sticky-stage');

    let animFrameId = 0;
    let smoothProgress = 0; // u (smoothed)
    let targetProgress = 0; // h (scroll-derived)
    let scrollStart = 0; // p
    let scrollRange = 1; // m
    let scaleXRatio = 0.5; // f
    let scaleYRatio = 0.5; // x
    let deltaY = 0; // j
    let deltaX = 0; // g
    let heroRadius = 10; // y
    let bioRadius = 16; // v
    let lastTime = 0;
    let isUnmounted = false;

    // Apply the 3D perspective flip and interpolation
    const applyTransform = () => {
      const sx = scaleXRatio + (1 - scaleXRatio) * smoothProgress;
      const sy = scaleYRatio + (1 - scaleYRatio) * smoothProgress;
      // Smoothstep curve for the 3D 180-degree flip
      const flipFactor = smoothProgress * smoothProgress * (3 - 2 * smoothProgress);
      
      const currentDeltaX = deltaX * (1 - smoothProgress);
      const currentDeltaY = deltaY * (1 - smoothProgress);
      const currentRotateY = 180 * flipFactor;
      const currentRadius = heroRadius + (bioRadius - heroRadius) * smoothProgress;

      cardEl.style.transform = `perspective(1200px) translate3d(${currentDeltaX}px, ${currentDeltaY}px, 0) scale(${sx}, ${sy}) rotateY(${currentRotateY}deg)`;
      cardEl.style.borderRadius = `${currentRadius}px`;
      cardEl.style.willChange = smoothProgress > 0 && smoothProgress < 1 ? 'transform' : 'auto';

      const isActive = targetProgress > 0 || smoothProgress > 0;
      aboutSection.classList.toggle('portrait-motion-active', isActive);
      document.body.classList.toggle('portrait-motion-active', isActive);
    };

    // Physics step with exponential decay lerping
    const stepPhysics = (timestamp) => {
      const dt = lastTime ? Math.min(timestamp - lastTime, 64) : 16.67;
      lastTime = timestamp;

      // Exponential decay toward target
      const lerpSpeed = isMobileCoarse.matches ? 100 : 65;
      smoothProgress += (targetProgress - smoothProgress) * (1 - Math.exp(-dt / lerpSpeed));

      const isSettled = Math.abs(targetProgress - smoothProgress) < 1e-4;
      if (isSettled) {
        smoothProgress = targetProgress;
      }

      applyTransform();

      if (!isSettled) {
        animFrameId = requestAnimationFrame(stepPhysics);
      } else {
        animFrameId = 0;
        lastTime = 0;
      }
    };

    // Scroll listener: updates targetProgress
    const handleScroll = () => {
      if (!noPrefMotion.matches) return;
      const currentY = window.scrollY;
      targetProgress = Math.max(0, Math.min(1, (currentY - scrollStart) / scrollRange));
      
      const isActive = targetProgress > 0 || smoothProgress > 0;
      aboutSection.classList.toggle('portrait-motion-active', isActive);
      document.body.classList.toggle('portrait-motion-active', isActive);

      if (!animFrameId && targetProgress !== smoothProgress) {
        animFrameId = requestAnimationFrame(stepPhysics);
      }
    };

    // Measure geometry and set up boundaries
    const recomputeGeometry = () => {
      if (isUnmounted) return;
      if (animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = 0;
      }
      lastTime = 0;

      if (!noPrefMotion.matches) {
        aboutSection.classList.remove('portrait-motion-ready', 'portrait-motion-active');
        document.body.classList.remove('portrait-motion-ready', 'portrait-motion-active');
        return;
      }

      aboutSection.classList.add('portrait-motion-ready');
      document.body.classList.add('portrait-motion-ready');

      const journeyRect = journeyEl.getBoundingClientRect();
      const heroRect = heroLink.getBoundingClientRect();
      const bioRect = bioCard.getBoundingClientRect();

      const viewportH = isMobileCoarse.matches
        ? (stickyStage ? stickyStage.getBoundingClientRect().height : window.innerHeight)
        : document.documentElement.clientHeight;

      const dockTopOffset = bioRect.top - journeyRect.top;

      scrollStart = heroRect.top + window.scrollY - 80;
      scrollRange = bioRect.top + window.scrollY - scrollStart - (viewportH - bioRect.height) / 2;

      if (scrollRange <= 0 || !bioRect.width) {
        aboutSection.classList.remove('portrait-motion-ready', 'portrait-motion-active');
        document.body.classList.remove('portrait-motion-ready', 'portrait-motion-active');
        return;
      }

      scaleXRatio = heroRect.width / bioRect.width;
      scaleYRatio = heroRect.height / bioRect.height;

      // Calculate horizontal and vertical offsets when u = 0
      deltaX = heroRect.left + heroRect.width / 2 - (bioRect.left + bioRect.width / 2);
      deltaY = heroRect.top + window.scrollY - (bioRect.top + window.scrollY);

      heroRadius = parseFloat(window.getComputedStyle(heroLink).borderTopLeftRadius || '10') / Math.min(scaleXRatio, scaleYRatio);
      bioRadius = parseFloat(window.getComputedStyle(bioCard).borderTopLeftRadius || '16');

      // Set dimension and static position of card inside sticky stage
      journeyEl.style.height = `${bioCard.offsetTop + bioRect.height + 120}px`;
      cardEl.style.width = `${bioRect.width}px`;
      cardEl.style.height = `${bioRect.height}px`;
      cardEl.style.left = `${bioRect.left - journeyRect.left}px`;
      cardEl.style.top = `${dockTopOffset}px`;

      targetProgress = smoothProgress = Math.max(0, Math.min(1, (window.scrollY - scrollStart) / scrollRange));
      applyTransform();
      aboutSection.classList.add('portrait-motion-ready');
      document.body.classList.add('portrait-motion-ready');
    };

    const resizeObserver = new ResizeObserver(recomputeGeometry);
    resizeObserver.observe(heroLink);
    resizeObserver.observe(bioCard);

    let prevWidth = window.innerWidth;
    const handleResize = () => {
      if (!isMobileCoarse.matches || window.innerWidth !== prevWidth) {
        prevWidth = window.innerWidth;
        recomputeGeometry();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pageshow', recomputeGeometry);
    noPrefMotion.addEventListener('change', recomputeGeometry);

    recomputeGeometry();
    document.fonts.ready.then(recomputeGeometry);

    return () => {
      isUnmounted = true;
      if (animFrameId) cancelAnimationFrame(animFrameId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pageshow', recomputeGeometry);
      noPrefMotion.removeEventListener('change', recomputeGeometry);
      aboutSection.classList.remove('portrait-motion-ready', 'portrait-motion-active');
      document.body.classList.remove('portrait-motion-ready', 'portrait-motion-active');
    };
  }, []);

  return (
    <div ref={containerRef} className="portrait-journey" aria-hidden="true">
      <div className="portrait-sticky-stage">
        <div ref={cardRef} className="portrait-card">
          {/* Front Face: Grayscale Editorial Portrait (starts in Hero) */}
          <div className="portrait-face portrait-face-front bg-[#e0ded6] dark:bg-[#1a1b22]">
            <img 
              src="/firas.jpg" 
              alt="Firas Ben Yacoub" 
              className="w-full h-full object-cover object-[center_20%] filter contrast-[1.08] grayscale" 
            />
          </div>

          {/* Back Face: Vibrant Color Portrait with Credentials Badge (lands in Bio) */}
          <div className="portrait-face portrait-face-back bg-[#e0ded6] dark:bg-[#1a1b22]">
            <img 
              src="/firas.jpg" 
              alt="Firas Ben Yacoub" 
              className="w-full h-full object-cover object-[center_20%] filter contrast-[1.05] brightness-[0.98]" 
            />
            {/* Gradient Scrim for Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

            {/* Badges on landed card */}
            <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col items-center text-center text-white z-10">
              <span className="font-black tracking-tight text-xl leading-tight">
                FIRAS BEN YACOUB
              </span>
              <span className="font-mono text-xs text-white/80 mt-0.5">
                Djerba &middot; Tunisia
              </span>
              <div className="mt-3 flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-[10px] font-mono shadow-sm">
                <ShieldCheck size={12} className="text-emerald-400" />
                <span>13x Anthropic Verified &middot; SWE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
