/**
 * Verified Fallback Data for Gideon Raj Portfolio
 * Ensures zero empty sections, zero layout voids, and maximum resilience.
 */

export const DEFAULT_PROFILE = {
  name: 'Dakkumalla Gideon Raj',
  role: 'Software Developer | Web & Mobile Application Developer | Data Analytics Enthusiast',
  tagline: 'Passionate about building responsive web applications, developing backend systems, and transforming data into meaningful insights.',
  about: 'I am a Software Developer and aspiring Data Analytics professional passionate about building responsive web applications, developing backend systems, creating mobile applications and transforming data into meaningful insights. With experience working with React.js, PHP, Laravel, MySQL, Flutter, Dart and Python, I enjoy developing practical digital solutions, exploring new technologies and solving real-world problems. I am continuously improving my technical skills and looking for opportunities to contribute to real-world projects, collaborate with development teams and grow as a software professional.',
  email: 'gideongideon909@gmail.com',
  phone: '',
  location: 'Hyderabad, India',
  availability: 'OPEN TO INTERNSHIPS & FULL-TIME OPPORTUNITIES',
  years_experience: 0,
  github_url: 'https://github.com/Gideonraj',
  linkedin_url: 'https://linkedin.com/in/gideonraj',
  twitter_url: '',
  resume_path: '/Portfolie/backend/uploads/profile/Gideon_Raj_Resume.pdf'
};

export const DEFAULT_HERO = {
  badge_text: 'OPEN TO INTERNSHIPS & FULL-TIME OPPORTUNITIES',
  greeting: 'Hello, I am Gideon Raj',
  headline: 'Building Digital Experiences.',
  subheadline: 'I develop responsive web applications, scalable backend solutions and cross-platform mobile applications.',
  primary_cta_text: 'Explore Projects',
  primary_cta_url: '#projects',
  secondary_cta_text: 'Contact Me',
  secondary_cta_url: '#contact'
};

export const DEFAULT_ABOUT = {
  title: 'About Me',
  intro: 'I am a Software Developer and aspiring Data Analytics professional passionate about building responsive web applications, developing backend systems, creating mobile applications and transforming data into meaningful insights.',
  technical_background: 'With experience working with React.js, PHP, Laravel, MySQL, Flutter, Dart and Python, I enjoy developing practical digital solutions, exploring new technologies and solving real-world problems.',
  software_interests: 'Full-stack web engineering, MVC architectures, relational database schema design, cross-platform mobile apps with Flutter, and data analytics with exploratory modeling and interactive visual dashboards.',
  career_objectives: 'Seeking internship and entry-level full-time opportunities in Software Development or Data Analytics to contribute to real-world projects, collaborate with development teams and grow as a software professional.',
  education_summary: 'B.Tech in Computer Science & Data Science at Guru Nanak Institutions Technical Campus, JNTUH (2024 – Present).',
  location: 'Hyderabad, India'
};

