'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiHome, FiMessageSquare, FiInbox, FiUsers, FiPlus, FiFileText } from 'react-icons/fi';
import { dashboardApi, enquiriesApi, submissionsApi } from '@/lib/api';
import type { DashboardStats, Enquiry, PropertySubmission } from '@/lib/types';
import { timeAgo } from '@/lib/utils';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentEnquiries, setRecentEnquiries] = useState<Enquiry[]>([]);
  const [recentSubmissions, setRecentSubmissions] = useState<PropertySubmission[]>([]);

  useEffect(() => {
    dashboardApi.getStats().then(setStats).catch(() => {});
    enquiriesApi.getAll({ page: 1, pageSize: 5 }).then((d) => setRecentEnquiries(d.items)).catch(() => {});
    submissionsApi.getAll({ page: 1, pageSize: 5 }).then((d) => setRecentSubmissions(d.items)).catch(() => {});
  }, []);

  const statCards = [
    { label: 'Total Properties', value: stats?.totalProperties ?? 0, icon: <FiHome size={22} />, color: 'bg-primary-50 text-primary-600', borderColor: 'border-t-primary-600' },
    { label: 'Active Listings', value: stats?.activeListings ?? 0, icon: <FiHome size={22} />, color: 'bg-sage-50 text-sage-600', borderColor: 'border-t-sage-500' },
    { label: 'New Enquiries', value: stats?.newEnquiries ?? 0, icon: <FiMessageSquare size={22} />, color: 'bg-secondary-50 text-secondary-600', borderColor: 'border-t-secondary-500' },
    { label: 'Pending Submissions', value: stats?.pendingSubmissions ?? 0, icon: <FiInbox size={22} />, color: 'bg-orange-50 text-orange-600', borderColor: 'border-t-orange-500' },
    { label: 'Total Agents', value: stats?.totalAgents ?? 0, icon: <FiUsers size={22} />, color: 'bg-primary-50 text-primary-600', borderColor: 'border-t-primary-500' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-primary-800">Dashboard</h1>
        <div className="flex gap-2">
          <Link href="/admin/properties/new" className="btn-primary flex items-center gap-1.5 text-sm">
            <FiPlus size={16} /> Add Property
          </Link>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {statCards.map((s) => (
          <div key={s.label} className={`card p-4 border-t-4 ${s.borderColor}`}>
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 ${s.color}`}>
              {s.icon}
            </div>
            <p className="text-2xl font-bold text-primary-800 font-display">{s.value}</p>
            <p className="text-xs text-warm-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent enquiries */}
        <div className="card">
          <div className="px-5 py-3 border-b border-warm-200 flex items-center justify-between">
            <h2 className="font-semibold text-primary-700">Recent Enquiries</h2>
            <Link href="/admin/enquiries" className="text-sm text-secondary-600 hover:text-secondary-700">View All</Link>
          </div>
          <div className="divide-y divide-warm-200">
            {recentEnquiries.length === 0 ? (
              <p className="p-5 text-sm text-warm-500 text-center">No enquiries yet</p>
            ) : (
              recentEnquiries.map((e) => (
                <div key={e.id} className="px-5 py-3 flex items-center justify-between hover:bg-warm-50">
                  <div>
                    <p className="text-sm font-medium text-warm-800">{e.fullName}</p>
                    <p className="text-xs text-warm-500">{e.enquiryType} &middot; {timeAgo(e.createdAt)}</p>
                  </div>
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    e.status === 'New' ? 'bg-primary-100 text-primary-700' : 'bg-warm-100 text-warm-600'
                  }`}>
                    {e.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent submissions */}
        <div className="card">
          <div className="px-5 py-3 border-b border-warm-200 flex items-center justify-between">
            <h2 className="font-semibold text-primary-700">Recent Submissions</h2>
            <Link href="/admin/submissions" className="text-sm text-secondary-600 hover:text-secondary-700">View All</Link>
          </div>
          <div className="divide-y divide-warm-200">
            {recentSubmissions.length === 0 ? (
              <p className="p-5 text-sm text-warm-500 text-center">No submissions yet</p>
            ) : (
              recentSubmissions.map((s) => (
                <div key={s.id} className="px-5 py-3 flex items-center justify-between hover:bg-warm-50">
                  <div>
                    <p className="text-sm font-medium text-warm-800">{s.propertyTitle}</p>
                    <p className="text-xs text-warm-500">By {s.ownerName} &middot; {timeAgo(s.createdAt)}</p>
                  </div>
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    s.status === 'Submitted' ? 'bg-secondary-100 text-secondary-700' :
                    s.status === 'Approved' ? 'bg-sage-100 text-sage-700' :
                    'bg-warm-100 text-warm-600'
                  }`}>
                    {s.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-8">
        <h2 className="font-semibold text-primary-700 mb-3">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/properties/new" className="flex items-center gap-2 px-4 py-2 card text-sm hover:shadow-card-hover transition-shadow">
            <FiPlus size={16} className="text-secondary-500" /> Add Property
          </Link>
          <Link href="/admin/agents/new" className="flex items-center gap-2 px-4 py-2 card text-sm hover:shadow-card-hover transition-shadow">
            <FiUsers size={16} className="text-secondary-500" /> Add Agent
          </Link>
          <Link href="/admin/blog/new" className="flex items-center gap-2 px-4 py-2 card text-sm hover:shadow-card-hover transition-shadow">
            <FiFileText size={16} className="text-secondary-500" /> Write Blog Post
          </Link>
        </div>
      </div>
    </div>
  );
}
