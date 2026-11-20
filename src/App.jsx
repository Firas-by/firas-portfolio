import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Bio from './components/Bio';
import TechStack from './components/TechStack';
import ProjectFolders from './components/ProjectFolders';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AskAI from './components/AskAI';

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
      {/* Film Grain Texture Overlay */}
      <div className="grain-overlay" />

      {/* Floating Island Pill Navbar */}
      <Navbar isDark={isDark} setIsDark={setIsDark} />

      {/* Main Sequential Narrative */}
      <main className="flex-1 w-full">
        {/* Act 1: Brutalist Hero */}
        <Hero />

        {/* Act 2: Identity & Value Proposition */}
        <Bio />

        {/* Act 3: Technical Competencies & High-Contrast Pills */}
        <TechStack />

        {/* Act 4: Skeuomorphic 3D Interactive Project Folders */}
        <ProjectFolders />

        {/* Act 5: Continuous Curved Bézier Wave Timeline */}
        <Timeline />

        {/* Act 6: Direct Dispatch / Brutalist Contact */}
        <Contact />
      </main>

      {/* Personalized Minimalist Footer (Clean brutalist sign-off without crowd image) */}
      <Footer />

      {/* Interactive AI Assistant Widget */}
      <AskAI />
    </div>
  );
}
