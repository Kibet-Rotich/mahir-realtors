'use client';

import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { enquiriesApi } from '@/lib/api';
import { generateWhatsAppLink } from '@/lib/utils';
import { COMPANY_WHATSAPP } from '@/lib/constants';
import type { EnquiryInput } from '@/lib/types';

export default function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<EnquiryInput>({
    defaultValues: { enquiryType: 'General' },
  });

  async function onSubmit(data: EnquiryInput) {
    try {
      await enquiriesApi.create(data);
      toast.success('Message sent! We\'ll get back to you shortly.');
      reset();
    } catch {
      toast.error('Failed to send message. Please try again.');
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Contact Us' }]} />

      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-800">Contact Us</h1>
        <p className="text-warm-500 mt-1">Get in touch with our team</p>
        <div className="divider-gold mt-3" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form */}
        <div className="lg:col-span-3 card p-6 border-t-4 border-t-secondary-400">
          <h2 className="font-display text-lg font-semibold text-primary-700 mb-4">Send us a message</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-warm-700 mb-1">Full Name *</label>
                <input
                  {...register('fullName', { required: 'Required' })}
                  className="input"
                />
                {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-warm-700 mb-1">Phone Number *</label>
                <input
                  {...register('phone', { required: 'Required' })}
                  type="tel"
                  className="input"
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Email Address *</label>
              <input
                {...register('email', { required: 'Required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } })}
                type="email"
                className="input"
              />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-warm-700 mb-1">Message *</label>
              <textarea
                {...register('message', { required: 'Required' })}
                rows={5}
                className="input resize-none"
              />
              {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full disabled:bg-warm-400"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

        {/* Contact info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-lg font-semibold text-primary-700 mb-4">Contact Information</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-0.5 text-secondary-500 shrink-0" size={20} />
                <div>
                  <p className="font-medium text-warm-800">Office Address</p>
                  <p className="text-sm text-warm-500">Placeholder Address, Nairobi, Kenya</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FiPhone className="mt-0.5 text-secondary-500 shrink-0" size={20} />
                <div>
                  <p className="font-medium text-warm-800">Phone</p>
                  <a href="tel:+254700000000" className="text-sm text-warm-500 hover:text-primary-600">+254 700 000 000</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FiMail className="mt-0.5 text-secondary-500 shrink-0" size={20} />
                <div>
                  <p className="font-medium text-warm-800">Email</p>
                  <a href="mailto:info@mahirrealtors.co.ke" className="text-sm text-warm-500 hover:text-primary-600">info@mahirrealtors.co.ke</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FiClock className="mt-0.5 text-secondary-500 shrink-0" size={20} />
                <div>
                  <p className="font-medium text-warm-800">Working Hours</p>
                  <p className="text-sm text-warm-500">Mon – Fri: 8:00 AM – 6:00 PM</p>
                  <p className="text-sm text-warm-500">Sat: 9:00 AM – 2:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          <a
            href={generateWhatsAppLink(COMPANY_WHATSAPP, 'Hi Mahir Realtors!')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-colors"
          >
            <FaWhatsapp size={20} /> Chat on WhatsApp
          </a>

          {/* Map placeholder */}
          <div className="aspect-[4/3] bg-warm-100 rounded-2xl flex items-center justify-center text-warm-400 text-sm">
            Google Maps Embed (Placeholder)
          </div>
        </div>
      </div>
    </div>
  );
}
