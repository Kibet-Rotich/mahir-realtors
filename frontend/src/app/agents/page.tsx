'use client';

import { useAgents } from '@/hooks/useAgents';
import Breadcrumb from '@/components/ui/Breadcrumb';
import AgentCard from '@/components/ui/AgentCard';

export default function AgentsPage() {
  const { data: agents, isLoading } = useAgents();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Our Agents' }]} />
      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-800">Our Agents</h1>
        <p className="text-warm-500 mt-1">Meet the team behind Mahir Realtors</p>
        <div className="divider-gold mt-3" />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card p-6 animate-pulse">
              <div className="w-24 h-24 bg-warm-200 rounded-full mx-auto mb-3" />
              <div className="h-5 bg-warm-200 rounded w-2/3 mx-auto mb-2" />
              <div className="h-4 bg-warm-200 rounded w-1/2 mx-auto" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {agents?.filter((a) => a.isActive).map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      )}
    </div>
  );
}
