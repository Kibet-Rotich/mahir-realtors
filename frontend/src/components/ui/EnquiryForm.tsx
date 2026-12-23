'use client';

import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { enquiriesApi } from '@/lib/api';
import type { EnquiryInput } from '@/lib/types';

interface Props {
  propertyId?: number;
  propertyTitle?: string;
}

export default function EnquiryForm({ propertyId, propertyTitle }: Props) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<EnquiryInput>({
    defaultValues: {
      enquiryType: propertyId ? 'PropertyEnquiry' : 'General',
      propertyId,
      message: propertyTitle ? `Hi, I'm interested in: ${propertyTitle}` : '',
    },
  });

  async function onSubmit(data: EnquiryInput) {
    try {
      await enquiriesApi.create(data);
      toast.success('Enquiry sent! We\'ll get back to you soon.');
      reset();
    } catch {
      toast.error('Failed to send enquiry. Please try again.');
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <h3 className="font-semibold text-gray-900">Send an Enquiry</h3>

      <div>
        <input
          {...register('fullName', { required: 'Name is required' })}
          placeholder="Full Name *"
          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
        />
        {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>}
      </div>

      <div>
        <input
          {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } })}
          type="email"
          placeholder="Email Address *"
          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
        />
        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <input
          {...register('phone', { required: 'Phone is required' })}
          type="tel"
          placeholder="Phone Number *"
          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
        />
        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
      </div>

      <div>
        <textarea
          {...register('message', { required: 'Message is required' })}
          rows={3}
          placeholder="Your message..."
          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none resize-none"
        />
        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-2.5 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors"
      >
        {isSubmitting ? 'Sending...' : 'Send Enquiry'}
      </button>
    </form>
  );
}
