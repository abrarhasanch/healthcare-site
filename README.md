# Trafalgar – Healthcare Landing Page (Static Site)

A responsive single-page healthcare/medical landing page built with plain **HTML**, **CSS**, and a small amount of **vanilla JavaScript**.

This project is ideal for:
- practicing responsive layouts,
- building a clean marketing page,
- learning accessible navigation patterns.

---

## Live Sections (On the Page)

The page is organized into these main sections (via anchor links in the header navigation):

- **Home** (`#home`) – hero headline + call-to-action
- **Our Services** (`#services`) – 6 service cards
- **About / Providers** (`#about`) – “Leading healthcare providers” feature block
- **Apps** (`#apps`) – “Download our mobile apps” feature block
- **Testimonials** (`#testimonials`) – customer quote + static navigation UI
- **Articles** (`#articles`) – latest articles grid
- **Footer** – company/region/help links

---

## Tech Stack

- **HTML5** – semantic structure
- **CSS3** – custom properties (CSS variables), responsive grid/flex layouts
- **JavaScript (Vanilla)** – mobile navigation toggle logic
- **Google Fonts** – Mulish

No build tools, bundlers, or frameworks are required.

---

## Project Structure

```text
.
├─ index.html
├─ README.md
├─ assets/
│  └─ assets/
│     ├─ icons/
│     │  ├─ icon-1.png
│     │  ├─ icon-2.png
│     │  ├─ icon-3.png
│     │  ├─ icon-4.png
│     │  ├─ icon-5.png
│     │  └─ icon-6.png
│     ├─ images/
│     │  ├─ article-cover-img-1.png
│     │  ├─ article-cover-img-2.png
│     │  ├─ article-cover-img-3.png
│     │  ├─ banner-img.png
│     │  ├─ download-apps-img.png
│     │  ├─ leading-healthcare-providers.png
│     │  └─ user.png
│     └─ logo/
│        ├─ footer-logo.png
│        └─ navbar-logo.png
├─ css/
│  └─ style.css
└─ js/
   └─ main.js
```

### Key Files

- `index.html`
  - The entire page markup (single-page layout)
  - Header navigation anchors: `#home`, `#services`, `#apps`, `#testimonials`, `#about`
  - Loads `css/style.css` and `js/main.js`

- `css/style.css`
  - Site-wide styles (layout, typography, cards, sections)
  - Uses `:root` CSS variables for key tokens (container width, primary color, radii, shadows)
  - Includes responsive header/navigation styles

- `js/main.js`
  - Handles the mobile navigation behavior:
    - toggles `aria-expanded` on the hamburger button
    - toggles a `nav-open` class on the `<body>`
    - closes the menu when a nav link is clicked
    - closes the menu on `Escape`
    - resets menu state when resizing above `768px`

---

## How to Run Locally

Because this is a static site, you can run it in a few simple ways.

### Option A: Open the HTML file directly (simplest)

- Open `index.html` in your browser.

> Note: Some browsers apply stricter rules to local `file://` pages. If you see any issues, use a local server (Option B).

### Option B: Use a local dev server (recommended)

If you have VS Code:

1. Install the extension **Live Server**
2. Right-click `index.html` → **Open with Live Server**

Or use Python (if installed):

```bash
python -m http.server 5500
```

Then open:

- http://localhost:5500/

---

## Customization Guide

### 1) Update Brand Name / Title

- Page title is in `index.html` inside `<title>`.
- Logo images are in `assets/assets/logo/`.

### 2) Update Colors

Primary and UI tokens are defined near the top of `css/style.css`:

- `--primary` / `--primary-dark`
- `--text`, `--muted`
- `--shadow-card`, radii variables

### 3) Update Navigation Links

Navigation is an anchor menu in the header (same page):

- Add/edit links in the `<nav id="primary-nav">` list
- Make sure your section IDs match the `href` targets (example: `href="#services"` → `<section id="services">`)

### 4) Replace Images

All images are referenced with paths like:

- `assets/assets/images/...`
- `assets/assets/icons/...`
- `assets/assets/logo/...`

If you rename files, update the paths in `index.html` accordingly.

---

## Accessibility Notes

This project includes a few accessibility-friendly patterns:

- **Skip to content** link (`.skip-link`) for keyboard navigation
- Proper `aria-*` attributes on the mobile navigation toggle:
  - `aria-controls="primary-nav"`
  - `aria-expanded="false"` (toggled by JS)
- The navigation closes on `Escape` for keyboard users

---

## Deployment

Since this is a static site, you can deploy it to any static hosting provider:

- **GitHub Pages**
- **Netlify**
- **Vercel (static)**
- **Cloudflare Pages**

### GitHub Pages (quick steps)

1. Push the repository to GitHub
2. Go to **Settings → Pages**
3. Choose **Deploy from a branch**
4. Select `main` branch and `/ (root)` folder

---

## License

If you plan to share or publish this project, add a license file (for example `LICENSE`) that matches how you want others to use it.

---

## Author / Credits

- Repository: `abrarhasanch/healthcare-site`
- Design name in UI: **Trafalgar**
