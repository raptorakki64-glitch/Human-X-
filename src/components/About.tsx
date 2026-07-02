import { Target, Zap, Sparkles } from "lucide-react";

export default function About() {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-red-500 flex items-center gap-2">
          <span className="w-4 h-px bg-red-500" /> 01 / The Bridge
        </h2>
        <h3 className="text-xl font-bold tracking-tight text-white mt-2">
          Origin & Focus
        </h3>
      </div>

      {/* Story (Athletic background -> why branding -> Human X) */}
      <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
        <p>
          As a professional cricketer, my life is defined by extreme structure, intense focus, and execution under pressure. On the pitch, performance is binary — you don't succeed by luck, but through technical precision and absolute discipline.
        </p>
        
        <p>
          I apply this same athletic rigor to brand building and business. To me, a brand is a system of consistent commitments that must be executed flawlessly to earn trust.
        </p>

        <p>
          This realization led me to establish <strong className="text-white font-semibold">Human X</strong>, a freelance product and brand consultancy designed to help founders and local businesses secure visual and strategic clarity.
        </p>
        
        {/* Honest Status */}
        <div className="text-xs italic text-slate-300 bg-black/60 p-4 rounded-xl border border-red-500/20 relative">
          <span className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          <strong>Honest Status:</strong> Human X is currently in its early foundational stage. We are deliberately keeping our operations lean and selective, focusing on execution quality and pure, demonstrable results over mass-marketing.
        </div>
      </div>
    </div>
  );
}
