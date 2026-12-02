import { Loader2 } from 'lucide-react';

export const Spinner = () => (
  <div className="flex justify-center py-12 text-slate-400"><Loader2 className="h-6 w-6 animate-spin" /></div>
);

export const EmptyState = ({ title, hint, action }) => (
  <div className="rounded-xl border border-dashed border-slate-300 bg-white py-12 text-center">
    <p className="font-medium text-slate-800">{title}</p>
    {hint && <p className="mt-1 text-sm text-slate-500">{hint}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const ErrorState = ({ message = 'Could not load data. Check that the API is running.' }) => (
  <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{message}</div>
);
