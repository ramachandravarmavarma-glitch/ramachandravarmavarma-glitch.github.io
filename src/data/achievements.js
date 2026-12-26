/**
 * Editable achievements, internships, academic projects, and certifications.
 * Listed strictly from the user profile, local project READMEs, and Resume2.docx.
 */
export const achievements = [
  {
    id: 'qskill-internship',
    type: 'Internship Projects',
    title: 'QSkill Python Development Internship — 3 Projects Built',
    organization: 'QSkill',
    period: '2026',
    verifiedNote: 'Documented in local project READMEs',
    description:
      'Built three end-to-end Python & Flask web applications: MAX AI (Project 1 — conversational assistant with memory & search), SENTIMENTIQ (Project 2 — NLP sentiment analysis), and EstateAI / House Predictor (Project 3 — scikit-learn linear regression valuation app).',
  },
  {
    id: 'academic-microprojects',
    type: 'Academic Work',
    title: 'Sandip University Microprojects — Group Team Lead & Developer',
    organization: 'Sandip University (T.E. AIML, Div D)',
    period: '2026–2027',
    verifiedNote: 'Verified in course project READMEs',
    description:
      'Contributed as lead/developer across team microprojects including AlgorBiblio (DAA — NYAI501, Group 5), Wireless Network Analyzer (NYECM03, Group 5), and 1G to 5G Comparison System (NYECM03, Group TE-AIML-D-01).',
  },
  {
    id: 'ctf-2026',
    type: 'Hackathon / CTF',
    title: 'CTF-2026 — Spider-Man: Brand New Sunday',
    organization: 'Capture The Flag Event',
    period: '2026',
    verifiedNote: 'Listed on Resume2.docx',
    description:
      'Participated in the CTF-2026 Spider-Man: Brand New Sunday competition alongside hackathon/CTF problem-solving practice.',
  },
  {
    id: 'cpp-cs107',
    type: 'Certification',
    title: 'C++ Programming (CS107)',
    organization: '40-Hour Course Completion',
    period: 'Listed on Resume',
    verifiedNote: '97.50% completion · Resume2.docx',
    description:
      'Completed a 40-hour C++ Programming (CS107) certification with 97.50% score, strengthening object-oriented and problem-solving foundations.',
  },
  {
    id: 'python-mastery',
    type: 'Certification',
    title: 'Python Mastery',
    organization: 'Python Course Certificate',
    period: 'Listed on Resume',
    verifiedNote: 'Listed on Resume2.docx',
    description:
      'Completed Python Mastery coursework supporting Flask backend, data analysis, and machine learning projects.',
  },
  {
    id: 'academic-standing',
    type: 'Academic Standing',
    title: '8.7 CGPA in B.Tech CSE (AI & ML)',
    organization: 'Sandip University',
    period: 'Ongoing · Class of 2028',
    verifiedNote: 'Provided in profile',
    description:
      'Maintaining an 8.7 cumulative GPA while building practical software, machine learning, and data structures projects alongside coursework.',
  },
];

/**
 * Placeholder slots hidden now that 6 verified items fill the 3x2 grid.
 * Set back to true or append new entries in `achievements` anytime.
 */
export const showAchievementPlaceholders = false;

export const achievementTemplates = [
  {
    label: 'Hackathon Participation / Win',
    hint: 'Add your hackathon name, team role, date, and verified certificate link in src/data/achievements.js.',
  },
  {
    label: 'Certifications',
    hint: 'Add completed Python, AI/ML, SQL, or cloud certificates once verified.',
  },
];
