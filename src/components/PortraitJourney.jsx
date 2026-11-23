import React, { useRef, useEffect } from 'react';

export default function PortraitJourney() {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const glintFrontRef = useRef(null);
  const glintBackRef = useRef(null);

  useEffect(() => {
    const journeyEl = containerRef.current;
    const cardEl = cardRef.current;
    const glintFront = glintFrontRef.current;
    const glintBack = glintBackRef.current;

    const aboutSection = journeyEl?.closest('.about-section') || document.querySelector('.about-section');
    const heroLink = aboutSection?.querySelector('.hero-portrait-link');
    const bioCard = aboutSection?.querySelector('.bio-portrait');

    if (!journeyEl || !cardEl || !aboutSection || !heroLink || !bioCard) {
      return;
    }

    const noPrefMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const isMobileCoarse = window.matchMedia('(max-width: 700px) and (pointer: coarse)');
    const stickyStage = journeyEl.querySelector('.portrait-sticky-stage');

    let animFrameId = 0;
    let smoothProgress = 0;
    let targetProgress = 0;
    let scrollStart = 0;
    let scrollRange = 1;
    let scaleXRatio = 0.5;
    let scaleYRatio = 0.5;
    let deltaY = 0;
    let deltaX = 0;
    let wasActive = false;
    let isUnmounted = false;

    // Apply the elevated 3D multi-axis flight transform
    const applyTransform = () => {
      // 1. Position Interpolation (X, Y)
      const currentDeltaX = deltaX * (1 - smoothProgress);
      const currentDeltaY = deltaY * (1 - smoothProgress);

      // 2. 3D Arc Elevation (Z-Lift toward the viewer)
      // Card lifts smoothly toward the screen (130px on desktop, 30px on mobile to avoid blocking layout)
      const arcFactor = Math.sin(smoothProgress * Math.PI);
      const isMobileScreen = window.innerWidth < 768;
      const liftZ = arcFactor * (isMobileScreen ? 30 : 130);

      // 3. Smooth Sinusoidal 180° Flip (Zero jerk on start & landing)
      const flipFactor = 0.5 * (1 - Math.cos(smoothProgress * Math.PI));
      const currentRotateY = 180 * flipFactor;

      // 4. Dynamic Aerodynamic Pitch & Roll Banking
      // Tilts backwards slightly during ascent, levels out cleanly on touchdown
      const pitchX = (isMobileScreen ? -6 : -11) * arcFactor;
      // Subtle bank into the lateral trajectory
      const rollZ = (deltaX !== 0 ? (deltaX > 0 ? -5 : 5) : 0) * arcFactor;

      // 5. Dimension Scale Interpolation
      const sx = scaleXRatio + (1 - scaleXRatio) * smoothProgress;
      const sy = scaleYRatio + (1 - scaleYRatio) * smoothProgress;

      // 6. Apply composite hardware-accelerated 3D transform
      cardEl.style.transform = `perspective(1200px) translate3d(${currentDeltaX}px, ${currentDeltaY}px, ${liftZ}px) rotateX(${pitchX}deg) rotateY(${currentRotateY}deg) rotateZ(${rollZ}deg) scale(${sx}, ${sy})`;

      // 7. Dynamic Atmosphere Elevation Shadow
      const shadowY = Math.round(20 + 38 * arcFactor);
      const shadowBlur = Math.round(30 + 55 * arcFactor);
      const shadowAlpha = (0.28 + 0.22 * arcFactor).toFixed(3);
      cardEl.style.boxShadow = `0 ${shadowY}px ${shadowBlur}px -12px rgba(0, 0, 0, ${shadowAlpha})`;

      // 8. Specular Glint Highlight during peak 3D turn
      if (glintFront && glintBack) {
        const glintOpacity = (arcFactor * 0.42).toFixed(2);
        glintFront.style.opacity = glintOpacity;
        glintBack.style.opacity = glintOpacity;
      }

      // 9. Active State Management without layout thrashing
      const isActive = targetProgress > 0.001 || smoothProgress > 0.001;
      if (isActive !== wasActive) {
        wasActive = isActive;
        aboutSection.classList.toggle('portrait-motion-active', isActive);
        document.body.classList.toggle('portrait-motion-active', isActive);
      }
    };

    // Responsive, high-frequency physics step
    const stepPhysics = () => {
      // High-frequency responsive smoothing:
      // Desktop: 0.18 factor reaches target in ~70ms without sluggish drag
      // Touch mobile: 0.22 factor keeps card glued to the finger
      const alpha = isMobileCoarse.matches ? 0.22 : 0.18;
      smoothProgress += (targetProgress - smoothProgress) * alpha;

      const isSettled = Math.abs(targetProgress - smoothProgress) < 1e-4;
      if (isSettled) {
        smoothProgress = targetProgress;
      }

      applyTransform();

      if (!isSettled) {
        animFrameId = requestAnimationFrame(stepPhysics);
      } else {
        animFrameId = 0;
      }
    };

    // Scroll listener: updates targetProgress immediately
    const handleScroll = () => {
      if (!noPrefMotion.matches) return;
      const currentY = window.scrollY;
      targetProgress = Math.max(0, Math.min(1, (currentY - scrollStart) / scrollRange));

      if (!animFrameId && targetProgress !== smoothProgress) {
        animFrameId = requestAnimationFrame(stepPhysics);
      }
    };

    // Precise geometry calibration
    const recomputeGeometry = () => {
      if (isUnmounted) return;
      if (animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = 0;
      }

      if (!noPrefMotion.matches) {
        aboutSection.classList.remove('portrait-motion-ready', 'portrait-motion-active');
        document.body.classList.remove('portrait-motion-ready', 'portrait-motion-active');
        return;
      }

      const aboutRect = aboutSection.getBoundingClientRect();
      const heroRect = heroLink.getBoundingClientRect();
      const bioRect = bioCard.getBoundingClientRect();

      const vv = window.visualViewport;
      const viewportH = isMobileCoarse.matches
        ? (vv ? vv.height : (stickyStage ? stickyStage.getBoundingClientRect().height : window.innerHeight))
        : document.documentElement.clientHeight;

      // Vertical docking offset inside the sticky stage to center the bio card in viewport
      const S = (viewportH - bioRect.height) / 2;

      scrollStart = aboutRect.top + window.scrollY;
      scrollRange = bioRect.top + window.scrollY - scrollStart - S;

      if (scrollRange <= 0 || !bioRect.width) {
        aboutSection.classList.remove('portrait-motion-ready', 'portrait-motion-active');
        document.body.classList.remove('portrait-motion-ready', 'portrait-motion-active');
        return;
      }

      scaleXRatio = heroRect.width / bioRect.width;
      scaleYRatio = heroRect.height / bioRect.height;

      // Calculate initial offsets when smoothProgress = 0
      deltaX = (heroRect.left + heroRect.width / 2) - (bioRect.left + bioRect.width / 2);
      deltaY = (heroRect.top + window.scrollY) - scrollStart - S - (bioRect.height - heroRect.height) / 2;

      // Set dimension and sticky stage boundary
      journeyEl.style.height = `${scrollRange + viewportH}px`;
      cardEl.style.width = `${bioRect.width}px`;
      cardEl.style.height = `${bioRect.height}px`;
      cardEl.style.left = `${bioRect.left - aboutRect.left}px`;
      cardEl.style.top = `${S}px`;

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
    window.visualViewport?.addEventListener('resize', recomputeGeometry);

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
      window.visualViewport?.removeEventListener('resize', recomputeGeometry);
      aboutSection.classList.remove('portrait-motion-ready', 'portrait-motion-active');
      document.body.classList.remove('portrait-motion-ready', 'portrait-motion-active');
    };
  }, []);

  return (
    <div ref={containerRef} className="portrait-journey" aria-hidden="true">
      <div className="portrait-sticky-stage">
        <div ref={cardRef} className="portrait-card rounded-2xl">
          {/* Front Face: Grayscale Editorial Portrait (starts in Hero) */}
          <div className="portrait-face portrait-face-front bg-[#e0ded6] dark:bg-[#1a1b22]">
            <picture>
              <source srcSet="/firas.webp" type="image/webp" />
              <img 
                src="/firas.jpg" 
                alt="Interactive portrait of Firas Ben Yacoub" 
                width="280"
                height="336"
                decoding="async"
                className="w-full h-full object-cover object-[center_20%] filter contrast-[1.08] grayscale" 
              />
            </picture>
            {/* Dynamic Specular Sheen during flight */}
            <div 
              ref={glintFrontRef}
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-transparent opacity-0" 
            />
          </div>

          {/* Back Face: Vibrant Color Portrait with Credentials Badge (lands in Bio) */}
          <div className="portrait-face portrait-face-back bg-[#e0ded6] dark:bg-[#1a1b22]">
            <picture>
              <source srcSet="/firas.webp" type="image/webp" />
              <img 
                src="/firas.jpg" 
                alt="Interactive portrait of Firas Ben Yacoub" 
                width="280"
                height="336"
                decoding="async"
                className="w-full h-full object-cover object-[center_20%] filter contrast-[1.05] brightness-[0.98]" 
              />
            </picture>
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
            </div>

            {/* Dynamic Specular Sheen during flight */}
            <div 
              ref={glintBackRef}
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-transparent opacity-0" 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
