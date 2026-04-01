import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import api from '../services/api';

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

function formatPercent(value) {
  return `${Math.round(value * 100)}%`;
}

function riskLevel(score) {
  if (score >= 75) return { label: 'Low risk', color: 'bg-emerald-100 text-emerald-700' };
  if (score >= 50) return { label: 'Medium risk', color: 'bg-amber-100 text-amber-700' };
  return { label: 'High risk', color: 'bg-rose-100 text-rose-700' };
}

export default function ProjectDetail() {
  const { id } = useParams();
  const { getProjectById, token } = useAppContext();
  const initialProject = getProjectById(id);
  const [backendProject, setBackendProject] = useState(null);
  const [backendScore, setBackendScore] = useState(null);
  const [scoreError, setScoreError] = useState('');
  const [downloadError, setDownloadError] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const normalizeProjectData = (projectData = {}) => {
    const revenue = projectData.revenue ?? Math.round(Math.random() * 1800000 + 600000);
    const description = projectData.description || projectData.summary || 'No details provided yet.';
    const expenses = projectData.expenses ?? Math.round(revenue * (Math.random() * 0.6 + 0.25));
    const growthRate = projectData.growthRate ?? Number((Math.random() * 0.3 + 0.1).toFixed(2));

    return {
      ...projectData,
      _id: projectData._id || projectData.id,
      id: projectData._id || projectData.id,
      name: projectData.title || projectData.name || 'Untitled Project',
      title: projectData.title || projectData.name || 'Untitled Project',
      description,
      founder: projectData.founder?.name || projectData.founder || 'Founder',
      category: projectData.category || 'Technology',
      stage: projectData.stage || 'Discovery',
      iri: projectData.iri ?? Math.max(45, Math.min(95, Math.round(Math.random() * 40 + 55))),
      status: projectData.status || 'Draft',
      revenue,
      expenses,
      growthRate,
      marketShare: projectData.marketShare ?? Math.round(Math.random() * 20 + 5),
      marketVolatility: projectData.marketVolatility ?? Math.round(Math.random() * 40 + 20),
      competition: projectData.competition ?? Math.round(Math.random() * 40 + 30),
      riskScore: projectData.riskScore ?? Math.round(Math.random() * 40 + 40),
      teamStrength: projectData.teamStrength ?? Math.round(Math.random() * 40 + 50),
      investment: projectData.investment ?? Math.round(Math.random() * 700000 + 150000),
      annualCashFlow: projectData.annualCashFlow ?? Math.max(0, revenue - expenses - Math.round(revenue * 0.1)),
      updatedAt: projectData.updatedAt || projectData.createdAt || new Date().toISOString()
    };
  };

  const project = backendProject || initialProject;

  useEffect(() => {
    if (!id || !token) return;
    let cancelled = false;
    setIsFetching(true);

    api.get(`/projects/${id}`)
      .then((response) => {
        if (cancelled) return;
        setBackendProject(normalizeProjectData(response.data.data));
      })
      .catch((error) => {
        console.error('Failed to load project detail', error);
      })
      .finally(() => {
        if (!cancelled) setIsFetching(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, token]);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    api.get(`/score/${id}/score`)
      .then((response) => {
        if (cancelled) return;
        setBackendScore(response.data.data);
      })
      .catch((error) => {
        if (cancelled) return;
        setScoreError(error?.response?.data?.message || 'Unable to fetch latest IRI score');
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleDownloadReport = async () => {
    setDownloadError('');
    try {
      const response = await api.get(`/projects/${id}/report`, {
        responseType: 'blob'
      });
      const blob = new Blob([response.data], { type: response.headers['content-type'] || 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${project?.name || 'project-report'}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      setDownloadError(error?.response?.data?.message || 'Report download failed');
    }
  };

  if (isFetching) {
    return (
      <div className="rounded-[32px] bg-white p-8 shadow-lg shadow-slate-200/80">
        <p className="text-slate-500">Loading project details...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="rounded-[32px] bg-white p-8 shadow-lg shadow-slate-200/80">
        <h2 className="text-xl font-semibold text-slate-900">Project not found</h2>
        <p className="mt-2 text-sm text-slate-500">Try returning to the dashboard to select a valid project.</p>
        <Link className="mt-6 inline-flex rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-500" to="/dashboard">
          Back to dashboard
        </Link>
      </div>
    );
  }

  const grossProfit = project.revenue - project.expenses;
  const grossMargin = project.revenue ? grossProfit / project.revenue : 0;
  const projectedRevenue1yr = project.revenue * (1 + project.growthRate);
  const projectedRevenue3yr = project.revenue * Math.pow(1 + project.growthRate, 3);
  const riskIndex = Math.round((project.riskScore + project.competition + project.marketVolatility) / 3);
  const { label: riskLabel, color: riskColor } = riskLevel(100 - riskIndex);

  const projectSpecs = [
    { label: 'Category', value: project.category },
    { label: 'Stage', value: project.stage },
    { label: 'Founder', value: project.founder },
    { label: 'Investment', value: formatCurrency(project.investment) },
    { label: 'Annual cash flow', value: formatCurrency(project.annualCashFlow) },
    { label: 'IRI', value: project.iri }
  ];

  const healthMetrics = [
    { label: 'IRI', value: project.iri, max: 100, color: 'bg-sky-500' },
    { label: 'Team strength', value: project.teamStrength, max: 100, color: 'bg-emerald-500' },
    { label: 'Risk score', value: project.riskScore, max: 100, color: 'bg-rose-500' },
    { label: 'Growth rate', value: Math.round(project.growthRate * 100), max: 100, color: 'bg-amber-500' }
  ];

  const openReportPreview = () => setShowPreview(true);
  const closeReportPreview = () => setShowPreview(false);

  const handlePrintReport = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      window.alert('Please allow popups to print the report.');
      return;
    }

    const reportSpecsHtml = projectSpecs
      .map((item) => `
        <div class="spec-card">
          <div class="spec-label">${item.label}</div>
          <div class="spec-value">${item.value}</div>
        </div>
      `)
      .join('');

    const reportHealthHtml = healthMetrics
      .map((item) => `
        <div class="chart-row">
          <span>${item.label}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, Math.round((item.value / item.max) * 100))}%;"></div></div>
          <span>${item.value}${item.label === 'Growth rate' ? '%' : ''}</span>
        </div>
      `)
      .join('');

    const printHtml = `<!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Report Preview - ${project.name}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 24px; color: #111827; }
          h1 { font-size: 32px; margin-bottom: 8px; }
          h2 { font-size: 18px; margin: 24px 0 12px; }
          p { margin: 8px 0; line-height: 1.6; }
          .row { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 16px; }
          .card { flex: 1 1 calc(50% - 16px); min-width: 220px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 16px; padding: 16px; }
          .label { font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; color: #64748b; margin-bottom: 6px; }
          .value { font-size: 18px; font-weight: 700; color: #111827; }
          .spec-grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); margin-top: 18px; }
          .spec-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 14px; }
          .spec-label { font-size: 11px; text-transform: uppercase; color: #64748b; margin-bottom: 6px; }
          .spec-value { font-size: 16px; font-weight: 700; color: #111827; }
          .chart-row { display: grid; grid-template-columns: auto 1fr auto; gap: 12px; align-items: center; margin-top: 12px; }
          .bar-track { height: 10px; background: #e2e8f0; border-radius: 999px; overflow: hidden; }
          .bar-fill { height: 100%; background: #0f172a; border-radius: 999px; }
        </style>
      </head>
      <body>
        <h1>Report Preview</h1>
        <p style="color:#64748b; margin-bottom:24px;">${project.name} • ${project.category} • ${project.stage}</p>
        <h2>Executive summary</h2>
        <p>${project.description}</p>
        <h2>Key metrics</h2>
        <div class="row">
          <div class="card"><div class="label">Founder</div><div class="value">${project.founder}</div></div>
          <div class="card"><div class="label">IRI score</div><div class="value">${project.iri}</div></div>
          <div class="card"><div class="label">Revenue</div><div class="value">${formatCurrency(project.revenue)}</div></div>
          <div class="card"><div class="label">Expenses</div><div class="value">${formatCurrency(project.expenses)}</div></div>
          <div class="card"><div class="label">Risk score</div><div class="value">${project.riskScore}</div></div>
          <div class="card"><div class="label">Growth rate</div><div class="value">${formatPercent(project.growthRate)}</div></div>
        </div>
        <h2>Financial outlook</h2>
        <p>Projected revenue in 1 year: ${formatCurrency(project.revenue * (1 + project.growthRate))}</p>
        <p>Projected revenue in 3 years: ${formatCurrency(project.revenue * Math.pow(1 + project.growthRate, 3))}</p>
        <p>Gross profit: ${formatCurrency(project.revenue - project.expenses)} (${formatPercent((project.revenue - project.expenses) / project.revenue)})</p>
        <h2>Project specifications</h2>
        <div class="spec-grid">
          ${reportSpecsHtml}
        </div>
        <h2>Health benchmark</h2>
        <div>
          ${reportHealthHtml}
        </div>
      </body>
      </html>`;

    printWindow.document.write(printHtml);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  const competitors = [
    { name: 'PathAI', share: '18%', funding: '$165M Series C', strength: 'Deep learning models', level: 'High' },
    { name: 'Tempus AI', share: '24%', funding: '$1.1B Series G', strength: 'Genomics + EHR', level: 'High' },
    { name: 'MediStream', share: '12%', funding: '$82M Series B', strength: 'Clinical analytics', level: 'Medium' }
  ];

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] bg-white p-6 shadow-[0_35px_90px_rgba(15,23,42,0.12)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <Link to="/dashboard" className="hover:text-sky-600">← Back to Projects</Link>
            <span>/</span>
            <span className="font-semibold text-slate-700">Project Detail</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={openReportPreview} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200">
              Preview report
            </button>
            <button onClick={handleDownloadReport} className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500">
              Download report
            </button>
            <button className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200">
              Edit Project
            </button>
            <button className="rounded-full bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-100">Delete</button>
          </div>
        </div>
      </div>

      <section className="rounded-[32px] bg-gradient-to-r from-sky-600 to-indigo-600 p-8 text-white shadow-[0_35px_90px_rgba(15,23,42,0.25)]">
        {backendScore && (
          <div className="mb-6 rounded-[28px] bg-white/15 p-4 text-sm text-white">
            <p className="font-semibold">آخر تقييم IRI من الباكيند</p>
            <p>الدرجة: {Math.round(backendScore.iri)}</p>
            <p>التصنيف: {backendScore.classification}</p>
          </div>
        )}
        {scoreError && (
          <div className="mb-6 rounded-[28px] bg-white/15 p-4 text-sm text-white/90">
            {scoreError}
          </div>
        )}
        <div className="grid gap-8 xl:grid-cols-[1.6fr_0.8fr] xl:items-center">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">Project Detail</p>
            <h1 className="text-4xl font-semibold tracking-tight">{project.name}</h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-100/90">{project.description}</p>
            <div className="flex flex-wrap gap-3 pt-4">
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white">{project.category}</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white">{project.stage}</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white">{project.founder}</span>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/20 bg-white/10 p-8 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-white/70">IRI Score</p>
            <p className="mt-6 text-6xl font-semibold text-white">{project.iri}</p>
            <p className="mt-2 text-sm text-slate-100/80">IRI SCORE</p>
          </div>
        </div>
      </section>

      <section className="rounded-[32px] bg-white p-8 shadow-[0_30px_60px_rgba(15,23,42,0.12)]">
        <div className="grid gap-8 xl:grid-cols-[1.4fr_0.8fr] xl:items-start">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Project overview</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              {project.name} is a {project.stage.toLowerCase()} stage {project.category.toLowerCase()} venture led by {project.founder}. It combines strong revenue performance with a clear growth thesis and a disciplined risk profile.
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              This overview highlights the project's positioning, funding assumptions, and operational health before you export it as a formal report.
            </p>
            <div className="mt-8 space-y-4">
              {healthMetrics.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                    <span>{item.label}</span>
                    <span>{item.value}{item.label === 'Growth rate' ? '%' : ''}</span>
                  </div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200">
                    <div className={`${item.color} h-full rounded-full`} style={{ width: `${Math.min(100, Math.round((item.value / item.max) * 100))}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] bg-slate-50 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Project specs</h3>
            <div className="mt-5 space-y-3">
              {projectSpecs.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className="text-sm font-semibold text-slate-900">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[32px] bg-white p-8 shadow-[0_30px_60px_rgba(15,23,42,0.12)]">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Financial Analysis</h2>
            <p className="mt-2 text-sm text-slate-500">A quick look at revenue, costs, profit, and growth projections.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Revenue</p>
            <p className="mt-3 text-2xl font-semibold text-slate-900">{formatCurrency(project.revenue)}</p>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Expenses</p>
            <p className="mt-3 text-2xl font-semibold text-slate-900">{formatCurrency(project.expenses)}</p>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Gross profit</p>
            <p className="mt-3 text-2xl font-semibold text-slate-900">{formatCurrency(grossProfit)}</p>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Gross margin</p>
            <p className="mt-3 text-2xl font-semibold text-slate-900">{formatPercent(grossMargin)}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-900">Projected revenue</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">1 year</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{formatCurrency(projectedRevenue1yr)}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">3 years</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{formatCurrency(projectedRevenue3yr)}</p>
              </div>
            </div>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-900">Analysis formulas</p>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div>
                <p className="font-semibold text-slate-900">Gross profit</p>
                <p>Revenue - Expenses</p>
                <p className="mt-1 text-slate-500">{formatCurrency(project.revenue)} - {formatCurrency(project.expenses)}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Gross margin</p>
                <p>(Gross profit ÷ Revenue) × 100</p>
                <p className="mt-1 text-slate-500">({formatCurrency(grossProfit)} ÷ {formatCurrency(project.revenue)}) × 100</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Revenue growth</p>
                <p>Revenue × (1 + Growth rate)</p>
                <p className="mt-1 text-slate-500">{formatCurrency(project.revenue)} × (1 + {formatPercent(project.growthRate)})</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[32px] bg-white p-8 shadow-[0_30px_60px_rgba(15,23,42,0.12)]">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Risk Assessment</h2>
            <p className="mt-2 text-sm text-slate-500">Evaluate market, competition and team factors for project risk.</p>
          </div>
          <span className={`rounded-full px-3 py-2 text-sm font-semibold ${riskColor}`}>{riskLabel}</span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Risk index</p>
            <p className="mt-3 text-4xl font-semibold text-slate-900">{riskIndex}</p>
            <p className="mt-2 text-sm text-slate-500">(Risk score + competition + volatility) ÷ 3</p>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Market volatility</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">{project.marketVolatility}%</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Competition intensity</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">{project.competition}%</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Team strength</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">{project.teamStrength}%</p>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          {[
            { label: 'Market volatility', value: project.marketVolatility, color: 'bg-rose-500' },
            { label: 'Competition intensity', value: project.competition, color: 'bg-amber-500' },
            { label: 'Team strength', value: project.teamStrength, color: 'bg-emerald-500' }
          ].map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                <span>{item.label}</span>
                <span>{item.value}%</span>
              </div>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200">
                <div className={`${item.color} h-full rounded-full`} style={{ width: `${item.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[32px] bg-white p-8 shadow-[0_30px_60px_rgba(15,23,42,0.12)]">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Market Analysis</h2>
            <p className="mt-2 text-sm text-slate-500">Overview of market sizing and competitor landscape.</p>
          </div>
          <button className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500">Refresh Data</button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Total addressable market</p>
            <p className="mt-4 text-2xl font-semibold text-slate-900">{formatCurrency(project.revenue * 20)}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-emerald-600">+18% YoY</p>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Serviceable market (SAM)</p>
            <p className="mt-4 text-2xl font-semibold text-slate-900">{formatCurrency(project.revenue * 6)}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-emerald-600">+12% YoY</p>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Target market (SOM)</p>
            <p className="mt-4 text-2xl font-semibold text-slate-900">{formatCurrency(project.revenue * 2.5)}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-emerald-600">+9% YoY</p>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto rounded-[28px] bg-slate-50 p-6">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead>
              <tr className="text-slate-500">
                <th className="px-4 py-3">Competitor</th>
                <th className="px-4 py-3">Market share</th>
                <th className="px-4 py-3">Funding</th>
                <th className="px-4 py-3">Strength</th>
                <th className="px-4 py-3">Threat level</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {competitors.map((competitor) => (
                <tr key={competitor.name} className="bg-white">
                  <td className="px-4 py-4 font-semibold text-slate-900">{competitor.name}</td>
                  <td className="px-4 py-4 text-slate-600">{competitor.share}</td>
                  <td className="px-4 py-4 text-slate-600">{competitor.funding}</td>
                  <td className="px-4 py-4 text-slate-600">{competitor.strength}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${competitor.level === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                      {competitor.level}
                    </span>
                  </td>
                  <td className="px-4 py-4 space-x-2">
                    <button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100">Edit</button>
                    <button className="rounded-full border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-600 transition hover:bg-rose-50">Del</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {showPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="w-full max-w-5xl overflow-hidden rounded-[32px] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-6">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Report preview</h2>
                <p className="text-sm text-slate-500">راجع التقرير قبل الطباعة.</p>
              </div>
              <button onClick={closeReportPreview} className="text-sm font-semibold text-slate-500 hover:text-slate-900">Close</button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{project.name}</h3>
                <p className="mt-2 text-sm text-slate-500">{project.category} • {project.stage} • Founder: {project.founder}</p>
              </div>
              <section className="rounded-[24px] bg-slate-50 p-6">
                <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Executive summary</h4>
                <p className="mt-4 text-slate-700">{project.description}</p>
              </section>
              <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {[
                  { label: 'IRI Score', value: project.iri },
                  { label: 'Revenue', value: formatCurrency(project.revenue) },
                  { label: 'Expenses', value: formatCurrency(project.expenses) },
                  { label: 'Risk Score', value: project.riskScore },
                  { label: 'Growth Rate', value: formatPercent(project.growthRate) },
                  { label: 'Projected 1Y', value: formatCurrency(projectedRevenue1yr) }
                ].map((item) => (
                  <div key={item.label} className="rounded-[24px] bg-white p-5 shadow-sm">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{item.label}</p>
                    <p className="mt-3 text-xl font-semibold text-slate-900">{item.value}</p>
                  </div>
                ))}
              </section>
              <section className="rounded-[24px] bg-white p-6 shadow-sm">
                <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Project specifications</h4>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {projectSpecs.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{item.label}</p>
                      <p className="mt-2 text-sm font-semibold text-slate-900">{item.value}</p>
                    </div>
                  ))}
                </div>
              </section>
              <section className="rounded-[24px] bg-slate-50 p-6 shadow-sm">
                <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Health benchmark</h4>
                <div className="mt-4 space-y-4">
                  {healthMetrics.map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-sm text-slate-600">
                        <span>{item.label}</span>
                        <span>{item.value}{item.label === 'Growth rate' ? '%' : ''}</span>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-white">
                        <div className={`${item.color} h-full rounded-full`} style={{ width: `${Math.min(100, Math.round((item.value / item.max) * 100))}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
            <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 p-6 sm:flex-row sm:justify-end">
              <button onClick={closeReportPreview} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200">Close</button>
              <button onClick={handlePrintReport} className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500">Print report</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
