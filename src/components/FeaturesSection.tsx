import { Palette, Figma, Mic, Cpu, Globe, Lock } from 'lucide-react';

const bonusFeatures = [
  {
    Icon: Palette,
    title: 'Theme Swapper',
    badge: 'Coming Soon',
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    description: 'Generate three design variants from a single sketch — Minimalist, Cyberpunk, and Enterprise SaaS — by swapping Tailwind config profiles.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
  },
  {
    Icon: Figma,
    title: 'Figma Sync',
    badge: 'Beta',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    description: 'Paste a Figma URL instead of uploading an image. The Visual Architect uses the Figma API to extract design tokens, components, and layout specs directly.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    Icon: Mic,
    title: 'Voice-to-Edit',
    badge: 'Coming Soon',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    description: 'After code is generated, speak refinements naturally. "Make the header blue" or "Add a sidebar nav" — a Refinement Agent updates only the relevant code.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
];

const coreFeatures = [
  {
    Icon: Cpu,
    title: 'DRY Architecture',
    description: 'Every generated codebase follows Don\'t Repeat Yourself principles with modular, reusable components.',
  },
  {
    Icon: Globe,
    title: 'Fully Responsive',
    description: 'All frontend code is mobile-first with tested breakpoints for every viewport size.',
  },
  {
    Icon: Lock,
    title: 'Secure by Default',
    description: 'Generated APIs include authentication, input validation, and OWASP best practices out of the box.',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-700/60 bg-slate-800/40 text-slate-400 text-xs font-medium mb-4">
            <Palette className="w-3 h-3" />
            Future-Proof Features
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Built for What's Next
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            An expanding set of power features that turn VisionAI into your permanent engineering co-pilot.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {bonusFeatures.map(({ Icon, title, badge, badgeColor, description, color, bg, border }) => (
            <div
              key={title}
              className={`relative p-6 rounded-2xl border ${border} bg-slate-900/60 hover:bg-slate-900/90 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl group`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${color}`} strokeWidth={1.75} />
                </div>
                <span className={`px-2.5 py-1 rounded-full border text-xs font-semibold ${badgeColor}`}>
                  {badge}
                </span>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coreFeatures.map(({ Icon, title, description }) => (
            <div
              key={title}
              className="flex items-start gap-4 p-5 rounded-xl border border-slate-800/60 bg-slate-900/30 hover:bg-slate-900/60 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-slate-400" strokeWidth={1.75} />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">{title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
