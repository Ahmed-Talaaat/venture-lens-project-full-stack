import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const profileImage = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80';

export default function Home() {
  const [theme, setTheme] = useState('light');
  const [language, setLanguage] = useState('en');
  const isArabic = language === 'ar';
  const isDark = theme === 'dark';

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = isArabic ? 'ar' : 'en';
      document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    }
  }, [isArabic]);

  const toggleTheme = () => setTheme(isDark ? 'light' : 'dark');
  const toggleLanguage = () => setLanguage(isArabic ? 'en' : 'ar');

  const text = isArabic
    ? {
        navHome: 'الرئيسية',
        navAbout: 'عن المنصة',
        navServices: 'الخدمات',
        navContact: 'تواصل',
        signUp: 'سجل الآن',
        analytics: 'تحليلات للفرق الحديثة',
        heroTitle: 'حوّل البيانات إلى نمو مع رؤى أعمال ذكية',
        heroDescription: 'مكّن فريقك من خلال ذكاء السوق في الوقت الفعلي، التنبؤ المالي، وتقييم المخاطر في منصة واحدة.',
        startFree: 'ابدأ الآن',
        explore: 'اكتشف المميزات',
        fast: 'سريع وموثوق',
        fastDesc: 'استمتع بالحوسبة السريعة وتحليلات دقيقة.',
        support: 'دعم خبير',
        supportDesc: 'دعم متواصل ليكون عملك دائمًا في المقدمة.',
        keyFeatures: 'أهم الميزات',
        whatWeOffer: 'ما نقدمه',
        analyticsTools: 'أدوات التحليل',
        analyticsToolsDesc: 'لوحات تحكم ذكية لمراقبة الأداء واتخاذ قرارات أسرع.',
        cloudIntegration: 'تكامل سحابة',
        cloudIntegrationDesc: 'مزامنة سلسة عبر الأجهزة ولوحات التحكم.',
        securePlatform: 'منصة آمنة',
        securePlatformDesc: 'حماية قوية لبياناتك التجارية الحساسة.',
        ready: 'هل أنت جاهز؟',
        readyDesc: 'انضم الآن وسرّع نمو أعمالك.'
      }
    : {
        navHome: 'Home',
        navAbout: 'About',
        navServices: 'Services',
        navContact: 'Contact',
        signUp: 'Sign Up',
        analytics: 'Analytics for modern teams',
        heroTitle: 'Turn data into growth with intelligent business insights',
        heroDescription: 'Empower your team with real-time market intelligence, financial forecasting, and risk analysis—all on one modern platform.',
        startFree: 'Start Free',
        explore: 'Explore Features',
        fast: 'Fast & Reliable',
        fastDesc: 'Experience unmatched speed and accuracy.',
        support: 'Expert Support',
        supportDesc: '24/7 assistance to keep you ahead.',
        keyFeatures: 'Our key features',
        whatWeOffer: 'What we offer',
        analyticsTools: 'Analytics Tools',
        analyticsToolsDesc: 'Smart dashboards for faster performance decisions.',
        cloudIntegration: 'Cloud Integration',
        cloudIntegrationDesc: 'Seamless sync across devices and dashboards.',
        securePlatform: 'Secure Platform',
        securePlatformDesc: 'Strong protection for your business data.',
        ready: 'Ready to get started?',
        readyDesc: 'Join now and grow your business faster.'
      };

  const rootClass = isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-950';
  const surfaceClass = isDark ? 'bg-slate-900/95 border border-slate-800' : 'bg-white border border-slate-200';
  const cardClass = isDark ? 'bg-slate-900' : 'bg-white';
  const muted = isDark ? 'text-slate-300' : 'text-slate-600';
  const navText = isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900';
  const headText = isDark ? 'text-white' : 'text-slate-950';
  const buttonTheme = isDark ? 'border-white/20 bg-white/10 text-white hover:bg-white/20' : 'border-slate-300 bg-slate-100 text-slate-950 hover:bg-slate-200';

  return (
    <div className={`min-h-screen ${rootClass}`}>
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.15),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),_transparent_30%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-10">
          <header className="mb-12 flex flex-wrap items-center justify-between gap-4">
            <div className={`inline-flex items-center gap-3 rounded-full px-4 py-3 font-semibold shadow-lg shadow-slate-900/10 ${surfaceClass}`}>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/30" />
              Venture Lens
            </div>

            <nav className="hidden items-center gap-8 text-sm md:flex">
              <Link to="#" className={`transition ${navText}`}>{text.navHome}</Link>
              <Link to="#features" className={`transition ${navText}`}>{text.navAbout}</Link>
              <Link to="#features" className={`transition ${navText}`}>{text.navServices}</Link>
              <Link to="#" className={`transition ${navText}`}>{text.navContact}</Link>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                className={`rounded-2xl border px-4 py-2 text-sm font-semibold transition ${buttonTheme}`}
              >
                {isDark ? (isArabic ? 'وضع فاتح' : 'Light') : (isArabic ? 'وضع داكن' : 'Dark')}
              </button>
              <button
                type="button"
                onClick={toggleLanguage}
                className={`rounded-2xl border px-4 py-2 text-sm font-semibold transition ${buttonTheme}`}
              >
                {isArabic ? 'EN' : 'عربي'}
              </button>
              <Link
                to="/signup"
                className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                {text.signUp}
              </Link>
            </div>
          </header>

          <main className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr] items-center">
            <div className="space-y-8">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">{text.analytics}</p>
              <h1 className={`max-w-3xl text-5xl font-black leading-tight sm:text-6xl ${headText}`}>
                {text.heroTitle}
              </h1>
              <p className={`max-w-2xl text-lg leading-8 ${muted}`}>
                {text.heroDescription}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-1 hover:bg-blue-500"
                >
                  {text.startFree}
                </Link>
                <Link
                  to="#features"
                  className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-8 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                >
                  {text.explore}
                </Link>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className={`rounded-3xl p-5 shadow-lg ${cardClass}`}>
                  <p className="text-xs uppercase tracking-[0.35em] text-cyan-400">{text.fast}</p>
                  <p className={`mt-3 text-base ${muted}`}>{text.fastDesc}</p>
                </div>
                <div className={`rounded-3xl p-5 shadow-lg ${cardClass}`}>
                  <p className="text-xs uppercase tracking-[0.35em] text-cyan-400">{text.support}</p>
                  <p className={`mt-3 text-base ${muted}`}>{text.supportDesc}</p>
                </div>
              </div>
            </div>

            <div className={`overflow-hidden rounded-[40px] border ${surfaceClass} p-8 shadow-[0_30px_80px_rgba(15,23,42,0.15)]`}>
              <div className="mb-6 rounded-[30px] bg-slate-100 px-5 py-4 shadow-inner dark:bg-slate-900/90">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Total insights</p>
                    <p className="mt-2 text-2xl font-semibold text-slate-950">62.4K</p>
                  </div>
                  <div className="h-14 w-14 overflow-hidden rounded-3xl bg-slate-200">
                    <img src={profileImage} alt="Profile" className="h-full w-full object-cover" />
                  </div>
                </div>
              </div>

              <div className="rounded-[30px] bg-slate-950 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.2)]">
                <div className="mb-4 h-48 rounded-[30px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-4">
                  <div className="flex h-full items-end gap-3">
                    <span className="h-24 w-9 rounded-full bg-cyan-400/80" />
                    <span className="h-32 w-9 rounded-full bg-violet-400/80" />
                    <span className="h-20 w-9 rounded-full bg-sky-300/80" />
                    <span className="h-28 w-9 rounded-full bg-emerald-300/80" />
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Market Analysis</span>
                  <span className="font-semibold text-white">+18%</span>
                </div>
              </div>

              <div className="mt-4 rounded-[30px] bg-slate-950 p-5 text-slate-300">
                <div className="flex items-center justify-between text-sm">
                  <span>Risk score</span>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200">Safe</span>
                </div>
                <div className="mt-4 h-3 overflow-hidden rounded-3xl bg-slate-800">
                  <div className="h-full w-3/4 bg-cyan-400" />
                </div>
              </div>
            </div>
          </main>

          <section id="features" className="mt-20 rounded-[40px] bg-white p-8 shadow-[0_30px_80px_rgba(15,23,42,0.08)]">
            <div className="mb-10 text-center">
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-400">{text.keyFeatures}</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">{text.whatWeOffer}</h2>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              <div className="rounded-[32px] bg-slate-50 p-8 shadow-lg">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-400">📊</div>
                <h3 className="text-xl font-semibold text-slate-950">{text.analyticsTools}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-600">{text.analyticsToolsDesc}</p>
              </div>
              <div className="rounded-[32px] bg-slate-50 p-8 shadow-lg">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-violet-500/15 text-violet-400">☁️</div>
                <h3 className="text-xl font-semibold text-slate-950">{text.cloudIntegration}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-600">{text.cloudIntegrationDesc}</p>
              </div>
              <div className="rounded-[32px] bg-slate-50 p-8 shadow-lg">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-emerald-500/15 text-emerald-400">🔒</div>
                <h3 className="text-xl font-semibold text-slate-950">{text.securePlatform}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-600">{text.securePlatformDesc}</p>
              </div>
            </div>
          </section>

          <section className="mt-16 rounded-[40px] bg-slate-950 p-8 text-slate-100 shadow-[0_30px_80px_rgba(15,23,42,0.25)]">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-cyan-400">{text.ready}</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">{text.readyDesc}</h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder={isArabic ? 'أدخل بريدك الإلكتروني...' : 'Enter your email...'}
                  className="min-w-0 rounded-3xl border border-slate-700 bg-slate-900 px-5 py-4 text-sm text-white outline-none placeholder:text-slate-500"
                />
                <button className="rounded-3xl bg-cyan-500 px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">{text.startFree}</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
