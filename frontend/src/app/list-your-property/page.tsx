'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FiCheck } from 'react-icons/fi';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { submissionsApi } from '@/lib/api';
import { PROPERTY_TYPES, LISTING_TYPES } from '@/lib/constants';
import type { PropertySubmissionInput } from '@/lib/types';

export default function ListYourPropertyPage() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<PropertySubmissionInput>();

  async function onSubmit(data: PropertySubmissionInput) {
    try {
      await submissionsApi.create(data);
      setSubmitted(true);
      toast.success('Property submitted for review!');
    } catch {
      toast.error('Failed to submit. Please try again.');
    }
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FiCheck size={32} className="text-sage-600" />
        </div>
        <h1 className="font-display text-2xl font-bold text-primary-800 mb-2">Property Submitted!</h1>
        <p className="text-warm-600 mb-6">
          Thank you for submitting your property. Our team will review it and contact you within 24 hours.
        </p>
        <button onClick={() => setSubmitted(false)} className="btn-primary">
          Submit Another Property
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'List Your Property' }]} />

      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-800">List Your Property</h1>
        <p className="text-warm-500 mt-1">
          Reach thousands of potential buyers and tenants by listing with Mahir Realtors.
          Submit your property details and our team will review and publish your listing.
        </p>
        <div className="divider-gold mt-3" />
      </div>

      {/* Process steps */}
      <div className="flex items-center justify-between mb-8 px-4">
        {['Submit Details', 'Team Reviews', 'Goes Live'].map((step, i) => (
          <div key={step} className="flex flex-col items-center text-center">
            <div className="w-10 h-10 bg-secondary-500 text-white rounded-full flex items-center justify-center text-sm font-bold mb-2">
              {i + 1}
            </div>
            <p className="text-xs text-warm-600 font-medium">{step}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-6 border-t-4 border-t-secondary-400">
        {/* Owner details */}
        <div>
          <h3 className="font-display font-semibold text-primary-700 mb-3">Your Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Full Name *</label>
              <input {...register('ownerName', { required: 'Required' })} className="input" />
              {errors.ownerName && <p className="text-xs text-red-500 mt-1">{errors.ownerName.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Phone Number *</label>
              <input {...register('ownerPhone', { required: 'Required' })} type="tel" className="input" />
              {errors.ownerPhone && <p className="text-xs text-red-500 mt-1">{errors.ownerPhone.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-warm-700 mb-1">Email Address *</label>
              <input {...register('ownerEmail', { required: 'Required' })} type="email" className="input" />
              {errors.ownerEmail && <p className="text-xs text-red-500 mt-1">{errors.ownerEmail.message}</p>}
            </div>
          </div>
        </div>

        {/* Property details */}
        <div>
          <h3 className="font-display font-semibold text-primary-700 mb-3">Property Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-warm-700 mb-1">Property Title *</label>
              <input {...register('propertyTitle', { required: 'Required' })} placeholder="e.g. 3 Bedroom Apartment in Kilimani" className="input" />
              {errors.propertyTitle && <p className="text-xs text-red-500 mt-1">{errors.propertyTitle.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Property Type *</label>
              <select {...register('propertyType', { required: 'Required' })} className="select">
                <option value="">Select</option>
                {PROPERTY_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Listing Type *</label>
              <select {...register('listingType', { required: 'Required' })} className="select">
                <option value="">Select</option>
                {LISTING_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Price (KSh)</label>
              <input {...register('price', { valueAsNumber: true })} type="number" className="input" />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Size (SQM)</label>
              <input {...register('sizeInSqm', { valueAsNumber: true })} type="number" className="input" />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Bedrooms</label>
              <input {...register('bedrooms', { valueAsNumber: true })} type="number" className="input" />
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Bathrooms</label>
              <input {...register('bathrooms', { valueAsNumber: true })} type="number" className="input" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-warm-700 mb-1">Location *</label>
              <input {...register('locationDescription', { required: 'Required' })} placeholder="e.g. Kilimani, Nairobi" className="input" />
              {errors.locationDescription && <p className="text-xs text-red-500 mt-1">{errors.locationDescription.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-warm-700 mb-1">Description *</label>
              <textarea {...register('propertyDescription', { required: 'Required' })} rows={4} placeholder="Describe your property..." className="input resize-none" />
              {errors.propertyDescription && <p className="text-xs text-red-500 mt-1">{errors.propertyDescription.message}</p>}
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <input type="checkbox" required className="mt-1 w-4 h-4 rounded border-warm-300 text-primary-600 focus:ring-primary-600" />
          <p className="text-sm text-warm-600">
            I confirm that I am the owner or authorised agent for this property, and the details provided are accurate.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full disabled:bg-warm-400"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Property'}
        </button>
      </form>
    </div>
  );
}
