'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { FiMapPin } from 'react-icons/fi';
import { useLocationBySlug } from '@/hooks/useLocations';
import { useProperties } from '@/hooks/useProperties';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PropertyCard from '@/components/ui/PropertyCard';
import PropertyCardSkeleton from '@/components/ui/PropertyCardSkeleton';
import EmptyState from '@/components/ui/EmptyState';

export default function LocationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: location, isLoading: locLoading } = useLocationBySlug(slug);

  const filters = location
    ? {
        ...(location.locationType === 'Region' ? { regionId: location.id } : {}),
        ...(location.locationType === 'County' ? { countyId: location.id } : {}),
        ...(location.locationType === 'Town' ? { townId: location.id } : {}),
        ...(location.locationType === 'Neighbourhood' ? { neighbourhoodId: location.id } : {}),
        page: 1,
        pageSize: 12,
        sortBy: 'newest' as const,
      }
    : undefined;

  const { data: properties, isLoading: propLoading } = useProperties(filters!);

  if (locLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse">
        <div className="h-4 bg-warm-200 rounded w-1/3 mb-4" />
        <div className="h-8 bg-warm-200 rounded w-1/2 mb-2" />
        <div className="h-4 bg-warm-200 rounded w-2/3" />
      </div>
    );
  }

  if (!location) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-display font-bold text-primary-800">Location not found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Locations', href: '/locations' }, { label: location.name }]} />

      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <FiMapPin className="text-primary-600" size={20} />
          <span className="text-sm text-warm-500 uppercase tracking-wide">{location.locationType}</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-display font-bold text-primary-800">{location.name}</h1>
        {location.description && (
          <p className="text-warm-600 mt-2 max-w-3xl leading-relaxed">{location.description}</p>
        )}
        {properties && (
          <p className="text-sm text-warm-500 mt-2">{properties.totalCount} properties in {location.name}</p>
        )}
      </div>

      {/* Properties */}
      {propLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => <PropertyCardSkeleton key={i} />)}
        </div>
      ) : properties && properties.items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.items.map((p) => <PropertyCard key={p.id} property={p} />)}
        </div>
      ) : (
        <EmptyState
          message={`No properties listed in ${location.name} yet.`}
          actionLabel="Browse All Properties"
          actionHref="/properties"
        />
      )}

      {properties && properties.totalCount > 12 && (
        <div className="text-center mt-8">
          <Link
            href={`/properties?${location.locationType === 'Region' ? 'regionId' : location.locationType === 'County' ? 'countyId' : 'townId'}=${location.id}`}
            className="inline-flex items-center px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
          >
            View All {properties.totalCount} Properties
          </Link>
        </div>
      )}
    </div>
  );
}
