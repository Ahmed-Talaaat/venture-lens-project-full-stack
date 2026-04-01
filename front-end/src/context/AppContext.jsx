import { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { categories, stages, initialProjects, initialReports } from '../data/mockData';
import api from '../services/api';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [projects, setProjects] = useState(initialProjects);
  const [reports] = useState(initialReports);
  const [token, setToken] = useState(() => {
    if (typeof window === 'undefined') return '';
    return localStorage.getItem('authToken') || '';
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    Boolean(typeof window !== 'undefined' && localStorage.getItem('authToken'))
  );
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');

  const login = (newToken = '') => {
    setIsAuthenticated(true);
    if (newToken) {
      setToken(newToken);
      if (typeof window !== 'undefined') {
        localStorage.setItem('authToken', newToken);
      }
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setToken('');
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
  };
  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  const toggleLanguage = () => setLanguage((current) => (current === 'en' ? 'ar' : 'en'));

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', theme === 'dark');
      document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = language === 'ar' ? 'ar' : 'en';
    }
  }, [theme, language]);

  useEffect(() => {
    if (!token) return;

    async function loadProjects() {
      try {
        const response = await api.get('/projects/all');
        const backendProjects = response.data.data || [];
        const mappedProjects = backendProjects.map((project) => convertBackendProject(project));
        setProjects(mappedProjects);
      } catch (error) {
        console.error('Failed to load projects', error);
      }
    }

    loadProjects();
  }, [token]);

  const convertBackendProject = (projectData, extra = {}) => {
    const name = projectData.title || extra.name || 'Untitled Project';
    const description = projectData.description || extra.summary || extra.description || 'No details provided yet.';
    const founder = projectData.founder?.name || projectData.founder || 'Founder';
    const category = extra.category || categories[Math.floor(Math.random() * categories.length)];
    const stage = extra.stage || stages[Math.floor(Math.random() * stages.length)];
    const iri = extra.iri ?? Math.max(45, Math.min(95, Math.round(Math.random() * 40 + 55)));
    const revenue = extra.revenue ?? Math.round(Math.random() * 1800000 + 600000);
    const expenses = extra.expenses ?? Math.round(revenue * (Math.random() * 0.6 + 0.25));
    const growthRate = extra.growthRate ?? Number((Math.random() * 0.3 + 0.1).toFixed(2));
    const marketVolatility = extra.marketVolatility ?? Math.round(Math.random() * 40 + 20);
    const competition = extra.competition ?? Math.round(Math.random() * 40 + 30);
    const riskScore = extra.riskScore ?? Math.round(Math.random() * 40 + 40);
    const teamStrength = extra.teamStrength ?? Math.round(Math.random() * 40 + 50);
    const investment = extra.investment ?? Math.round(Math.random() * 700000 + 150000);
    const annualCashFlow = extra.annualCashFlow ?? Math.max(0, revenue - expenses - Math.round(revenue * 0.1));

    return {
      _id: projectData._id || projectData.id,
      id: projectData._id || projectData.id,
      name,
      title: name,
      description,
      founder,
      category,
      stage,
      iri,
      status: extra.status || 'Draft',
      revenue,
      expenses,
      growthRate,
      marketShare: extra.marketShare ?? Math.round(Math.random() * 20 + 5),
      marketVolatility,
      competition,
      teamStrength,
      riskScore,
      investment,
      annualCashFlow
    };
  };

  const addProject = async (project) => {
    const newProject = {
      name: project.name,
      category: project.category,
      stage: project.stage,
      founder: project.founder || 'Founder',
      summary: project.summary,
      description: project.summary || project.description || project.name,
      iri: project.iri,
      revenue: project.revenue,
      expenses: project.expenses,
      growthRate: project.growthRate,
      marketShare: project.marketShare,
      marketVolatility: project.marketVolatility,
      competition: project.competition,
      teamStrength: project.teamStrength,
      riskScore: project.riskScore,
      investment: project.investment,
      annualCashFlow: project.annualCashFlow
    };

    if (token) {
      try {
        const response = await api.post('/projects/create', {
          title: newProject.name,
          description: newProject.description
        });
        const created = response.data.data;
        const savedProject = convertBackendProject(created, newProject);
        setProjects((current) => [...current, savedProject]);
        return savedProject;
      } catch (error) {
        console.error('Project creation failed', error);
        throw error;
      }
    }

    setProjects((current) => [
      ...current,
      {
        ...newProject,
        id: current.length ? current[current.length - 1].id + 1 : 1,
        status: 'Draft'
      }
    ]);
  };

  const createMarketAnalysis = async (payload) => {
    const response = await api.post('/market/create', payload);
    return response.data.data;
  };

  const getMarketAnalyses = async () => {
    const response = await api.get('/market/all');
    return response.data.data;
  };

  const getMarketAnalysisById = async (analysisId) => {
    const response = await api.get(`/market/${analysisId}`);
    return response.data.data;
  };

  const createFinancialAnalysis = async (payload) => {
    const response = await api.post('/financial/create', payload);
    return response.data.data;
  };

  const getFinancialAnalyses = async () => {
    const response = await api.get('/financial/all');
    return response.data.data;
  };

  const getFinancialAnalysisById = async (analysisId) => {
    const response = await api.get(`/financial/${analysisId}`);
    return response.data.data;
  };

  const createRiskAssessment = async (payload) => {
    const response = await api.post('/risk/create', payload);
    return response.data.data;
  };

  const getRiskAssessments = async () => {
    const response = await api.get('/risk/all');
    return response.data.data;
  };

  const getRiskAssessmentById = async (assessmentId) => {
    const response = await api.get(`/risk/${assessmentId}`);
    return response.data.data;
  };

  const getProjectScore = async (projectId) => {
    const response = await api.get(`/score/${projectId}/score`);
    return response.data.data;
  };

  const downloadProjectReport = async (projectId) => {
    const response = await api.get(`/projects/${projectId}/report`, { responseType: 'blob' });
    return response.data;
  };

  const getProjectById = (id) => {
    const requestedId = id?.toString();
    const numericId = Number(id);
    return projects.find(
      (project) =>
        project.id === numericId ||
        project.id?.toString() === requestedId ||
        project._id?.toString() === requestedId
    );
  };

  const stats = useMemo(
    () => [
      { label: 'Projects', value: projects.length, delta: '+12%' },
      { label: 'Active deals', value: 8, delta: '+8%' },
      { label: 'Average IRI', value: Math.round(projects.reduce((sum, item) => sum + item.iri, 0) / projects.length), delta: '+5%' },
      { label: 'Reports', value: reports.length, delta: '+20%' }
    ],
    [projects, reports.length]
  );

  const value = useMemo(
    () => ({
      projects,
      reports,
      stats,
      categories,
      stages,
      addProject,
      getProjectById,
      createMarketAnalysis,
      getMarketAnalyses,
      getMarketAnalysisById,
      createFinancialAnalysis,
      getFinancialAnalyses,
      getFinancialAnalysisById,
      createRiskAssessment,
      getRiskAssessments,
      getRiskAssessmentById,
      getProjectScore,
      downloadProjectReport,
      isAuthenticated,
      token,
      login,
      logout,
      theme,
      toggleTheme,
      language,
      toggleLanguage
    }),
    [projects, reports, stats, isAuthenticated, token, theme, language]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
