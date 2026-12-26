# Consistency.AI

A static, responsive landing page for the **Consistency.AI** programming course, built with pure HTML5, CSS3, and Vanilla JavaScript.

## Project Overview

Consistency.AI presents a structured coding curriculum designed to build strong programming fundamentals and interview readiness:

- **12-Week Python Track (Days 1–84):** Covers setup, variables, conditionals, loops, functions, strings, lists, tuples/sets/dictionaries, OOP, exception & file handling, modules, problem solving, and assessment.
- **DSA Begins – Week 13:** Transitions into Arrays, Strings, Searching, Sorting, Linked Lists, Stacks, Queues, Recursion, Trees, Graphs, Hashing, and Dynamic Programming.
- **Weekly Learning Rhythm:** Monday–Friday learning and practice, Saturday Interview Day, and Sunday Aptitude.
- **Interactive UI:** Responsive mobile navigation, accessible FAQ accordion, and client-side registration form validation.

## Technologies Used

- **HTML5** (semantic structure and ARIA attributes)
- **CSS3** (mobile-first responsive layout, custom properties, CSS Grid & Flexbox)
- **Vanilla JavaScript** (mobile menu toggle, FAQ accordion, inline form validation)

No external frameworks, libraries, build tools, CDNs, or backend services are used.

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

1. Clone or download this repository.
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, or Safari), **or** serve the folder with any static file server (for example, `python -m http.server 8000` and open `http://localhost:8000`).

All asset paths are relative (`./style.css`, `./script.js`), so the site works both from the filesystem and from any web server subdirectory.

## How to Deploy to GitHub Pages

1. Push the contents of `consistency-ai-landing-page/` to a GitHub repository.
2. Open the repository on GitHub and go to **Settings** > **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select your branch (for example, `main`) and folder (`/ (root)`), then click **Save**.
5. GitHub Pages will publish the site at `https://<username>.github.io/<repository-name>/`. Because all links and assets use relative paths (`./style.css`, `./script.js`, and `#section-id`), it works seamlessly in a project subdirectory.

## Registration Form Note

The registration form in the **Join Us** section is a **frontend-only demonstration**. It validates inputs in the browser (non-empty fields, valid email format, and a 10-digit Indian phone number) and displays an inline confirmation message without storing personal data in `localStorage` or transmitting it to any server.
