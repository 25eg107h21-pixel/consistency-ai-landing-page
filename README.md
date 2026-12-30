# Consistency.AI

A cinematic, responsive static website for the **Consistency.AI** programming course, built with pure HTML5, CSS3, HTML5 Canvas, and Vanilla JavaScript.

## Project Overview

Consistency.AI tells the visual story of a developer's progression—**Beginner → Python Learner → Problem Solver → DSA → Future Opportunities**—while preserving a clean, portable static architecture:

- **Cinematic Hero:** Interactive HTML5 Canvas 3D perspective horizon, floating code particles, and a 3D-tilting code preview card.
- **The Beginning:** Interactive 3-stage code evolution preview showing Python coming to life from Week 1 variables to structured problem solving.
- **12-Week Python Progression (Days 1–84):** Interactive vertical timeline with scroll-linked progress spine and phase filters (Foundations, Data & OOP, Mastery).
- **DSA Begins – Week 13:** Interactive 3D-projected algorithmic node graph highlighting connections across all 12 DSA topics.
- **Weekly Learning Rhythm:** Monday–Friday learning and practice, Saturday Interview Day, and Sunday Aptitude.
- **Prepare For The Future & FAQs:** Three interconnected readiness pillars and an accessible 6-item FAQ accordion.
- **Registration Demo:** Client-side validated registration form (non-empty fields, valid email, 10-digit Indian phone number) with no `localStorage` or backend transmission.

## Technologies Used

- **HTML5** (semantic landmarks, ARIA attributes)
- **CSS3** (custom properties, mobile-first Grid & Flexbox, 3D perspective, reduced-motion support)
- **Vanilla JavaScript & HTML5 Canvas** (3D horizon projection, algorithmic node graph, scroll storytelling, interactive tabs/filters, FAQ accordion, form validation)

Zero external frameworks, CDNs, build tools, or backend services are required.

## File Structure

```text
consistency-ai-landing-page/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run Locally

Open `index.html` directly in any modern browser, or serve the directory with any static web server. All asset paths are relative (`./style.css`, `./script.js`).

## How to Deploy to GitHub Pages

1. Push `index.html`, `style.css`, `script.js`, and `README.md` to your GitHub repository.
2. Go to **Settings** > **Pages**.
3. Set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Visit `https://<username>.github.io/<repository-name>/`.

## Registration Form Note

The registration form in the **Join Us** section is a **frontend-only demonstration**. Submitted details are validated in the browser and are never stored in `localStorage` or transmitted to any server.
