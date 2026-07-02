import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-12 py-16 md:py-24 bg-white border-b border-[#E2E8F0]" id="overview">
      {/* Soft Indigo Radial Glow behind Hero headline */}
      <div className="absolute inset-0 bg-radial-at-c from-[#4F46E5]/5 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 md:gap-16">
          
          {/* Main Content (2/3 width) */}
          <div className="w-full md:w-2/3 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-xs font-mono uppercase tracking-widest text-[#4F46E5] border border-[#4F46E5]/20 bg-indigo-50/50 px-3 py-1 rounded-full">
                Brand & Consultancy
              </span>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-[64px] font-bold text-[#0F172A] leading-none mb-4 tracking-tight"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              id="hero-name"
            >
              Golla Aakash Venkat
            </motion.h1>

            <motion.p 
              className="text-xl md:text-[22px] text-[#475569] leading-relaxed max-w-xl font-normal"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Professional cricketer. <span className="text-[#4F46E5] font-semibold italic">Building brands</span> with the same discipline I bring to competing.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="pt-4 flex flex-wrap gap-4 text-xs font-mono text-[#475569]"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] animate-pulse"></span>
                <span>Active Engagement: Human X</span>
              </div>
              <span className="text-[#E2E8F0]">|</span>
              <div>Hyderabad, IN</div>
            </motion.div>
          </div>

          {/* Grayscale portrait placeholder Card (1/3 width) */}
          <motion.div 
            className="w-full md:w-1/3 flex justify-start md:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-48 h-48 bg-slate-100 rounded-2xl grayscale border border-[#E2E8F0] flex flex-col items-center justify-center overflow-hidden p-6 relative group transition-all duration-300 hover:border-[#4F46E5]/40">
              {/* Minimalist Graphic grid background */}
              <div className="absolute inset-0 opacity-[0.02] group-hover:opacity-[0.04] transition-opacity pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <pattern id="hero-grid" width="16" height="16" patternUnits="userSpaceOnUse">
                    <path d="M 16 0 L 0 0 0 16" fill="none" stroke="currentColor" strokeWidth="1"/>
                  </pattern>
                  <rect width="100%" h="100%" fill="url(#hero-grid)" />
                </svg>
              </div>

              <span className="absolute top-4 left-4 text-[9px] font-mono tracking-widest text-[#475569] uppercase">
                GAV
              </span>

              <div className="text-3xl font-black tracking-tighter text-[#0F172A] group-hover:scale-105 transition-transform duration-300">
                GAV
              </div>
              
              <span className="text-[10px] text-[#475569] uppercase tracking-widest font-bold mt-2">
                Portrait
              </span>

              <span className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-[#4F46E5]" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
