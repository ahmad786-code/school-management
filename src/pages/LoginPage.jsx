import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { School } from 'lucide-react';
import Button from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuthStore } from '../store/authStore';

export default function LoginPage() {
  const { user, profile, login, loading, error } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });

  if (user && profile) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    await login(form.email, form.password);
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-blue-600 text-white">
            <School />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">School Login</h1>
          <p className="mt-1 text-sm text-slate-500">Admin, teacher, or parent access</p>
        </div>
        <div className="space-y-4">
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</Button>
        </div>
      </form>
    </main>
  );
}
