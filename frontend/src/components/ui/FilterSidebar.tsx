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
  const [selectedAmenities, setSelectedAmenities] = useState<number[]>(filters.amenityIds || []);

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
    update({ amenityIds: updated });
  }

  const content = (
    <div className="space-y-5">
      {/* Location cascade */}
      <div>
        <h4 className="text-sm font-semibold text-primary-700 mb-2">Location</h4>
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
        <h4 className="text-sm font-semibold text-primary-700 mb-2">Listing Type</h4>
        <div className="flex flex-wrap gap-2">
          {LISTING_TYPES.map((lt) => (
            <button
              key={lt.value}
              onClick={() => update({ listingType: filters.listingType === lt.value ? undefined : lt.value })}
              className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
                filters.listingType === lt.value
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'border-warm-300 text-warm-600 hover:border-primary-600 hover:text-primary-600'
              }`}
            >
              {lt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div>
        <h4 className="text-sm font-semibold text-primary-700 mb-2">Property Type</h4>
        <select
          value={filters.propertyType ?? ''}
          onChange={(e) => update({ propertyType: (e.target.value || undefined) as PropertyFilters['propertyType'] })}
          className="select"
        >
          <option value="">All Types</option>
          {PROPERTY_TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-sm font-semibold text-primary-700 mb-2">Price Range (KSh)</h4>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice ?? ''}
            onChange={(e) => update({ minPrice: e.target.value ? Number(e.target.value) : undefined })}
            className="input"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice ?? ''}
            onChange={(e) => update({ maxPrice: e.target.value ? Number(e.target.value) : undefined })}
            className="input"
          />
        </div>
      </div>

      {/* Bedrooms */}
      <div>
        <h4 className="text-sm font-semibold text-primary-700 mb-2">Bedrooms</h4>
        <div className="flex flex-wrap gap-2">
          {BEDROOM_OPTIONS.map((opt) => (
            <button
              key={opt.label}
              onClick={() => update({ minBedrooms: opt.value })}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                filters.minBedrooms === opt.value
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'border-warm-300 text-warm-600 hover:border-primary-600'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div>
        <h4 className="text-sm font-semibold text-primary-700 mb-2">Bathrooms</h4>
        <div className="flex flex-wrap gap-2">
          {BATHROOM_OPTIONS.map((opt) => (
            <button
              key={opt.label}
              onClick={() => update({ minBathrooms: opt.value })}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                filters.minBathrooms === opt.value
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'border-warm-300 text-warm-600 hover:border-primary-600'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Size Range */}
      <div>
        <h4 className="text-sm font-semibold text-primary-700 mb-2">Size (SQM)</h4>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minSize ?? ''}
            onChange={(e) => update({ minSize: e.target.value ? Number(e.target.value) : undefined })}
            className="input"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxSize ?? ''}
            onChange={(e) => update({ maxSize: e.target.value ? Number(e.target.value) : undefined })}
            className="input"
          />
        </div>
      </div>

      {/* Furnishing */}
      <div>
        <h4 className="text-sm font-semibold text-primary-700 mb-2">Furnishing</h4>
        <select
          value={filters.furnishing ?? ''}
          onChange={(e) => update({ furnishing: (e.target.value || undefined) as PropertyFilters['furnishing'] })}
          className="select"
        >
          <option value="">Any</option>
          {FURNISHING_OPTIONS.map((f) => (
            <option key={f.value} value={f.value}>{f.label}</option>
          ))}
        </select>
      </div>

      {/* Condition */}
      <div>
        <h4 className="text-sm font-semibold text-primary-700 mb-2">Condition</h4>
        <select
          value={filters.condition ?? ''}
          onChange={(e) => update({ condition: (e.target.value || undefined) as PropertyFilters['condition'] })}
          className="select"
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
          <h4 className="text-sm font-semibold text-primary-700 mb-2">Amenities</h4>
          <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto">
            {amenities.map((a) => (
              <label key={a.id} className="flex items-center gap-2 text-sm text-warm-600 cursor-pointer hover:text-primary-600">
                <input
                  type="checkbox"
                  checked={selectedAmenities.includes(a.id)}
                  onChange={() => handleAmenityToggle(a.id)}
                  className="w-4 h-4 rounded border-warm-300 text-primary-600 focus:ring-primary-600"
                />
                {a.name}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-3 border-t border-warm-200">
        <button
          onClick={onClear}
          className="btn-ghost flex-1 text-sm"
        >
          Clear All
        </button>
        <button
          onClick={() => setIsOpen(false)}
          className="btn-primary flex-1 text-sm lg:hidden"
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
        className="lg:hidden flex items-center gap-2 px-4 py-2 border border-warm-300 rounded-xl text-sm font-medium text-warm-700 hover:bg-warm-50"
      >
        <FiFilter size={16} />
        Filters
      </button>

      {/* Desktop sidebar */}
      <div className="hidden lg:block w-72 shrink-0">
        <div className="card p-5 sticky top-24">
          <h3 className="font-semibold text-primary-700 mb-4">Filter Properties</h3>
          {content}
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 max-w-full bg-white overflow-y-auto animate-slide-up">
            <div className="sticky top-0 bg-white border-b border-warm-200 px-5 py-3 flex items-center justify-between">
              <h3 className="font-semibold text-primary-700">Filters</h3>
              <button onClick={() => setIsOpen(false)} className="p-1 text-warm-500 hover:text-warm-700">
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
