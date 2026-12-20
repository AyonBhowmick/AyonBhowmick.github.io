// =====================================================================
// ALL the text on the site lives in this file.
// Edit the values below, save, commit and push. Vercel and GitHub Pages
// rebuild the site automatically.
// =====================================================================

import type {
  About, Achievement, Contact, EducationItem, ExperienceItem, Fact, NavLink, Orbit,
  Profile, Project, Publication, SkillGroup, WorkInProgress,
} from './types';

export const site = {
  url: 'https://ayon-bhowmick-portfolio.vercel.app/',
};

export const profile: Profile = {
  name: 'Ayon Kumar Bhowmick Ovi',
  shortName: 'Ayon Bhowmick',
  initials: 'AB',
  status: 'Open to internships & entry-level roles',
  // big statement in the hero; the middle part gets the gradient
  headline: ['I build software and', 'explainable AI', 'people can trust.'],
  nameMain: 'Ayon Kumar Bhowmick', // shown in white
  nameAccent: 'Ovi', // shown with the violet-pink gradient
  role: ['Software development', 'Explainable ML'],
  lead:
    'I build software (desktop apps, web platforms and databases) and do machine-learning research focused on explainable models for health, energy and finance.',
  email: 'ayon312002@gmail.com',
  location: 'Dhaka, Bangladesh',
  github: 'https://github.com/AyonBhowmick',
  githubLabel: 'github.com/AyonBhowmick',
  linkedin: 'https://www.linkedin.com/in/ayon-bhowmick/',
  linkedinLabel: 'linkedin.com/in/ayon-bhowmick',
  cv: '/assets/Ayon_CV.pdf',
  // the small code card on the photo
  codeCard: [
    ['focus', '"AI/ML · Software"'],
    ['papers', '3'],
    ['openTo', '"Internships"'],
  ],
};

// Hero animation: words typed under your name, and the skills that circle your photo.
export const orbit: Orbit = {
  roles: ['Software Developer', 'ML Researcher', 'Explainable AI builder', 'Data Analyst'],
  inner: ['Python', 'R', 'C++', 'SQL'],
  outer: ['PyTorch', 'Next.js', 'React', 'SHAP', 'Java', 'C#'],
};

// Results that scroll across the screen under the hero.
export const results: string[] = [
  '3 IEEE conference papers',
  'R² 0.984 · hockey win prediction',
  '88.54% CNN test accuracy',
  '4,269 loan applications analysed',
  'Per-class F1 up to 0.99',
  '582 team-seasons scraped',
  '80+ requirements in the MotoHub PRD',
  'CGPA 3.71 / 4.00',
];

// The four numbers shown under the hero.
export const facts: Fact[] = [
  { value: '3.71', label: 'CGPA at AIUB', note: 'out of 4.00' },
  { value: '3', label: 'Conference papers', note: '1 published · 2 accepted' },
  { value: 'IEEE', label: 'Student Member', note: 'AIUB Student Branch · 2026 – Present' },
  { value: '10', label: 'Projects', note: 'software · data science · deep learning' },
];

export const navLinks: NavLink[] = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const about: About = {
  paragraphs: [
    "I'm studying for a B.Sc in Computer Science and Engineering at American International University-Bangladesh (AIUB), where I've been since January 2023.",
    'I want to start my career in a challenging role where I can apply software development, machine learning and data analysis to real problems, working alongside experienced engineers and learning modern tools and industry practice.',
    'Long term, I want to become a skilled and dependable engineer who contributes to useful, high-quality products.',
  ],
  now: [
    'Researching explainable machine learning for health, energy and finance',
    'Looking for an internship or entry-level role in software, ML, data or QA',
    'Student Member, IEEE AIUB Student Branch',
  ],
};

export const researchInterests: string[] = [
  'Machine Learning', 'Deep Learning', 'Explainable AI', 'Data Analytics', 'Natural Language Processing',
  'Computer Vision', 'Data Mining', 'Business Intelligence', 'Data Science',
];

