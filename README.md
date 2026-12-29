# Hello, World! in your language

A static site with greetings in 22 languages, a spinnable globe and a guessing game. No build step.

## Run locally
Open `index.html`, or run `python3 -m http.server`.

## Publish on GitHub Pages
1. Create an empty repository on GitHub.
2. In this folder:
   ```
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/USER/REPO.git
   git push -u origin main
   ```
3. Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

## Add a language
Add one line to `js/languages.js`. For right-to-left scripts, also add the code to `rtl` in `js/app.js`, and update the "22" in the text.
