import api from './client';
import { unwrap } from '@/utils/format';

/**
 * createResource('/api/trainers') gives:
 *   Collection  /api/trainers/      list (GET), create (POST)
 *   Detail      /api/trainers/:id/  get (GET), update (PATCH), remove (DELETE)
 */
export function createResource(path) {
  return {
    list: (params) => api.get(`${path}/`, { params }).then((r) => unwrap(r.data)),
    create: (payload) => api.post(`${path}/`, payload).then((r) => r.data),
    get: (id) => api.get(`${path}/${id}/`).then((r) => r.data),
    update: (id, payload) => api.patch(`${path}/${id}/`, payload).then((r) => r.data),
    remove: (id) => api.delete(`${path}/${id}/`),
  };
}
