/**
 * Editable skills data.
 * Honest beginner-to-intermediate labels — intentionally NO fake percentages.
 */
export const skillGroups = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used across coursework & projects',
    icon: 'Code2',
    accent: 'from-emerald-400 to-teal-600',
    skills: [
      { name: 'Python', level: 'Intermediate', note: 'Flask apps, scripts, ML workflows' },
      { name: 'C', level: 'Beginner–Intermediate', note: 'Foundations, loops, memory basics' },
      { name: 'C++', level: 'Beginner–Intermediate', note: 'DSA & problem-solving practice' },
      { name: 'SQL', level: 'Beginner–Intermediate', note: 'Schemas, CRUD, joins & SQLite' },
      { name: 'JavaScript', level: 'Beginner–Intermediate', note: 'DOM, API calls, interactive UIs' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Concepts & libraries explored in academic & internship builds',
    icon: 'BrainCircuit',
    accent: 'from-teal-400 to-emerald-600',
    skills: [
      { name: 'Machine Learning', level: 'Beginner–Intermediate', note: 'Regression, classification, evaluation' },
      { name: 'Artificial Intelligence', level: 'Beginner–Intermediate', note: 'Concept learning, LLM API integration' },
      { name: 'Scikit-learn', level: 'Beginner–Intermediate', note: 'Pipelines, OLS, Random Forest, MLP' },
      { name: 'Computer Vision Basics', level: 'Exploring', note: 'OpenCV, MediaPipe, YOLOv8 integration' },
      { name: 'NLP Basics', level: 'Exploring', note: 'TextBlob polarity, TF-IDF, NLTK basics' },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    subtitle: 'Preparing, analyzing, and visualizing structured datasets',
    icon: 'BarChart3',
    accent: 'from-amber-400 to-orange-600',
    skills: [
      { name: 'NumPy', level: 'Beginner–Intermediate', note: 'Arrays, numerical computations' },
      { name: 'Pandas', level: 'Beginner–Intermediate', note: 'CSV cleaning, transformations, exports' },
      { name: 'Chart.js', level: 'Intermediate', note: 'Dashboards, histograms, trend charts' },
      { name: 'Model Evaluation', level: 'Beginner–Intermediate', note: 'MAE, MSE, RMSE, R², train/test splits' },
    ],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    subtitle: 'Building responsive frontends & Flask-powered backends',
    icon: 'Globe',
    accent: 'from-emerald-500 to-amber-500',
    skills: [
      { name: 'HTML', level: 'Intermediate', note: 'Semantic markup & Jinja templates' },
      { name: 'CSS', level: 'Intermediate', note: 'Responsive layouts, dark glass UI' },
      { name: 'Flask', level: 'Intermediate', note: 'Blueprints, REST APIs, auth sessions' },
      { name: 'React & Vite', level: 'Beginner', note: 'Component UIs & state management' },
      { name: 'Tailwind CSS', level: 'Beginner–Intermediate', note: 'Utility-first styling & theming' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Supporting tools used to store, test, and ship projects',
    icon: 'Wrench',
    accent: 'from-amber-500 to-teal-600',
    skills: [
      { name: 'Git & GitHub', level: 'Beginner–Intermediate', note: 'Version control & repo publishing' },
      { name: 'SQLite & SQLAlchemy', level: 'Beginner–Intermediate', note: 'ORM models & local persistence' },
      { name: 'PostgreSQL / MySQL', level: 'Beginner', note: 'Schema design & config support' },
      { name: 'VS Code', level: 'Intermediate', note: 'Primary development environment' },
      { name: 'Pytest & Playwright', level: 'Beginner', note: 'Basic route tests & UI screenshots' },
      { name: 'Docker & Render', level: 'Exploring', note: 'Deployment configs in web projects' },
    ],
  },
];
