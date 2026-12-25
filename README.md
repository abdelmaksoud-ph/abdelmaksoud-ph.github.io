# abdelmaksoud-ph.github.io

Personal website for **Mostafa Sayed** (`abdelmaksoud-ph`), built for GitHub Pages.
No build step — plain HTML/CSS/JS. Project cards load live from the GitHub API
(new repos appear automatically), with a cached fallback list in `script.js`.

## Publish (one-time)

1. On GitHub, create a **public** repository named exactly:
   **`abdelmaksoud-ph.github.io`**
2. Push this folder's contents to it:

   ```powershell
   cd abdelmaksoud-ph.github.io
   git init
   git add .
   git commit -m "Personal website"
   git branch -M main
   git remote add origin https://github.com/abdelmaksoud-ph/abdelmaksoud-ph.github.io.git
   git push -u origin main
   ```

3. Done — the site goes live at **https://abdelmaksoud-ph.github.io**
   (usually within a minute). Because the repo name matches your username,
   GitHub Pages is enabled automatically; if not, go to
   *Settings → Pages → Deploy from branch → `main` / (root)*.

## Customize

- **Bio / focus areas:** edit the About section in `index.html`.
- **Project descriptions:** add a description + homepage to each repo on GitHub
  (repo → gear icon next to About), or edit `DESCRIPTIONS` / `HOMEPAGES` in `script.js`.
- **Colors:** CSS variables at the top of `style.css`.
- **Email / socials:** none are public on your profile, so none are shown.
  Add them in the hero / contact section in `index.html` when ready.
