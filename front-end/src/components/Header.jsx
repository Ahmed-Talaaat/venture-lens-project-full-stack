import { useLocation } from 'react-router-dom';

const pageNames = {
  '/': 'Welcome',
  '/dashboard': 'Dashboard',
  '/create': 'Create / Edit',
  '/reports': 'Reports'
};

export default function Header({ sidebarOpen, onToggleSidebar }) {
  const location = useLocation();
  const path = location.pathname;
  let title = pageNames[path] ?? 'Project details';

  if (path.startsWith('/project/')) {
    title = 'Project details';
  }

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex flex-1 items-center gap-4">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="rounded-full border border-white/10 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            {sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
          </button>
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Venture Lens</p>
            <h1 className="text-2xl font-semibold tracking-tight text-white">{title}</h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="rounded-full border border-white/10 bg-slate-900 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white">
            Notifications
          </button>
          <div className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950">AK</div>
        </div>
      </div>
    </header>
  );
}
