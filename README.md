# Muntasir Mahin Siam — Personal Portfolio

Personal portfolio website built with vanilla HTML5, CSS3, and modular JavaScript, hosted via GitHub Pages.

## Highlights

- **Dark / Light Theme Persistence:** Uses CSS custom properties (`:root[data-theme=light]`) synced with `localStorage`.
- **Interactive Project Showcase:** Renders featured engineering and data analytics projects with browser-frame previews, live demo links, repository links, and animated canvas/CSS fallbacks.
- **Scroll & Viewport Animations:** Uses `IntersectionObserver` for reveal transitions, animated metric counters, and a live reading-progress bar.
- **Credentials & Resume:** Includes downloadable PDF resume and DataCamp SQL certificates.

## Structure

```
portfolio/
├── .nojekyll
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   └── main.js
└── assets/
    ├── Muntasir_Mahin_Siam_CV.pdf
    ├── certificates/
    └── images/
```

## Local Preview

Open `index.html` directly in a browser or serve the root directory with any static server:

```bash
npx serve .
```
