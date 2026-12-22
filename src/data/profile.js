// Single source of truth for personal details, links and static content.
export const profile = {
  name: 'Parthiban M',
  title: 'Full Stack Developer (Java, Spring Boot, React.js)',
  location: 'Cuddalore, India',
  email: 'parthiban.m0328@gmail.com',
  phone: '+91 6383867907',
  githubUsername: 'parthiban0328',
  resumeUrl: '/resume.pdf',
  typingRoles: ['Full Stack Developer', 'Java & Spring Boot Developer', 'React Developer'],
  summary:
    'Final-year B.Tech AI & Data Science student (CGPA 8.5) and entry-level Full Stack Developer with hands-on experience building apps using Java, Spring Boot, React.js and MySQL. Strong in Data Structures, OOP and DBMS, with 200+ LeetCode problems solved. Experienced in designing REST APIs and has completed three projects independently.',
}

export const socials = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/parthiban0328' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/parthiban0328' },
  { id: 'leetcode', label: 'LeetCode', url: 'https://leetcode.com/u/Parthiban_07/' },
  { id: 'email', label: 'Email', url: 'mailto:parthiban.m0328@gmail.com' },
]

export const stats = [
  { label: 'LeetCode problems solved', value: 200, suffix: '+' },
  { label: 'Independent projects', value: 3, suffix: '' },
  { label: 'CGPA (out of 10)', value: 8.5, suffix: '', decimals: 1 },
  { label: 'Certifications', value: 4, suffix: '' },
]

// iconKey values map to icons in src/lib/icons.js
export const skillGroups = [
  { title: 'Languages', items: [
    { name: 'Java', icon: 'java' }, { name: 'Python', icon: 'python' },
    { name: 'JavaScript', icon: 'js' }, { name: 'SQL', icon: 'sql' },
  ] },
  { title: 'Frameworks', items: [
    { name: 'Spring Boot', icon: 'spring' }, { name: 'React.js', icon: 'react' },
    { name: 'REST APIs', icon: 'api' },
  ] },
  { title: 'Database', items: [{ name: 'MySQL', icon: 'mysql' }] },
  { title: 'Tools', items: [
    { name: 'Git', icon: 'git' }, { name: 'GitHub', icon: 'github' },
    { name: 'Postman', icon: 'postman' }, { name: 'VS Code', icon: 'vscode' },
  ] },
  { title: 'Core CS', items: [
    { name: 'DSA', icon: 'dsa' }, { name: 'OOP', icon: 'oop' }, { name: 'DBMS', icon: 'dbms' },
    { name: 'Operating Systems', icon: 'os' }, { name: 'MVC Architecture', icon: 'mvc' },
  ] },
]

export const education = [
  {
    id: 'btech',
    title: 'B.Tech, Artificial Intelligence & Data Science',
    place: 'Hindusthan Institute of Technology, Coimbatore',
    period: 'Sep 2023 - Jun 2027',
    detail: 'CGPA 8.5 / 10',
  },
  {
    id: 'hsc',
    title: 'Higher Secondary (12th grade)',
    place: 'Anandhan Memorial Matric Hr Sec School',
    period: 'Completed 2023',
    detail: '91%',
  },
]

export const certifications = [
  { title: 'TechA Data Analytics using Power BI Foundation Certification', issuer: 'Infosys Springboard', url: '' },
  { title: 'Python for Data Science', issuer: 'IIT Madras (NPTEL)', url: '' },
  { title: 'Data Structures and Algorithms', issuer: 'Infosys Springboard', url: '' },
  { title: 'Introduction to Java Spring Framework', issuer: 'Simplilearn', url: '' },
]

export const achievements = [
  { title: '200+ LeetCode problems solved', note: 'Consistent practice across arrays, trees, graphs and dynamic programming.', icon: 'code' },
  { title: 'LeetCode 100 Days Badge 2026', note: 'Solved problems on 100 separate days.', icon: 'badge' },
  { title: '91% in 12th grade', note: 'Higher secondary, completed 2023.', icon: 'grad' },
  { title: '3 independent projects', note: 'Designed, built and shipped without a team.', icon: 'build' },
]
