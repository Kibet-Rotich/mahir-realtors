'use client';

import { useState, useEffect } from 'react';
import { submissionsApi } from '@/lib/api';
import Modal from '@/components/ui/Modal';
import Pagination from '@/components/ui/Pagination';
import { timeAgo, formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';
import type { PropertySubmission, PaginatedResponse } from '@/lib/types';

export default function AdminSubmissionsPage() {
  const [data, setData] = useState<PaginatedResponse<PropertySubmission> | null>(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState<PropertySubmission | null>(null);

  function load() {
    submissionsApi.getAll({ status: statusFilter || undefined, page, pageSize: 20 }).then(setData).catch(() => {});
  }
  useEffect(load, [page, statusFilter]);

  async function handleApprove(id: number) {
    if (!confirm('Approve and create a draft listing from this submission?')) return;
    try { await submissionsApi.approve(id); toast.success('Approved — draft property created'); load(); setSelected(null); } catch { toast.error('Failed'); }
  }

  async function handleReject(id: number) {
    try { await submissionsApi.updateStatus(id, 'Rejected'); toast.success('Rejected'); load(); setSelected(null); } catch { toast.error('Failed'); }
  }

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-primary-800 mb-6">Property Submissions</h1>
      <div className="mb-4">
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} className="px-3 py-2 border border-warm-200 rounded-lg text-sm outline-none">
          <option value="">All Status</option><option value="Submitted">Submitted</option><option value="UnderReview">Under Review</option><option value="Approved">Approved</option><option value="Rejected">Rejected</option>
        </select>
      </div>
      <div className="bg-white rounded-2xl border border-warm-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-warm-50 border-b border-warm-200"><tr>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Date</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Owner</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Property</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Type</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Status</th>
            <th className="text-right px-4 py-3 font-medium text-warm-500">Actions</th>
          </tr></thead>
          <tbody className="divide-y divide-warm-200">
            {data?.items.map((s) => (
              <tr key={s.id} className="hover:bg-warm-50 cursor-pointer" onClick={() => setSelected(s)}>
                <td className="px-4 py-3 text-warm-500">{timeAgo(s.createdAt)}</td>
                <td className="px-4 py-3 font-medium text-primary-800">{s.ownerName}</td>
                <td className="px-4 py-3 text-warm-700">{s.propertyTitle}</td>
                <td className="px-4 py-3 text-warm-600">{s.propertyType}</td>
                <td className="px-4 py-3"><span className={`px-2 py-0.5 text-xs rounded-full ${s.status === 'Submitted' ? 'bg-orange-100 text-orange-700' : s.status === 'Approved' ? 'bg-green-100 text-green-700' : s.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-warm-100 text-warm-600'}`}>{s.status}</span></td>
                <td className="px-4 py-3 text-right">
                  {s.status === 'Submitted' && (
                    <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                      <button onClick={() => handleApprove(s.id)} className="px-2 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700">Approve</button>
                      <button onClick={() => handleReject(s.id)} className="px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700">Reject</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data && <Pagination page={page} totalPages={data.totalPages} totalCount={data.totalCount} onPageChange={setPage} />}

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Submission Details">
        {selected && (
          <div className="space-y-3 text-sm">
            <div><span className="text-warm-500">Owner:</span> {selected.ownerName} ({selected.ownerEmail}, {selected.ownerPhone})</div>
            <div><span className="text-warm-500">Property:</span> {selected.propertyTitle}</div>
            <div><span className="text-warm-500">Type:</span> {selected.propertyType} — {selected.listingType}</div>
            {selected.price && <div><span className="text-warm-500">Price:</span> {formatPrice(selected.price)}</div>}
            {selected.bedrooms && <div><span className="text-warm-500">Bedrooms:</span> {selected.bedrooms}</div>}
            <div><span className="text-warm-500">Location:</span> {selected.locationDescription}</div>
            <div><span className="text-warm-500">Description:</span><p className="mt-1 text-warm-700 whitespace-pre-line">{selected.propertyDescription}</p></div>
            {selected.status === 'Submitted' && (
              <div className="flex gap-2 pt-3 border-t">
                <button onClick={() => handleApprove(selected.id)} className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700">Approve & Create Listing</button>
                <button onClick={() => handleReject(selected.id)} className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700">Reject</button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
