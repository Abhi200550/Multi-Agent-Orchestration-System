import { Zap, Github, Twitter, ExternalLink, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-architect-950 pt-24 pb-12 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-black text-2xl tracking-tighter uppercase">
                Architect<span className="text-cyan-400">-X</span>
              </span>
            </a>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm font-medium">
              The world's first autonomous multi-agent orchestration system for full-stack engineering. Transforming vision into production-ready architecture in seconds.
            </p>
            <div className="flex items-center gap-4 mt-8">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/5 border border-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5" />
                SYSTEM SECURE
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/5 border border-cyan-500/10 text-cyan-400 text-[10px] font-black uppercase tracking-widest">
                <Zap className="w-3.5 h-3.5" />
                V2.4.0 ACTIVE
              </div>
            </div>
          </div>

          <div>
            <p className="text-white font-black text-[10px] uppercase tracking-[0.2em] mb-6">Orchestration</p>
            <ul className="space-y-3">
              {['Vision Architect', 'Component Engineer', 'Logic Synthesizer', 'The Debugger', 'DevOps Agent'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-500 hover:text-cyan-400 text-xs font-bold transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white font-black text-[10px] uppercase tracking-[0.2em] mb-6">Deployment</p>
            <ul className="space-y-3">
              {['Edge Infrastructure', 'Self-Healing Loops', 'Zod Validation', 'Responsive Mirror'].map((item) => (
                <li key={item}>
                  <span className="text-slate-500 text-xs font-bold">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-12 border-t border-white/5">
          <div className="flex items-center gap-6">
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest">
              © 2026 ARCHITECT-X SYSTEMS
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-600 hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="text-slate-600 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <a href="#" className="text-slate-600 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-600 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors">
              Terms of Service
            </a>
            <a href="#" className="flex items-center gap-1.5 text-cyan-500 hover:text-cyan-400 text-[10px] font-black uppercase tracking-widest transition-colors">
              Documentation <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
