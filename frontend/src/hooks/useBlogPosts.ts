import { useQuery } from '@tanstack/react-query';
import { blogApi } from '@/lib/api';

export function useBlogPosts(params?: { category?: string; page?: number; pageSize?: number }) {
  return useQuery({
    queryKey: ['blog', params],
    queryFn: () => blogApi.getAll(params),
  });
}

export function useBlogPost(slug: string) {
  return useQuery({
    queryKey: ['blog', slug],
    queryFn: () => blogApi.getBySlug(slug),
    enabled: !!slug,
  });
}
