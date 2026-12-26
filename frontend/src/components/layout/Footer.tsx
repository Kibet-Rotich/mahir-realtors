'use client';

import Link from 'next/link';
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaTwitter, FaTiktok } from 'react-icons/fa';
import { generateWhatsAppLink } from '@/lib/utils';
import { COMPANY_WHATSAPP } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-800 text-primary-200">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg font-display">M</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-bold text-white font-display tracking-wide">MAHIR</span>
                <span className="text-[10px] font-medium text-secondary-400 tracking-[0.3em] uppercase">Realtors</span>
              </div>
            </div>
            <p className="text-sm text-primary-300 mb-4">
              Your trusted property partner across Kenya. We help you find, sell, rent and manage
              properties with expert guidance and local knowledge.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 bg-primary-700 hover:bg-secondary-500 hover:text-white rounded-full flex items-center justify-center transition-colors" aria-label="Facebook">
                <FaFacebookF size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-primary-700 hover:bg-secondary-500 hover:text-white rounded-full flex items-center justify-center transition-colors" aria-label="Instagram">
                <FaInstagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-primary-700 hover:bg-secondary-500 hover:text-white rounded-full flex items-center justify-center transition-colors" aria-label="Twitter">
                <FaTwitter size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-primary-700 hover:bg-secondary-500 hover:text-white rounded-full flex items-center justify-center transition-colors" aria-label="TikTok">
                <FaTiktok size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Properties */}
          <div>
            <h3 className="text-white font-display font-semibold mb-4">Properties</h3>
            <div className="w-8 h-0.5 bg-secondary-500 mb-4" />
            <ul className="space-y-2 text-sm">
              <li><Link href="/properties?listingType=Sale" className="text-primary-200 hover:text-secondary-400 transition-colors">Properties for Sale</Link></li>
              <li><Link href="/properties?listingType=Rent" className="text-primary-200 hover:text-secondary-400 transition-colors">Properties for Rent</Link></li>
              <li><Link href="/properties/category/airbnb" className="text-primary-200 hover:text-secondary-400 transition-colors">Airbnb & Short Stay</Link></li>
              <li><Link href="/properties/category/land" className="text-primary-200 hover:text-secondary-400 transition-colors">Land & Plots</Link></li>
              <li><Link href="/properties/category/commercial" className="text-primary-200 hover:text-secondary-400 transition-colors">Commercial Properties</Link></li>
              <li><Link href="/properties/category/farm" className="text-primary-200 hover:text-secondary-400 transition-colors">Agricultural Land</Link></li>
              <li><Link href="/properties/category/hotel" className="text-primary-200 hover:text-secondary-400 transition-colors">Hotels & Hospitality</Link></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-white font-display font-semibold mb-4">Company</h3>
            <div className="w-8 h-0.5 bg-secondary-500 mb-4" />
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-primary-200 hover:text-secondary-400 transition-colors">About Us</Link></li>
              <li><Link href="/agents" className="text-primary-200 hover:text-secondary-400 transition-colors">Our Agents</Link></li>
              <li><Link href="/services" className="text-primary-200 hover:text-secondary-400 transition-colors">Services</Link></li>
              <li><Link href="/blog" className="text-primary-200 hover:text-secondary-400 transition-colors">Blog & Insights</Link></li>
              <li><Link href="/contact" className="text-primary-200 hover:text-secondary-400 transition-colors">Contact Us</Link></li>
              <li><Link href="/list-your-property" className="text-primary-200 hover:text-secondary-400 transition-colors">List Your Property</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-white font-display font-semibold mb-4">Contact Us</h3>
            <div className="w-8 h-0.5 bg-secondary-500 mb-4" />
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FiMapPin className="mt-0.5 shrink-0 text-secondary-400" size={16} />
                <span>Placeholder Address, Nairobi, Kenya</span>
              </li>
              <li>
                <a href="tel:+254700000000" className="flex items-center gap-2 hover:text-secondary-400 transition-colors">
                  <FiPhone className="shrink-0 text-secondary-400" size={16} />
                  +254 700 000 000
                </a>
              </li>
              <li>
                <a href="mailto:info@mahirrealtors.co.ke" className="flex items-center gap-2 hover:text-secondary-400 transition-colors">
                  <FiMail className="shrink-0 text-secondary-400" size={16} />
                  info@mahirrealtors.co.ke
                </a>
              </li>
              <li>
                <a
                  href={generateWhatsAppLink(COMPANY_WHATSAPP, 'Hi Mahir Realtors!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-green-400 transition-colors"
                >
                  <FaWhatsapp className="shrink-0 text-green-400" size={16} />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-primary-400">
          <p>&copy; {currentYear} Mahir Realtors. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-secondary-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-secondary-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
