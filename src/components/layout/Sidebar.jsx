import { NavLink } from 'react-router-dom';
import { Bell, BookOpen, CalendarCheck, GraduationCap, LayoutDashboard, ReceiptText, School, UsersRound } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { ROLES } from '../../constants/roles';
import clsx from 'clsx';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/students', label: 'Students', icon: GraduationCap },
  { to: '/teachers', label: 'Teachers', icon: UsersRound, roles: [ROLES.ADMIN] },
  { to: '/classes', label: 'Classes', icon: School, roles: [ROLES.ADMIN, ROLES.TEACHER] },
  { to: '/attendance', label: 'Attendance', icon: CalendarCheck, roles: [ROLES.ADMIN, ROLES.TEACHER] },
  { to: '/fees', label: 'Fees', icon: ReceiptText, roles: [ROLES.ADMIN] },
  { to: '/results', label: 'Results', icon: BookOpen, roles: [ROLES.ADMIN, ROLES.TEACHER] },
  { to: '/announcements', label: 'Announcements', icon: Bell },
];

export default function Sidebar() {
  const role = useAuthStore((state) => state.profile?.role);
  const allowedLinks = links.filter((link) => !link.roles || link.roles.includes(role));

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-slate-200 bg-white px-4 py-5 lg:block">
      <div className="flex items-center gap-3 px-2">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-600 text-white shadow-sm">
          <School size={22} />
        </div>
        <div>
          <p className="text-sm text-slate-500">Private School</p>
          <h1 className="font-bold text-slate-900">Admin Panel</h1>
        </div>
      </div>

      <nav className="mt-8 space-y-1">
        {allowedLinks.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => clsx(
              'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
              isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
            )}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
