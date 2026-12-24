'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { useAgents } from '@/hooks/useAgents';
import { agentsApi } from '@/lib/api';
import { getInitials } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function AdminAgentsPage() {
  const { data: agents, isLoading, refetch } = useAgents();

  async function handleDelete(id: number, name: string) {
    if (!confirm(`Delete agent "${name}"?`)) return;
    try { await agentsApi.delete(id); toast.success('Agent deleted'); refetch(); } catch { toast.error('Failed'); }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-primary-800">Agents</h1>
        <Link href="/admin/agents/new" className="flex items-center gap-1.5 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors"><FiPlus size={16} /> Add Agent</Link>
      </div>
      <div className="bg-white rounded-2xl border border-warm-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-warm-50 border-b border-warm-200"><tr>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Agent</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Email</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Phone</th>
            <th className="text-left px-4 py-3 font-medium text-warm-500">Status</th>
            <th className="text-right px-4 py-3 font-medium text-warm-500">Actions</th>
          </tr></thead>
          <tbody className="divide-y divide-warm-200">
            {isLoading ? <tr><td colSpan={5} className="text-center py-8 text-warm-500">Loading...</td></tr> :
            agents?.map((a) => (
              <tr key={a.id} className="hover:bg-warm-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full overflow-hidden bg-primary-100 shrink-0 relative">
                      {a.photoUrl ? <Image src={a.photoUrl} alt="" fill className="object-cover" sizes="36px" /> : <div className="w-full h-full flex items-center justify-center text-primary-600 font-semibold text-xs">{getInitials(a.firstName, a.lastName)}</div>}
                    </div>
                    <div><p className="font-medium text-primary-800">{a.firstName} {a.lastName}</p>{a.title && <p className="text-xs text-warm-500">{a.title}</p>}</div>
                  </div>
                </td>
                <td className="px-4 py-3 text-warm-600">{a.email}</td>
                <td className="px-4 py-3 text-warm-600">{a.phone}</td>
                <td className="px-4 py-3"><span className={`px-2 py-0.5 text-xs rounded-full ${a.isActive ? 'bg-green-100 text-green-700' : 'bg-warm-100 text-warm-600'}`}>{a.isActive ? 'Active' : 'Inactive'}</span></td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/agents/${a.id}/edit`} className="p-1.5 inline-block text-warm-500 hover:text-primary-600"><FiEdit2 size={16} /></Link>
                  <button onClick={() => handleDelete(a.id, `${a.firstName} ${a.lastName}`)} className="p-1.5 text-warm-500 hover:text-red-600"><FiTrash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
