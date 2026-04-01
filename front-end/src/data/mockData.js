export const categories = ['Technology', 'Health', 'Energy', 'Finance', 'Retail'];
export const stages = ['Discovery', 'MVP', 'Growth', 'Scale'];

export const initialProjects = [
  {
    id: 1,
    name: 'Nova Health',
    founder: 'Mina Patel',
    category: 'Health',
    stage: 'Growth',
    iri: 82,
    status: 'High potential',
    description: 'A health-tech startup with strong traction in preventive care and subscription revenue.',
    revenue: 2300000,
    expenses: 1400000,
    growthRate: 0.22,
    marketShare: 12,
    marketVolatility: 24,
    competition: 34,
    teamStrength: 88,
    riskScore: 72,
    investment: 520000,
    annualCashFlow: 320000
  },
  {
    id: 2,
    name: 'Pulse AI',
    founder: 'Diego Vega',
    category: 'Technology',
    stage: 'MVP',
    iri: 73,
    status: 'Promising',
    description: 'AI-powered workflow automation for operational teams in mid-market software businesses.',
    revenue: 1650000,
    expenses: 980000,
    growthRate: 0.35,
    marketShare: 8,
    marketVolatility: 41,
    competition: 58,
    teamStrength: 76,
    riskScore: 64,
    investment: 420000,
    annualCashFlow: 235000
  },
  {
    id: 3,
    name: 'Green Grid',
    founder: 'Amira Nassar',
    category: 'Energy',
    stage: 'Scale',
    iri: 65,
    status: 'Review',
    description: 'Sustainable energy marketplace that connects clean infrastructure developers with investors.',
    revenue: 1980000,
    expenses: 1280000,
    growthRate: 0.18,
    marketShare: 15,
    marketVolatility: 29,
    competition: 46,
    teamStrength: 82,
    riskScore: 69,
    investment: 610000,
    annualCashFlow: 280000
  }
];

export const initialReports = [
  { id: 'R-102', title: 'Series A readiness', project: 'Nova Health', status: 'Ready', updated: 'Today' },
  { id: 'R-118', title: 'Market sizing', project: 'Pulse AI', status: 'Review', updated: '2 days ago' },
  { id: 'R-125', title: 'Risk assessment', project: 'Green Grid', status: 'Approved', updated: '1 week ago' }
];

export const initialStats = [
  { label: 'Projects', value: 24, delta: '+12%' },
  { label: 'Active deals', value: 8, delta: '+8%' },
  { label: 'IRI score', value: 78, delta: '+5%' },
  { label: 'Reports', value: 14, delta: '+20%' }
];
