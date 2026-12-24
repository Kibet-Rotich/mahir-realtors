'use client';

import { useState, useEffect } from 'react';
import { FiX, FiFilter } from 'react-icons/fi';
import LocationCascade from './LocationCascade';
import { PROPERTY_TYPES, LISTING_TYPES, FURNISHING_OPTIONS, CONDITION_OPTIONS, BEDROOM_OPTIONS, BATHROOM_OPTIONS } from '@/lib/constants';
import type { PropertyFilters, Amenity } from '@/lib/types';
import { amenitiesApi } from '@/lib/api';

interface Props {
  filters: PropertyFilters;
  onChange: (filters: PropertyFilters) => void;
  onClear: () => void;
}

export default function FilterSidebar({ filters, onChange, onClear }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<number[]>(filters.amenities || []);

  useEffect(() => {
    amenitiesApi.getAll().then(setAmenities).catch(() => {});
  }, []);

  function update(partial: Partial<PropertyFilters>) {
    onChange({ ...filters, ...partial });
  }

  function handleAmenityToggle(id: number) {
    const updated = selectedAmenities.includes(id)
      ? selectedAmenities.filter((a) => a !== id)
      : [...selectedAmenities, id];
    setSelectedAmenities(updated);
    update({ amenities: updated });
  }

  const selectClasses = 'w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none';

  const content = (
    <div className="space-y-5">
      {/* Location cascade */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Location</h4>
        <LocationCascade
          regionId={filters.regionId}
          countyId={filters.countyId}
          townId={filters.townId}
          neighbourhoodId={filters.neighbourhoodId}
          onRegionChange={(id) => update({ regionId: id, countyId: undefined, townId: undefined, neighbourhoodId: undefined })}
          onCountyChange={(id) => update({ countyId: id, townId: undefined, neighbourhoodId: undefined })}
          onTownChange={(id) => update({ townId: id, neighbourhoodId: undefined })}
          onNeighbourhoodChange={(id) => update({ neighbourhoodId: id })}
        />
      </div>

      {/* Listing Type */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Listing Type</h4>
        <div className="flex flex-wrap gap-2">
          {LISTING_TYPES.map((lt) => (
            <button
              key={lt.value}
              onClick={() => update({ listingType: filters.listingType === lt.value ? undefined : lt.value })}
              className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
                filters.listingType === lt.value
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'border-gray-300 text-gray-600 hover:border-primary-600 hover:text-primary-600'
              }`}
            >
              {lt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Property Type</h4>
        <select
          value={filters.propertyType ?? ''}
          onChange={(e) => update({ propertyType: (e.target.value || undefined) as PropertyFilters['propertyType'] })}
          className={selectClasses}
        >
          <option value="">All Types</option>
          {PROPERTY_TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Price Range (KSh)</h4>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice ?? ''}
            onChange={(e) => update({ minPrice: e.target.value ? Number(e.target.value) : undefined })}
            className={selectClasses}
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice ?? ''}
            onChange={(e) => update({ maxPrice: e.target.value ? Number(e.target.value) : undefined })}
            className={selectClasses}
          />
        </div>
      </div>

      {/* Bedrooms */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Bedrooms</h4>
        <div className="flex flex-wrap gap-2">
          {BEDROOM_OPTIONS.map((opt) => (
            <button
              key={opt.label}
              onClick={() => update({ bedrooms: opt.value })}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                filters.bedrooms === opt.value
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'border-gray-300 text-gray-600 hover:border-primary-600'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Bathrooms</h4>
        <div className="flex flex-wrap gap-2">
          {BATHROOM_OPTIONS.map((opt) => (
            <button
              key={opt.label}
              onClick={() => update({ bathrooms: opt.value })}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                filters.bathrooms === opt.value
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'border-gray-300 text-gray-600 hover:border-primary-600'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Size Range */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Size (SQM)</h4>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minSize ?? ''}
            onChange={(e) => update({ minSize: e.target.value ? Number(e.target.value) : undefined })}
            className={selectClasses}
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxSize ?? ''}
            onChange={(e) => update({ maxSize: e.target.value ? Number(e.target.value) : undefined })}
            className={selectClasses}
          />
        </div>
      </div>

      {/* Furnishing */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Furnishing</h4>
        <select
          value={filters.furnishing ?? ''}
          onChange={(e) => update({ furnishing: (e.target.value || undefined) as PropertyFilters['furnishing'] })}
          className={selectClasses}
        >
          <option value="">Any</option>
          {FURNISHING_OPTIONS.map((f) => (
            <option key={f.value} value={f.value}>{f.label}</option>
          ))}
        </select>
      </div>

      {/* Condition */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Condition</h4>
        <select
          value={filters.propertyCondition ?? ''}
          onChange={(e) => update({ propertyCondition: (e.target.value || undefined) as PropertyFilters['propertyCondition'] })}
          className={selectClasses}
        >
          <option value="">Any</option>
          {CONDITION_OPTIONS.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      </div>

      {/* Amenities */}
      {amenities.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Amenities</h4>
          <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto">
            {amenities.map((a) => (
              <label key={a.id} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-primary-600">
                <input
                  type="checkbox"
                  checked={selectedAmenities.includes(a.id)}
                  onChange={() => handleAmenityToggle(a.id)}
                  className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-600"
                />
                {a.name}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-3 border-t">
        <button
          onClick={onClear}
          className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Clear All
        </button>
        <button
          onClick={() => setIsOpen(false)}
          className="flex-1 px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors lg:hidden"
        >
          Apply
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
      >
        <FiFilter size={16} />
        Filters
      </button>

      {/* Desktop sidebar */}
      <div className="hidden lg:block w-72 shrink-0">
        <div className="bg-white rounded-xl border p-5 sticky top-24">
          <h3 className="font-semibold text-gray-900 mb-4">Filter Properties</h3>
          {content}
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 max-w-full bg-white overflow-y-auto animate-slide-up">
            <div className="sticky top-0 bg-white border-b px-5 py-3 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Filters</h3>
              <button onClick={() => setIsOpen(false)} className="p-1 text-gray-500 hover:text-gray-700">
                <FiX size={20} />
              </button>
            </div>
            <div className="p-5">{content}</div>
          </div>
        </div>
      )}
    </>
  );
}
