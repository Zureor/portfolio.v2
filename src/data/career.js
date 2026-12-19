// Career facts shared by the About page and the generated CV (scripts/generate-cv.mjs).
// Edit here once; both update. Items can be left off the CV only, never reworded for it.

export const summary =
  'Systems developer who builds internal tools, live dashboards and reporting automation, taking each system from requirements to production on PostgreSQL and AWS. Background in business intelligence and data analytics, with published research in explainable machine learning.';

// Used by the CV's contact strip.
export const contact = {
  email: 'ev1shoaib@gmail.com',
  phone: '+880 1601 269544',
  location: 'Gulshan, Dhaka, Bangladesh',
  web: 'ev1shoaib.com',
  github: 'github.com/Zureor',
  linkedin: 'linkedin.com/in/md-shoaib-rana-28928b215',
};

export const experience = [
  {
    id: 'pacd-dev',
    period: '10/2026 - Present',
    role: 'Packaging Infrastructure System Developer',
    org: 'PAC-D, Allport Cargo Services USA',
    location: 'Remote',
    url: 'https://allportcs.com/pac-d/',
    points: [
      "Develops the team's new internal systems, taking each project from requirements to production.",
      'Replaced most of the traditional Excel reporting with live dashboards backed by PostgreSQL and hosted on AWS.',
      'Designed, built and deployed Carton Connect single-handedly: a carton ordering and supply portal used by factories, garment suppliers, packaging suppliers, PAC-D and Primark.',
    ],
  },
  {
    id: 'pacd',
    period: '06/2025 - 09/2026',
    role: 'Packaging Coordinator',
    org: 'PAC-D, Allport Cargo Services USA',
    location: 'Remote',
    url: 'https://allportcs.com/pac-d/',
    points: [
      'Quality-controlled packaging and shipments for six Southeast Asian countries.',
      'Analysed operational data and produced supplier, client and internal reports using Python, Excel VBA and PowerPoint.',
      "Replaced legacy Excel VBA reporting with a Python system that auto-generates every supplier's monthly report and raw data, adding an expanded KPI set, visual analytics and multi-year trend analysis in place of single-month tables.",
      'Built an automated Power Automate pipeline that distributes the monthly reports to every supplier without manual handling.',
      'Developed a web-based carton price calculator and a shipment label generator, standardising labelling across suppliers in all six countries.',
    ],
  },
  {
    id: 'ibcs',
    period: '06/2024 - 07/2025',
    role: 'Course Coordinator & Digital Marketing Executive',
    org: 'IBCS-PRIMAX Software (Bangladesh) Limited',
    url: 'https://www.ibcs-primax.com/',
    location: 'Dhaka',
    points: [
      'Helped the company qualify as an approved training provider for the IsDB-BISEW IT Scholarship Programme, and won Pragati Life Insurance PLC as a corporate training client.',
      'Engineered an interactive, website-style digital course catalog that clarified prerequisites and key insights, increasing client inquiries and course sign-ups by 30%.',
      'Rewrote and updated outdated curricula across several courses.',
      'Coordinated course schedules and trainee communications (largely polytechnic students); ran social media, inquiries and campaign artwork.',
    ],
  },
  {
    id: 'freelance',
    period: '06/2023 - 04/2024',
    role: 'Freelance Web Developer',
    org: 'Self-employed',
    location: 'Remote',
    points: [
      'Custom, responsive website design and development, e-commerce builds with secure payment gateways, and ongoing site maintenance.',
    ],
  },
  {
    id: 'gamex',
    cv: false, // Left off the CV to keep it to two pages; stays on the About page.
    period: '07/2022 - 04/2023',
    role: 'Junior Software Developer (Intern)',
    org: 'GameX Ltd',
    location: 'Dhaka',
    points: [
      'Built Unreal Engine blueprints for game mechanics, produced 3D assets, and contributed gameplay design proposals.',
    ],
  },
  {
    id: 'itbd',
    cv: false, // Left off the CV to keep it to two pages; stays on the About page.
    period: '11/2021 - 03/2022',
    role: 'Network Engineer (Intern)',
    org: 'IT Bangladesh',
    url: 'https://itbangladesh.sites.bd/',
    location: 'Dhaka',
    points: [
      'Configured Cisco routers and routing protocols, developed network simulations for scenario testing, and assisted in troubleshooting.',
    ],
  },
];

