# Niraimadi S. — AI Engineer Portfolio

A React + Vite portfolio configured for GitHub Pages at:

`https://niraimadi.github.io/ai-engineer-portfolio/`

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Before publishing

1. Add the approved resume PDF as `public/Niraimadi_S_AI_Engineer_Resume.pdf`. The header download button points to this path; the resume is not included in this source archive.
2. When ready, add your actual profile photo at `public/images/profile.jpg` and replace the profile-photo placeholder in `src/main.jsx` with an image element.
3. The hero artwork is included locally at `public/images/hero-ai-illustration.png` and is cropped from the approved portfolio hero reference.
4. Company wordmarks use the current Wikimedia Commons image redirects in `src/main.jsx`. The circular SVCE emblem in Education is loaded from the college's official website.

## Portfolio sections

1. About
2. Core Areas
3. Selected Work
4. Technical Skills
5. Experience and Rewards & Recognition
6. Education
7. Certifications
8. Contact

## Notes

- No client names are exposed in project descriptions.
- The project-site base path is set in `vite.config.js` for GitHub Pages.
- The resume URL uses Vite's `BASE_URL` so it resolves correctly on the project site.
- Section spacing, typography, card contrast, mobile navigation and experience/education layouts have been refined for a more readable, professional presentation.
