export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROJECTS = [
  {
    id: 'netflix',
    number: '01',
    layout: 'feature',
    title: 'Netflix Data Analysis & Trends',
    subtitle: 'Exploratory Data Analysis · Content Catalog',
    description:
      'Explored a Netflix titles dataset, handled missing values and examined yearly trends across movies and TV shows. Documented the analysis and observations in a Kaggle notebook.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Jupyter Notebook'],
    highlights: [
      'Audited missing values across metadata columns and standardized date fields.',
      'Compared yearly release trends between Movies and TV Shows using Pandas.',
      'Documented observations and reproducible code cells in a Kaggle notebook.',
    ],
    links: [
      {
        label: 'View Kaggle Notebook',
        href: 'https://www.kaggle.com/code/rmadeshwar/netflix-data-analysing-trends',
        variant: 'dark',
      },
    ],
  },
  {
    id: 'credit-card',
    number: '02',
    layout: 'offset',
    title: 'Credit Card Approval Analysis',
    subtitle: 'Visual Exploration · Applicant Demographics',
    description:
      'Explored applicant data through visualizations, comparing distributions across income types and gender, examining average income across age groups and studying age and employment patterns.',
    technologies: ['Python', 'Matplotlib', 'Seaborn'],
    highlights: [
      'Compared applicant distributions across income types and gender.',
      'Examined average income variations across age groups.',
      'Visualized age and employment patterns using Matplotlib and Seaborn.',
    ],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/rmadesh761-ops/credit-card-approval-analysis',
        variant: 'dark',
      },
      {
        label: 'Kaggle Notebook',
        href: 'https://www.kaggle.com/code/rmadeshwar/credit-card-approval-prediction',
        variant: 'light',
      },
    ],
  },
  {
    id: 'world-layoffs',
    number: '03',
    layout: 'reversed',
    title: 'World Layoffs: Data Cleaning & EDA',
    subtitle: 'SQL Pipeline · Workforce Trends',
    description:
      'Cleaned and analyzed a world layoffs dataset using SQL. Worked with duplicate removal, data standardization, missing values, date conversion, CTEs, aggregations and window functions to explore layoffs across companies, countries and years.',
    technologies: ['MySQL', 'SQL', 'Data Cleaning', 'Exploratory Data Analysis'],
    highlights: [
      'Preserved the source table and cleaned a working copy; used ROW_NUMBER() to identify duplicates, standardized labels, and converted text dates to DATE values.',
      'Reviewed missing values, filled some missing industry values, and removed records missing both layoff measures.',
      'Used CTEs, aggregations, and window functions to analyze layoffs by year and country, calculate monthly and rolling totals, and rank companies by year.',
      'Found 2022 had the highest yearly total in the analyzed results: 161,711 layoffs, excluding rows with missing dates.',
    ],
    links: [
      {
        label: 'View GitHub Repository',
        href: 'https://github.com/rmadesh761-ops/World-Layoffs',
        variant: 'dark',
      },
    ],
  },
];

export const APPROACH_STEPS = [
  {
    id: 'clean',
    num: '01',
    title: 'Data Cleaning',
    tag: 'Python · SQL',
    summary:
      'Inspecting raw tables for duplicate records, inconsistent text formatting, missing values, and unparsed date strings before any analysis begins.',
  },
  {
    id: 'query',
    num: '02',
    title: 'SQL & Structuring',
    tag: 'MySQL · CTEs',
    summary:
      'Writing readable staging pipelines, window functions, and grouped aggregations in MySQL to transform raw logs into structured analytical views.',
  },
  {
    id: 'explore',
    num: '03',
    title: 'Exploratory Analysis',
    tag: 'Pandas · NumPy',
    summary:
      'Using Pandas and NumPy to slice distributions, compare cohorts, and surface meaningful patterns across categories and time.',
  },
  {
    id: 'visualize',
    num: '04',
    title: 'Clear Visualization',
    tag: 'Matplotlib · Seaborn',
    summary:
      'Translating numerical findings into clean charts and documented notebooks so observations are easy to follow and verify.',
  },
];

export const SKILL_GROUPS = [
  {
    index: '01',
    category: 'Programming & Querying',
    items: ['Python', 'SQL', 'MySQL'],
  },
  {
    index: '02',
    category: 'Data Analysis Libraries',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    index: '03',
    category: 'Tools',
    items: ['Jupyter Notebook', 'VS Code', 'Git', 'GitHub'],
  },
  {
    index: '04',
    category: 'Core Knowledge',
    items: [
      'Data Cleaning',
      'Exploratory Data Analysis',
      'Data Visualization',
      'Mathematical Statistics',
      'Computer Fundamentals',
    ],
  },
];

export const EDUCATION = {
  degree: {
    period: '2024 – 2027',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Canara College, Mangalore, India',
    focus: 'Undergraduate coursework in programming, database management, statistics, and computer fundamentals alongside self-directed data analytics projects.',
  },
  diploma: {
    period: '20 September 2024 – 07 December 2024',
    title: 'Diploma in Python',
    institution: 'Manipal Institute of Computer Education, Mangaluru',
    duration: '75 hours',
    overall: '92% (A+)',
    theory: '96%',
    practical: '100%',
    project: 'Calculator Design (80%)',
  },
};

export const LANGUAGES = ['English', 'Tamil', 'Kannada', 'Hindi', 'Tulu'];

export const CONTACT = {
  name: 'R. Madesh Acharya',
  email: 'rmadesh761@gmail.com',
  phoneDisplay: '+91 9353928603',
  phoneHref: 'tel:+919353928603',
  location: 'Mangalore, India',
  linkedin: 'https://www.linkedin.com/in/rmadeshacharya/',
};
