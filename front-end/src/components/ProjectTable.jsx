import { Link } from 'react-router-dom';

function statusClass(status) {
  if (status === 'High potential') return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
  if (status === 'Promising') return 'bg-sky-500/10 text-sky-400 border border-sky-500/20';
  if (status === 'Review') return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
  if (status === 'Draft') return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
  return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
}

export default function ProjectTable({ projects }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-[28px] bg-slate-900 border border-white/10 shadow-2xl">
      <table className="min-w-full divide-y divide-white/5 text-left text-sm">
        <thead className="bg-slate-950/50 text-slate-400">
          <tr>
            <th className="px-4 py-4 font-medium">Project</th>
            <th className="px-4 py-4 font-medium">Founder</th>
            <th className="px-4 py-4 font-medium">Category</th>
            <th className="px-4 py-4 font-medium">Stage</th>
            <th className="px-4 py-4 font-medium">IRI</th>
            <th className="px-4 py-4 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 bg-slate-900/50 text-slate-300">
          {projects.map((project) => (
            <tr key={project.id} className="hover:bg-slate-800/50 transition-colors">
              <td className="px-4 py-4">
                <Link to={`/project/${project.id}`} className="font-semibold text-white hover:text-sky-400 transition-colors">
                  {project.name}
                </Link>
                <p className="mt-1 text-xs text-slate-500">{project.description || project.summary || 'No additional detail.'}</p>
              </td>
              <td className="px-4 py-4">{project.founder}</td>
              <td className="px-4 py-4">{project.category}</td>
              <td className="px-4 py-4">{project.stage}</td>
              <td className="px-4 py-4 font-semibold text-white">{project.iri}</td>
              <td className="px-4 py-4">
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] ${statusClass(project.status)}`}>
                  {project.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
