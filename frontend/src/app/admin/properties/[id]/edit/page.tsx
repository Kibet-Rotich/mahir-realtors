'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { propertiesApi, agentsApi, amenitiesApi } from '@/lib/api';
import LocationCascade from '@/components/ui/LocationCascade';
import { PROPERTY_TYPES, LISTING_TYPES, FURNISHING_OPTIONS, CONDITION_OPTIONS } from '@/lib/constants';
import type { PropertyCreateInput, Property, Agent, Amenity } from '@/lib/types';

export default function AdminEditPropertyPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const propertyId = Number(id);
  const [loading, setLoading] = useState(true);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<number[]>([]);
  const [regionId, setRegionId] = useState<number | undefined>();
  const [countyId, setCountyId] = useState<number | undefined>();
  const [townId, setTownId] = useState<number | undefined>();
  const [neighbourhoodId, setNeighbourhoodId] = useState<number | undefined>();

  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<PropertyCreateInput>();

  useEffect(() => {
    Promise.all([
      propertiesApi.getById(propertyId),
      agentsApi.getAll(),
      amenitiesApi.getAll(),
    ]).then(([property, agentsList, amenitiesList]) => {
      setAgents(agentsList);
      setAmenities(amenitiesList);
      setSelectedAmenities(property.amenities?.map((a) => a.id) || []);
      reset({
        title: property.title,
        description: property.description,
        price: property.price,
        propertyType: property.propertyType,
        listingType: property.listingType,
        bedrooms: property.bedrooms ?? undefined,
        bathrooms: property.bathrooms ?? undefined,
        sizeInSqm: property.sizeInSqm ?? undefined,
        sizeInAcres: property.sizeInAcres ?? undefined,
        parking: property.parking ?? undefined,
        floorNumber: property.floorNumber ?? undefined,
        yearBuilt: property.yearBuilt ?? undefined,
        furnishing: property.furnishing,
        condition: property.condition,
        isFeatured: property.isFeatured,
        address: property.address,
        latitude: property.latitude ?? undefined,
        longitude: property.longitude ?? undefined,
        locationId: property.locationId,
        agentId: property.agentId,
        status: property.status,
      });
      setLoading(false);
    }).catch(() => {
      toast.error('Failed to load property');
      setLoading(false);
    });
  }, [propertyId, reset]);

  useEffect(() => {
    const locId = neighbourhoodId || townId || countyId || regionId;
    if (locId) setValue('locationId', locId);
  }, [regionId, countyId, townId, neighbourhoodId, setValue]);

  async function onSubmit(data: PropertyCreateInput) {
    try {
      data.amenityIds = selectedAmenities;
      await propertiesApi.update(propertyId, data);
      toast.success('Property updated!');
      router.push('/admin/properties');
    } catch {
      toast.error('Failed to update');
    }
  }

  if (loading) {
    return <div className="text-center py-16 text-warm-500">Loading property...</div>;
  }

  const inputClasses = 'w-full px-3 py-2.5 border border-warm-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 outline-none';

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-primary-800 mb-6">Edit Property</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-4xl">
        <div className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <h2 className="font-semibold text-primary-800">Basic Information</h2>
          <div>
            <label className="block text-sm font-medium text-warm-700 mb-1">Title *</label>
            <input {...register('title', { required: 'Required' })} className={inputClasses} />
          </div>
          <div>
            <label className="block text-sm font-medium text-warm-700 mb-1">Description *</label>
            <textarea {...register('description', { required: 'Required' })} rows={5} className={`${inputClasses} resize-none`} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Property Type</label>
              <select {...register('propertyType')} className={inputClasses}>
                {PROPERTY_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Listing Type</label>
              <select {...register('listingType')} className={inputClasses}>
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

        <div className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <h2 className="font-semibold text-primary-800">Details</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Price (KSh)</label><input {...register('price', { valueAsNumber: true })} type="number" className={inputClasses} /></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Bedrooms</label><input {...register('bedrooms', { valueAsNumber: true })} type="number" className={inputClasses} /></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Bathrooms</label><input {...register('bathrooms', { valueAsNumber: true })} type="number" className={inputClasses} /></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Size (SQM)</label><input {...register('sizeInSqm', { valueAsNumber: true })} type="number" className={inputClasses} /></div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <h2 className="font-semibold text-primary-800">Location</h2>
          <LocationCascade regionId={regionId} countyId={countyId} townId={townId} neighbourhoodId={neighbourhoodId} onRegionChange={setRegionId} onCountyChange={setCountyId} onTownChange={setTownId} onNeighbourhoodChange={setNeighbourhoodId} />
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Address</label><input {...register('address')} className={inputClasses} /></div>
        </div>

        <div className="bg-white rounded-2xl border border-warm-200 p-6">
          <h2 className="font-semibold text-primary-800 mb-3">Amenities</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {amenities.map((a) => (
              <label key={a.id} className="flex items-center gap-2 text-sm text-warm-600 cursor-pointer">
                <input type="checkbox" checked={selectedAmenities.includes(a.id)} onChange={() => setSelectedAmenities((prev) => prev.includes(a.id) ? prev.filter((x) => x !== a.id) : [...prev, a.id])} className="w-4 h-4 rounded border-warm-300 text-primary-600 focus:ring-primary-600" />
                {a.name}
              </label>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <h2 className="font-semibold text-primary-800">Assignment & Status</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Agent</label>
              <select {...register('agentId', { valueAsNumber: true })} className={inputClasses}>
                {agents.map((a) => <option key={a.id} value={a.id}>{a.firstName} {a.lastName}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Status</label>
              <select {...register('status')} className={inputClasses}>
                <option value="Draft">Draft</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Sold">Sold</option>
                <option value="Rented">Rented</option>
              </select>
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm"><input {...register('isFeatured')} type="checkbox" className="w-4 h-4 rounded border-warm-300 text-primary-600" /> Featured</label>
        </div>

        <div className="flex gap-3">
          <button type="submit" disabled={isSubmitting} className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 disabled:bg-warm-400 text-white font-semibold rounded-lg transition-colors">
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </button>
          <button type="button" onClick={() => router.back()} className="px-6 py-2.5 border border-warm-300 text-warm-700 font-medium rounded-lg hover:bg-warm-50 transition-colors">Cancel</button>
        </div>
      </form>
    </div>
  );
}
