/**
 * Editable personal profile configuration.
 * Update your social URLs, email, photo path, and resume PDF filename here.
 */
export const profile = {
  fullName: 'Rama Chandra Varma',
  shortName: 'RCV',
  initials: 'RCV',
  tagline:
    'AI & ML Engineering Student | Python Developer | Aspiring Software Engineer',
  location: 'India',
  college: 'Sandip University',
  degree: 'B.Tech',
  branch: 'Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
  cgpa: '8.7',
  graduationYear: '2028',
  skillLevelSummary: 'Beginner to Intermediate',
  availability: 'Open to internships & software development projects',

  // Rotating phrases shown in the Hero animated typing component.
  typingPhrases: [
    'Building Python & Flask applications',
    'Learning machine learning & data science',
    'Exploring computer vision & NLP',
    'Developing responsive web interfaces',
    'Solving algorithmic problems in C & C++',
  ],

  heroIntro:
    "I'm a B.Tech CSE (AI & ML) student at Sandip University who learns by building practical software — from Flask web apps and SQL-backed portals to machine learning and computer vision student projects.",

  aboutParagraphs: [
    "I'm Rama Chandra Varma, a B.Tech Computer Science and Engineering student specializing in Artificial Intelligence & Machine Learning at Sandip University, India (Class of 2028, CGPA 8.7). I'm currently at a beginner-to-intermediate stage, steadily strengthening my fundamentals through hands-on academic microprojects, internship assignments, and independent builds.",
    "Most of my work revolves around Python, Flask, SQL databases, Scikit-learn, Pandas, NumPy, and modern frontend basics with HTML, CSS, JavaScript, and React. Across my Desktop and project archives, I've built full-stack portals, NLP and regression apps, interactive algorithm visualizers, and computer vision prototypes.",
    "My goal is to grow into a reliable software engineer who writes clean, maintainable code and applies AI/ML thoughtfully where it solves real problems. When I'm not coding, I enjoy photography, gaming, and sports.",
  ],

  interests: [
    { name: 'Artificial Intelligence', note: 'Practical ML & LLM apps' },
    { name: 'Machine Learning', note: 'Data prep & classic models' },
    { name: 'Software Development', note: 'Full-stack & backend logic' },
    { name: 'Coding', note: 'Python, C, C++ fundamentals' },
    { name: 'Photography', note: 'Composition & lighting' },
    { name: 'Gaming', note: 'Strategy & 3D game mechanics' },
    { name: 'Sports', note: 'Teamwork & staying active' },
  ],

  // Real headshot copied from OneDrive/Documents/passport size photo.jpeg
  photo: {
    src: '/images/profile.jpg',
    alt: 'Rama Chandra Varma',
    isPlaceholder: false,
    replaceGuide: 'public/images/profile.jpg',
  },

  // Resume PDF exported from OneDrive/Documents/SVPKH_Rama_Chandra_Varma_Resume2.docx
  resume: {
    fileUrl: '/resume/Rama_Chandra_Varma_Resume.pdf',
    fileName: 'Rama_Chandra_Varma_Resume.pdf',
    lastUpdated: 'Aug 2026 (Resume2.docx)',
  },

  // Social links — GitHub verified from git remotes, LinkedIn from resume, email from git/Google config.
  contact: {
    email: 'ramachandravarmavarma@gmail.com',
    emailIsPlaceholder: false,
    github: 'https://github.com/ramachandravarmavarma-glitch',
    githubHandle: 'ramachandravarmavarma-glitch',
    linkedin: 'https://www.linkedin.com/in/rama-chandra-varma-814958282',
    linkedinIsPlaceholder: false,
    twitter: '', // Optional: add your X/Twitter URL here
  },

  // Optional serverless form endpoint (e.g. Web3Forms or Formspree).
  // Set VITE_CONTACT_ENDPOINT in .env to enable direct POST submissions.
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
};
