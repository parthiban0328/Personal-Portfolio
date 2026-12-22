/**
 * ALL projects live here. The Projects section renders entirely from this array,
 * so adding a project = adding ONE object below. No component changes needed.
 *
 * Fields:
 *  id         unique slug (string)
 *  title      project name
 *  description  short paragraph (shown on card + modal)
 *  highlights optional bullet list shown in the detail modal
 *  techStack  string[]
 *  category   one of: 'Full Stack' | 'AI / NLP' | 'Backend' | 'Frontend' | anything you like (filters build themselves)
 *  image      path/URL to a cover image (e.g. '/projects/ems.png' in /public). Leave '' for a generated gradient cover.
 *  githubUrl  repo link ('' hides the button)
 *  liveUrl    demo link ('' hides the button)
 *  startDate / endDate  'YYYY-MM' (endDate '' = ongoing)
 *  featured   true = pinned first and badged
 */
const projects = [
  {
    id: 'ai-resume-ats-analyzer',
    title: 'AI Resume Screening & ATS Analyzer',
    description:
      'Matches resumes against job descriptions and produces an ATS score, so candidates can see how well they fit a role before applying.',
    highlights: [
      'Keyword extraction to list matching and missing skills',
      'Downloadable PDF report of the analysis',
      'Deployed on Streamlit Cloud',
    ],
    techStack: ['Python', 'Streamlit', 'NLP'],
    category: 'AI / NLP',
    image: '',
    githubUrl: 'https://github.com/parthiban0328/AI-Resume-Screening-System',
    liveUrl: 'https://ai-resume-screening-system-parthiban.streamlit.app/',
    startDate: '2026-05',
    endDate: '2026-07',
    featured: true,
  },
  {
    id: 'employee-management-system',
    title: 'Employee Management System',
    description:
      'A full-stack CRUD application for managing employee records, with a Spring Boot REST backend and a responsive React front end.',
    highlights: [
      'REST APIs built with Spring Boot using MVC architecture',
      'Responsive React UI with form validation',
      'MySQL storage for employee data',
    ],
    techStack: ['React.js', 'Spring Boot', 'MySQL'],
    category: 'Full Stack',
    image: '',
    githubUrl: 'https://github.com/parthiban0328/Employee-Management-System',
    liveUrl: '',
    startDate: '2026-03',
    endDate: '2026-06',
    featured: true,
  },
  {
    id: 'transport-booking-system',
    title: 'Transport Booking System',
    description:
      'A platform where users search routes and book tickets, with an admin panel to manage trips.',
    highlights: [
      'Spring Boot REST APIs for route search, bookings and trip management',
      'Admin panel for managing routes and trips',
      'Responsive React UI backed by MySQL',
    ],
    techStack: ['React.js', 'Spring Boot', 'MySQL'],
    category: 'Full Stack',
    image: '',
    githubUrl: '',
    liveUrl: '',
    startDate: '2025-12',
    endDate: '2026-01',
    featured: false,
  },
]

export default projects
