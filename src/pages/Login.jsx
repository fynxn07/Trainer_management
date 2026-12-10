import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { GraduationCap, Lock, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/ui/Button';
import { inputClass } from '@/components/ui/Field';
import { getErrorMessage } from '@/utils/format';

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.username.trim(), form.password);
      toast.success('Login successful!');
      navigate(location.state?.from?.pathname ?? '/dashboard', { replace: true });
    } catch (err) {
      toast.error(err?.response?.status === 401 ? 'Incorrect username or password.' : getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col items-center justify-center bg-navy-900 p-12 text-center text-white lg:flex">
        <GraduationCap className="h-16 w-16" />
        <h1 className="mt-4 text-4xl font-bold leading-tight">Trainer Management System</h1>
        <p className="mt-3 text-blue-200">Track trainers, monitor batches, generate monthly reports.</p>
      </div>
      <div className="flex items-center justify-center bg-white p-6">
        <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
            <p className="text-sm text-slate-500">Log in to continue.</p>
          </div>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input className={`${inputClass} pl-9`} placeholder="Username" autoComplete="username" required
              value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input type="password" className={`${inputClass} pl-9`} placeholder="Password" autoComplete="current-password" required
              value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          <Button type="submit" loading={loading} className="w-full">Log in</Button>
        </form>
      </div>
    </div>
  );
}
