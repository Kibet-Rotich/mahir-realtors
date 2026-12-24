'use client';

import Link from 'next/link';
import { useFeaturedProperties } from '@/hooks/useProperties';
import PropertyCard from '@/components/ui/PropertyCard';
import PropertyCardSkeleton from '@/components/ui/PropertyCardSkeleton';

export default function FeaturedListings() {
  const { data: properties, isLoading } = useFeaturedProperties(8);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Featured Properties</h2>
            <p className="text-gray-500 mt-1">Handpicked properties for you</p>
          </div>
          <Link
            href="/properties"
            className="hidden sm:inline-flex items-center px-5 py-2 border border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white text-sm font-medium rounded-lg transition-colors"
          >
            View All Properties
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <PropertyCardSkeleton key={i} />)
            : properties?.slice(0, 8).map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link
            href="/properties"
            className="inline-flex items-center px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
          >
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
}
