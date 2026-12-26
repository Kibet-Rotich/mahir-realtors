'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import { useProperties } from '@/hooks/useProperties';
import Pagination from '@/components/ui/Pagination';
import { formatPrice } from '@/lib/utils';
import { propertiesApi } from '@/lib/api';
import toast from 'react-hot-toast';
import type { PropertyFilters } from '@/lib/types';

export default function AdminPropertiesPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string>('');
  const [page, setPage] = useState(1);

  const filters: PropertyFilters = {
    keyword: search || undefined,
    status: (status || undefined) as PropertyFilters['status'],
    page,
    pageSize: 20,
    sortBy: 'newest',
  };

  const { data, isLoading, refetch } = useProperties(filters);

  async function handleDelete(id: number, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await propertiesApi.delete(id);
      toast.success('Property deleted');
      refetch();
    } catch {
      toast.error('Failed to delete');
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-primary-800">Properties</h1>
        <Link href="/admin/properties/new" className="flex items-center gap-1.5 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors">
          <FiPlus size={16} /> Add Property
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-400" size={16} />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search properties..."
            className="w-full pl-9 pr-3 py-2 border border-warm-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 outline-none"
          />
        </div>
        <select
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          className="px-3 py-2 border border-warm-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 outline-none"
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Draft">Draft</option>
          <option value="Pending">Pending</option>
          <option value="Sold">Sold</option>
          <option value="Rented">Rented</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-warm-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-warm-50 border-b border-warm-200">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-warm-500">Property</th>
                <th className="text-left px-4 py-3 font-medium text-warm-500">Type</th>
                <th className="text-left px-4 py-3 font-medium text-warm-500">Location</th>
                <th className="text-left px-4 py-3 font-medium text-warm-500">Price</th>
                <th className="text-left px-4 py-3 font-medium text-warm-500">Status</th>
                <th className="text-right px-4 py-3 font-medium text-warm-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm-200">
              {isLoading ? (
                <tr><td colSpan={6} className="text-center py-8 text-warm-500">Loading...</td></tr>
              ) : data?.items.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-warm-500">No properties found</td></tr>
              ) : (
                data?.items.map((p) => (
                  <tr key={p.id} className="hover:bg-warm-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-10 rounded overflow-hidden bg-warm-100 shrink-0">
                          <Image src={p.primaryImageUrl || '/images/placeholder-property.svg'} alt="" fill className="object-cover" sizes="48px" />
                        </div>
                        <span className="font-medium text-primary-800 line-clamp-1">{p.title}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-warm-600">{p.propertyType}</td>
                    <td className="px-4 py-3 text-warm-600">{p.locationName}</td>
                    <td className="px-4 py-3 font-medium text-primary-800">{formatPrice(p.price)}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        p.listingType === 'Sale' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {p.listingType}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link href={`/admin/properties/${p.id}/edit`} className="p-1.5 text-warm-500 hover:text-primary-600 rounded-md hover:bg-warm-100">
                          <FiEdit2 size={16} />
                        </Link>
                        <button onClick={() => handleDelete(p.id, p.title)} className="p-1.5 text-warm-500 hover:text-red-600 rounded-md hover:bg-warm-100">
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {data && <Pagination page={page} totalPages={data.totalPages} totalCount={data.totalCount} onPageChange={setPage} />}
    </div>
  );
}
