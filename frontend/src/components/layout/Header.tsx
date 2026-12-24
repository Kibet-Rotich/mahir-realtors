'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiMenu, FiX, FiPhone, FiChevronDown } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { NAV_LINKS, COMPANY_WHATSAPP } from '@/lib/constants';
import { generateWhatsAppLink } from '@/lib/utils';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-nav">
      {/* Top bar */}
      <div className="bg-primary-800 text-white text-sm py-1.5">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="tel:+254700000000" className="flex items-center gap-1 hover:text-secondary-300 transition-colors">
              <FiPhone size={14} />
              <span>+254 700 000 000</span>
            </a>
          </div>
          <a
            href={generateWhatsAppLink(COMPANY_WHATSAPP, 'Hi Mahir Realtors, I need help finding a property.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-green-500 hover:bg-green-400 px-3 py-0.5 rounded-full text-xs font-medium transition-colors"
          >
            <FaWhatsapp size={14} />
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-primary-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg font-display">M</span>
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="text-xl font-bold text-primary-700 font-display tracking-wide">MAHIR</span>
              <span className="text-[10px] font-medium text-secondary-500 tracking-[0.3em] uppercase">Realtors</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.href)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-warm-700 hover:text-primary-600 rounded-md hover:bg-warm-50 transition-colors"
                >
                  {link.label}
                  {link.children && <FiChevronDown size={14} />}
                </Link>

                {/* Dropdown */}
                {link.children && activeDropdown === link.href && (
                  <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-card border border-warm-200 py-2 animate-fade-in">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-warm-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/list-your-property"
              className="hidden md:inline-flex btn-secondary text-sm px-4 py-2"
            >
              List Your Property
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-warm-700 hover:text-primary-600"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-warm-200 bg-warm-50 animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => !link.children && setMobileOpen(false)}
                  className="block px-3 py-2.5 text-base font-medium text-warm-700 hover:text-primary-600 hover:bg-primary-50 rounded-md"
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="pl-6 space-y-0.5">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-3 py-2 text-sm text-warm-600 hover:text-primary-600 hover:bg-primary-50 rounded-md"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-2 border-t border-warm-200">
              <Link
                href="/list-your-property"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center btn-primary"
              >
                List Your Property
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
