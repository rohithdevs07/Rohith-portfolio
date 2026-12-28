# rohith.dev

VS Code-inspired developer portfolio built with React, Vite, Sass, GSAP (ScrollTrigger) and Lenis.

## Run it

```bash
npm install
npm run dev        # local preview at http://localhost:5173
npm run build      # production build in /dist
```

## Where to edit your content

Content lives in `src/data/`, so components never need to change for updates:

| File | What it controls |
| --- | --- |
| `profile.js` | Email, GitHub URL, LinkedIn URL, resume path, hero code snippet |
| `skills.js` | Skill cards and the Currently Learning list |
| `projects.js` | Project cards (add new projects by copying an object) |
| `certifications.js` | Cisco certificate cards and credential links |
| `learning.js` | Learning roadmap |
| `navigation.js` | Section list used by the navbar, explorer, tabs and status bar |

## Placeholders to replace before publishing

- `profile.email` and `profile.github` (placeholders)
- `profile.resumeUrl` points to `/public/resume.pdf`, which is not included. Add your PDF there, or the Download Resume button will 404.
- Every `credentialUrl` in `certifications.js` (placeholder domain)
- Every project `github` and `liveDemo` link in `projects.js`
- Project screenshots: put images in `/public/images` and set `screenshot`

## Notes

- The contact form is UI only. It does not send anything until you connect a service such as Formspree or EmailJS.
- Smooth scrolling (Lenis) and the GSAP animations turn off automatically when the visitor's system requests reduced motion.
- Light and dark themes are both included. The theme toggle is in the top-right of the navbar.
