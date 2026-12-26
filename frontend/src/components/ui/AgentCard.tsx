'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FiPhone, FiMail } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { generateWhatsAppLink, getInitials } from '@/lib/utils';
import type { Agent } from '@/lib/types';

interface Props {
  agent: Agent;
  compact?: boolean;
}

export default function AgentCard({ agent, compact }: Props) {
  const fullName = `${agent.firstName} ${agent.lastName}`;

  if (compact) {
    return (
      <div className="flex items-center gap-3 p-3 bg-warm-50 rounded-xl">
        <div className="relative w-12 h-12 rounded-full overflow-hidden bg-primary-100 shrink-0">
          {agent.photoUrl ? (
            <Image src={agent.photoUrl} alt={fullName} fill className="object-cover" sizes="48px" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-primary-600 font-semibold text-sm">
              {getInitials(agent.firstName, agent.lastName)}
            </div>
          )}
        </div>
        <div className="min-w-0">
          <p className="font-medium text-sm text-warm-800 truncate">{fullName}</p>
          {agent.title && <p className="text-xs text-warm-500">{agent.title}</p>}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <a
            href={generateWhatsAppLink(agent.whatsAppNumber, `Hi ${agent.firstName}, I found you on Mahir Realtors.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center transition-colors"
            title="WhatsApp"
          >
            <FaWhatsapp size={16} />
          </a>
          <a
            href={`tel:${agent.phone}`}
            className="w-8 h-8 bg-primary-600 hover:bg-primary-700 text-white rounded-full flex items-center justify-center transition-colors"
            title="Call"
          >
            <FiPhone size={14} />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden hover:shadow-card-hover transition-shadow">
      <div className="p-5 text-center">
        <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden bg-primary-100 mb-3">
          {agent.photoUrl ? (
            <Image src={agent.photoUrl} alt={fullName} fill className="object-cover" sizes="96px" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-primary-600 font-bold text-2xl">
              {getInitials(agent.firstName, agent.lastName)}
            </div>
          )}
        </div>
        <h3 className="font-display font-semibold text-primary-700">{fullName}</h3>
        {agent.title && <p className="text-sm text-warm-500 mt-0.5">{agent.title}</p>}
        {agent.areasServed && (
          <div className="flex flex-wrap justify-center gap-1.5 mt-2">
            {agent.areasServed.split(',').slice(0, 3).map((area) => (
              <span key={area.trim()} className="px-2 py-0.5 bg-secondary-50 text-secondary-700 text-xs rounded-full">
                {area.trim()}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="border-t border-warm-200 px-5 py-3 flex items-center justify-center gap-3">
        <a
          href={generateWhatsAppLink(agent.whatsAppNumber, `Hi ${agent.firstName}, I found you on Mahir Realtors.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white text-sm rounded-lg transition-colors"
        >
          <FaWhatsapp size={16} /> WhatsApp
        </a>
        <a href={`tel:${agent.phone}`} className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm rounded-lg transition-colors">
          <FiPhone size={14} /> Call
        </a>
        <a href={`mailto:${agent.email}`} className="flex items-center gap-1.5 px-3 py-1.5 border border-warm-300 hover:bg-warm-50 text-warm-700 text-sm rounded-lg transition-colors">
          <FiMail size={14} /> Email
        </a>
      </div>
      <div className="border-t border-warm-200 px-5 py-2.5 text-center">
        <Link href={`/agents/${agent.id}`} className="text-sm text-secondary-600 hover:text-secondary-700 font-medium">
          View Profile →
        </Link>
      </div>
    </div>
  );
}