// "me" is your name exactly as it appears in the author list (shown in bold).
// status: 'published' shows a DOI link; 'accepted' shows a badge only.
export const publications: Publication[] = [
  {
    status: 'published',
    badge: 'Published · IEEE',
    title:
      'Daily Peak Demand Forecasting in Bangladesh: A Leakage-Aware Comparison of Machine Learning, Deep Learning, and a Hybrid RF–Naive Model',
    authors: ['D. P. Karmakar', 'A. K. B. Ovi', 'T. B. Jenny', 'M. M. Hasan'],
    me: 'A. K. B. Ovi',
    field: 'Energy',
    methods: ['Machine learning', 'Deep learning', 'Hybrid RF–Naive', 'Leakage-aware evaluation'],
    venue:
      '2026 International Conference on Power, Electronics, Communications, Computing, and Intelligent Infrastructure (PECCII)',
    place: 'Pabna, Bangladesh, 2026, pp. 1–6',
    doi: '10.1109/PECCII70991.2026.11661966',
  },
  {
    status: 'accepted',
    badge: 'Accepted · Oral presentation',
    title:
      'An Explainable Stacking Ensemble Framework with SMOTE for Loan Approval Prediction: A CIBIL-Centric Interpretability Analysis',
    authors: ['A. K. B. Ovi', 'S. K. B. Shanto', 'B. K. Bhawmick'],
    me: 'A. K. B. Ovi',
    field: 'Finance',
    methods: ['Stacking ensemble', 'SMOTE', 'Explainable AI', 'CIBIL score analysis'],
    venue: '2026 IEEE 8th International Conference on Sustainable Technologies for Industry 5.0 (STI)',
    place: 'Dhaka, Bangladesh, 2026 (to appear)',
  },
  {
    status: 'accepted',
    badge: 'Accepted · ICREST 2027',
    title:
      'Explainable Machine Learning for Early Dengue Detection Using Routine Blood Parameters: A CTGAN-Balanced Stacking Framework',
    authors: ['A. K. B. Ovi', 'S. K. B. Shanto', 'B. K. Bhawmick', 'D. J. Gomes'],
    me: 'A. K. B. Ovi',
    field: 'Health',
    methods: ['Stacking ensemble', 'CTGAN', 'Explainable AI', 'Routine blood tests'],
    venue: '5th International Conference on Robotics, Electrical and Signal Processing Techniques (ICREST)',
    place: 'Dhaka, Bangladesh, 2027 (to appear)',
  },
];

// Papers submitted and waiting for a decision. Leave the list empty to hide the section.
// Papers submitted and waiting for a decision. Leave the list empty to hide the section.
export const underReview: WorkInProgress[] = [];

// Manuscripts still being written. Leave the list empty to hide the section.
export const inPreparation: WorkInProgress[] = [];

