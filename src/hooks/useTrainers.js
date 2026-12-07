import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { sessionsApi, trainersApi } from '@/api/trainers';

export const useTrainers = (trainerType) =>
  useQuery({
    queryKey: ['trainers', trainerType],
    queryFn: () => trainersApi.list({
      trainer_type: trainerType,
    }),
  });

export const useSessions = (trainerId) =>
  useQuery({
    queryKey: ['sessions', trainerId],
    queryFn: () => sessionsApi.list({ trainer: trainerId }),
    enabled: !!trainerId,
  });

function useCrud(api, key) {
  const qc = useQueryClient();

  const done = () => {
    qc.invalidateQueries({ queryKey: [key] });
    qc.invalidateQueries({ queryKey: ['dashboard'] });
  };

  return {
    save: useMutation({
      mutationFn: ({ id, ...payload }) =>
        id ? api.update(id, payload) : api.create(payload),
      onSuccess: done,
    }),

    remove: useMutation({
      mutationFn: api.remove,
      onSuccess: done,
    }),
  };
}

export const useTrainerMutations = () =>
  useCrud(trainersApi, 'trainers');

export const useSessionMutations = () =>
  useCrud(sessionsApi, 'sessions');