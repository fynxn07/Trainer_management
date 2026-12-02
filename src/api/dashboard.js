import api from './client';

function normalize(d) {
  const s = d?.stats ?? d?.summary ?? d ?? {};

  const pick = (...keys) =>
    keys.map((k) => s[k]).find((v) => v !== undefined);

  return {
    stats: {
      trainers: pick('total_trainers', 'trainers'),
      batches: pick('ongoing_batches', 'total_batches', 'batches'),
      students: pick('total_students', 'students'),
      feePending: pick('fee_pending', 'total_fee_pending', 'fee_pending'),
    },
    rows: (
      Array.isArray(d)
        ? d
        : d?.reports ?? d?.batches ?? d?.results ?? d?.rows
    ) ?? [],
  };
}

export const dashboardApi = {
  get: (month) =>
    api.get('/dashboard/', { params: { month } })
      .then((response) => normalize(response.data)),
};