// Screenshots live in public/img/projects/. Each one has a full-size file
// (name.webp) and a small one for the card (name-sm.webp).
// "contain: true" shows the whole image instead of cropping it.
// "schema" draws a small diagram of the tables when there are no screenshots.
export const projects: Project[] = [
  {
    title: 'Kitroom BD',
    slug: 'kitroom-bd', // page address: /projects/kitroom-bd/
    kind: 'Full-stack web',
    category: 'Web',
    featured: true,
    metric: { value: '47', label: 'football kits in the catalogue' },
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'Zustand'],
    description:
      'An online football jersey shop for Bangladesh. Customers pick a size, add a name and number, and order with Cash on Delivery, while staff manage orders, stock, banners and reviews in an admin panel.',
    highlights: ['"Find my size" helper based on height and weight', 'Stock per size, updated in the same transaction as the order', 'Admin panel with roles and permissions'],
    demo: 'https://kitroom-bd.vercel.app', // live site (private repo)
    shots: [
      { src: 'kitroom-1', alt: 'Home page with offers', w: 800, h: 500 },
      { src: 'kitroom-2', alt: 'Shop with team filters', w: 800, h: 500 },
      { src: 'kitroom-3', alt: 'Product page with size picker', w: 800, h: 500 },
      { src: 'kitroom-4', alt: 'Find my size', w: 800, h: 500 },
      { src: 'kitroom-5', alt: 'Custom team kit quote', w: 800, h: 500 },
    ],
  },
  {
    title: 'SkillSwap Connect',
    slug: 'skillswap-connect', // page address: /projects/skillswap-connect/
    kind: 'Web platform',
    category: 'Web',
    featured: true,
    metric: { value: '3 roles', label: 'Learner, Mentor and Admin' },
    tech: ['PHP', 'MongoDB', 'JavaScript', 'HTML', 'CSS'],
    description:
      'A web platform that connects learners and mentors for skill exchange and paid courses, with separate roles for Learners, Mentors and Admins.',
    highlights: ['Course requests and messaging', 'Progress tracking', 'Certificate generation'],
    repo: 'https://github.com/AyonBhowmick/SkillSwap-Connect',
    demo: 'https://skillswap-connect-five.vercel.app', // live demo (optional field)
    shots: [
      { src: 'skillswap-1', alt: 'Home page', w: 800, h: 448 },
      { src: 'skillswap-2', alt: 'Browse and request skills', w: 800, h: 454 },
      { src: 'skillswap-3', alt: 'Learner dashboard', w: 800, h: 363 },
      { src: 'skillswap-4', alt: 'Chat with a mentor', w: 800, h: 505 },
      { src: 'skillswap-5', alt: 'Admin dashboard', w: 800, h: 453 },
      { src: 'skillswap-6', alt: 'User management', w: 800, h: 455 },
      { src: 'skillswap-7', alt: 'Skill swap requests', w: 800, h: 454 },
    ],
  },
  {
    title: 'MotoHub E-Commerce Platform',
    slug: 'motohub-ecommerce', // page address: /projects/motohub-ecommerce/
    kind: 'Full-stack web (team)',
    category: 'Web',
    featured: true,
    metric: { value: '80+', label: 'requirements in the PRD I wrote' },
    tech: ['Next.js', 'TypeScript', 'Supabase'],
    description:
      'A full-stack motorcycle parts store for Bangladesh with fitment search, checkout, bike-wash booking and an admin panel. I collaborated on the build and wrote the product requirements and technical documentation.',
    highlights: ['Product Requirements Document with 80+ requirements', 'Fitment search: parts filtered by your bike', 'Checkout and bike-wash booking flows'],
    demo: 'https://motovault-phi.vercel.app', // live site (no public repo)
    shots: [
      { src: 'motohub-1', alt: 'Home page with fitment search', w: 800, h: 500 },
      { src: 'motohub-2', alt: 'Shop with filters', w: 800, h: 500 },
      { src: 'motohub-3', alt: 'Product page', w: 800, h: 500 },
      { src: 'motohub-4', alt: 'Bike-wash booking', w: 800, h: 500 },
    ],
  },
  {
    title: 'Virus Invaders',
    slug: 'virus-invaders', // page address: /projects/virus-invaders/
    kind: 'Game',
    category: 'Game',
    tech: ['C++', 'OpenGL', 'GLUT'],
    description:
      'A 2D game where the player fights viruses and collects vaccines across five levels with changing weather.',
    highlights: ['Collision detection', 'Health and score tracking', 'Five progressive levels'],
    repo: 'https://github.com/AyonBhowmick/VIRUS_INVADERS',
    video: 'https://www.youtube.com/watch?v=ndcEep8XbRQ', // gameplay video (optional field)
    play: '/play/virus-invaders/', // playable in the browser (optional field)
    shots: [
      { src: 'virus-1', alt: 'Level 1, sunny', w: 456, h: 450, contain: true },
      { src: 'virus-2', alt: 'Level 2, night', w: 413, h: 409, contain: true },
      { src: 'virus-3', alt: 'Level 3, winter', w: 389, h: 385, contain: true },
      { src: 'virus-4', alt: 'Level 4, rain', w: 435, h: 433, contain: true },
    ],
  },
  {
    title: 'Café Shop Management System',
    slug: 'cafe-shop-management-system', // page address: /projects/cafe-shop-management-system/
    kind: 'Desktop app',
    category: 'Desktop & DB',
    tech: ['C#', '.NET', 'SQL Server'],
    description:
      'Handles daily café operations and customer orders, with role-based access for Admin and Cashier users.',
    highlights: ['Products, staff accounts and payments', 'Receipts and sales records', 'Admin dashboard with income totals'],
    repo: 'https://github.com/AyonBhowmick/Cafe_Shop_Management_System',
    shots: [
      { src: 'cafe-1', alt: 'Admin dashboard', w: 800, h: 459 },
      { src: 'cafe-2', alt: 'Welcome screen', w: 800, h: 520, contain: true },
      { src: 'cafe-3', alt: 'Sign-in screen', w: 800, h: 548, contain: true },
      { src: 'cafe-4', alt: 'Register screen', w: 800, h: 604, contain: true },
    ],
  },
  {
    title: 'Fund Raiser Management System',
    slug: 'fund-raiser-management-system', // page address: /projects/fund-raiser-management-system/
    kind: 'Database design',
    category: 'Desktop & DB',
    tech: ['Oracle SQL'],
    description:
      'A central relational database that replaces scattered donor spreadsheets, which caused duplicate records and slow reporting.',
    highlights: ['Schema normalised to 3NF', 'Joins, subqueries and views', 'Reports on total donations and top donors'],
    repo: 'https://github.com/AyonBhowmick/Fund_Raiser_Management_System',
    schema: ['Events', 'Donors', 'Donations', 'Organizations', 'Teams'],
    shots: [],
  },
  {
    title: 'University Management System',
    slug: 'university-management-system', // page address: /projects/university-management-system/
    kind: 'Desktop app',
    category: 'Desktop & DB',
    tech: ['Java', 'Swing', 'File I/O'],
    description:
      'A desktop system for student, faculty and administrative records, with role-based login and file-based storage.',
    highlights: ['Role-based login and sign-up', 'Tuition and scholarship fees', 'Persistent storage with File I/O'],
    repo: 'https://github.com/AyonBhowmick/University_Management_System',
    shots: [
      { src: 'ums-1', alt: 'Main screen', w: 800, h: 444 },
      { src: 'ums-2', alt: 'Login screen', w: 592, h: 312, contain: true },
      { src: 'ums-3', alt: 'Welcome screen', w: 715, h: 616, contain: true },
    ],
  },
  {
    title: 'Loan Approval Data Analysis',
    slug: 'loan-approval-data-analysis', // page address: /projects/loan-approval-data-analysis/
    kind: 'Data analysis',
    category: 'ML & Data',
    metric: { value: '4,269', label: 'applications cleaned' },
    tech: ['R', 'tidyverse', 'ggplot2', 'caret'],
    description:
      'Messy loan data made approval decisions hard to analyse. I built an R pipeline that cleans, transforms and balances 4,269 applications without data leakage, then used statistics and charts to find what drives approval.',
    highlights: ['Missing values, duplicates, outliers and class imbalance handled', 'CIBIL score is the strongest factor (median 710 vs 430)', 'Income and education barely change approval'],
    repo: 'https://github.com/AyonBhowmick/Loan_Approval_Data_Analysis',
    shots: [
      { src: 'loan-1', alt: 'Income vs loan amount', w: 800, h: 466 },
      { src: 'loan-2', alt: 'CIBIL score by loan status', w: 506, h: 547, contain: true },
      { src: 'loan-3', alt: 'Data preparation workflow', w: 800, h: 113, contain: true },
      { src: 'loan-4', alt: 'Approved vs rejected applications', w: 506, h: 547, contain: true },
      { src: 'loan-5', alt: 'Income density', w: 800, h: 466 },
    ],
  },
  {
    title: 'Rice Seed Classification with CNNs',
    slug: 'rice-seed-cnn', // page address: /projects/rice-seed-cnn/
    kind: 'Deep learning',
    category: 'ML & Data',
    metric: { value: '88.54%', label: 'test accuracy' },
    tech: ['Python', 'PyTorch', 'CNN'],
    description:
      'Two CNNs trained from scratch in PyTorch to classify 8 Bangladeshi rice seed varieties (BD RiceSeed dataset), comparing a baseline with a regularised model.',
    highlights: ['Data augmentation and dropout against overfitting', 'Test accuracy 85.21% → 88.54% with regularisation', 'Per-class F1 up to 0.99'],
    repo: 'https://github.com/AyonBhowmick/CNN-ASSIGNMENT',
    shots: [
      { src: 'cnn-2', alt: 'Accuracy and loss curves', w: 800, h: 529, contain: true },
      { src: 'cnn-1', alt: 'Training images with and without augmentation', w: 800, h: 308, contain: true },
      { src: 'cnn-3', alt: 'Confusion matrices of both models', w: 800, h: 332, contain: true },
    ],
  },
  {
    title: 'Hockey Win Percentage Prediction',
    slug: 'hockey-win-percentage-prediction', // page address: /projects/hockey-win-percentage-prediction/
    kind: 'Data science',
    category: 'ML & Data',
    metric: { value: '0.984', label: 'R² with Random Forest' },
    tech: ['R', 'rvest', 'ggplot2', 'caret', 'Random Forest'],
    description:
      'Scraped 582 hockey team-season records (1990–2011) from the web and predicted each team\'s win percentage with regression models in R.',
    highlights: ['Web scraping with rvest across 6 pages', 'Correlation, outlier and distribution analysis', 'Random Forest R² = 0.984 vs Linear Regression 0.969'],
    repo: 'https://github.com/AyonBhowmick/Hockey_Win_Percentage_Prediction',
    shots: [
      { src: 'hockey-1', alt: 'Random Forest: actual vs predicted', w: 800, h: 500 },
      { src: 'hockey-2', alt: 'Correlation heatmap', w: 800, h: 689, contain: true },
      { src: 'hockey-3', alt: 'Goal difference vs win percentage', w: 800, h: 500 },
      { src: 'hockey-4', alt: 'Random Forest feature importance', w: 800, h: 622, contain: true },
      { src: 'hockey-5', alt: 'R² comparison of the two models', w: 800, h: 500 },
    ],
  },
];

