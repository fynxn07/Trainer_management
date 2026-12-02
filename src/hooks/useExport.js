import { useState } from 'react';
import toast from 'react-hot-toast';

// const { run, loading } = useExport(() => exportsApi.reports({ month }));
export function useExport(fn) {
  const [loading, setLoading] = useState(false);
  const run = async () => {
    setLoading(true);
    try { await fn(); } catch { toast.error('Export failed. Please try again.'); } finally { setLoading(false); }
  };
  return { run, loading };
}