export const publication = {
  year: '2026',
  authors: 'Rahman, M. M., Shacho, M. S. A., Rana, M. S., & Das, P. K.',
  paperTitle:
    'A Sensitivity-Optimised Ensemble Framework for Explainable Chronic Kidney Disease Screening',
  venue:
    '2026 International Conference on Circuit, Systems and Communication (ICCSC), Fez, Morocco, 2-3 July 2026. Published by IEEE.',
  doi: '10.1109/ICCSC71566.2026.11650312',
  orcid: 'https://orcid.org/0009-0003-4017-1920',
  status: 'Published',
  contribution:
    'Led the technical work: research concept, model design and implementation of the sensitivity-optimised ensemble, explainability analysis and reference framework.',
};

export const affiliation = {
  period: '05/2025 - Present',
  role: 'Presenter & International Communicator',
  org: 'RoboLife Technologies',
};

export const skillGroups = [
  {
    id: 'web',
    name: 'Web & Cloud',
    items: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'AWS',
      'Docker',
      'Infrastructure as code (AWS CDK)',
      'Automated testing',
    ],
  },
  {
    id: 'programming',
    name: 'Programming',
    items: [
      'Python',
      'pandas',
      'NumPy',
      'matplotlib',
      'SQL',
      'C++',
      'C#',
      'JavaScript',
      'HTML/CSS',
    ],
  },
  {
    id: 'analytics',
    name: 'Analytics & BI',
    items: [
      'Power BI',
      'Excel (advanced)',
      'VBA / macros',
      'Dashboard & KPI design',
      'Reporting automation',
      'Data cleaning',
    ],
  },
  {
    id: 'ai',
    name: 'AI & Machine Learning',
    items: [
      'Prompt engineering',
      'LLM APIs (OpenAI, Claude, Gemini)',
      'RAG',
      'AI agents & chatbots',
      'scikit-learn',
      'Explainable AI (SHAP)',
      'AI-assisted development',
    ],
  },
  {
    id: 'automation',
    name: 'Automation',
    items: [
      'Power Automate',
      'Python scripting',
      'Email & document workflows',
      'Internal web tools',
      'WSL2 integration',
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    items: [
      'Git',
      'Cisco networking',
      'Photoshop & Lightroom',
      'Cinema 4D',
      'Unreal Engine',
      'Canva',
    ],
  },
];

export const education = [
  {
    id: 'bsc',
    period: '2022 - 2026',
    qualification: 'BSc in Computer Science & Engineering',
    institution: 'Southeast University',
    grade: '3.71',
    gradeLabel: 'CGPA',
  },
  {
    id: 'diploma',
    period: '2017 - 2021',
    qualification: 'Diploma in Computer Technology',
    institution: 'Dhaka Polytechnic Institute',
    grade: '3.31',
    gradeLabel: 'CGPA',
  },
  {
    id: 'ssc',
    period: '2017',
    qualification: 'SSC, Science',
    institution: 'Rayhan School & College',
    grade: '5.00',
    gradeLabel: 'GPA',
  },
];

export const certifications = [
  {
    id: 'qa',
    year: '2025',
    name: 'Quality Assurance and Software Testing',
    issuer: 'ICT Division, Bangladesh',
    programme: 'Enhancing Digital Government and Economy (EDGE) Project',
  },
  {
    id: 'ccna',
    year: '2022',
    name: 'Cisco Certified Network Associate',
    issuer: 'IT Bangladesh',
  },
  {
    id: 'gamedev',
    year: '2022',
    name: 'Mobile Game Development (Cross Platform)',
    issuer: 'ICT Division, Bangladesh',
    programme: 'Skill Development for Mobile Game and Application Project',
  },
];

// Skills left off the CV to keep it to two pages. They stay on the About page.
export const cvHiddenSkills = ['Canva', 'Cinema 4D', 'Unreal Engine', 'Photoshop & Lightroom'];

// Case studies the CV links to. NotOnlyTV stays off the CV by choice.
export const selectedProjects = [
  {
    id: 'carton-connect',
    title: 'Carton Connect',
    line: "The carton ordering and supply portal for Primark's export carton programme, built solo and load-tested against ten million order lines.",
    url: 'https://ev1shoaib.com/projects/carton-connect/',
  },
  {
    id: 'liminal',
    title: 'liminal',
    line: 'A Python library that calibrates LLM judges against human labels using Item Response Theory, treating each judge as a measured instrument rather than an oracle.',
    url: 'https://ev1shoaib.com/projects/liminal/',
  },
];
