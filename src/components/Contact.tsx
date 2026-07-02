import { Mail, Linkedin, FileText, ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <div id="contact">
      {/* Contact Prompt Section */}
      <section className="py-20 bg-transparent border-t border-slate-800/80">
        <div className="max-w-4xl mx-auto px-12 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 flex items-center justify-center gap-2">
            <span className="w-4 h-px bg-red-500" /> 04 / Connection
          </span>
          
          <h3 className="text-3xl font-bold tracking-tight text-white mt-2">
            Let's Start a Conversation
          </h3>
          
          {/* One honest closing line inviting connection — not a form, not a CTA banner */}
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            If you are looking for a disciplined, strategic partner to clarify your brand positioning or are an ambitious high-performer interested in establishing a sustainable personal platform, I would love to connect.
          </p>

          {/* Contact Links Rows */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6 max-w-2xl mx-auto">
            
            {/* Email */}
            <a 
              href="mailto:raptor.akki.64@gmail.com" 
              className="w-full sm:w-auto inline-flex items-center justify-between gap-4 px-6 py-4 border border-red-500/20 bg-black/60 text-xs font-mono uppercase tracking-wider text-slate-300 hover:border-red-500 hover:text-red-400 transition-all duration-200 rounded-xl"
              id="contact-email"
            >
              <span className="font-semibold">Email</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-orange-400" />
            </a>

            {/* LinkedIn */}
            <a 
              href="https://linkedin.com/in/golla-aakash-venkat" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-between gap-4 px-6 py-4 border border-red-500/20 bg-black/60 text-xs font-mono uppercase tracking-wider text-slate-300 hover:border-red-500 hover:text-red-400 transition-all duration-200 rounded-xl"
              id="contact-linkedin"
            >
              <span className="font-semibold">LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-orange-400" />
            </a>

            {/* Resume */}
            <a 
              href="#resume" 
              onClick={(e) => {
                e.preventDefault();
                alert("Resume / Profile document link would open here.");
              }}
              className="w-full sm:w-auto inline-flex items-center justify-between gap-4 px-6 py-4 border border-red-500/20 bg-black/60 text-xs font-mono uppercase tracking-wider text-slate-300 hover:border-red-500 hover:text-red-400 transition-all duration-200 rounded-xl"
              id="contact-resume"
            >
              <span className="font-semibold">Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-orange-400" />
            </a>

          </div>
        </div>
      </section>

      {/* Sleek Near-Black Footer Block matching Theme exactly */}
      <footer className="bg-[#090D16] text-white py-12 px-12 border-t border-red-500/10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-xs text-slate-400 tracking-tight">
              I enjoy high-stakes environments. Let's see what we can build together.
            </p>
            <p className="text-[10px] text-slate-500 font-mono">
              © 2026 Golla Aakash Venkat. Powered by HUMAN X.
            </p>
          </div>
          <div className="flex gap-8 text-xs font-medium uppercase tracking-widest text-slate-300">
            <a href="mailto:raptor.akki.64@gmail.com" className="hover:text-red-400 transition-colors">Email</a>
            <a href="https://linkedin.com/in/golla-aakash-venkat" target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition-colors">LinkedIn</a>
            <a href="#resume" onClick={(e) => { e.preventDefault(); alert("Resume document link would open here."); }} className="hover:text-red-400 transition-colors">Resume</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
