'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { blogApi } from '@/lib/api';
import { BLOG_CATEGORIES } from '@/lib/constants';
import type { BlogPostCreateInput } from '@/lib/types';

export default function AdminEditBlogPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<BlogPostCreateInput>();
  const c = 'w-full px-3 py-2.5 border border-warm-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 outline-none';

  useEffect(() => {
    // We need to fetch by ID but our API uses slug — in admin context we may need to use the blog list to find the slug for this ID.
    // For now, we assume admin can fetch by slug or the API supports ID lookup.
    blogApi.getAll({ page: 1, pageSize: 100 }).then((data) => {
      const post = data.items.find((p) => p.id === Number(id));
      if (post) {
        reset({ title: post.title, content: post.content, excerpt: post.excerpt, category: post.category, tags: post.tags, isPublished: post.isPublished });
      }
      setLoading(false);
    }).catch(() => { toast.error('Failed to load'); setLoading(false); });
  }, [id, reset]);

  async function onSubmit(data: BlogPostCreateInput) {
    try { await blogApi.update(Number(id), data); toast.success('Post updated!'); router.push('/admin/blog'); } catch { toast.error('Failed'); }
  }

  if (loading) return <div className="text-center py-16 text-warm-500">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-primary-800 mb-6">Edit Blog Post</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl space-y-6">
        <div className="bg-white rounded-2xl border border-warm-200 p-6 space-y-4">
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Title *</label><input {...register('title', { required: 'Required' })} className={c} /></div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Content *</label><textarea {...register('content', { required: 'Required' })} rows={12} className={`${c} resize-none`} /></div>
          <div><label className="block text-sm font-medium text-warm-700 mb-1">Excerpt</label><textarea {...register('excerpt')} rows={2} className={`${c} resize-none`} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Category</label><select {...register('category')} className={c}><option value="">Select</option>{BLOG_CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}</select></div>
            <div><label className="block text-sm font-medium text-warm-700 mb-1">Tags</label><input {...register('tags')} className={c} /></div>
          </div>
          <label className="flex items-center gap-2 text-sm"><input {...register('isPublished')} type="checkbox" className="w-4 h-4 rounded border-warm-300 text-primary-600" /> Published</label>
        </div>
        <div className="flex gap-3">
          <button type="submit" disabled={isSubmitting} className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 disabled:bg-warm-400 text-white font-semibold rounded-lg transition-colors">{isSubmitting ? 'Saving...' : 'Save Changes'}</button>
          <button type="button" onClick={() => router.back()} className="px-6 py-2.5 border border-warm-300 text-warm-700 font-medium rounded-lg hover:bg-warm-50 transition-colors">Cancel</button>
        </div>
      </form>
    </div>
  );
}
