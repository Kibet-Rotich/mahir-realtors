import { useQuery } from '@tanstack/react-query';
import { propertiesApi } from '@/lib/api';
import type { PropertyFilters } from '@/lib/types';

export function useProperties(filters?: PropertyFilters) {
  return useQuery({
    queryKey: ['properties', filters],
    queryFn: () => propertiesApi.getAll(filters),
  });
}

export function useProperty(slug: string) {
  return useQuery({
    queryKey: ['property', slug],
    queryFn: () => propertiesApi.getBySlug(slug),
    enabled: !!slug,
  });
}

export function useFeaturedProperties(count = 8) {
  return useQuery({
    queryKey: ['properties', 'featured', count],
    queryFn: () => propertiesApi.getFeatured(count),
  });
}

export function useRelatedProperties(propertyId: number, count = 4) {
  return useQuery({
    queryKey: ['properties', 'related', propertyId],
    queryFn: () => propertiesApi.getRelated(propertyId, count),
    enabled: !!propertyId,
  });
}

export function useAgentProperties(agentId: number) {
  return useQuery({
    queryKey: ['properties', 'agent', agentId],
    queryFn: () => propertiesApi.getByAgent(agentId),
    enabled: !!agentId,
  });
}

export function usePropertyCountsByCategory() {
  return useQuery({
    queryKey: ['properties', 'counts', 'category'],
    queryFn: () => propertiesApi.getCountsByCategory(),
  });
}

export function usePropertyCountsByLocation() {
  return useQuery({
    queryKey: ['properties', 'counts', 'location'],
    queryFn: () => propertiesApi.getCountsByLocation(),
  });
}
