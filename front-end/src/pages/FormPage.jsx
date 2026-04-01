import { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const initialState = {
  projectName: '',
  founder: '',
  category: 'Technology',
  stage: 'Discovery',
  budget: '',
  summary: ''
};

export default function FormPage() {
  const { categories, stages, addProject } = useAppContext();
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.projectName.trim()) nextErrors.projectName = 'Project name is required.';
    if (!form.founder.trim()) nextErrors.founder = 'Founder name is required.';
    if (!form.budget.trim()) nextErrors.budget = 'Funding goal is required.';

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    try {
      await addProject({
        name: form.projectName,
        founder: form.founder,
        category: form.category,
        stage: form.stage,
        budget: form.budget,
        summary: form.summary
      });
      setForm(initialState);
      setErrors({});
      setSubmitted(true);
    } catch (error) {
      setErrors({ submit: error?.response?.data?.message || 'Unable to save project.' });
      setSubmitted(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] bg-white p-8 shadow-lg shadow-slate-200/80">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Create a new project</h2>
            <p className="text-sm text-slate-500">Capture the core details, market focus, and funding plan.</p>
          </div>
          <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">Create Mode</span>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-700">
              Project name
              <input
                name="projectName"
                value={form.projectName}
                onChange={handleChange}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white"
                placeholder="Enter project title"
              />
              {errors.projectName && <p className="text-xs text-red-600">{errors.projectName}</p>}
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              Founder
              <input
                name="founder"
                value={form.founder}
                onChange={handleChange}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white"
                placeholder="Founder name"
              />
              {errors.founder && <p className="text-xs text-red-600">{errors.founder}</p>}
            </label>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <label className="space-y-2 text-sm text-slate-700">
              Category
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white"
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              Stage
              <select
                name="stage"
                value={form.stage}
                onChange={handleChange}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white"
              >
                {stages.map((stage) => (
                  <option key={stage}>{stage}</option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              Funding goal
              <input
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white"
                placeholder="$120,000"
              />
              {errors.budget && <p className="text-xs text-red-600">{errors.budget}</p>}
            </label>
          </div>

          <label className="space-y-2 text-sm text-slate-700">
            Summary
            <textarea
              name="summary"
              value={form.summary}
              onChange={handleChange}
              rows="5"
              className="w-full rounded-[28px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white"
              placeholder="Describe the project briefly"
            />
          </label>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">The project draft will be stored in your workspace.</p>
            <button className="inline-flex items-center justify-center rounded-3xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
              Save project
            </button>
          </div>
        </form>

        {errors.submit && (
          <div className="mt-4 rounded-3xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-900">
            {errors.submit}
          </div>
        )}

        {submitted && (
          <div className="mt-6 rounded-3xl border border-sky-200 bg-sky-50 px-5 py-4 text-sm text-sky-900">
            Project saved successfully. You can continue editing or navigate to the dashboard.
          </div>
        )}
      </div>
    </div>
  );
}
