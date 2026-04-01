import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="relative flex h-screen w-full overflow-hidden text-slate-100 bg-slate-950">
      {/* Background gradients */}
      <div className="pointer-events-none absolute inset-x-0 -top-24 h-96 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),_transparent_45%)]" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl z-0" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl z-0" />

      {/* Sidebar stays fixed height */}
      {sidebarOpen && (
        <div className="relative z-10 h-screen">
          <Sidebar />
        </div>
      )}

      {/* Main content is scrollable */}
      <main className="relative z-10 flex flex-col flex-1 h-screen overflow-hidden">
        <Header sidebarOpen={sidebarOpen} onToggleSidebar={() => setSidebarOpen((value) => !value)} />
        <div className="flex-1 w-full overflow-y-auto">
          <div className="mx-auto max-w-7xl px-6 py-8">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
