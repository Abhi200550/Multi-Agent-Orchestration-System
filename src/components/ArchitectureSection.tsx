import { Image, ArrowRight, Code2, Server, Shield, Database, Cpu } from 'lucide-react';

const layers = [
  {
    label: 'Input Layer',
    items: [
      { icon: Image, name: 'Sketch Upload', sub: 'PNG / JPG / SVG' },
      { icon: Cpu, name: 'Figma API', sub: 'URL-based import' },
    ],
    color: 'text-slate-400',
    border: 'border-slate-700/60',
  },
  {
    label: 'Agent Layer',
    items: [
      { icon: Cpu, name: 'Visual Architect', sub: 'Gemini Vision API' },
      { icon: Code2, name: 'Frontend Lead', sub: 'React + Tailwind' },
      { icon: Server, name: 'Systems Engineer', sub: 'FastAPI + Pydantic' },
      { icon: Shield, name: 'QA Inspector', sub: 'Headless Browser' },
    ],
    color: 'text-cyan-400',
    border: 'border-cyan-500/20',
  },
  {
    label: 'Output Layer',
    items: [
      { icon: Code2, name: 'React Components', sub: 'TypeScript / TSX' },
      { icon: Server, name: 'REST API', sub: 'OpenAPI 3.0 schema' },
      { icon: Database, name: 'Database Schema', sub: 'Supabase / Postgres' },
    ],
    color: 'text-emerald-400',
    border: 'border-emerald-500/20',
  },
];

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            System Architecture
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            A clean three-layer pipeline from raw visual input to deployable application code.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start justify-center gap-4">
          {layers.map((layer, li) => (
            <div key={layer.label} className="flex flex-col lg:flex-row items-center gap-4 flex-1">
              <div className="w-full">
                <div className="text-center mb-3">
                  <span className={`text-xs font-bold uppercase tracking-widest ${layer.color}`}>
                    {layer.label}
                  </span>
                </div>
                <div className={`rounded-2xl border ${layer.border} bg-slate-950/60 p-4 space-y-2`}>
                  {layer.items.map(({ icon: Icon, name, sub }) => (
                    <div
                      key={name}
                      className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/40 hover:border-slate-700/60 transition-colors"
                    >
                      <Icon className={`w-4 h-4 ${layer.color} flex-shrink-0`} strokeWidth={1.75} />
                      <div>
                        <p className="text-white text-sm font-medium">{name}</p>
                        <p className="text-slate-500 text-xs">{sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {li < layers.length - 1 && (
                <div className="flex-shrink-0 flex items-center justify-center lg:pt-8">
                  <ArrowRight className="w-5 h-5 text-slate-600 rotate-90 lg:rotate-0" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/60 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">Ready to build your first component?</h3>
          <p className="text-slate-400 mb-6 max-w-md mx-auto">
            Start with a simple wireframe and let the agents handle the rest. No configuration required.
          </p>
          <a
            href="#demo"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/25"
          >
            Upload a Sketch
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
