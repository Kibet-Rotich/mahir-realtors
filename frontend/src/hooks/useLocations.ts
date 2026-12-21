import { useQuery } from '@tanstack/react-query';
import { locationsApi } from '@/lib/api';

export function useLocations() {
  return useQuery({
    queryKey: ['locations'],
    queryFn: () => locationsApi.getAll(),
  });
}

export function useLocationTree() {
  return useQuery({
    queryKey: ['locations', 'tree'],
    queryFn: () => locationsApi.getTree(),
    staleTime: 1000 * 60 * 30, // 30 min — locations rarely change
  });
}

export function useLocationChildren(parentId: number | undefined) {
  return useQuery({
    queryKey: ['locations', 'children', parentId],
    queryFn: () => locationsApi.getChildren(parentId!),
    enabled: !!parentId,
  });
}

export function useLocationBySlug(slug: string) {
  return useQuery({
    queryKey: ['locations', 'slug', slug],
    queryFn: () => locationsApi.getBySlug(slug),
    enabled: !!slug,
  });
}

export function useLocationsByType(type: string) {
  return useQuery({
    queryKey: ['locations', 'type', type],
    queryFn: () => locationsApi.getByType(type),
  });
}
