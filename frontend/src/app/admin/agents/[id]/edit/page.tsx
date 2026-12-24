'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { agentsApi } from '@/lib/api';
import type { AgentCreateInput } from '@/lib/types';

export default function AdminEditAgentPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<AgentCreateInput>();
  const c = 'w-full px-3 py-2.5 border border-warm-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 outline-none';

  useEffect(() => {
    agentsApi.getById(Number(id)).then((agent) => {
      reset({ firstName: agent.firstName, lastName: agent.lastName, email: agent.email, phone: agent.phone, whatsAppNumber: agent.whatsAppNumber, bio: agent.bio, title: agent.title, areasServed: agent.areasServed, specialities: agent.specialities });
      setLoading(false);
    }).catch(() => { toast.error('Failed to load'); setLoading(false); });
  }, [id, reset]);

  async function onSubmit(data: AgentCreateInput) {
    try { await agentsApi.update(Number(id), data); toast.success('Agent updated!'); router.push('/admin/agents'); } catch { toast.error('Failed'); }
  }

  if (loading) return <div className="text-center py-16 text-warm-500">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-primary-800 mb-6">Edit Agent</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-6">
        <div className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-warm-700 mb-1">First Name *</label><input {...register('firstName', { required: 'Required' })} className={c} /></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Last Name *</label><input {...register('lastName', { required: 'Required' })} className={c} /></div>
          </div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Email *</label><input {...register('email', { required: 'Required' })} type="email" className={c} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Phone *</label><input {...register('phone', { required: 'Required' })} className={c} /></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">WhatsApp *</label><input {...register('whatsAppNumber', { required: 'Required' })} className={c} /></div>
          </div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Title</label><input {...register('title')} className={c} /></div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Bio</label><textarea {...register('bio')} rows={3} className={`${c} resize-none`} /></div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Areas Served</label><input {...register('areasServed')} className={c} /></div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Specialities</label><input {...register('specialities')} className={c} /></div>
        </div>
        <div className="flex gap-3">
          <button type="submit" disabled={isSubmitting} className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 disabled:bg-warm-400 text-white font-semibold rounded-lg transition-colors">{isSubmitting ? 'Saving...' : 'Save Changes'}</button>
          <button type="button" onClick={() => router.back()} className="px-6 py-2.5 border border-warm-300 text-warm-700 font-medium rounded-lg hover:bg-warm-50 transition-colors">Cancel</button>
        </div>
      </form>
    </div>
  );
}
