
# Manisha Portfolio (Static Site)

A lightweight, single-page portfolio you can open and run directly in IntelliJ IDEA.

## Run in IntelliJ IDEA (Ultimate or Community)

1. **Open** IntelliJ IDEA → **File → Open…** → choose this folder: `manisha-portfolio-intellij`.
2. In the Project view, right‑click `index.html` → **Open in Browser** (or click the browser icon in the top‑right).
   - If the Open in Browser icon is hidden, enable it via: *Settings → Tools → Web Browsers and Preview*.
3. You can edit text in `site-data.json` and refresh the page to see updates.

> Tip: If your IntelliJ doesn’t auto‑preview HTML, use a local server:
> - Option A: Install the **“Built‑in Server”** (Ultimate) and click the preview globe.
> - Option B: Run a quick server: Python → `python -m http.server 8000` then open http://localhost:8000

## Customize

- Update resume content in **`site-data.json`** (name, summary, skills, experience, projects, education).
- Adjust colors/spacing in **`styles.css`**.
- Replace **`assets/profile.svg`** with your photo (e.g., `profile.jpg`) and change the img src in `index.html`.

## Deploy (GitHub Pages)

1. Create a new GitHub repo, e.g., `manisha-portfolio`.
2. Upload all files in this folder.
3. In GitHub: **Settings → Pages → Deploy from branch → main / root (/).**
4. Your site will be live at: `https://<your-username>.github.io/manisha-portfolio/`.

## Structure

```
manisha-portfolio-intellij/
├── assets/
│   ├── favicon.svg
│   └── profile.svg
├── index.html
├── script.js
├── site-data.json
├── styles.css
└── README.md
```

