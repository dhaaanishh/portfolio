# Daanish Abdul Azeez — Data Analyst Portfolio

A modern, responsive, interactive Data Analyst portfolio website inspired by editorial high-contrast design and tailored to data analytics and business intelligence.

## Structure
- `index.html` — Semantic layout, SEO/Open Graph tags, sections, modals
- `styles.css` — Dark/light themes, rounded card-stack rhythm, animations, reduced-motion support
- `js/data.js` — Single source of truth for profile, skills, experience, projects, education, and form config
- `js/charts.js` — Interactive Chart.js visualizations (verified metrics vs. clearly labeled sample demo)
- `js/app.js` — Theme toggle, scroll effects, SVG timeline, KPI counters, modals, copy email, contact form
- `assets/favicon.svg` — Custom `DA` monogram favicon
- `assets/Daanish_Abdul_Azeez_Resume.pdf` — Resume PDF linked by all Download Resume buttons

## Quick Customization
1. **Replace Resume PDF**: Place your latest CV file at `assets/Daanish_Abdul_Azeez_Resume.pdf` (same filename).
2. **Add Profile Photo**: Save your photo as `assets/profile.jpg` and replace the `DA` monogram block in `index.html` with `<img src="./assets/profile.jpg" ... />`.
3. **Add Project Screenshots**: Save dashboard screenshots in `assets/` (e.g., `assets/student-dashboard.png`) and update `js/data.js`.
4. **Enable Direct Contact Form Delivery**: Create a free form at [Formspree](https://formspree.io) and paste your endpoint URL into `formspreeEndpoint` in `js/data.js`. Without it, the form honestly offers a pre-filled `mailto:` draft instead of showing a fake success message.
5. **Add Projects / Skills / Certifications**: Edit arrays inside `js/data.js`—the UI updates automatically.

## Local Preview
```bash
python -m http.server 4173
```
Then open `http://localhost:4173`.

## Deploy Free (Vercel / Netlify)
- **Vercel**: Push this folder to a GitHub repo → import on [vercel.com](https://vercel.com) → leave Framework Preset as `Other` → Deploy.
- **Netlify**: Drag and drop the folder onto [app.netlify.com/drop](https://app.netlify.com/drop) or connect your GitHub repo.