// icon: one of code, ai, database, flask, network, tool (see components/Icon.jsx)
export const skills: SkillGroup[] = [
  { title: 'Programming', icon: 'code', items: ['Python', 'R', 'C++', 'C#', 'Java', 'JavaScript', 'PHP'] },
  { title: 'AI/ML & Data', icon: 'ai', items: ['PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Data Cleaning', 'EDA', 'Data Visualization', 'SHAP', 'Grad-CAM'] },
  { title: 'Web & Software', icon: 'code', items: ['HTML', 'CSS', 'React', 'Next.js', 'Tailwind CSS', '.NET', 'Windows Forms', 'Java Swing'] },
  { title: 'Databases', icon: 'database', items: ['SQL', 'MySQL', 'MongoDB', 'Microsoft SQL Server', 'Oracle SQL', 'Supabase'] },
  { title: 'Testing & QA', icon: 'flask', items: ['Manual testing', 'REST API testing (Postman)', 'Test case design', 'Selenium', 'SQA'] },
  { title: 'Tools & DevOps', icon: 'tool', items: ['Git', 'GitHub', 'GitHub Actions', 'Vercel', 'VS Code', 'RStudio', 'Jupyter', 'Google Colab', 'Windows', 'Linux'] },
];

export const education: EducationItem[] = [
  {
    period: 'Jan 2023 – Present',
    degree: 'B.Sc in Computer Science and Engineering',
    school: 'American International University-Bangladesh (AIUB)',
    result: 'CGPA 3.71 / 4.00',
  },
  {
    period: '2019 – 2021',
    degree: 'Higher Secondary Certificate',
    school: 'Dhaka Imperial College',
    result: 'GPA 5.00 / 5.00',
  },
  {
    period: '2017 – 2019',
    degree: 'Secondary School Certificate',
    school: 'National Ideal School',
    result: 'GPA 4.78 / 5.00',
  },
];

