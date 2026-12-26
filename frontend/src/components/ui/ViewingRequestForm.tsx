'use client';

import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { enquiriesApi } from '@/lib/api';
import { TIME_SLOTS } from '@/lib/constants';
import type { EnquiryInput } from '@/lib/types';

interface Props {
  propertyId: number;
  propertyTitle: string;
}

export default function ViewingRequestForm({ propertyId, propertyTitle }: Props) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<EnquiryInput>({
    defaultValues: {
      enquiryType: 'ViewingRequest',
      propertyId,
      message: `I would like to schedule a viewing for: ${propertyTitle}`,
    },
  });

  async function onSubmit(data: EnquiryInput) {
    try {
      await enquiriesApi.create(data);
      toast.success('Viewing request sent! An agent will confirm your appointment.');
      reset();
    } catch {
      toast.error('Failed to send request. Please try again.');
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <h3 className="font-display font-semibold text-primary-700">Schedule a Viewing</h3>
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
          {...register('phone', { required: 'Phone is required' })}
          type="tel"
          placeholder="Phone Number *"
          className="input"
        />
        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
      </div>

      <div>
        <input
          {...register('email', { required: 'Email is required' })}
          type="email"
          placeholder="Email Address *"
          className="input"
        />
        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <input
            {...register('preferredDate', { required: 'Date required' })}
            type="date"
            className="input"
          />
          {errors.preferredDate && <p className="text-xs text-red-500 mt-1">{errors.preferredDate.message}</p>}
        </div>
        <div>
          <select
            {...register('preferredTime', { required: 'Time required' })}
            className="select"
          >
            <option value="">Select Time</option>
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.preferredTime && <p className="text-xs text-red-500 mt-1">{errors.preferredTime.message}</p>}
        </div>
      </div>

      <div>
        <textarea
          {...register('message')}
          rows={2}
          placeholder="Additional notes (optional)"
          className="input resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-2.5 bg-secondary-500 hover:bg-secondary-600 disabled:bg-warm-400 text-white font-semibold rounded-xl transition-colors"
      >
        {isSubmitting ? 'Sending...' : 'Request Viewing'}
      </button>
    </form>
  );
}
