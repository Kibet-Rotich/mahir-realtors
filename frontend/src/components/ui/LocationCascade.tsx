'use client';

import { useLocationsByType, useLocationChildren } from '@/hooks/useLocations';

interface Props {
  regionId?: number;
  countyId?: number;
  townId?: number;
  neighbourhoodId?: number;
  onRegionChange: (id: number | undefined) => void;
  onCountyChange: (id: number | undefined) => void;
  onTownChange: (id: number | undefined) => void;
  onNeighbourhoodChange: (id: number | undefined) => void;
  className?: string;
}

export default function LocationCascade({
  regionId, countyId, townId, neighbourhoodId,
  onRegionChange, onCountyChange, onTownChange, onNeighbourhoodChange,
  className = '',
}: Props) {
  const { data: regions } = useLocationsByType('Region');
  const { data: counties } = useLocationChildren(regionId);
  const { data: towns } = useLocationChildren(countyId);
  const { data: neighbourhoods } = useLocationChildren(townId);

  const selectClasses = 'w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none';

  return (
    <div className={`space-y-2 ${className}`}>
      <select
        value={regionId ?? ''}
        onChange={(e) => {
          const val = e.target.value ? Number(e.target.value) : undefined;
          onRegionChange(val);
          onCountyChange(undefined);
          onTownChange(undefined);
          onNeighbourhoodChange(undefined);
        }}
        className={selectClasses}
      >
        <option value="">Select Region</option>
        {regions?.map((r) => (
          <option key={r.id} value={r.id}>{r.name}</option>
        ))}
      </select>

      <select
        value={countyId ?? ''}
        onChange={(e) => {
          const val = e.target.value ? Number(e.target.value) : undefined;
          onCountyChange(val);
          onTownChange(undefined);
          onNeighbourhoodChange(undefined);
        }}
        className={selectClasses}
        disabled={!regionId}
      >
        <option value="">Select County</option>
        {counties?.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <select
        value={townId ?? ''}
        onChange={(e) => {
          const val = e.target.value ? Number(e.target.value) : undefined;
          onTownChange(val);
          onNeighbourhoodChange(undefined);
        }}
        className={selectClasses}
        disabled={!countyId}
      >
        <option value="">Select Town / Area</option>
        {towns?.map((t) => (
          <option key={t.id} value={t.id}>{t.name}</option>
        ))}
      </select>

      <select
        value={neighbourhoodId ?? ''}
        onChange={(e) => {
          const val = e.target.value ? Number(e.target.value) : undefined;
          onNeighbourhoodChange(val);
        }}
        className={selectClasses}
        disabled={!townId}
      >
        <option value="">Select Neighbourhood</option>
        {neighbourhoods?.map((n) => (
          <option key={n.id} value={n.id}>{n.name}</option>
        ))}
      </select>
    </div>
  );
}
