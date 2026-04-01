import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const filters = ['All', 'High IRI', 'Medium IRI', 'Low IRI'];

function scoreStatus(score) {
  if (score >= 80) return { label: 'High', color: 'bg-emerald-100 text-emerald-700' };
  if (score >= 60) return { label: 'Medium', color: 'bg-sky-100 text-sky-700' };
  return { label: 'Low', color: 'bg-rose-100 text-rose-700' };
}

export default function Dashboard() {
  const { stats, projects } = useAppContext();
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'High IRI') return project.iri >= 80;
    if (activeFilter === 'Medium IRI') return project.iri >= 60 && project.iri < 80;
    return project.iri < 60;
  });

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] bg-slate-900/90 p-6 shadow-[0_35px_120px_rgba(15,23,42,0.25)] ring-1 ring-white/10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Projects / Dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">Portfolio overview</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">Monitor performance, search active files, and control your venture pipeline from one central hub.</p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-auto">
              <input
                type="search"
                placeholder="Search projects..."
                className="w-full rounded-full border border-slate-700 bg-slate-950/60 px-5 py-3 pr-12 text-sm text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">🔍</span>
            </div>
            <Link
              to="/create"
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
            >
              + New Project
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="rounded-[28px] bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/40">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">{item.label}</p>
            <h3 className="mt-4 text-3xl font-bold text-slate-900">{item.value}</h3>
            <p className="mt-2 text-sm text-slate-500">{item.delta} vs last month</p>
          </div>
        ))}
      </div>

      <section className="rounded-[32px] bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/40">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">All Projects</h2>
            <p className="mt-1 text-sm text-slate-500">Sorted by IRI score · Last updated today</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeFilter === filter
                    ? 'bg-slate-950 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-2">
          {filteredProjects.map((project) => {
            const status = scoreStatus(project.iri);
            return (
              <div key={project.id} className="rounded-[28px] border border-slate-200/70 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
                      {project.category}
                    </span>
                    <span className="ml-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">
                      {project.stage}
                    </span>
                  </div>
                  <span className={`${status.color} rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em]`}>{status.label}</span>
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{project.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{project.description || project.summary || 'No additional description available.'}</p>
                  </div>
                  <div className="rounded-3xl bg-white px-4 py-2 text-center text-sm font-semibold text-slate-700 shadow-sm">
                    IRI <span className="text-2xl text-slate-900">{project.iri}</span>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm text-slate-500">
                      <span>IRI score</span>
                      <span className="font-semibold text-slate-900">{project.iri}/100</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-emerald-500" style={{ width: `${project.iri}%` }} />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                        {project.founder
                          .split(' ')
                          .map((word) => word[0])
                          .join('')}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{project.founder}</p>
                        <p className="text-xs text-slate-500">Founder</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button className="rounded-3xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                        Save
                      </button>
                      <Link
                        to={`/project/${project.id}`}
                        className="rounded-3xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
