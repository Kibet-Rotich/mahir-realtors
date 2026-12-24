'use client';

import { FiSearch, FiMenu, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { generateWhatsAppLink } from '@/lib/utils';
import { COMPANY_WHATSAPP } from '@/lib/constants';
import Link from 'next/link';

export default function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-warm-200 shadow-lg lg:hidden">
      <div className="grid grid-cols-4 h-14">
        <a
          href={generateWhatsAppLink(COMPANY_WHATSAPP, 'Hi Mahir Realtors, I need help finding a property.')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-green-600 active:bg-green-50"
        >
          <FaWhatsapp size={20} />
          <span className="text-[10px] font-medium">WhatsApp</span>
        </a>
        <a
          href="tel:+254700000000"
          className="flex flex-col items-center justify-center gap-0.5 text-primary-600 active:bg-primary-50"
        >
          <FiPhone size={20} />
          <span className="text-[10px] font-medium">Call</span>
        </a>
        <Link
          href="/properties"
          className="flex flex-col items-center justify-center gap-0.5 text-warm-700 active:bg-warm-100"
        >
          <FiSearch size={20} />
          <span className="text-[10px] font-medium">Search</span>
        </Link>
        <Link
          href="/contact"
          className="flex flex-col items-center justify-center gap-0.5 text-warm-700 active:bg-warm-100"
        >
          <FiMenu size={20} />
          <span className="text-[10px] font-medium">More</span>
        </Link>
      </div>
    </div>
  );
}
