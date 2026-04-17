import { create } from 'zustand';

export type AgentStatus = 'idle' | 'processing' | 'error' | 'success';

export interface Agent {
  id: string;
  name: string;
  role: string;
  status: AgentStatus;
  currentTask?: string;
}

interface LogEntry {
  id: string;
  timestamp: string;
  type: 'info' | 'error' | 'success' | 'code';
  agentId: string;
  message: string;
  code?: string;
}

interface OrchestratorState {
  agents: Agent[];
  logs: LogEntry[];
  activeAgentId: string | null;
  workflowStatus: 'idle' | 'running' | 'completed' | 'failed';
  currentDsl: string | null;
  generatedCode: string | null;
  
  // Actions
  startWorkflow: () => void;
  resetWorkflow: () => void;
  updateAgentStatus: (agentId: string, status: AgentStatus, task?: string) => void;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
  setDsl: (dsl: string) => void;
  setCode: (code: string) => void;
}

export const useOrchestratorStore = create<OrchestratorState>((set) => ({
  agents: [
    { id: 'vision', name: 'Vision Architect', role: 'Visual Parser', status: 'idle' },
    { id: 'component', name: 'Component Engineer', role: 'React specialist', status: 'idle' },
    { id: 'logic', name: 'Logic Synthesizer', role: 'TS Architect', status: 'idle' },
    { id: 'debugger', name: 'The Debugger', role: 'Self-Healer', status: 'idle' },
    { id: 'devops', name: 'DevOps Agent', role: 'Deployment', status: 'idle' },
  ],
  logs: [],
  activeAgentId: null,
  workflowStatus: 'idle',
  currentDsl: null,
  generatedCode: null,

  startWorkflow: () => set({ workflowStatus: 'running', logs: [] }),
  resetWorkflow: () => set({ 
    workflowStatus: 'idle', 
    activeAgentId: null, 
    logs: [],
    agents: [
      { id: 'vision', name: 'Vision Architect', role: 'Visual Parser', status: 'idle' },
      { id: 'component', name: 'Component Engineer', role: 'React specialist', status: 'idle' },
      { id: 'logic', name: 'Logic Synthesizer', role: 'TS Architect', status: 'idle' },
      { id: 'debugger', name: 'The Debugger', role: 'Self-Healer', status: 'idle' },
      { id: 'devops', name: 'DevOps Agent', role: 'Deployment', status: 'idle' },
    ]
  }),
  updateAgentStatus: (agentId, status, task) => set((state) => ({
    activeAgentId: status === 'processing' ? agentId : state.activeAgentId,
    agents: state.agents.map((a) => 
      a.id === agentId ? { ...a, status, currentTask: task } : a
    ),
  })),
  addLog: (log) => set((state) => ({
    logs: [
      {
        ...log,
        id: Math.random().toString(36).substring(7),
        timestamp: new Date().toLocaleTimeString(),
      },
      ...state.logs,
    ].slice(0, 50), // Keep last 50 logs
  })),
  setDsl: (dsl) => set({ currentDsl: dsl }),
  setCode: (code) => set({ generatedCode: code }),
}));
