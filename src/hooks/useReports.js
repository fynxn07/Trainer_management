import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { reportsApi } from '@/api/reports';

export const useReports = (params) =>
  useQuery({ queryKey: ['reports', params], queryFn: () => reportsApi.list(params) });

export const useReport = (id) =>
  useQuery({ queryKey: ['report', id], queryFn: () => reportsApi.get(id), enabled: !!id });

export function useReportMutations() {
  const qc = useQueryClient();
  const done = () => {
    qc.invalidateQueries({ queryKey: ['reports'] });
    qc.invalidateQueries({ queryKey: ['dashboard'] });
  };
  return {
    save: useMutation({
      mutationFn: ({ id, ...payload }) => (id ? reportsApi.update(id, payload) : reportsApi.create(payload)),
      onSuccess: done,
    }),
    remove: useMutation({ mutationFn: reportsApi.remove, onSuccess: done }),
  };
}
