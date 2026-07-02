import { SKILL_TAGS } from "../data";
import { CheckCircle2 } from "lucide-react";

export default function Skills() {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-red-500 flex items-center gap-2">
          <span className="w-4 h-px bg-red-500" /> 03 / Core Capability
        </h2>
        <h3 className="text-xl font-bold tracking-tight text-white mt-2">
          Methodology & Approach
        </h3>
      </div>

      {/* Description */}
      <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
        <p>
          We do not sell abstract theories. We only apply capabilities that have been battle-tested in our actual case studies.
        </p>
        
        <ul className="space-y-3 pt-2 text-xs text-slate-400">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <span><strong className="text-white">No agency overhead:</strong> Raw, hands-on strategy and direct implementation pipelines.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <span><strong className="text-white">AI-driven efficiency:</strong> Integrating tools like Higgs Field for modern, cost-effective content workflows.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <span><strong className="text-white">Measurable outputs:</strong> Driving actual admissions and sales numbers, not vanity metrics.</span>
          </li>
        </ul>
      </div>

      {/* Skill tags list - pill/badge shapes with red/orange-slate border */}
      <div className="space-y-3 pt-2">
        <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 block">
          Active Execution Toolkit
        </span>
        
        <div className="flex flex-wrap gap-2">
          {SKILL_TAGS.map((tag, i) => (
            <span 
              key={i}
              className="px-3 py-1.5 border border-red-500/20 rounded-full text-[11px] font-mono uppercase tracking-wider text-slate-300 bg-black/60 hover:border-red-500 hover:text-white transition-colors duration-200 cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