export const DEFAULT_SKILLS = [
  // Programming
  { id: 130, name: 'Python', category: 'Programming', icon: 'FileCode2', proficiency: 88, display_order: 1 },
  { id: 131, name: 'JavaScript', category: 'Programming', icon: 'Code', proficiency: 90, display_order: 2 },
  { id: 132, name: 'Dart', category: 'Programming', icon: 'Code2', proficiency: 82, display_order: 3 },

  // Frontend
  { id: 133, name: 'React.js', category: 'Frontend', icon: 'Layers', proficiency: 92, display_order: 1 },
  { id: 134, name: 'Vite', category: 'Frontend', icon: 'Zap', proficiency: 90, display_order: 2 },
  { id: 135, name: 'HTML5', category: 'Frontend', icon: 'FileCode', proficiency: 95, display_order: 3 },
  { id: 136, name: 'CSS3', category: 'Frontend', icon: 'Palette', proficiency: 92, display_order: 4 },
  { id: 137, name: 'Tailwind CSS', category: 'Frontend', icon: 'Brush', proficiency: 94, display_order: 5 },

  // Backend
  { id: 138, name: 'PHP', category: 'Backend', icon: 'Server', proficiency: 86, display_order: 1 },
  { id: 139, name: 'Laravel', category: 'Backend', icon: 'Boxes', proficiency: 84, display_order: 2 },
  { id: 140, name: 'REST APIs', category: 'Backend', icon: 'Cpu', proficiency: 88, display_order: 3 },

  // Database
  { id: 141, name: 'MySQL', category: 'Database', icon: 'Database', proficiency: 88, display_order: 1 },
  { id: 142, name: 'SQL queries', category: 'Database', icon: 'Table', proficiency: 90, display_order: 2 },
  { id: 143, name: 'Database design', category: 'Database', icon: 'Workflow', proficiency: 85, display_order: 3 },

  // Mobile
  { id: 144, name: 'Flutter', category: 'Mobile', icon: 'Smartphone', proficiency: 82, display_order: 1 },
  { id: 145, name: 'Dart', category: 'Mobile', icon: 'Code2', proficiency: 82, display_order: 2 },

  // Data Analytics & AI
  { id: 146, name: 'Exploratory Data Analysis', category: 'Data Analytics & AI', icon: 'LineChart', proficiency: 88, display_order: 1 },
  { id: 147, name: 'Data Visualization', category: 'Data Analytics & AI', icon: 'PieChart', proficiency: 90, display_order: 2 },
  { id: 148, name: 'Tableau', category: 'Data Analytics & AI', icon: 'BarChart3', proficiency: 85, display_order: 3 },
  { id: 149, name: 'Excel', category: 'Data Analytics & AI', icon: 'Sheet', proficiency: 92, display_order: 4 },
  { id: 150, name: 'Pandas', category: 'Data Analytics & AI', icon: 'Binary', proficiency: 86, display_order: 5 },
  { id: 151, name: 'GenAI-assisted Analytics', category: 'Data Analytics & AI', icon: 'Sparkles', proficiency: 85, display_order: 6 },
  { id: 152, name: 'Predictive Modeling concepts', category: 'Data Analytics & AI', icon: 'BrainCircuit', proficiency: 80, display_order: 7 },

  // Cloud & Tools
  { id: 153, name: 'AWS', category: 'Cloud & Tools', icon: 'Cloud', proficiency: 85, display_order: 1 },
  { id: 154, name: 'Git', category: 'Cloud & Tools', icon: 'GitBranch', proficiency: 90, display_order: 2 },
  { id: 155, name: 'GitHub', category: 'Cloud & Tools', icon: 'Github', proficiency: 92, display_order: 3 },
  { id: 156, name: 'VS Code', category: 'Cloud & Tools', icon: 'Terminal', proficiency: 95, display_order: 4 },
  { id: 157, name: 'XAMPP', category: 'Cloud & Tools', icon: 'HardDrive', proficiency: 90, display_order: 5 }
];

export const DEFAULT_PROJECTS = [
  {
    id: 1,
    title: 'AI Credit Card Delinquency Risk Analysis',
    slug: 'ai-credit-card-delinquency-risk-analysis',
    description: 'An AI-powered analytics framework designed to analyze customer delinquency risk, identify important risk indicators, segment customers and develop an AI-assisted collections strategy.',
    long_description: 'A comprehensive financial risk analytics framework developed using Python. It conducts Exploratory Data Analysis (EDA) on financial datasets, identifies key delinquent indicators, performs customer segmentation, implements predictive risk scoring concepts, and designs an AI-assisted collections workflow with responsible AI fairness considerations.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tech_stack: 'Python, EDA, GenAI, Predictive Modeling, Responsible AI',
    github_url: 'https://github.com/Gideonraj/ai-credit-card-delinquency-risk-analysis',
    live_url: '',
    category: 'Data Analytics & AI',
    featured: 1,
    display_order: 1
  },
  {
    id: 2,
    title: 'E-Commerce Website',
    slug: 'e-commerce-website',
    description: 'A responsive multi-page e-commerce application with product listings, shopping cart and checkout functionality.',
    long_description: 'An end-to-end e-commerce web platform built with a component-driven React.js frontend, styled with Tailwind CSS, and powered by relational MySQL persistence. Features product catalogs, multi-criteria filtering, cart state management, checkout validation, and responsive mobile layouts.',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80',
    tech_stack: 'React.js, Tailwind CSS, JavaScript, MySQL',
    github_url: 'https://github.com/Gideonraj',
    live_url: '',
    category: 'Full Stack',
    featured: 1,
    display_order: 2
  },
  {
    id: 3,
    title: 'To-Do List Web App',
    slug: 'todo-list-web-app',
    description: 'Clean and intuitive task management web application with category filtering and local storage persistence.',
    long_description: 'A responsive client-side task manager engineered in vanilla JavaScript, HTML5, and CSS3. Supports adding, editing, completing, and removing tasks with categorical status filters (All, Active, Completed) and persistent LocalStorage state retention across browser sessions.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1200&q=80',
    tech_stack: 'HTML, CSS, JavaScript',
    github_url: 'https://github.com/Gideonraj',
    live_url: '',
    category: 'Frontend',
    featured: 0,
    display_order: 3
  },
  {
    id: 4,
    title: 'Expense Tracker App',
    slug: 'expense-tracker-app',
    description: 'Personal finance tracking web application with interactive spending visualizations and category-wise summaries.',
    long_description: 'An interactive budgeting and finance tracking application developed in React.js utilizing React hooks for centralized state management. Provides income and expense ledgering, category-wise breakdowns, and dynamic monthly spending trends visualized with Chart.js.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    tech_stack: 'React.js, JavaScript, CSS, Chart.js',
    github_url: 'https://github.com/Gideonraj',
    live_url: '',
    category: 'Frontend',
    featured: 1,
    display_order: 4
  },
  {
    id: 5,
    title: 'Financial Data Analysis',
    slug: 'financial-data-analysis',
    description: 'Comprehensive financial dataset exploration featuring data cleaning, outlier detection, and Tableau dashboards.',
    long_description: 'An analytical data pipeline executed using Python, Pandas, and Excel. Performs structured data wrangling, outlier detection, and statistical evaluation of spending and revenue trends, complemented by interactive visual dashboards designed in Tableau.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    tech_stack: 'Python, Pandas, EDA, Excel, Tableau',
    github_url: 'https://github.com/Gideonraj',
    live_url: '',
    category: 'Data Analytics & AI',
    featured: 1,
    display_order: 5
  },
  {
    id: 6,
    title: 'Healthcare Data Analysis',
    slug: 'healthcare-data-analysis',
    description: 'Exploratory data analysis on healthcare records to evaluate patient outcomes and identify key risk factors.',
    long_description: 'An analytical investigation into clinical and patient outcome records using Python and Excel. Involves systematic data cleaning, outlier treatment, feature correlation, risk factor identification, and structured summary reporting.',
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
    tech_stack: 'Python, EDA, Excel',
    github_url: 'https://github.com/Gideonraj',
    live_url: '',
    category: 'Data Analytics & AI',
    featured: 0,
    display_order: 6
  }
];

