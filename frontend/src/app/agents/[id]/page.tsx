'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useAgent } from '@/hooks/useAgents';
import { useAgentProperties } from '@/hooks/useProperties';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PropertyCard from '@/components/ui/PropertyCard';
import { generateWhatsAppLink, getInitials } from '@/lib/utils';

export default function AgentProfilePage() {
  const { id } = useParams<{ id: string }>();
  const agentId = Number(id);
  const { data: agent, isLoading } = useAgent(agentId);
  const { data: properties } = useAgentProperties(agentId);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse">
        <div className="flex gap-6">
          <div className="w-32 h-32 bg-warm-200 rounded-full" />
          <div className="space-y-3 flex-1">
            <div className="h-6 bg-warm-200 rounded w-1/3" />
            <div className="h-4 bg-warm-200 rounded w-1/4" />
            <div className="h-4 bg-warm-200 rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!agent) {
    return <div className="max-w-7xl mx-auto px-4 py-16 text-center"><h1 className="text-2xl font-display font-bold text-primary-800">Agent not found</h1></div>;
  }

  const fullName = `${agent.firstName} ${agent.lastName}`;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Agents', href: '/agents' }, { label: fullName }]} />

      <div className="bg-white rounded-2xl border border-warm-200 shadow-card p-6 md:p-8 mb-8">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="relative w-32 h-32 rounded-full overflow-hidden bg-primary-100 shrink-0 mx-auto md:mx-0">
            {agent.photoUrl ? (
              <Image src={agent.photoUrl} alt={fullName} fill className="object-cover" sizes="128px" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-primary-600 font-bold text-4xl">
                {getInitials(agent.firstName, agent.lastName)}
              </div>
            )}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-display font-bold text-primary-800">{fullName}</h1>
            {agent.title && <p className="text-warm-500">{agent.title}</p>}
            {agent.bio && <p className="text-warm-600 mt-3 leading-relaxed">{agent.bio}</p>}
            {agent.areasServed && (
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-3">
                <FiMapPin size={16} className="text-primary-600 mt-0.5" />
                {agent.areasServed.split(',').map((area) => (
                  <span key={area.trim()} className="px-2.5 py-0.5 bg-secondary-50 text-secondary-700 text-sm rounded-full">
                    {area.trim()}
                  </span>
                ))}
              </div>
            )}
            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
              <a
                href={generateWhatsAppLink(agent.whatsAppNumber, `Hi ${agent.firstName}, I found you on Mahir Realtors.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
              >
                <FaWhatsapp size={18} /> WhatsApp
              </a>
              <a href={`tel:${agent.phone}`} className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors">
                <FiPhone size={16} /> Call
              </a>
              <a href={`mailto:${agent.email}`} className="flex items-center gap-2 px-4 py-2 border border-warm-300 hover:bg-warm-50 text-warm-700 rounded-lg transition-colors">
                <FiMail size={16} /> Email
              </a>
            </div>
          </div>
        </div>
      </div>

      {properties && properties.length > 0 && (
        <div>
          <h2 className="text-xl font-display font-bold text-primary-800 mb-4">{fullName}&apos;s Listings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {properties.map((p) => <PropertyCard key={p.id} property={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
