'use client';

import Link from 'next/link';

const areas = [
  { name: 'Nairobi', slug: 'nairobi', properties: 450, gradient: 'from-primary-800/70 to-primary-900/70' },
  { name: 'Mombasa', slug: 'mombasa', properties: 120, gradient: 'from-blue-800/70 to-blue-900/70' },
  { name: 'Kiambu', slug: 'kiambu', properties: 95, gradient: 'from-green-800/70 to-green-900/70' },
  { name: 'Nakuru', slug: 'nakuru', properties: 60, gradient: 'from-amber-800/70 to-amber-900/70' },
  { name: 'Kajiado', slug: 'kajiado', properties: 45, gradient: 'from-orange-800/70 to-orange-900/70' },
  { name: 'Machakos', slug: 'machakos', properties: 35, gradient: 'from-red-800/70 to-red-900/70' },
  { name: 'Kilifi', slug: 'kilifi', properties: 40, gradient: 'from-cyan-800/70 to-cyan-900/70' },
  { name: 'Uasin Gishu', slug: 'uasin-gishu', properties: 30, gradient: 'from-purple-800/70 to-purple-900/70' },
];

export default function AreaHighlights() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Explore by Location</h2>
          <p className="text-gray-500 mt-1">Discover properties in Kenya&apos;s top counties</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {areas.map((area) => (
            <Link
              key={area.slug}
              href={`/locations/${area.slug}`}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${area.gradient}`} />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-semibold text-lg">{area.name}</h3>
                <p className="text-white/80 text-sm">{area.properties}+ properties</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/locations"
            className="inline-flex items-center px-6 py-2.5 border border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-medium rounded-lg transition-colors"
          >
            View All Locations
          </Link>
        </div>
      </div>
    </section>
  );
}
