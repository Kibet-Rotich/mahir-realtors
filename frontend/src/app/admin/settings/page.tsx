'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { settingsApi } from '@/lib/api';
import type { SiteSettings } from '@/lib/types';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<SiteSettings>();
  const c = 'w-full px-3 py-2.5 border border-warm-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 outline-none';

  useEffect(() => {
    settingsApi.get().then((data) => { reset(data); setLoading(false); }).catch(() => setLoading(false));
  }, [reset]);

  async function onSubmit(data: SiteSettings) {
    try { await settingsApi.update(data); toast.success('Settings saved!'); } catch { toast.error('Failed to save'); }
  }

  if (loading) return <div className="text-center py-16 text-warm-500">Loading settings...</div>;

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-primary-800 mb-6">Site Settings</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl space-y-6">
        <section className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <h2 className="text-lg font-display font-semibold text-primary-800">Company Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Company Name</label><input {...register('companyName')} className={c} /></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Mission Statement</label><input {...register('missionStatement')} className={c} /></div>
          </div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">About (short)</label><textarea {...register('aboutText')} rows={3} className={`${c} resize-none`} /></div>
        </section>

        <section className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <h2 className="text-lg font-display font-semibold text-primary-800">Contact Details</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Phone</label><input {...register('companyPhone')} className={c} /></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">WhatsApp Number</label><input {...register('whatsAppNumber')} className={c} /></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Email</label><input {...register('companyEmail')} type="email" className={c} /></div>
          </div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Office Address</label><textarea {...register('companyAddress')} rows={2} className={`${c} resize-none`} /></div>
        </section>

        <section className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <h2 className="text-lg font-display font-semibold text-primary-800">Social Media</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Facebook URL</label><input {...register('facebookUrl')} className={c} /></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Instagram URL</label><input {...register('instagramUrl')} className={c} /></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Twitter / X URL</label><input {...register('twitterUrl')} className={c} /></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">TikTok URL</label><input {...register('tikTokUrl')} className={c} /></div>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <h2 className="text-lg font-display font-semibold text-primary-800">Branding</h2>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Logo URL</label><input {...register('logoUrl')} className={c} /></div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Favicon URL</label><input {...register('faviconUrl')} className={c} /></div>
        </section>

        <button type="submit" disabled={isSubmitting} className="px-8 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-warm-400 text-white font-semibold rounded-lg transition-colors">
          {isSubmitting ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}
