'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { agentsApi } from '@/lib/api';
import type { AgentCreateInput } from '@/lib/types';

export default function AdminNewAgentPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<AgentCreateInput>();
  const c = 'w-full px-3 py-2.5 border border-warm-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 outline-none';

  async function onSubmit(data: AgentCreateInput) {
    try { await agentsApi.create(data); toast.success('Agent created!'); router.push('/admin/agents'); } catch { toast.error('Failed'); }
  }

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-primary-800 mb-6">Add New Agent</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-6">
        <div className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-warm-700 mb-1">First Name *</label><input {...register('firstName', { required: 'Required' })} className={c} />{errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName.message}</p>}</div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Last Name *</label><input {...register('lastName', { required: 'Required' })} className={c} />{errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName.message}</p>}</div>
          </div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Email *</label><input {...register('email', { required: 'Required' })} type="email" className={c} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Phone *</label><input {...register('phone', { required: 'Required' })} className={c} /></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">WhatsApp *</label><input {...register('whatsAppNumber', { required: 'Required' })} className={c} /></div>
          </div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Title</label><input {...register('title')} className={c} placeholder="e.g. Senior Agent" /></div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Bio</label><textarea {...register('bio')} rows={3} className={`${c} resize-none`} /></div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Areas Served (comma separated)</label><input {...register('areasServed')} className={c} placeholder="Kilimani, Westlands, Karen" /></div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Specialities</label><input {...register('specialities')} className={c} placeholder="Luxury homes, Investment properties" /></div>
        </div>
        <div className="flex gap-3">
          <button type="submit" disabled={isSubmitting} className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 disabled:bg-warm-400 text-white font-semibold rounded-lg transition-colors">{isSubmitting ? 'Creating...' : 'Create Agent'}</button>
          <button type="button" onClick={() => router.back()} className="px-6 py-2.5 border border-warm-300 text-warm-700 font-medium rounded-lg hover:bg-warm-50 transition-colors">Cancel</button>
        </div>
      </form>
    </div>
  );
}
