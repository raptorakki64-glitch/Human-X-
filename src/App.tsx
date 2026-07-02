/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DarkProjectHero } from "../components/ui/progressive-hero";
import About from "./components/About";
import CaseStudies from "./components/CaseStudies";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-[#090D16] text-slate-300 font-sans selection:bg-red-500/30 selection:text-red-200 relative overflow-x-hidden">
      
      {/* Global Fluid Video Background */}
      <div className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="https://videos.pexels.com/video-files/18526841/uhd_30fps.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Deep, highly legible black overlay */}
        <div className="absolute inset-0 bg-black/90 z-10" />
      </div>

      {/* Sticky Top Navigation Bar styled from the Sleek Interface Theme */}
      <header className="sticky top-0 z-50 bg-[#090D16]/90 backdrop-blur-md border-b border-red-500/10 px-12 py-6 flex justify-between items-center relative z-20">
        <div className="text-white font-bold tracking-tight uppercase text-xs tracking-widest">
          <span className="text-red-500">Human X</span> / Portfolio
        </div>
        <div className="flex gap-6 text-xs uppercase tracking-wider font-semibold text-slate-300">
          <a href="#overview" className="hover:text-red-400 transition-colors">Overview</a>
          <a href="#case-studies" className="hover:text-red-400 transition-colors">Case Studies</a>
          <a href="#contact" className="hover:text-red-400 transition-colors">Contact</a>
        </div>
      </header>

      {/* Main Single-View Structural Layout - flowing exactly as requested */}
      <main className="relative z-10">
        {/* 1. Hero Section (Who) - Rendering our gorgeous custom DarkProjectHero */}
        <DarkProjectHero />

        {/* 2. Split View Content Area (1/3 Left, 2/3 Right) */}
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row border-b border-slate-800/80 bg-black/30 backdrop-blur-xs relative z-10 items-start">
          
          {/* Left Panel (1/3): About & Skills - Natural stack height without artificial justify-between */}
          <div className="w-full md:w-1/3 md:border-r border-slate-800/60 p-12 space-y-12">
            <About />
            <Skills />
          </div>

          {/* Right Panel (2/3): Case Studies */}
          <div className="w-full md:w-2/3 bg-transparent p-12">
            <CaseStudies />
          </div>

        </div>

        {/* 3. Contact & Footer Section (How) */}
        <Contact />
      </main>

    </div>
  );
}

