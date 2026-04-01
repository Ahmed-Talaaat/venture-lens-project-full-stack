import { Link, Outlet, useLocation } from 'react-router-dom';

export default function AuthLayout() {
  const { pathname } = useLocation();

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.2),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.18),_transparent_25%)]" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-sky-600 via-blue-600 to-indigo-700 p-10 shadow-[0_40px_100px_rgba(15,23,42,0.35)] ring-1 ring-white/10">
            <div className="absolute inset-x-0 top-0 h-32 bg-white/5 blur-3xl" />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-3 rounded-3xl bg-white/10 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15">VL</div>
                  VentureLens
                </div>

                <div className="mt-12 space-y-6">
                  <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Clarity at every stage of your venture.</h1>
                  <p className="max-w-xl text-sm leading-7 text-slate-100/85 sm:text-base">
                    Track milestones, align your team, and ship faster — all from one focused workspace.
                  </p>
                </div>
              </div>

              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <div className="flex -space-x-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-xs font-semibold">JK</span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-xs font-semibold">MF</span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-xs font-semibold">SR</span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-xs font-semibold">LT</span>
                  </div>
                  <span>4,200+ teams trust Venture Lens</span>
                </div>
                <div className="rounded-[28px] bg-white/10 p-4 text-sm text-slate-100 ring-1 ring-white/15">
                  <p className="font-semibold">Built for founders</p>
                  <p className="mt-2 text-slate-200/80">Everything you need to review market analysis, financials, and risk in one beautiful workspace.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[40px] bg-white p-8 shadow-[0_40px_100px_rgba(15,23,42,0.18)] ring-1 ring-slate-200/20">
            <div className="rounded-[28px] bg-slate-100 p-2">
              <Link
                to="/login"
                className={`inline-flex min-w-[150px] items-center justify-center rounded-[24px] px-5 py-3 text-sm font-semibold transition ${pathname === '/login' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className={`inline-flex min-w-[150px] items-center justify-center rounded-[24px] px-5 py-3 text-sm font-semibold transition ${pathname === '/signup' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Create Account
              </Link>
            </div>

            <div className="mt-8 text-slate-800">
              <Outlet />
            </div>

            <div className="mt-8 border-t border-slate-200 pt-5 text-center text-sm text-slate-500">
              <p>
                Need help? <Link to="/" className="font-semibold text-sky-600 hover:text-sky-500">Back to home</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
