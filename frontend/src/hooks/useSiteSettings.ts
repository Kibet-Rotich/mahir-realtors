import { useQuery } from '@tanstack/react-query';
import { settingsApi } from '@/lib/api';

export function useSiteSettings() {
  return useQuery({
    queryKey: ['siteSettings'],
    queryFn: () => settingsApi.get(),
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}
