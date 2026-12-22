# Parthiban M: 3D Portfolio

React 18 + Vite, Three.js (@react-three/fiber + drei), Framer Motion, plain CSS.

## Folder structure
```
├── index.html                 SEO / Open Graph tags, fonts, theme-flash guard
├── public/                    resume.pdf (PLACEHOLDER), favicon.svg, og-image.jpg, robots.txt, _redirects
├── src/
│   ├── main.jsx, App.jsx
│   ├── data/
│   │   ├── projects.js        <- ALL projects live here
│   │   └── profile.js         <- name, links, skills, education, certifications, achievements
│   ├── sections/              Hero, About, Skills, Projects, Timeline, Certifications, Achievements, Contact
│   ├── components/            Navbar, Footer, HeroScene (3D), Tilt, MagneticButton, Cursor, Preloader, Toast, ProjectCard/Modal ...
│   ├── admin/AdminPanel.jsx   Hidden Admin Mode
│   ├── hooks/                 useTheme, useScrollSpy, useTyping, useProjects, useDeviceTier, useMediaQuery
│   ├── lib/                   projectStore (localStorage merge), icons, format, motion
│   ├── styles/                base.css (tokens + shared UI), sections.css
│   └── assets/profile.jpg     your photo (cropped square from your headshot)
└── .github/workflows/deploy.yml   optional GitHub Pages deploy
```

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build
```
Requires Node 18+.

## Replace the placeholders (search the repo for `TODO`)
| What | Where |
|---|---|
| Photo | Overwrite `src/assets/profile.jpg` (square, ~600-800px) |
| Resume | Overwrite `public/resume.pdf` (keep the file name). The current file is a placeholder page |
| LinkedIn / LeetCode / GitHub links | `socials` in `src/data/profile.js`. LinkedIn and LeetCode are taken from your saved handles, so confirm them |
| Project GitHub / live links | `githubUrl` / `liveUrl` in `src/data/projects.js`. Currently all point to your GitHub profile; live links are empty (the button hides when empty) |
| Certificate links | `url` fields in `certifications` in `src/data/profile.js` |
| Site URL for sharing previews | Replace every `https://YOUR-DOMAIN.com` in `index.html` |
| Contact form email delivery | Copy `.env.example` to `.env` and fill the EmailJS IDs. Without them the form opens the visitor's mail app (mailto fallback) |

## How to add a new project
1. Open `src/data/projects.js`.
2. Copy an existing object and paste it into the array.
3. Change the fields, for example:
```js
{
  id: 'library-management',          // unique, lowercase, no spaces
  title: 'Library Management System',
  description: 'Issue, return and track books with fine calculation.',
  highlights: ['JWT login for staff', 'Overdue fine reports'],  // optional, shown in the detail modal
  techStack: ['Java', 'Spring Boot', 'MySQL'],
  category: 'Backend',               // new categories automatically become filter chips
  image: '/projects/library.png',    // file in public/projects/, or '' for a generated cover
  githubUrl: 'https://github.com/parthiban0328/library-management',
  liveUrl: '',                       // '' hides the Live Demo button
  startDate: '2026-08',              // YYYY-MM
  endDate: '',                       // '' = shows "Present"
  featured: false,                   // true pins it to the top
},
```
4. Save. No component changes are needed.

### Admin Mode (optional)
Press **Ctrl/Cmd + Shift + A** or open `your-site/#admin`. You can add, edit and delete projects, and export the list as JSON.
- Changes are saved in **your browser's localStorage** and merged with `projects.js`. They are not visible to other visitors.
- To publish them for everyone, click **Export JSON** and paste the array into `projects.js` (replace `const projects = [...]`).
- It is not password-protected, because it cannot change anything except the visitor's own browser. To remove it entirely, delete the `AdminPanel` lines in `App.jsx`.

## Deploy
**Vercel:** push to GitHub, then vercel.com > New Project > import the repo. Framework: Vite (auto-detected), build `npm run build`, output `dist`. Add the `VITE_EMAILJS_*` variables under Settings > Environment Variables.

**Netlify:** New site from Git, build command `npm run build`, publish directory `dist`. `public/_redirects` is already included. Add the env variables in Site settings.

**GitHub Pages:**
1. Push to a repo, e.g. `portfolio`.
2. Settings > Pages > Source: **GitHub Actions**. The included workflow builds with `VITE_BASE=/portfolio/` and deploys on every push to `main`.
3. For a `parthiban0328.github.io` repo, change `VITE_BASE` in the workflow to `/`.
4. Manual alternative: `VITE_BASE=/portfolio/ npm run deploy:gh` (uses the `gh-pages` package).

EmailJS note: its public key is designed to be exposed in the browser. Restrict allowed domains in the EmailJS dashboard.

## Performance and accessibility notes
- The 3D scene is lazy-loaded and code-split; it pauses when the hero is off-screen.
- 3D is replaced by an animated gradient on reduced-motion, WebGL-less or very low-end devices (<= 2 cores or <= 2 GB RAM). Phones and mid-range devices get fewer particles and a lower pixel ratio.
- The 3D canvas sits inside an error boundary with the gradient as fallback.
- Keyboard navigation, skip link, focus-visible outlines, ARIA on dialogs / toast / form errors, and `prefers-reduced-motion` are covered.
- Lighthouse scores depend on hosting and the device; run it on the deployed URL and check Performance on mobile first. The largest chunk is Three.js, which loads after first paint.

## Optional enhancements
- Case-study pages per project (add `slug` routes with React Router)
- A blog / notes section from Markdown files
- Real project screenshots or short screen recordings (`image` field)
- Analytics (Plausible / Umami) and a sitemap
- Recruiter-friendly "Hire me" strip with availability and notice period
- i18n (Tamil / English) toggle
- Unit tests for `projectStore` and form validation (Vitest)
- GLTF laptop model in the hero instead of the wireframe globe
