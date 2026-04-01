import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import api from '../services/api';

export default function Reports() {
  const [downloadError, setDownloadError] = useState('');
  const { projects } = useAppContext();
  const reports = projects.map((project) => ({
    id: project.id,
    title: `${project.name} analysis report`,
    project: project.name,
    status:
      project.iri >= 80 ? 'Ready' :
      project.iri >= 60 ? 'Approved' :
      'Review',
    updated: project.updatedAt ? new Date(project.updatedAt).toLocaleDateString() : 'Today'
  }));
  const totalReports = reports.length;
  const readyReports = reports.filter((report) => report.status === 'Ready').length;
  const approvedReports = reports.filter((report) => report.status === 'Approved').length;

  const handleDownloadReport = async (reportId, reportTitle) => {
    setDownloadError('');
    try {
      const response = await api.get(`/projects/${reportId}/report`, { responseType: 'blob' });
      const blob = new Blob([response.data], { type: response.headers['content-type'] || 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${reportTitle}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      setDownloadError(error?.response?.data?.message || 'Report download failed');
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] bg-white p-8 shadow-lg shadow-slate-200/80">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Reports</h2>
            <p className="text-sm text-slate-500">Generate PDFs for investor decks, risk summaries, and market research.</p>
          </div>
          <button className="inline-flex items-center rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-sky-500">
            Download all
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <article className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/80">
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Total reports</h3>
          <p className="mt-4 text-4xl font-bold text-slate-900">{totalReports}</p>
          <p className="mt-2 text-sm text-slate-500">Analysis packages created in the workspace.</p>
        </article>
        <article className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/80">
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Ready to share</h3>
          <p className="mt-4 text-4xl font-bold text-slate-900">{readyReports}</p>
          <p className="mt-2 text-sm text-slate-500">Reports approved for stakeholder review.</p>
        </article>
        <article className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/80">
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Approved</h3>
          <p className="mt-4 text-4xl font-bold text-slate-900">{approvedReports}</p>
          <p className="mt-2 text-sm text-slate-500">Reports that already passed review.</p>
        </article>
      </div>

      {downloadError && (
        <div className="rounded-[28px] bg-rose-50 p-4 text-sm text-rose-700">
          {downloadError}
        </div>
      )}
      <section className="rounded-[32px] bg-white p-6 shadow-lg shadow-slate-200/80">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Recent reports</h3>
            <p className="text-sm text-slate-500">Manage the latest downloads and review states.</p>
          </div>
          <Link className="text-sm font-semibold text-sky-600 hover:text-sky-500" to="/dashboard">
            Go to pipeline
          </Link>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-3">Report</th>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-slate-50">
                  <td className="px-4 py-4 font-semibold text-slate-900">{report.title}</td>
                  <td className="px-4 py-4 text-slate-600">{report.project}</td>
                  <td className="px-4 py-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                      {report.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-500">{report.updated}</td>
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      onClick={() => handleDownloadReport(report.id, report.title)}
                      className="rounded-full bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-500"
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
