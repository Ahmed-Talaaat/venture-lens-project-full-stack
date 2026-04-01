import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import api from '../services/api';

export default function Signup() {
  const navigate = useNavigate();
  const { login } = useAppContext();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError('');
  };

 const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.password !== form.confirm) {
      setError('Passwords must match.');
      return;
    }

    setError('');
    try {
      await api.post('/users/signup', {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      const loginResponse = await api.post('/users/login', {
        email: form.email,
        password: form.password,
      });

      login(loginResponse.data.token);
      setSubmitted(true);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const errorMessage = 
        err?.response?.data?.message || 
        err?.response?.data?.error || 
        err.message || 
        'Signup failed';
        
      setError(errorMessage);
      console.error("Signup Error Details:", err.response || err);
    }
 };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-slate-950">Create your account</h1>
            <p className="mt-2 text-sm text-slate-500">Start using Venture Lens for your startup management.</p>
          </div>
          <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            Create account
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <label className="block text-sm font-medium text-slate-700">
          Full name
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white"
            placeholder="Your name"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Email address
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white"
            placeholder="you@company.com"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white"
            placeholder="Create a password"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Confirm password
          <input
            type="password"
            name="confirm"
            value={form.confirm}
            onChange={handleChange}
            required
            className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white"
            placeholder="Repeat your password"
          />
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button type="submit" className="w-full rounded-3xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
          Create account
        </button>
      </form>

      <div className="relative py-4">
        <div className="absolute inset-x-0 top-1/2 h-px bg-slate-200" />
        <p className="relative mx-auto w-max bg-white px-3 text-xs uppercase tracking-[0.28em] text-slate-400">or continue with</p>
      </div>

      <div className="grid gap-3">
        <button type="button" className="flex items-center justify-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
          Google
        </button>
        <button type="button" className="flex items-center justify-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
          GitHub
        </button>
      </div>

      <div className="relative py-4">
        <p className="text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-sky-600 hover:text-sky-500">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}