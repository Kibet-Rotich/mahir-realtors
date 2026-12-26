'use client';

import { useParams } from 'next/navigation';
import { useProperties } from '@/hooks/useProperties';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PropertyCard from '@/components/ui/PropertyCard';
import PropertyCardSkeleton from '@/components/ui/PropertyCardSkeleton';
import Pagination from '@/components/ui/Pagination';
import EmptyState from '@/components/ui/EmptyState';
import { PROPERTY_CATEGORIES, DEFAULT_PAGE_SIZE } from '@/lib/constants';
import { useState } from 'react';
import type { PropertyFilters } from '@/lib/types';

const categoryInfo: Record<string, { title: string; description: string }> = {
  sale: {
    title: 'Properties for Sale',
    description: 'Find your dream home or investment property from our extensive listings across Kenya.',
  },
  rent: {
    title: 'Properties for Rent',
    description: 'Discover quality rental properties — apartments, houses, and more across all 47 counties.',
  },
  airbnb: {
    title: 'Airbnb & Short Stay Accommodation',
    description: 'Short-stay and vacation rental properties perfect for travelers and investors.',
  },
  land: {
    title: 'Land & Plots for Sale',
    description: 'Residential, commercial and agricultural land available across Kenya.',
  },
  commercial: {
    title: 'Commercial Properties',
    description: 'Office spaces, shops, warehouses and commercial buildings for sale and rent.',
  },
  farm: {
    title: 'Agricultural Land & Farms',
    description: 'Farmland, ranches and agricultural properties across Kenya\'s fertile regions.',
  },
  hotel: {
    title: 'Hotels & Hospitality',
    description: 'Hotels, lodges, resorts and hospitality properties for sale.',
  },
  'new-developments': {
    title: 'New Developments & Off-Plan',
    description: 'Get in early with off-plan properties and new developments at pre-launch prices.',
  },
};

export default function CategoryPage() {
  const { type } = useParams<{ type: string }>();
  const [page, setPage] = useState(1);

  const category = PROPERTY_CATEGORIES.find((c) => c.slug === type);
  const info = categoryInfo[type] || { title: 'Properties', description: '' };

  const filters: PropertyFilters = {
    listingType: category?.type,
    propertyType: category?.propertyType,
    condition: category?.condition,
    page,
    pageSize: DEFAULT_PAGE_SIZE,
    sortBy: 'newest',
  };

  const { data, isLoading } = useProperties(filters);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Properties', href: '/properties' }, { label: info.title }]} />

      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-display font-bold text-primary-800">{info.title}</h1>
        <p className="text-warm-500 mt-1">{info.description}</p>
        {data && <p className="text-sm text-warm-500 mt-2">{data.totalCount} properties found</p>}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => <PropertyCardSkeleton key={i} />)}
        </div>
      ) : data && data.items.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.items.map((p) => <PropertyCard key={p.id} property={p} />)}
          </div>
          <Pagination page={page} totalPages={data.totalPages} totalCount={data.totalCount} onPageChange={setPage} />
        </>
      ) : (
        <EmptyState actionLabel="Browse All Properties" actionHref="/properties" />
      )}
    </div>
  );
}
