import { motion } from 'framer-motion';
import { useOrchestratorStore, Agent } from '../store/orchestratorStore';
import { Eye, Code2, Cpu, Shield, Zap } from 'lucide-react';

const icons: Record<string, any> = {
  vision: Eye,
  component: Code2,
  logic: Cpu,
  debugger: Shield,
  devops: Zap,
};

const colors: Record<string, string> = {
  vision: '#22d3ee',
  component: '#3b82f6',
  logic: '#8b5cf6',
  debugger: '#10b981',
  devops: '#f59e0b',
};

const Node = ({ agent, x, y }: { agent: Agent; x: number; y: number }) => {
  const isActive = useOrchestratorStore((state) => state.activeAgentId === agent.id);
  const Icon = icons[agent.id] || Eye;
  const color = colors[agent.id];

  return (
    <motion.g
      initial={false}
      animate={{ opacity: 1, scale: isActive ? 1.1 : 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Glow Effect */}
      {isActive && (
        <motion.circle
          cx={x}
          cy={y}
          r={35}
          fill={color}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      
      <circle
        cx={x}
        cy={y}
        r={25}
        fill="#0f172a"
        stroke={isActive ? color : '#334155'}
        strokeWidth={2}
        className="transition-colors duration-300"
      />
      
      <foreignObject x={x - 12.5} y={y - 12.5} width={25} height={25}>
        <div className="flex items-center justify-center w-full h-full">
          <Icon className="w-5 h-5 transition-colors duration-300" style={{ color: isActive ? color : '#64748b' }} />
        </div>
      </foreignObject>

      <text
        x={x}
        y={y + 40}
        textAnchor="middle"
        className="text-[10px] font-bold fill-slate-400 uppercase tracking-wider"
      >
        {agent.name}
      </text>
    </motion.g>
  );
};

const Connection = ({ from, to }: { from: [number, number]; to: [number, number] }) => {
  return (
    <motion.path
      d={`M ${from[0]} ${from[1]} L ${to[0]} ${to[1]}`}
      stroke="#334155"
      strokeWidth={1}
      strokeDasharray="4 4"
      fill="none"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1 }}
    />
  );
};

export default function NeuralMap() {
  const agents = useOrchestratorStore((state) => state.agents);
  
  // Node positions in a circular or hexagonal pattern
  const positions: Record<string, [number, number]> = {
    vision: [100, 150],
    component: [250, 70],
    logic: [400, 150],
    debugger: [325, 250],
    devops: [175, 250],
  };

  return (
    <div className="w-full h-[350px] overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/50 backdrop-blur-sm relative">
      <div className="absolute top-4 left-6 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        <span className="text-xs font-mono text-cyan-400 uppercase tracking-tighter">Neural Network Visualization</span>
      </div>
      
      <svg viewBox="0 0 500 350" className="w-full h-full p-8">
        {/* Connections */}
        <Connection from={positions.vision} to={positions.component} />
        <Connection from={positions.component} to={positions.logic} />
        <Connection from={positions.logic} to={positions.debugger} />
        <Connection from={positions.debugger} to={positions.devops} />
        <Connection from={positions.devops} to={positions.vision} />
        <Connection from={positions.component} to={positions.debugger} />

        {/* Nodes */}
        {agents.map((agent) => {
          const pos = positions[agent.id];
          return <Node key={agent.id} agent={agent} x={pos[0]} y={pos[1]} />;
        })}
      </svg>
    </div>
  );
}
