import {
  BarChart3, BrainCircuit, Code2, Cpu, Database, GitBranch, Github, Grid3X3,
  LineChart, Network, NotebookPen, Search, Sparkles, Table2, Waves, Workflow,
} from 'lucide-react'

export default function SkillIcon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  switch (name) {
    case 'python':
      return <span className={`font-mono-tech grid place-items-center text-xs font-semibold text-[#00D4FF] ${className}`}>Py</span>
    case 'c':
      return <span className={`font-display grid place-items-center text-xs font-bold text-[#A58DFF] ${className}`}>C</span>
    case 'cpp':
      return <span className={`font-mono-tech grid place-items-center text-xs font-semibold text-[#A58DFF] ${className}`}>C++</span>
    case 'grid': return <Grid3X3 className={className} />
    case 'table': return <Table2 className={className} />
    case 'chart': return <BarChart3 className={className} />
    case 'waves': return <Waves className={className} />
    case 'search': return <Search className={className} />
    case 'notebook': return <NotebookPen className={className} />
    case 'git': return <GitBranch className={className} />
    case 'github': return <Github className={className} />
    case 'code': return <Code2 className={className} />
    case 'brain': return <BrainCircuit className={className} />
    case 'nodes': return <Network className={className} />
    case 'database': return <Database className={className} />
    case 'pipeline': return <Workflow className={className} />
    case 'spark': return <Sparkles className={className} />
    default: return <LineChart className={className} />
  }
}

export function InterestIcon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  switch (name) {
    case 'cpu': return <Cpu className={className} />
    case 'sparkles': return <Sparkles className={className} />
    case 'activity': return <ActivityMark className={className} />
    case 'compass': return <CompassMark className={className} />
    case 'users': return <UsersMark className={className} />
    case 'trending': return <TrendingMark className={className} />
    default: return <Cpu className={className} />
  }
}

import { Activity, Compass, TrendingUp, Users } from 'lucide-react'
function ActivityMark({ className }: { className?: string }) { return <Activity className={className} /> }
function CompassMark({ className }: { className?: string }) { return <Compass className={className} /> }
function UsersMark({ className }: { className?: string }) { return <Users className={className} /> }
function TrendingMark({ className }: { className?: string }) { return <TrendingUp className={className} /> }
