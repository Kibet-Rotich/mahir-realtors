'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { useBlogPosts } from '@/hooks/useBlogPosts';
import { blogApi } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import Pagination from '@/components/ui/Pagination';
import toast from 'react-hot-toast';

export default function AdminBlogPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading, refetch } = useBlogPosts({ page, pageSize: 20 });

  async function handleDelete(id: number, title: string) {
    if (!confirm(`Delete "${title}"?`)) return;
    try { await blogApi.delete(id); toast.success('Deleted'); refetch(); } catch { toast.error('Failed'); }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-primary-800">Blog Posts</h1>
        <Link href="/admin/blog/new" className="flex items-center gap-1.5 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors"><FiPlus size={16} /> New Post</Link>
      </div>
      <div className="bg-white rounded-2xl border border-warm-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-warm-50 border-b border-warm-200"><tr>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Title</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Category</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Status</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Date</th>
            <th className="text-right px-4 py-3 font-medium text-warm-500">Actions</th>
          </tr></thead>
          <tbody className="divide-y divide-warm-200">
            {isLoading ? <tr><td colSpan={5} className="text-center py-8 text-warm-500">Loading...</td></tr> :
            data?.items.map((p) => (
              <tr key={p.id} className="hover:bg-warm-50">
                <td className="px-4 py-3 font-medium text-primary-800">{p.title}</td>
                <td className="px-4 py-3 text-warm-600">{p.category}</td>
                <td className="px-4 py-3"><span className={`px-2 py-0.5 text-xs rounded-full ${p.isPublished ? 'bg-green-100 text-green-700' : 'bg-warm-100 text-warm-600'}`}>{p.isPublished ? 'Published' : 'Draft'}</span></td>
                <td className="px-4 py-3 text-warm-500">{formatDate(p.createdAt)}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/blog/${p.id}/edit`} className="p-1.5 inline-block text-warm-500 hover:text-primary-600"><FiEdit2 size={16} /></Link>
                  <button onClick={() => handleDelete(p.id, p.title)} className="p-1.5 text-warm-500 hover:text-red-600"><FiTrash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data && <Pagination page={page} totalPages={data.totalPages} totalCount={data.totalCount} onPageChange={setPage} />}
    </div>
  );
}
