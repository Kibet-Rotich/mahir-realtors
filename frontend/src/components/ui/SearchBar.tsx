'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiSearch } from 'react-icons/fi';
import { useLocationsByType } from '@/hooks/useLocations';
import { PROPERTY_TYPES } from '@/lib/constants';
import type { ListingType } from '@/lib/types';

const TABS: { value: ListingType | 'Land'; label: string }[] = [
  { value: 'Sale', label: 'Buy' },
  { value: 'Rent', label: 'Rent' },
  { value: 'Airbnb', label: 'Airbnb' },
  { value: 'Land', label: 'Land' },
];

export default function SearchBar() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>('Sale');
  const [countyId, setCountyId] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const { data: counties } = useLocationsByType('County');

  function handleSearch() {
    const params = new URLSearchParams();
    if (activeTab === 'Land') {
      params.set('propertyType', 'Land');
      params.set('listingType', 'Sale');
    } else {
      params.set('listingType', activeTab);
    }
    if (countyId) params.set('countyId', countyId);
    if (propertyType && activeTab !== 'Land') params.set('propertyType', propertyType);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Tabs */}
      <div className="flex">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`px-6 py-2.5 text-sm font-semibold rounded-t-lg transition-colors ${
              activeTab === tab.value
                ? 'bg-white text-primary-600 shadow-sm'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search fields */}
      <div className="bg-white rounded-b-xl rounded-tr-xl shadow-xl p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Location */}
          <select
            value={countyId}
            onChange={(e) => setCountyId(e.target.value)}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
          >
            <option value="">All Locations</option>
            {counties?.map((county) => (
              <option key={county.id} value={county.id}>
                {county.name}
              </option>
            ))}
          </select>

          {/* Property Type */}
          {activeTab !== 'Land' && (
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
            >
              <option value="">All Types</option>
              {PROPERTY_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          )}

          {/* Min Price */}
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min Price (KSh)"
            className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
          />

          {/* Max Price */}
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max Price (KSh)"
            className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
          />

          {/* Search button */}
          <button
            onClick={handleSearch}
            className="w-full flex items-center justify-center gap-2 px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
          >
            <FiSearch size={18} />
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
