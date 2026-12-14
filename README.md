# Abhimannyu V A — Cybersecurity & SOC Analyst Portfolio

Pure static **HTML, CSS, and JavaScript** portfolio website with **zero Node.js / build dependencies**. Open directly in a browser or push straight to **GitHub Pages**.

## File Structure

```text
├── index.html                  # Main portfolio page
├── project.html                # Dedicated project case study page (?slug=...)
├── 404.html                    # Fallback page
├── favicon.svg                 # Custom SVG favicon
├── .nojekyll                   # Clean GitHub Pages serving
├── css/
│   └── styles.css              # Design system, dark/light theme, animations, responsive layout
├── js/
│   ├── portfolio-data.js       # Central configuration (edit skills, projects, links, certs here)
│   ├── main.js                 # Particle canvas, nav observer, terminal, filters, command palette
│   └── project-page.js         # Renders project case studies from portfolio-data.js
└── assets/
    └── resume/
        └── Abhimannyu_VA_Resume.pdf
```

## Features

- **Dark / Light Theme Toggle** (`localStorage` persisted, dark default)
- **Interactive Particle Network Background** (respects `prefers-reduced-motion`)
- **Animated Scroll Progress Bar & Active Section Nav Indicator**
- **Bento Grid About & Technical Skills** (honest proficiency labels, no arbitrary bars)
- **Featured Projects** with category filtering, subtle 3D tilt/spotlight hover, inline Quick Expand, and dedicated `project.html?slug=...` case-study pages
- **Interactive Cybersecurity Terminal** (`help`, `whoami`, `skills`, `projects`, `education`, `contact`, `clear`, command history `↑`/`↓`, and `Tab` autocomplete)
- **Keyboard-Accessible Command Palette** (`Ctrl+K` / `⌘K`)

---

## Local Preview

Since this is pure HTML/CSS/JS, you can either:

1. Double-click `index.html`, or
2. Serve locally with Python/VS Code Live Server:
   ```bash
   python -m http.server 3000
   ```
   Then open `http://localhost:3000`.

---

## Push to GitHub & Host on GitHub Pages

1. Create a repository on GitHub under `https://github.com/Abhimanyu-va` (for example `MyPortfolio` or `abhimanyu-va.github.io`).
2. Push all files directly to `main`:
   ```bash
   git init
   git add .
   git commit -m "Static HTML/CSS/JS cybersecurity portfolio"
   git branch -M main
   git remote add origin https://github.com/Abhimanyu-va/<your-repo-name>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages → Build and deployment → Source**:
   - Select **Deploy from a branch**
   - Choose **`main`** and **`/ (root)`**, then click **Save**.
4. Your site will be live at `https://abhimanyu-va.github.io/<your-repo-name>/` with zero build step required.

---

## Editing Portfolio Content

All text, projects, skills, certifications, resume path, and links live in **`js/portfolio-data.js`**. Update that single file to add screenshots, repository URLs, or new certifications.
