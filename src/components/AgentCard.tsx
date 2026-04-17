import { LucideIcon } from 'lucide-react';

interface AgentCardProps {
  step: number;
  name: string;
  role: string;
  description: string;
  Icon: LucideIcon;
  colorClass: string;
  borderClass: string;
  bgClass: string;
  outputs: string[];
  isLast?: boolean;
}

export default function AgentCard({
  step,
  name,
  role,
  description,
  Icon,
  colorClass,
  borderClass,
  bgClass,
  outputs,
  isLast = false,
}: AgentCardProps) {
  return (
    <div className="relative flex flex-col">
      <div className={`relative p-6 rounded-2xl border ${borderClass} bg-slate-900/70 backdrop-blur-sm hover:bg-slate-900/90 transition-all duration-300 group hover:-translate-y-1 hover:shadow-2xl`}>
        <div className="flex items-start gap-4 mb-4">
          <div className={`w-12 h-12 rounded-xl ${bgClass} flex items-center justify-center flex-shrink-0 shadow-lg`}>
            <Icon className={`w-6 h-6 ${colorClass}`} strokeWidth={1.75} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs font-bold uppercase tracking-widest ${colorClass}`}>Step {step}</span>
            </div>
            <h3 className="text-white font-bold text-lg leading-tight">{name}</h3>
            <p className={`text-sm font-medium ${colorClass} opacity-80`}>{role}</p>
          </div>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-4">{description}</p>

        <div className="space-y-1.5">
          <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">Outputs</p>
          {outputs.map((output) => (
            <div key={output} className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${bgClass.replace('bg-', 'bg-').replace('/10', '')}`} />
              <span className="text-slate-300 text-sm">{output}</span>
            </div>
          ))}
        </div>
      </div>

      {!isLast && (
        <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 items-center justify-center w-8">
          <div className="w-8 h-px bg-gradient-to-r from-slate-700 to-slate-600" />
          <div className="w-2 h-2 border-r-2 border-t-2 border-slate-500 rotate-45 -ml-1.5" />
        </div>
      )}
    </div>
  );
}
