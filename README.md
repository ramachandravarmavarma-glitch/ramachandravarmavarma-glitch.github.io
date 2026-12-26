# Rama Chandra Varma — Personal Portfolio Website

A modern, responsive, dark-first futuristic developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

Designed to stay clean, honest, and easy to maintain — **all personal details, skills, projects, education, and achievements live in editable files inside `src/data/`**.

---

## Features Implemented

- **Dark & Light Theme Switcher** — Deep navy futuristic dark mode (default) and crisp slate light mode persisted in `localStorage`.
- **Responsive Navigation + Mobile Drawer** — Sticky glassmorphic navbar with active scroll-spy indicator and keyboard-accessible mobile drawer.
- **Desktop Custom Cursor** — Subtle magnetic dot + ring cursor enabled only on fine-pointer desktop devices and disabled for `prefers-reduced-motion`.
- **Smooth Animations** — Brief branded loading screen, animated hero typing text, Framer Motion scroll reveals, and top scroll-progress bar.
- **Back-to-Top Button** — Floating button with circular scroll-progress indicator.
- **Project Search, Filtering & Detail Modal** — Search across title, description, stack, and local folder; filter by category or Featured status; inspect real screenshots in an interactive gallery modal.
- **Safe Resume PDF Detection** — Checks if a real PDF exists at `/resume/Rama_Chandra_Varma_Resume.pdf` (verifying `Content-Type: application/pdf`) and displays a helpful setup guide + Print Web Summary option until added.
- **Functional Contact Form** — Client-side validation with accessible error alerts, optional serverless POST endpoint (`VITE_CONTACT_ENDPOINT`), plus working `mailto:` draft and Copy Formatted Message buttons.
- **SEO, Open Graph & JSON-LD** — Semantic HTML5, meta description, Open Graph/Twitter cards, favicon, and structured `Person` schema in `index.html`.
- **Custom 404 Page** — Handles unknown paths and `#/404` routes cleanly (with `vercel.json` rewrite config).
- **Accessibility** — Skip-to-content link, keyboard Escape closing on modals/drawers, `:focus-visible` outlines, and `prefers-reduced-motion` support.

---

## Project Structure

```text
my-portfolio/
├── public/
│   ├── favicon/
│   │   └── favicon.svg
│   ├── images/
│   │   ├── og-preview.svg
│   │   ├── profile-placeholder.svg
│   │   └── projects/              # Verified screenshots copied from local builds
│   └── resume/
│       └── README.md              # Place Rama_Chandra_Varma_Resume.pdf here
├── src/
│   ├── components/                # Navbar, Footer, Cards, Modal, Cursor, 404, etc.
│   ├── data/                      # Editable content files
│   │   ├── achievements.js
│   │   ├── education.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── hooks/                     # useTheme, useScrollSpy, usePrefersReducedMotion
│   ├── sections/                  # Hero, About, Skills, Projects, Education, Achievements, Resume, Contact
│   ├── styles/
│   │   └── index.css              # Tailwind directives + dark/light CSS variables
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## Local Setup & Running

### Prerequisites
- Node.js 18+ (tested with Node.js 24)
- npm 9+

### Install & Start

```bash
cd my-portfolio
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## Customization Guides

### 1. Replace Your Profile Photo
1. Place your real headshot inside `public/images/`, for example:
   ```text
   public/images/profile.jpg
   ```
2. Open `src/data/profile.js` and update:
   ```js
   photo: {
     src: '/images/profile.jpg',
     alt: 'Rama Chandra Varma',
     isPlaceholder: false,
     replaceGuide: 'public/images/profile.jpg',
   },
   ```

### 2. Add Your Resume PDF
1. Export your resume as a PDF named:
   ```text
   Rama_Chandra_Varma_Resume.pdf
   ```
2. Drop it inside `public/resume/`.
3. Refresh or rebuild — the **Download Resume** and **Preview PDF** buttons automatically detect the PDF and serve it cleanly.

