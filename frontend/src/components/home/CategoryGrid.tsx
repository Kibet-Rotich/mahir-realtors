'use client';

import Link from 'next/link';
import { FiHome, FiKey, FiCalendar, FiMap, FiBriefcase, FiSun, FiCoffee, FiLayers } from 'react-icons/fi';
import { PROPERTY_CATEGORIES } from '@/lib/constants';

const iconMap: Record<string, React.ReactNode> = {
  FiHome: <FiHome size={28} />,
  FiKey: <FiKey size={28} />,
  FiCalendar: <FiCalendar size={28} />,
  FiMap: <FiMap size={28} />,
  FiBriefcase: <FiBriefcase size={28} />,
  FiSun: <FiSun size={28} />,
  FiCoffee: <FiCoffee size={28} />,
  FiLayers: <FiLayers size={28} />,
};

export default function CategoryGrid() {
  return (
    <section className="py-16 bg-warm-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-800">Browse by Category</h2>
          <p className="text-warm-600 mt-1">Find exactly what you&apos;re looking for</p>
          <div className="divider-gold mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {PROPERTY_CATEGORIES.map((cat) => {
            const params = new URLSearchParams();
            if (cat.type) params.set('listingType', cat.type);
            if (cat.propertyType) params.set('propertyType', cat.propertyType);
            if (cat.condition) params.set('condition', cat.condition);
            const href = `/properties?${params.toString()}`;

            return (
              <Link
                key={cat.slug}
                href={href}
                className="group flex flex-col items-center gap-3 p-6 bg-white rounded-2xl border border-warm-200 hover:border-secondary-400 hover:shadow-card transition-all duration-300"
              >
                <div className="w-14 h-14 bg-primary-50 group-hover:bg-secondary-50 text-primary-600 group-hover:text-secondary-600 rounded-xl flex items-center justify-center transition-colors">
                  {iconMap[cat.icon] || <FiHome size={28} />}
                </div>
                <h3 className="font-medium text-warm-800 text-sm text-center group-hover:text-primary-600 transition-colors">
                  {cat.label}
                </h3>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
