import clsx from 'clsx';

export default function StatCard({ label, value, icon: Icon, tone = 'blue' }) {
  const tones = {
    blue: 'bg-blue-50 border-blue-100 text-blue-600',
    green: 'bg-emerald-50 border-emerald-100 text-emerald-600',
    purple: 'bg-indigo-50 border-indigo-100 text-indigo-600',
    orange: 'bg-orange-50 border-orange-100 text-orange-600',
  };
  return (
    <div className={clsx('flex items-center gap-4 rounded-xl border p-5', tones[tone])}>
      <Icon className="h-10 w-10 shrink-0" />
      <div>
        <p className="text-sm font-medium text-slate-700">{label}</p>
        <p className="text-3xl font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}
