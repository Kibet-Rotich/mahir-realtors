'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiChevronDown, FiChevronRight, FiMapPin } from 'react-icons/fi';
import { useLocationTree } from '@/hooks/useLocations';
import Breadcrumb from '@/components/ui/Breadcrumb';
import type { LocationTree } from '@/lib/types';

function LocationNode({ location, depth = 0 }: { location: LocationTree; depth?: number }) {
  const [expanded, setExpanded] = useState(depth === 0);
  const hasChildren = location.children && location.children.length > 0;

  return (
    <div className={depth === 0 ? 'mb-4' : ''}>
      <div
        className={`flex items-center gap-2 py-2 px-3 rounded-xl hover:bg-primary-50 transition-colors ${
          depth === 0 ? 'bg-warm-100' : ''
        }`}
      >
        {hasChildren ? (
          <button onClick={() => setExpanded(!expanded)} className="p-0.5 text-warm-400 hover:text-warm-600">
            {expanded ? <FiChevronDown size={16} /> : <FiChevronRight size={16} />}
          </button>
        ) : (
          <span className="w-5" />
        )}
        <FiMapPin size={14} className={depth === 0 ? 'text-secondary-500' : 'text-warm-400'} />
        <Link
          href={`/locations/${location.slug}`}
          className={`font-medium hover:text-primary-600 transition-colors ${
            depth === 0 ? 'text-primary-700' : 'text-warm-700 text-sm'
          }`}
        >
          {location.name}
        </Link>
        {location.propertyCount != null && (
          <span className="text-xs text-warm-400 ml-auto">{location.propertyCount} properties</span>
        )}
      </div>
      {hasChildren && expanded && (
        <div className="ml-6 border-l border-warm-200 pl-2">
          {location.children.map((child) => (
            <LocationNode key={child.id} location={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function LocationsPage() {
  const { data: tree, isLoading } = useLocationTree();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Locations' }]} />
      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-800">Explore Locations</h1>
        <p className="text-warm-500 mt-1">Browse properties across all of Kenya&apos;s regions and counties</p>
        <div className="divider-gold mt-3" />
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-10 bg-warm-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
          {tree?.map((region) => (
            <LocationNode key={region.id} location={region} />
          ))}
        </div>
      )}
    </div>
  );
}
