import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import { BarChart3, GraduationCap, LayoutDashboard, LogOut, Users } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/trainers', label: 'Trainers', icon: Users },
  { to: '/reports', label: 'Monthly Reports', icon: BarChart3 },
];

export default function Sidebar({ open, onClose }) {
  const { logout } = useAuth();
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" onClick={onClose} />}
      <aside className={clsx('fixed inset-y-0 left-0 z-40 flex w-60 flex-col bg-navy-900 text-white transition-transform lg:translate-x-0', open ? 'translate-x-0' : '-translate-x-full')}>
        <div className="flex items-center gap-3 px-5 py-6">
          <GraduationCap className="h-9 w-9" />
          <span className="text-base font-bold leading-tight">Trainer<br />Management System</span>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={onClose}
              className={({ isActive }) => clsx('flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors', isActive ? 'bg-brand-600' : 'text-blue-100 hover:bg-navy-800')}>
              <Icon className="h-5 w-5" />{label}
            </NavLink>
          ))}
        </nav>
        <button onClick={logout} className="m-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-blue-100 hover:bg-navy-800">
          <LogOut className="h-5 w-5" />Logout
        </button>
      </aside>
    </>
  );
}
