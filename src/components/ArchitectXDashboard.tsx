import NeuralMap from './NeuralMap';
import CodeStreamer from './CodeStreamer';
import ResponsiveSimulator from './ResponsiveSimulator';
import { useOrchestratorStore } from '../store/orchestratorStore';
import { runOrchestration } from '../utils/orchestrationLogic';
import { Play, RotateCcw, ShieldCheck, Zap } from 'lucide-react';

export default function ArchitectXDashboard() {
  const { workflowStatus, resetWorkflow } = useOrchestratorStore();

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Header Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 glass-panel rounded-3xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight uppercase">Architect-X <span className="text-cyan-400">Core</span></h1>
              <p className="text-slate-500 text-xs font-mono font-bold uppercase tracking-widest">Multi-Agent Orchestration v2.0</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {workflowStatus === 'completed' && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold animate-in fade-in zoom-in">
                <ShieldCheck className="w-4 h-4" />
                BUILD READY
              </div>
            )}
            
            <button 
              onClick={resetWorkflow}
              className="px-4 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:bg-slate-800 transition-all active:scale-95"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            
            <button 
              onClick={() => runOrchestration()}
              disabled={workflowStatus === 'running'}
              className={`flex items-center gap-2 px-8 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 ${
                workflowStatus === 'running' 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40'
              }`}
            >
              <Play className="w-4 h-4 fill-current" />
              {workflowStatus === 'running' ? 'Processing...' : 'Initiate Sequence'}
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[800px]">
          {/* Left Column: Visualization & Logs */}
          <div className="lg:col-span-4 flex flex-col gap-6 h-full">
            <NeuralMap />
            <div className="flex-1">
              <CodeStreamer />
            </div>
          </div>

          {/* Right Column: Preview & Simulation */}
          <div className="lg:col-span-8 h-full">
            <ResponsiveSimulator />
          </div>
        </div>
      </div>
    </div>
  );
}