export const DEFAULT_EDUCATION = [
  {
    id: 1,
    institution: 'Guru Nanak Institutions Technical Campus, JNTUH',
    degree: 'B.Tech',
    field: 'Computer Science & Data Science',
    start_year: '2024',
    end_year: 'Present',
    description: 'Undergraduate program focused on Computer Science fundamentals, Data Science, Software Engineering, Algorithms, Web & Mobile Application Development, and Database Systems.',
    highlights: ['Core CS & Data Science', 'Algorithms & Database Systems', 'Active Engineering Student']
  },
  {
    id: 2,
    institution: 'Narayana Jr. College',
    degree: 'Class XII',
    field: 'Intermediate (MPC)',
    start_year: '2022',
    end_year: '2024',
    description: 'Senior Secondary Education with specialization in Mathematics, Physics, and Chemistry.',
    highlights: ['Mathematics & Physics Focus', 'Strong Analytical Foundation']
  },
  {
    id: 3,
    institution: 'Zenas High School',
    degree: 'Class X',
    field: 'Secondary School Certificate',
    start_year: '2021',
    end_year: '2022',
    description: 'Secondary School Certificate with strong academic foundation in Mathematics and Physical Sciences.',
    highlights: ['Distinction Academic Record', 'Foundational Mathematics']
  }
];

export const DEFAULT_CERTIFICATIONS = [
  {
    id: 1,
    title: 'Tata GenAI Powered Data Analytics',
    organization: 'Tata iQ',
    issue_date: 'February 2026',
    description: 'Industry virtual training program in financial services analytics, GenAI-powered delinquency risk evaluation, predictive scoring, and responsible AI.',
    credential_url: '',
    skills_covered: ['GenAI Analytics', 'Delinquency Risk Scoring', 'Financial Modeling', 'Responsible AI']
  },
  {
    id: 2,
    title: 'Data Analytics Job Simulation',
    organization: 'Deloitte Australia',
    issue_date: 'February 2026',
    description: 'Forensic Technology Practice job simulation covering Excel forensic data cleaning, business analytics, and interactive Tableau dashboards.',
    credential_url: '',
    skills_covered: ['Forensic Data Cleaning', 'Tableau Dashboards', 'Business Intelligence', 'Excel Modeling']
  }
];

export const DEFAULT_EXPERIENCE = [
  {
    id: 1,
    organization: 'Tata iQ',
    position: 'Data Analytics & AI Simulation Participant',
    type: 'Industry Virtual Training Simulation',
    technologies: 'Python, Exploratory Data Analysis, GenAI, Delinquency Risk Scoring, Responsible AI',
    start_date: 'February 2026',
    end_date: 'February 2026',
    currently_working: 0,
    description: 'Completed comprehensive industry virtual training simulation focusing on AI credit card delinquency risk evaluation, customer segment profiling, and AI-assisted collections strategies with responsible AI practices.'
  },
  {
    id: 2,
    organization: 'Deloitte Australia',
    position: 'Data Analytics Job Simulation Participant',
    type: 'Job Simulation via Forage',
    technologies: 'Excel, Tableau, Forensic Technology, Data Analytics, Dashboard Design',
    start_date: 'February 2026',
    end_date: 'February 2026',
    currently_working: 0,
    description: 'Participated in the Forensic Technology Practice simulation involving structured data cleaning in Excel, analytical interpretation of financial operations, and authoring interactive Tableau visual dashboards for executive review.'
  }
];
