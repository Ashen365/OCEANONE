# OCEANONE

A simple multi-page static website for a seaside services & hospitality brand.  
Pages included: Home (index.html), About (about.html), Packages (package.html), Contact (contact.html). Styles and interactivity are implemented with a single stylesheet and a small JS file.

---

## Features
- Full-width hero on the home page with a background video (index.html).
- Shared header with responsive navigation, search and login modal.
- Reusable footer with logo and quick links.
- About, Package and Contact pages matching the home layout and styling.
- Responsive layout and mobile menu support.
- Simple video switching controls on the home page.
- Contact form (static HTML) and embedded Google Map.

---

## Files (project root)
- index.html — Home page (hero + video slider)
- about.html — About Us page
- package.html — Package details page
- contact.html — Contact page with form + map
- README.md — (this file)
- css/styles.css — Central stylesheet (all presentation)
- js/script.js — JavaScript for menu/search/login/video controls
- images/ — folder with hero/videos and other images

---

## Quick start (view locally)
1. Ensure the project folder is on your machine (D:\Projects\OCEANONE\ if following the earlier conversation).
2. Open `index.html` (or any .html file) in a browser.
   - For live reload during development, run a simple local server (VS Code Live Server extension, Python http.server, etc.):
     - Python 3: `python -m http.server 5500` then open `http://localhost:5500/index.html`.
3. All pages reference `css/styles.css` and `js/script.js` so keep that structure intact.

---

## Notable adjustments (already applied)
- All inline page CSS was moved into `css/styles.css` for maintainability.
- The large fixed page height issue was fixed: `body { height: auto; min-height: 100vh; }` (previously `height: 300rem`) to prevent a large white gap below the footer.
- Hero sections on About / Package / Contact were aligned to match the home hero (using `.home` and `.content` classes), and a consistent footer was added

<!-- Failed to upload "Final Demo Circle  Book.mp4" -->
