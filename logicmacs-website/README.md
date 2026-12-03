# Logicmacs website

A complete static, multi-page website. HTML, CSS and vanilla JavaScript; no framework, build step or dependencies.

## Run on your Mac
1. Extract this ZIP.
2. Open the logicmacs-website folder in Cursor or your IDE.
3. Open the IDE terminal in that folder and run:

    python3 -m http.server 8000

4. Open http://localhost:8000 in your browser.
5. Save edits and refresh your browser. Press Ctrl+C in the terminal to stop.

You can also use a Live Server extension, with logicmacs-website as the workspace root. Use a local server rather than double-clicking index.html because URLs start at the website root.

## Files
- index.html: home page
- solutions/index.html: solutions
- projects/index.html: project listing
- projects/matrix/index.html: CCTV and challan project
- projects/nstl/index.html: research database project
- projects/enterprise/index.html: enterprise systems project
- about/index.html: company page
- contact/index.html: project brief form
- assets/style.css: shared styling (paper redesign is at the bottom)
- assets/site.js: menu and project brief interactions
- assets/paper-hero.png: original hero artwork
- assets/paper-texture.svg: paper texture
- assets/favicon.svg: favicon

## Contact behaviour
The form creates a brief that visitors can copy or download. It does not send enquiries and has no backend. Connect a real company email or form service when ready.

## Fonts
Google Fonts are loaded over the internet, with local fallbacks.

## Publishing
Upload the contents of this folder to a static hosting service. Keep the directory structure unchanged. The local export is independent: editing it does not automatically update the site hosted in ChatGPT.
