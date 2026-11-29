import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PortraitJourney from './components/PortraitJourney';
import Hero from './components/Hero';
import Bio from './components/Bio';
import TechStack from './components/TechStack';
import ProjectFolders from './components/ProjectFolders';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AskAI from './components/AskAI';
import CommandPalette from './components/CommandPalette';
import MobileBottomDock from './components/MobileBottomDock';
import GlyphBackground from './components/ui/backgrounds-glyph';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    // If scrollcraft runtime is loaded, notify or trigger refresh
    if (window.ScrollCraft && typeof window.ScrollCraft.refresh === 'function') {
      window.ScrollCraft.refresh();
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f3ec] text-[#121212] dark:bg-[#0e0f12] dark:text-[#f0ede6] transition-colors duration-300 relative">
      {/* Interactive WebGL Alphanumeric Glyph Canvas Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30 dark:opacity-45 transition-opacity duration-300">
        <GlyphBackground 
          className="w-full h-full"
          fontSize={11}
          glowColor={isDark ? "#2d3040" : "#d8d3c5"}
          shapeColor={isDark ? "#f59e0b" : "#111111"}
          interactive={true}
        />
      </div>

      {/* Film Grain Texture Overlay */}
      <div className="grain-overlay pointer-events-none" />

      {/* Floating Island Pill Navbar */}
      <Navbar isDark={isDark} setIsDark={setIsDark} />

      {/* Main Sequential Narrative */}
      <main className="flex-1 w-full relative z-10">
        {/* Act 1 & 2: About Section (3D Flying Portrait + Hero + Biography) */}
        <section id="about" className="about-section relative">
          <PortraitJourney />
          <Hero />
          <Bio />
        </section>

        {/* Act 3: Technical Competencies & High-Contrast Pills */}
        <TechStack />

        {/* Act 4: Skeuomorphic 3D Interactive Project Folders */}
        <ProjectFolders />

        {/* Act 5: Continuous Curved Bézier Wave Timeline */}
        <Timeline />

        {/* Act 6: Direct Dispatch / Brutalist Contact */}
        <Contact />
      </main>

      {/* Brutalist Footer */}
      <Footer />

      {/* AI Assistant Drawer (Client-Side RAG) */}
      <AskAI />

      {/* Developer Terminal Command Palette (⌘K) */}
      <CommandPalette isDark={isDark} setIsDark={setIsDark} />

      {/* Floating Steven Hoober Thumb Zone Dock (Mobile Only) */}
      <MobileBottomDock isDark={isDark} setIsDark={setIsDark} />
    </div>
  );
}
