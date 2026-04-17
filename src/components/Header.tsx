import { useState, useEffect } from 'react';
import { Zap, Menu, X } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Orchestrator', 'Agents', 'Neural Map', 'Network'];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 transition-all duration-500">
      <div className={`max-w-7xl mx-auto flex items-center justify-between p-2 px-8 transition-all duration-500 ${
        scrolled ? 'glass-panel rounded-2xl shadow-cyan-500/5' : 'bg-transparent border-transparent'
      }`}>
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-500 group-hover:scale-110">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-white font-black text-xl tracking-tighter uppercase">
            Architect<span className="text-cyan-400">-X</span>
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase().replace(' ', '-')}`} 
              className="px-5 py-2 text-slate-400 hover:text-white text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white/5 rounded-lg"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <button className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-colors">
            Login
          </button>
          <button className="px-8 py-3 rounded-xl bg-white text-slate-950 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-cyan-400 hover:text-slate-950 transition-all shadow-xl shadow-cyan-500/10 active:scale-95">
            Access System
          </button>
        </div>

        <button
          className="md:hidden text-slate-400 hover:text-white transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 glass-panel rounded-2xl p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(' ', '-')}`}
              className="text-slate-300 hover:text-cyan-400 text-xs font-black uppercase tracking-widest transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <button className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-cyan-500/20">
            Access System
          </button>
        </div>
      )}
    </header>
  );
}
