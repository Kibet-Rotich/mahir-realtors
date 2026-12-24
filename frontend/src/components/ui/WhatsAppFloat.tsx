'use client';

import { FaWhatsapp } from 'react-icons/fa';
import { generateWhatsAppLink } from '@/lib/utils';
import { COMPANY_WHATSAPP } from '@/lib/constants';

export default function WhatsAppFloat() {
  return (
    <a
      href={generateWhatsAppLink(COMPANY_WHATSAPP, 'Hi Mahir Realtors, I need help finding a property.')}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 lg:bottom-6 right-4 z-30 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl ring-4 ring-green-400/30 transition-all animate-bounce-slow"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}