// Experience timeline (shown with education in the Experience section).
export const experience: ExperienceItem[] = [
  {
    when: '2026 – Present',
    title: 'Undergraduate ML researcher',
    org: 'AIUB',
    text: 'Explainable machine learning for energy, finance and health: 1 paper published at IEEE PECCII 2026, 2 accepted at IEEE STI 2026 (oral) and ICREST 2027.',
  },
  {
    when: 'Team project',
    title: 'Product requirements & documentation',
    org: 'MotoHub E-Commerce Platform',
    text: 'Wrote the Product Requirements Document (80+ requirements) and technical documentation, and collaborated on the Next.js, TypeScript and Supabase build.',
  },
  {
    when: '2026 – Present',
    title: 'Student Member',
    org: 'IEEE AIUB Student Branch',
    text: 'Took part in IEEE SPAVe 7.0, the Student Professional Awareness Venture.',
  },
];

export const achievements: Achievement[] = [
  { title: 'Cisco Networking Academy', note: 'Completed networking training and certification' },
  { title: 'IEEE SPAVe 7.0', note: 'Student Professional Awareness Venture, IEEE AIUB Student Branch' },
  { title: 'Student Member, IEEE AIUB Student Branch', note: '2026 – Present' },
];

export const contact: Contact = {
  heading: "Let's talk",
  text:
    "I'm looking for internships and entry-level roles in software engineering, machine learning, data science, QA or research. Email is the fastest way to reach me.",
  references: 'References available on request.',
  // Contact form. Leave formEndpoint empty and "Send" opens the visitor's email app
  // with the message filled in. To get messages straight to your inbox instead,
  // create a free form at formspree.io and paste its link here, e.g.
  // 'https://formspree.io/f/abcdwxyz'.
  formEndpoint: '',
};
