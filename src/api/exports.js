import api from './client';
import { saveBlob } from '@/utils/format';

async function download(url, params, fallbackName) {
  const response = await api.get(url, {
    params,
    responseType: 'blob',
  });

  const header = response.headers['content-disposition'] || '';

  const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(header);

  const type = response.headers['content-type'] || '';

  const ext = type.includes('csv')
    ? 'csv'
    : type.includes('pdf')
      ? 'pdf'
      : 'xlsx';

  saveBlob(
    response.data,
    match
      ? decodeURIComponent(match[1])
      : `${fallbackName}.${ext}`
  );
}

export const exportsApi = {
  trainers: (params) =>
    download('/trainers/export/', params, 'trainers'),

  reports: (params) =>
    download('/reports/export/', params, 'reports'),
};