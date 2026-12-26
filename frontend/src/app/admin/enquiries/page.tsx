'use client';

import { useState, useEffect } from 'react';
import { enquiriesApi } from '@/lib/api';
import Modal from '@/components/ui/Modal';
import Pagination from '@/components/ui/Pagination';
import { timeAgo } from '@/lib/utils';
import toast from 'react-hot-toast';
import type { Enquiry, PaginatedResponse } from '@/lib/types';

export default function AdminEnquiriesPage() {
  const [data, setData] = useState<PaginatedResponse<Enquiry> | null>(null);
  const [page, setPage] = useState(1);
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState<Enquiry | null>(null);

  useEffect(() => {
    enquiriesApi.getAll({ type: typeFilter || undefined, status: statusFilter || undefined, page, pageSize: 20 }).then(setData).catch(() => {});
  }, [page, typeFilter, statusFilter]);

  async function updateStatus(id: number, status: string) {
    try {
      await enquiriesApi.updateStatus(id, status);
      toast.success('Status updated');
      setData((prev) => prev ? { ...prev, items: prev.items.map((e) => e.id === id ? { ...e, status: status as Enquiry['status'] } : e) } : prev);
      if (selected?.id === id) setSelected({ ...selected, status: status as Enquiry['status'] });
    } catch { toast.error('Failed'); }
  }

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-primary-800 mb-6">Enquiries</h1>
      <div className="flex gap-3 mb-4">
        <select value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }} className="px-3 py-2 border border-warm-200 rounded-lg text-sm outline-none">
          <option value="">All Types</option>
          <option value="General">General</option>
          <option value="PropertyEnquiry">Property Enquiry</option>
          <option value="ViewingRequest">Viewing Request</option>
          <option value="CallbackRequest">Callback</option>
        </select>
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} className="px-3 py-2 border border-warm-200 rounded-lg text-sm outline-none">
          <option value="">All Status</option>
          <option value="New">New</option>
          <option value="Read">Read</option>
          <option value="Responded">Responded</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-warm-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-warm-50 border-b border-warm-200"><tr>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Date</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Name</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Type</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Status</th>
            <th className="text-right px-4 py-3 font-medium text-warm-500">Action</th>
          </tr></thead>
          <tbody className="divide-y divide-warm-200">
            {data?.items.map((e) => (
              <tr key={e.id} className="hover:bg-warm-50 cursor-pointer" onClick={() => setSelected(e)}>
                <td className="px-4 py-3 text-warm-500">{timeAgo(e.createdAt)}</td>
                <td className="px-4 py-3 font-medium text-primary-800">{e.fullName}</td>
                <td className="px-4 py-3 text-warm-600">{e.enquiryType}</td>
                <td className="px-4 py-3"><span className={`px-2 py-0.5 text-xs rounded-full ${e.status === 'New' ? 'bg-blue-100 text-blue-700' : e.status === 'Responded' ? 'bg-green-100 text-green-700' : 'bg-warm-100 text-warm-600'}`}>{e.status}</span></td>
                <td className="px-4 py-3 text-right">
                  <select onClick={(ev) => ev.stopPropagation()} value={e.status} onChange={(ev) => updateStatus(e.id, ev.target.value)} className="px-2 py-1 border rounded text-xs">
                    <option value="New">New</option><option value="Read">Read</option><option value="Responded">Responded</option><option value="Closed">Closed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data && <Pagination page={page} totalPages={data.totalPages} totalCount={data.totalCount} onPageChange={setPage} />}

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Enquiry Details">
        {selected && (
          <div className="space-y-3 text-sm">
            <div><span className="text-warm-500">Name:</span> <span className="font-medium">{selected.fullName}</span></div>
            <div><span className="text-warm-500">Email:</span> {selected.email}</div>
            <div><span className="text-warm-500">Phone:</span> {selected.phone}</div>
            <div><span className="text-warm-500">Type:</span> {selected.enquiryType}</div>
            {selected.propertyTitle && <div><span className="text-warm-500">Property:</span> {selected.propertyTitle}</div>}
            {selected.preferredDate && <div><span className="text-warm-500">Preferred Date:</span> {selected.preferredDate} {selected.preferredTime}</div>}
            <div><span className="text-warm-500">Message:</span><p className="mt-1 text-warm-700 whitespace-pre-line">{selected.message}</p></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
