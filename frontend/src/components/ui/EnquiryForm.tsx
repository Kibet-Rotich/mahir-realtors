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
      <h3 className="font-display font-semibold text-primary-700">Send an Enquiry</h3>
      <div className="divider-gold" />

      <div>
        <input
          {...register('fullName', { required: 'Name is required' })}
          placeholder="Full Name *"
          className="input"
        />
        {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>}
      </div>

      <div>
        <input
          {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } })}
          type="email"
          placeholder="Email Address *"
          className="input"
        />
        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <input
          {...register('phone', { required: 'Phone is required' })}
          type="tel"
          placeholder="Phone Number *"
          className="input"
        />
        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
      </div>

      <div>
        <textarea
          {...register('message', { required: 'Message is required' })}
          rows={3}
          placeholder="Your message..."
          className="input resize-none"
        />
        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full disabled:bg-warm-400"
      >
        {isSubmitting ? 'Sending...' : 'Send Enquiry'}
      </button>
    </form>
  );
}
