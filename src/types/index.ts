export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  icon: string;
  color: string;
  outputs: string[];
  step: number;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
  badge?: string;
}

export interface DemoStep {
  agent: string;
  status: 'idle' | 'running' | 'done';
  output?: string;
}
