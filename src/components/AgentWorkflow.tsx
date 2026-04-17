import { Eye, Code2, Server, Shield, RefreshCw } from 'lucide-react';
import AgentCard from './AgentCard';

const agents = [
  {
    step: 1,
    name: 'Visual Architect',
    role: 'Vision Agent',
    description: 'Analyzes uploaded sketches using computer vision. Identifies components, layout strategy (Flexbox/Grid), typography patterns, and spacing hierarchies.',
    Icon: Eye,
    colorClass: 'text-cyan-400',
    borderClass: 'border-cyan-500/20 hover:border-cyan-500/40',
    bgClass: 'bg-cyan-500/10',
    outputs: ['Design Spec JSON', 'Component Map', 'Layout Strategy'],
  },
  {
    step: 2,
    name: 'Frontend Lead',
    role: 'Code Agent',
    description: 'Receives the Design Spec and generates modular React components with Tailwind CSS. Enforces responsiveness, accessibility (ARIA), and DRY principles.',
    Icon: Code2,
    colorClass: 'text-blue-400',
    borderClass: 'border-blue-500/20 hover:border-blue-500/40',
    bgClass: 'bg-blue-500/10',
    outputs: ['React Components', 'Tailwind Styles', 'ARIA Labels'],
  },
  {
    step: 3,
    name: 'Systems Engineer',
    role: 'Backend Agent',
    description: 'Analyzes UI requirements and generates a FastAPI schema with Pydantic models and CRUD endpoints that precisely match the frontend data needs.',
    Icon: Server,
    colorClass: 'text-emerald-400',
    borderClass: 'border-emerald-500/20 hover:border-emerald-500/40',
    bgClass: 'bg-emerald-500/10',
    outputs: ['FastAPI Routes', 'Pydantic Models', 'OpenAPI Schema'],
  },
  {
    step: 4,
    name: 'QA Inspector',
    role: 'Reviewer Agent',
    description: 'Executes generated code in a headless environment. Checks for console errors, layout shifts, and accessibility violations. Triggers self-correction cycles when needed.',
    Icon: Shield,
    colorClass: 'text-amber-400',
    borderClass: 'border-amber-500/20 hover:border-amber-500/40',
    bgClass: 'bg-amber-500/10',
    outputs: ['Test Reports', 'Error Feedback', 'Correction Triggers'],
  },
];

export default function AgentWorkflow() {
  return (
    <section id="agents" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-700/60 bg-slate-800/40 text-slate-400 text-xs font-medium mb-4">
            <RefreshCw className="w-3 h-3" />
            Self-correcting pipeline
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Meet Your AI Team
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Four specialized agents collaborate in a coordinated pipeline, each with a distinct role and expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {agents.map((agent, i) => (
            <AgentCard key={agent.name} {...agent} isLast={i === agents.length - 1} />
          ))}
        </div>

        <div className="relative rounded-2xl border border-slate-800/60 bg-slate-900/40 p-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-amber-500/5 pointer-events-none" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-white font-bold">Self-Correction Loop</h3>
                <p className="text-slate-400 text-sm">QA findings automatically route back to Frontend Lead</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              {['QA Inspector', '→', 'Feedback', '→', 'Frontend Lead', '→', 'Refined Output'].map((item, i) => (
                <span
                  key={i}
                  className={item === '→' ? 'text-slate-600' : 'px-3 py-1 rounded-lg bg-slate-800 text-slate-300 font-medium text-xs'}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