### 3. Add or Update Projects
Open `src/data/projects.js` and append a new object to `projects`:

```js
{
  id: 'my-new-project',
  title: 'Project Title',
  subtitle: 'Short one-line subtitle',
  category: 'AI & ML',
  categories: ['AI & ML', 'Full-Stack'],
  featured: false,
  sourceStatus: 'desktop', // or 'planned'
  originLabel: 'Personal Build',
  localFolder: 'Desktop/my-new-project',
  description: 'Clear, honest description of what the project actually does.',
  highlights: [
    'Key verified feature 1',
    'Key verified feature 2',
  ],
  tech: ['Python', 'Flask', 'SQLite'],
  image: '/images/projects/my-new-project.png', // or null for styled cover
  imageIsRealScreenshot: true,
  visualTheme: { from: '#0ea5e9', via: '#6366f1', to: '#a855f7', motif: 'grid', tag: 'APP' },
  githubUrl: 'https://github.com/ramachandravarmavarma-glitch/my-new-project',
  liveDemoUrl: null,
}
```

Put screenshots inside `public/images/projects/`.

### 4. Update Email, LinkedIn & Social Links
Edit `contact` inside `src/data/profile.js`:
- Replace `email: 'your.email@example.com'` and set `emailIsPlaceholder: false`.
- Replace `linkedin: 'https://www.linkedin.com/in/your-linkedin-username'` and set `linkedinIsPlaceholder: false`.
- Your GitHub profile (`https://github.com/ramachandravarmavarma-glitch`) and 6 repository links are already populated from local `.git/config` files.

### 5. Enable Direct Contact Form Submissions (Optional)
Without a serverless endpoint, the form validates inputs and offers both an **Open Email Draft** (`mailto:`) action and a **Copy Message** button.

To submit messages directly in-page without a custom backend:
1. Create a free form at [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com).
2. Copy `.env.example` to `.env` and set:
   ```env
   VITE_CONTACT_ENDPOINT=https://formspree.io/f/yourFormId
   ```
3. Restart `npm run dev` (or add the same variable in Vercel's **Environment Variables** settings).

### 6. Add Achievements, Hackathons, or Certifications
Append verified entries to `achievements` inside `src/data/achievements.js`. Once you have enough items, set `showAchievementPlaceholders = false` to hide the empty template cards.

---

## Deploying with GitHub & Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/ramachandravarmavarma-glitch/my-portfolio.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Sign in to [Vercel](https://vercel.com) with GitHub.
   - Click **Add New → Project** and import your `my-portfolio` repository.
   - Framework Preset: **Vite** (auto-detected).
   - Build Command: `npm run build` · Output Directory: `dist`.
   - *(Optional)* Add `VITE_CONTACT_ENDPOINT` under **Environment Variables**.
   - Click **Deploy**. `vercel.json` is already included so client routes fall back to `index.html` cleanly.

3. **Update Open Graph URLs**
   After deployment, replace `/images/og-preview.svg` with your full absolute URL (and optionally a PNG screenshot) inside `index.html` for rich LinkedIn/WhatsApp link previews.

---

## Projects Included in This Portfolio

- **16 Real Projects Discovered Locally** (`Desktop/` & `OneDrive/Documents/Custom Office Templates/Desktop/`):
  MAX AI, Smart Surveillance System, AlgorBiblio, Wireless Network Analyzer, VICTUS AI, Cognevance Online Job Portal, Smart Attendance System, EstateAI / House Predictor, SENTIMENTIQ, TruthGuard AI, RCV Notes (Personal Blog), RCV ERP, LearnSpace AI, 1G to 5G Comparison System, Disk Scheduling Simulator, and FreeFire 3D Prototype.
- **3 Listed Brief Projects Marked "Source Pending"** (no local source found on this PC):
  AI Soil Classification System, Online Voting System, and TravelIQ.

---

## License

Personal portfolio source code for Rama Chandra Varma.
