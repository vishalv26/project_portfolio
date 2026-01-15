# Portfolio Website (workspace)

This small project is a single-page portfolio demonstrating:

- Semantic HTML with accessibility features (alt text, skip link, ARIA attributes).
- A responsive CSS layout with media queries in `styles.css`.
- JavaScript interactivity in `script.js`: mobile nav toggle, theme toggle (persisted), and accessible project modal.

Files:

- `index.html` — main page
- `styles.css` — styling and responsiveness
- `script.js` — interactivity
- `images/profile.svg` — placeholder image

How to run (Windows PowerShell):

```powershell
# From this repository root run:
start .\project_portfolio\index.html
```

Or open `project_portfolio/index.html` in your browser.

Notes:

- All images include `alt` attributes for accessibility.
- The navigation is keyboard-accessible and the project cards can be opened with Enter/Space.
- Theme state is saved to `localStorage`.

You can adapt the content, replace images, and add project links as needed.
