'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useState, useEffect } from 'react';
import { propertiesApi, agentsApi, amenitiesApi, mediaApi } from '@/lib/api';
import LocationCascade from '@/components/ui/LocationCascade';
import { PROPERTY_TYPES, LISTING_TYPES, FURNISHING_OPTIONS, CONDITION_OPTIONS } from '@/lib/constants';
import type { PropertyCreateInput, Agent, Amenity } from '@/lib/types';

export default function AdminNewPropertyPage() {
  const router = useRouter();
  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm<PropertyCreateInput>({
    defaultValues: { currency: 'KES', furnishing: 'Unfurnished', condition: 'Resale', status: 'Draft' },
  });

  const [agents, setAgents] = useState<Agent[]>([]);
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<number[]>([]);
  const [regionId, setRegionId] = useState<number | undefined>();
  const [countyId, setCountyId] = useState<number | undefined>();
  const [townId, setTownId] = useState<number | undefined>();
  const [neighbourhoodId, setNeighbourhoodId] = useState<number | undefined>();
  const [images, setImages] = useState<{ url: string; thumbnailUrl: string }[]>([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    agentsApi.getAll().then(setAgents).catch(() => {});
    amenitiesApi.getAll().then(setAmenities).catch(() => {});
  }, []);

  useEffect(() => {
    const locId = neighbourhoodId || townId || countyId || regionId;
    if (locId) setValue('locationId', locId);
  }, [regionId, countyId, townId, neighbourhoodId, setValue]);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    setUploading(true);
    for (const file of Array.from(files)) {
      try {
        const result = await mediaApi.upload(file);
        setImages((prev) => [...prev, result]);
      } catch {
        toast.error(`Failed to upload ${file.name}`);
      }
    }
    setUploading(false);
  }

  async function onSubmit(data: PropertyCreateInput) {
    try {
      data.amenityIds = selectedAmenities;
      await propertiesApi.create(data);
      toast.success('Property created!');
      router.push('/admin/properties');
    } catch {
      toast.error('Failed to create property');
    }
  }

  const inputClasses = 'w-full px-3 py-2.5 border border-warm-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 outline-none';

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-primary-800 mb-6">Add New Property</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-4xl">
        {/* Basic Info */}
        <div className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <h2 className="font-semibold text-primary-800">Basic Information</h2>
          <div>
            <label className="block text-sm font-medium text-warm-700 mb-1">Title *</label>
            <input {...register('title', { required: 'Required' })} className={inputClasses} placeholder="e.g. 3 Bedroom Apartment in Kilimani" />
            {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-warm-700 mb-1">Description *</label>
            <textarea {...register('description', { required: 'Required' })} rows={5} className={`${inputClasses} resize-none`} />
            {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description.message}</p>}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Property Type *</label>
              <select {...register('propertyType', { required: 'Required' })} className={inputClasses}>
                {PROPERTY_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Listing Type *</label>
              <select {...register('listingType', { required: 'Required' })} className={inputClasses}>
                {LISTING_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Condition</label>
              <select {...register('condition')} className={inputClasses}>
                {CONDITION_OPTIONS.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Furnishing</label>
              <select {...register('furnishing')} className={inputClasses}>
                {FURNISHING_OPTIONS.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Numbers */}
        <div className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <h2 className="font-semibold text-primary-800">Details</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Price (KSh) *</label>
              <input {...register('price', { required: 'Required', valueAsNumber: true })} type="number" className={inputClasses} />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Bedrooms</label>
              <input {...register('bedrooms', { valueAsNumber: true })} type="number" className={inputClasses} />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Bathrooms</label>
              <input {...register('bathrooms', { valueAsNumber: true })} type="number" className={inputClasses} />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Size (SQM)</label>
              <input {...register('sizeInSqm', { valueAsNumber: true })} type="number" className={inputClasses} />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Size (Acres)</label>
              <input {...register('sizeInAcres', { valueAsNumber: true })} type="number" step="0.01" className={inputClasses} />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Parking Spots</label>
              <input {...register('parking', { valueAsNumber: true })} type="number" className={inputClasses} />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Floor</label>
              <input {...register('floorNumber', { valueAsNumber: true })} type="number" className={inputClasses} />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Year Built</label>
              <input {...register('yearBuilt', { valueAsNumber: true })} type="number" className={inputClasses} />
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <h2 className="font-semibold text-primary-800">Location</h2>
          <LocationCascade
            regionId={regionId} countyId={countyId} townId={townId} neighbourhoodId={neighbourhoodId}
            onRegionChange={setRegionId} onCountyChange={setCountyId} onTownChange={setTownId} onNeighbourhoodChange={setNeighbourhoodId}
          />
          <div>
            <label className="block text-sm font-medium text-warm-700 mb-1">Address</label>
            <input {...register('address')} className={inputClasses} placeholder="Full address" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Latitude</label>
              <input {...register('latitude', { valueAsNumber: true })} type="number" step="any" className={inputClasses} />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Longitude</label>
              <input {...register('longitude', { valueAsNumber: true })} type="number" step="any" className={inputClasses} />
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-white rounded-2xl border border-warm-200 p-6">
          <h2 className="font-semibold text-primary-800 mb-3">Amenities</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {amenities.map((a) => (
              <label key={a.id} className="flex items-center gap-2 text-sm text-warm-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedAmenities.includes(a.id)}
                  onChange={() => setSelectedAmenities((prev) =>
                    prev.includes(a.id) ? prev.filter((id) => id !== a.id) : [...prev, a.id]
                  )}
                  className="w-4 h-4 rounded border-warm-300 text-primary-600 focus:ring-primary-600"
                />
                {a.name}
              </label>
            ))}
          </div>
        </div>

        {/* Images */}
        <div className="bg-white rounded-2xl border border-warm-200 p-6">
          <h2 className="font-semibold text-primary-800 mb-3">Images</h2>
          <div className="flex flex-wrap gap-3 mb-3">
            {images.map((img, i) => (
              <div key={i} className="relative w-24 h-20 rounded-lg overflow-hidden bg-warm-100 border border-warm-200">
                <img src={img.thumbnailUrl || img.url} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <label className="inline-flex items-center gap-2 px-4 py-2 border border-warm-300 rounded-lg text-sm font-medium text-warm-700 hover:bg-warm-50 cursor-pointer transition-colors">
            <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
            {uploading ? 'Uploading...' : 'Upload Images'}
          </label>
        </div>

        {/* Assignment */}
        <div className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <h2 className="font-semibold text-primary-800">Assignment & Status</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Assign Agent *</label>
              <select {...register('agentId', { required: 'Required', valueAsNumber: true })} className={inputClasses}>
                <option value="">Select Agent</option>
                {agents.map((a) => <option key={a.id} value={a.id}>{a.firstName} {a.lastName}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Status</label>
              <select {...register('status')} className={inputClasses}>
                <option value="Draft">Draft</option>
                <option value="Active">Active (Published)</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-warm-700">
            <input {...register('isFeatured')} type="checkbox" className="w-4 h-4 rounded border-warm-300 text-primary-600 focus:ring-primary-600" />
            Featured property (shown on homepage)
          </label>
        </div>

        {/* Submit */}
        <div className="flex gap-3">
          <button type="submit" disabled={isSubmitting} className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 disabled:bg-warm-400 text-white font-semibold rounded-lg transition-colors">
            {isSubmitting ? 'Creating...' : 'Create Property'}
          </button>
          <button type="button" onClick={() => router.back()} className="px-6 py-2.5 border border-warm-300 text-warm-700 font-medium rounded-lg hover:bg-warm-50 transition-colors">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
