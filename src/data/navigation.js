// Single list of sections. Navbar, activity bar, explorer, tabs and status bar all read from here.
// To add a section: add an entry here and a matching <section id="..."> in App.jsx.
export const sections = [
  { id: 'home', label: 'Home', file: 'index.tsx' },
  { id: 'about', label: 'About', file: 'about.tsx' },
  { id: 'skills', label: 'Skills', file: 'skills.json' },
  { id: 'projects', label: 'Projects', file: 'projects.tsx' },
  { id: 'certifications', label: 'Certifications', file: 'certifications.json' },
  { id: 'learning', label: 'Learning', file: 'learning.md' },
  { id: 'contact', label: 'Contact', file: 'contact.tsx' },
]

export const sectionIds = sections.map((section) => section.id)
