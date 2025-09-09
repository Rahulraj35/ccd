// Mock data for PM internship portal

export const mockInternships = [
  {
    id: '1',
    title: 'Product Management Intern',
    company: 'TechFlow',
    location: 'San Francisco, CA',
    type: 'Remote',
    duration: '3 months',
    stipend: '$2,500/month',
    description: 'Join our product team to work on user-facing features and conduct market research for our B2B SaaS platform.',
    requirements: ['Currently pursuing MBA/Masters', 'Strong analytical skills', 'Experience with product tools'],
    skills: ['Product Strategy', 'Market Research', 'Analytics', 'User Experience'],
    applicationDeadline: '2025-01-15',
    postedDate: '2024-12-01',
    applicants: 47,
    logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop',
    featured: true
  },
  {
    id: '2',
    title: 'Associate Product Manager Intern',
    company: 'DataVibe',
    location: 'New York, NY',
    type: 'Hybrid',
    duration: '6 months',
    stipend: '$3,000/month',
    description: 'Work closely with senior PMs to define product roadmaps and analyze user feedback for our AI-powered analytics platform.',
    requirements: ['Computer Science or Business background', 'Knowledge of agile methodologies', 'SQL knowledge preferred'],
    skills: ['Roadmap Planning', 'Data Analysis', 'Agile', 'User Research'],
    applicationDeadline: '2025-01-20',
    postedDate: '2024-11-28',
    applicants: 63,
    logo: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&h=400&fit=crop',
    featured: false
  },
  {
    id: '3',
    title: 'Product Strategy Intern',
    company: 'GrowthLab',
    location: 'Austin, TX',
    type: 'On-site',
    duration: '4 months',
    stipend: '$2,800/month',
    description: 'Support product strategy initiatives and competitive analysis for our fintech startup focused on small business lending.',
    requirements: ['Business or Finance background', 'Strong presentation skills', 'Interest in fintech'],
    skills: ['Strategy', 'Competitive Analysis', 'Fintech', 'Presentations'],
    applicationDeadline: '2025-01-25',
    postedDate: '2024-11-25',
    applicants: 29,
    logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=400&h=400&fit=crop',
    featured: true
  },
  {
    id: '4',
    title: 'Digital Product Intern',
    company: 'MediaCorp',
    location: 'Los Angeles, CA',
    type: 'Remote',
    duration: '3 months',
    stipend: '$2,200/month',
    description: 'Join our digital products team to help launch new streaming features and analyze user engagement metrics.',
    requirements: ['Marketing or Communications background', 'Creative thinking', 'Basic analytics knowledge'],
    skills: ['Digital Products', 'User Engagement', 'Content Strategy', 'Analytics'],
    applicationDeadline: '2025-02-01',
    postedDate: '2024-11-22',
    applicants: 38,
    logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop',
    featured: false
  },
  {
    id: '5',
    title: 'Product Operations Intern',
    company: 'CloudSync',
    location: 'Seattle, WA',
    type: 'Hybrid',
    duration: '5 months',
    stipend: '$3,200/month',
    description: 'Support product operations and cross-functional initiatives for our enterprise cloud storage solution.',
    requirements: ['Engineering or Business background', 'Process improvement mindset', 'Communication skills'],
    skills: ['Operations', 'Process Optimization', 'Cross-functional', 'Cloud Technologies'],
    applicationDeadline: '2025-01-30',
    postedDate: '2024-11-20',
    applicants: 52,
    logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=400&fit=crop',
    featured: false
  }
];

export const mockCompanies = [
  {
    id: '1',
    name: 'TechFlow',
    logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop',
    description: 'Leading B2B SaaS platform helping businesses streamline their workflows.',
    size: '200-500 employees',
    founded: '2018',
    location: 'San Francisco, CA',
    website: 'techflow.com',
    openPositions: 3
  },
  {
    id: '2',
    name: 'DataVibe',
    logo: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&h=400&fit=crop',
    description: 'AI-powered analytics platform for enterprise data insights.',
    size: '100-200 employees',
    founded: '2020',
    location: 'New York, NY',
    website: 'datavibe.com',
    openPositions: 2
  },
  {
    id: '3',
    name: 'GrowthLab',
    logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=400&h=400&fit=crop',
    description: 'Fintech startup revolutionizing small business lending.',
    size: '50-100 employees',
    founded: '2021',
    location: 'Austin, TX',
    website: 'growthlab.com',
    openPositions: 1
  }
];

export const mockApplications = [
  {
    id: '1',
    internshipId: '1',
    applicantName: 'John Doe',
    email: 'john@email.com',
    phone: '(555) 123-4567',
    resume: 'john_doe_resume.pdf',
    coverLetter: 'Passionate about product management with experience in user research...',
    status: 'Under Review',
    appliedDate: '2024-12-02'
  }
];

export const mockStats = {
  totalInternships: 45,
  activeApplications: 234,
  companiesHiring: 28,
  successfulPlacements: 186
};