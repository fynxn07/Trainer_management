import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/api/dashboard';

export const useDashboard = (month) =>
  useQuery({ queryKey: ['dashboard', month], queryFn: () => dashboardApi.get(month) });
