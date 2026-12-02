import clsx from 'clsx';

const TONES = {
  Completed: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  Active: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  'In Progress': 'bg-blue-100 text-blue-800 ring-blue-200',
  Pending: 'bg-amber-100 text-amber-800 ring-amber-200',
  Inactive: 'bg-slate-100 text-slate-600 ring-slate-200',
};

export default function Badge({ children, tone }) {
  return (
    <span className={clsx('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset whitespace-nowrap', TONES[tone ?? children] ?? TONES.Inactive)}>
      {children}
    </span>
  );
}
