'use client';

import { useState, useCallback, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { FiGrid, FiList } from 'react-icons/fi';
import { useProperties } from '@/hooks/useProperties';
import Breadcrumb from '@/components/ui/Breadcrumb';
import PropertyCard from '@/components/ui/PropertyCard';
import PropertyCardSkeleton from '@/components/ui/PropertyCardSkeleton';
import FilterSidebar from '@/components/ui/FilterSidebar';
import Pagination from '@/components/ui/Pagination';
import EmptyState from '@/components/ui/EmptyState';
import type { PropertyFilters } from '@/lib/types';
import { DEFAULT_PAGE_SIZE } from '@/lib/constants';

function parseInitialFilters(searchParams: URLSearchParams): PropertyFilters {
  return {
    keyword: searchParams.get('keyword') || undefined,
    regionId: searchParams.get('regionId') ? Number(searchParams.get('regionId')) : undefined,
    countyId: searchParams.get('countyId') ? Number(searchParams.get('countyId')) : undefined,
    townId: searchParams.get('townId') ? Number(searchParams.get('townId')) : undefined,
    neighbourhoodId: searchParams.get('neighbourhoodId') ? Number(searchParams.get('neighbourhoodId')) : undefined,
    propertyType: (searchParams.get('propertyType') || undefined) as PropertyFilters['propertyType'],
    listingType: (searchParams.get('listingType') || undefined) as PropertyFilters['listingType'],
    minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
    minBedrooms: searchParams.get('minBedrooms') ? Number(searchParams.get('minBedrooms')) : undefined,
    minBathrooms: searchParams.get('minBathrooms') ? Number(searchParams.get('minBathrooms')) : undefined,
    furnishing: (searchParams.get('furnishing') || undefined) as PropertyFilters['furnishing'],
    condition: (searchParams.get('condition') || undefined) as PropertyFilters['condition'],
    sortBy: (searchParams.get('sortBy') || 'newest') as PropertyFilters['sortBy'],
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
    pageSize: DEFAULT_PAGE_SIZE,
  };
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-6"><div className="animate-pulse h-96 bg-warm-100 rounded-2xl" /></div>}>
      <PropertiesContent />
    </Suspense>
  );
}

function PropertiesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const initializedRef = useRef(false);

  const [filters, setFilters] = useState<PropertyFilters>(() => parseInitialFilters(searchParams));

  const { data, isLoading } = useProperties(filters);

  const updateUrl = useCallback((newFilters: PropertyFilters) => {
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== '' && value !== null && key !== 'pageSize') {
        if (Array.isArray(value)) {
          value.forEach((v) => params.append(key, String(v)));
        } else {
          params.set(key, String(value));
        }
      }
    });
    window.history.replaceState(null, '', `/properties?${params.toString()}`);
  }, []);

  function handleFilterChange(newFilters: PropertyFilters) {
    const updated = { ...newFilters, page: 1 };
    setFilters(updated);
    updateUrl(updated);
  }

  function clearFilters() {
    const cleared: PropertyFilters = { page: 1, pageSize: DEFAULT_PAGE_SIZE, sortBy: 'newest' };
    setFilters(cleared);
    updateUrl(cleared);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Properties' }]} />

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-primary-800">Properties</h1>
          {data && (
            <p className="text-sm text-warm-500 mt-1">
              {data.totalCount.toLocaleString()} properties found
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Sort */}
          <select
            value={filters.sortBy}
            onChange={(e) => { const updated = { ...filters, sortBy: e.target.value as PropertyFilters['sortBy'] }; setFilters(updated); updateUrl(updated); }}
            className="select"
          >
            <option value="newest">Newest</option>
            <option value="priceAsc">Price: Low to High</option>
            <option value="priceDesc">Price: High to Low</option>
            <option value="popular">Popular</option>
          </select>

          {/* Grid/List toggle */}
          <div className="hidden sm:flex border border-warm-300 rounded-xl overflow-hidden">
            <button
              onClick={() => setView('grid')}
              className={`p-2 ${view === 'grid' ? 'bg-primary-600 text-white' : 'bg-white text-warm-600 hover:bg-warm-50'}`}
            >
              <FiGrid size={18} />
            </button>
            <button
              onClick={() => setView('list')}
              className={`p-2 ${view === 'list' ? 'bg-primary-600 text-white' : 'bg-white text-warm-600 hover:bg-warm-50'}`}
            >
              <FiList size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        <FilterSidebar filters={filters} onChange={handleFilterChange} onClear={clearFilters} />

        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div className={`grid gap-6 ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
              {Array.from({ length: 6 }).map((_, i) => (
                <PropertyCardSkeleton key={i} />
              ))}
            </div>
          ) : data && data.items.length > 0 ? (
            <>
              <div className={`grid gap-6 ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                {data.items.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
              <Pagination
                page={filters.page || 1}
                totalPages={data.totalPages}
                totalCount={data.totalCount}
                onPageChange={(page) => { const updated = { ...filters, page }; setFilters(updated); updateUrl(updated); }}
              />
            </>
          ) : (
            <EmptyState
              title="No properties found"
              message="Try adjusting your search or filters to find what you're looking for."
              actionLabel="Clear Filters"
              actionHref="/properties"
            />
          )}
        </div>
      </div>
    </div>
  );
}
