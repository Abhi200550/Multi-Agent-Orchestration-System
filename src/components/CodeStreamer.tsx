import { useEffect, useRef } from 'react';
import { useOrchestratorStore } from '../store/orchestratorStore';
import { Terminal } from 'lucide-react';

export default function CodeStreamer() {
  const logs = useOrchestratorStore((state) => state.logs);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [logs]);

  return (
    <div className="h-full flex flex-col bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest">Orchestrator Logs</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 p-4 overflow-y-auto font-mono text-sm space-y-3 custom-scrollbar"
      >
        {logs.length === 0 && (
          <div className="text-slate-600 italic">Waiting for process initiation...</div>
        )}
        
        {logs.map((log) => (
          <div key={log.id} className="animate-in fade-in slide-in-from-left-2 duration-300">
            <div className="flex items-start gap-3">
              <span className="text-[10px] text-slate-600 mt-1 whitespace-nowrap">{log.timestamp}</span>
              <div className="flex flex-col">
                <span className={`text-xs font-bold uppercase ${
                  log.type === 'error' ? 'text-red-400' : 
                  log.type === 'success' ? 'text-emerald-400' : 
                  log.type === 'code' ? 'text-cyan-400' : 'text-slate-400'
                }`}>
                  [{log.agentId}]
                </span>
                <p className={`${log.type === 'code' ? 'text-cyan-300' : 'text-slate-300'} break-words leading-relaxed`}>
                  {log.message}
                </p>
                {log.code && (
                  <pre className="mt-2 p-3 bg-black/40 rounded-lg border border-slate-800 text-cyan-400/90 text-[12px] overflow-x-auto">
                    <code>{log.code}</code>
                  </pre>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
