'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { blogApi } from '@/lib/api';
import { BLOG_CATEGORIES } from '@/lib/constants';
import type { BlogPostCreateInput } from '@/lib/types';

export default function AdminNewBlogPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<BlogPostCreateInput>();
  const c = 'w-full px-3 py-2.5 border border-warm-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 outline-none';

  async function onSubmit(data: BlogPostCreateInput) {
    try { await blogApi.create(data); toast.success('Post created!'); router.push('/admin/blog'); } catch { toast.error('Failed'); }
  }

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-primary-800 mb-6">New Blog Post</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl space-y-6">
        <div className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Title *</label><input {...register('title', { required: 'Required' })} className={c} />{errors.title && <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>}</div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Content *</label><textarea {...register('content', { required: 'Required' })} rows={12} className={`${c} resize-none`} />{errors.content && <p className="text-xs text-red-500 mt-1">{errors.content.message}</p>}</div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Excerpt</label><textarea {...register('excerpt')} rows={2} className={`${c} resize-none`} placeholder="Short summary (auto-generated from content if left blank)" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Category *</label>
              <select {...register('category', { required: 'Required' })} className={c}>
                <option value="">Select</option>{BLOG_CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Tags (comma separated)</label><input {...register('tags')} className={c} placeholder="investment, nairobi, tips" /></div>
          </div>
          <label className="flex items-center gap-2 text-sm"><input {...register('isPublished')} type="checkbox" className="w-4 h-4 rounded border-warm-300 text-primary-600" /> Publish immediately</label>
        </div>
        <div className="flex gap-3">
          <button type="submit" disabled={isSubmitting} className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 disabled:bg-warm-400 text-white font-semibold rounded-lg transition-colors">{isSubmitting ? 'Creating...' : 'Create Post'}</button>
          <button type="button" onClick={() => router.back()} className="px-6 py-2.5 border border-warm-300 text-warm-700 font-medium rounded-lg hover:bg-warm-50 transition-colors">Cancel</button>
        </div>
      </form>
    </div>
  );
}
