'use client';

import SearchBar from '@/components/ui/SearchBar';

export default function HeroSection() {
  return (
    <section className="relative bg-hero-gradient overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-[0.07]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Find Your Perfect Property
            <br />
            <span className="text-secondary-400">in Kenya</span>
          </h1>
          <div className="divider-gold mx-auto mb-4" />
          <p className="text-lg md:text-xl text-primary-200 max-w-2xl mx-auto">
            Sales &bull; Rentals &bull; Airbnb &bull; Land &bull; Commercial
          </p>
        </div>

        <SearchBar />

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 mt-10 text-center">
          <div>
            <p className="text-2xl font-bold text-secondary-400 font-display">1,000+</p>
            <p className="text-sm text-primary-200">Properties</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-secondary-400 font-display">47</p>
            <p className="text-sm text-primary-200">Counties</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-secondary-400 font-display">100+</p>
            <p className="text-sm text-primary-200">Agents</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-secondary-400 font-display">500+</p>
            <p className="text-sm text-primary-200">Happy Clients</p>
          </div>
        </div>
      </div>
    </section>
  );
}
