import { CASE_STUDIES } from "../data";
import { TrendingUp, ArrowRight, Target, Zap, Sparkles } from "lucide-react";

export default function CaseStudies() {
  return (
    <div className="space-y-6" id="case-studies">
      {/* Section Header */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-red-500 flex items-center gap-2">
          <span className="w-4 h-px bg-red-500" /> 02 / Proof of Work & Vision
        </h2>
        <h3 className="text-xl font-bold tracking-tight text-white mt-2">
          Case Studies & Core Playbook
        </h3>
      </div>

      {/* Case Studies Cards Stack - Natural height to eliminate empty space */}
      <div className="space-y-5">
        {CASE_STUDIES.map((study) => (
          <div 
            key={study.id}
            className="bg-black/50 backdrop-blur-md p-6 border border-red-500/15 rounded-xl hover:border-red-500/30 transition-all duration-300 flex flex-col gap-4"
            id={`case-study-${study.id}`}
          >
            <div>
              {/* Header */}
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-lg font-bold text-white tracking-tight">
                  {study.title}
                </h4>
                <div className="w-6 h-6 rounded-full bg-red-950/40 border border-red-900/30 flex items-center justify-center">
                  <TrendingUp className="w-3.5 h-3.5 text-red-400" />
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                {study.description}
              </p>

              {/* Method Description */}
              <div className="bg-black/60 border border-red-500/10 p-3.5 rounded-lg text-[11px] text-slate-400 leading-relaxed mb-3">
                <span className="font-mono text-[9px] uppercase tracking-wider block text-red-400 mb-0.5">
                  Tactical Method:
                </span>
                "{study.method}"
              </div>

              {/* Proof Metrics - Teal #14B8A6 Bold Italic Tracking-tight */}
              <div className="flex flex-wrap gap-x-8 gap-y-2 pt-3 border-t border-slate-800/80">
                {study.metrics.map((metric, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-[#14B8A6] text-2xl font-extrabold italic tracking-tight uppercase drop-shadow-[0_2px_8px_rgba(20,184,166,0.3)]">
                      {metric.highlight}
                    </span>
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider mt-0.5">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Accent - naturally placed with margin-top to keep layout compact and remove empty space */}
            <div className="text-[9px] font-mono text-slate-500 flex justify-between items-center pt-3 border-t border-slate-800/50 mt-1">
              <span>CONSULTANCY WORK</span>
              <span className="text-red-400 flex items-center gap-1 font-semibold">
                Execution Complete <ArrowRight className="w-3 h-3" />
              </span>
            </div>

          </div>
        ))}

        {/* Core Intent & Strategic Playbook Vision Card - Placed to perfectly fill empty space and balance vertical layout */}
        <div className="bg-gradient-to-br from-red-950/20 to-black/80 backdrop-blur-md p-6 border border-red-500/30 rounded-xl flex flex-col gap-5">
          <div>
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <Target className="w-5 h-5 text-red-500" /> The Strategic Playbook
              </h4>
              <span className="text-[9px] font-mono bg-red-500/20 border border-red-500/40 text-red-300 px-2 py-0.5 rounded">
                CORE INTENT
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              We are actively translating proven tactics into a streamlined blueprint to help highly disciplined high-performers—particularly professional athletes—discover, positioning, and scale their personal and professional brands.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800/80">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <Zap className="w-3.5 h-3.5 text-orange-400" />
                  Why Athletes?
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Athletes possess world-class dedication but often lack the specialized playbook and strategic bandwidth to convert athletic credibility into long-term brand equity.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                  The Bridge Built
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Translating abstract concepts of positioning, content pipelines, and modern distribution channels into actionable, repeatable athletic-style training plans for founders.
                </p>
              </div>
            </div>
          </div>

          <div className="text-[9px] font-mono text-slate-500 flex justify-between items-center pt-3 border-t border-slate-800/50 mt-1">
            <span>ACTIVE PLAYBOOK IN DEVELOPMENT</span>
            <span className="text-red-400 flex items-center gap-1 font-semibold uppercase tracking-wider">
              Ready to Launch
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
