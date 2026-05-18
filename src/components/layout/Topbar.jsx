import { LogOut, Menu } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { ROLE_LABELS } from '../../constants/roles';

export default function Topbar() {
  const { profile, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button className="rounded-xl border border-slate-200 p-2 lg:hidden" aria-label="Open menu">
          <Menu size={18} />
        </button>
        <div>
          <p className="text-sm font-semibold text-slate-900">School Management System</p>
          <p className="text-xs text-slate-500">Simple MVP for daily school operations</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-slate-900">{profile?.name || 'User'}</p>
          <p className="text-xs text-slate-500">{ROLE_LABELS[profile?.role] || 'Role'}</p>
        </div>
        <button onClick={logout} className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700">
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
}
