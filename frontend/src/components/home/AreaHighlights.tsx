'use client';

import Link from 'next/link';

const areas = [
  { name: 'Nairobi', slug: 'nairobi', properties: 450, gradient: 'from-primary-900/80 to-primary-800/60' },
  { name: 'Mombasa', slug: 'mombasa', properties: 120, gradient: 'from-primary-800/80 to-primary-700/60' },
  { name: 'Kiambu', slug: 'kiambu', properties: 95, gradient: 'from-primary-900/70 to-primary-700/50' },
  { name: 'Nakuru', slug: 'nakuru', properties: 60, gradient: 'from-primary-800/75 to-primary-600/55' },
  { name: 'Kajiado', slug: 'kajiado', properties: 45, gradient: 'from-primary-900/75 to-primary-700/55' },
  { name: 'Machakos', slug: 'machakos', properties: 35, gradient: 'from-primary-800/70 to-primary-600/50' },
  { name: 'Kilifi', slug: 'kilifi', properties: 40, gradient: 'from-primary-900/80 to-primary-800/60' },
  { name: 'Uasin Gishu', slug: 'uasin-gishu', properties: 30, gradient: 'from-primary-800/75 to-primary-700/55' },
];

export default function AreaHighlights() {
  return (
    <section className="py-16 bg-warm-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-800">Explore by Location</h2>
          <p className="text-warm-600 mt-1">Discover properties in Kenya&apos;s top counties</p>
          <div className="divider-gold mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {areas.map((area) => (
            <Link
              key={area.slug}
              href={`/locations/${area.slug}`}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${area.gradient}`} />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-display font-semibold text-lg">{area.name}</h3>
                <span className="inline-block mt-1 px-2 py-0.5 bg-secondary-500/90 text-white text-xs font-medium rounded-full">
                  {area.properties}+ properties
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/locations"
            className="btn-secondary inline-flex"
          >
            View All Locations
          </Link>
        </div>
      </div>
    </section>
  );
}
