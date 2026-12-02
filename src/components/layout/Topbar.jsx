import { Menu } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Topbar({ onMenu }) {
  const { user } = useAuth();
  const name = user?.username ?? 'User';
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-8">
      <button onClick={onMenu} aria-label="Open menu" className="rounded p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden"><Menu className="h-5 w-5" /></button>
      <div className="ml-auto flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-sm font-semibold text-white">{name[0]?.toUpperCase()}</span>
        <span className="text-sm font-medium text-slate-700">{name}</span>
      </div>
    </header>
  );
}
