import { NavLink, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const navItems = [
  { path: '/dashboard', label: 'Projects', badge: '6' },
  { path: '/create', label: 'Market Analysis' },
  { path: '/reports', label: 'Reports' }
];

function SidebarLink({ to, label, badge, icon }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center justify-between rounded-3xl px-4 py-4 text-sm font-medium transition ${isActive ? 'bg-slate-800 text-white shadow-[0_10px_30px_rgba(15,23,42,0.25)]' : 'text-slate-300 hover:bg-slate-900 hover:text-white'
        }`
      }
    >
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-3xl bg-slate-800 text-xs font-semibold text-slate-300">{icon}</div>
        <div>
          <p className="text-sm font-semibold">{label}</p>
          {badge && <p className="text-xs text-slate-500">{badge} active</p>}
        </div>
      </div>
      {badge && <span className="rounded-full bg-slate-700 px-3 py-1 text-xs font-semibold text-slate-200">{badge}</span>}
    </NavLink>
  );
}

export default function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAppContext();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <aside className="flex min-h-screen w-80 flex-col bg-slate-950 text-slate-200 border-r border-white/10 px-6 py-8 shadow-[0_0_60px_rgba(15,23,42,0.2)]">
      <div className="mb-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/20 text-sky-300 text-sm font-semibold">AK</div>
          <div className="rounded-3xl bg-slate-900 px-3 py-2 text-xs uppercase tracking-[0.3em] text-slate-400">Admin</div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">Venture Lens</p>
          <h2 className="mt-3 text-2xl font-black text-white">Workspace</h2>
          <p className="mt-2 text-sm text-slate-400">Overview & navigation</p>
        </div>
      </div>

      <nav className="flex-1 space-y-3">
        {navItems.map((item) => (
          <SidebarLink key={item.path} to={item.path} label={item.label} badge={item.badge} icon={item.label.slice(0, 2).toUpperCase()} />
        ))}
      </nav>

      <div className="mt-8 rounded-[28px] border border-white/10 bg-slate-900 p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-800 text-slate-200 text-sm font-semibold">AK</div>
          <div>
            <p className="text-sm font-semibold text-white">Alex Kim</p>
            <p className="text-xs text-slate-500">Admin · Analyst</p>
          </div>
        </div>
        <button onClick={handleLogout} className="mt-6 w-full rounded-3xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          Logout
        </button>
      </div>
    </aside>
  );
}
