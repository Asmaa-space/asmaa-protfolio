ASMAA ALKABKABI — Portfolio · "The Enchanted Digital Grimoire"
=============================================================

A bilingual (Arabic RTL / English LTR) portfolio built as a small digital
exhibition. Static site: HTML + CSS + vanilla JavaScript, no build step.

Run locally
-----------
  python3 -m http.server 8000
then open http://localhost:8000  (opening index.html directly also works).

Publish on GitHub Pages
-----------------------
Settings > Pages > Deploy from a branch > main > /(root).

Structure
---------
index.html            Home: hero, grimoire (About), archive, craft, path, contact
project.html?id=...   One template for every case study (11 exhibits)
css/tokens.css        Design tokens: palette, type scale, spacing, radii, easing, night/day themes
css/base.css          Reset, typography, buttons, header/nav, footer, reveal classes
css/magic.css         Atmosphere, 5-stage intro, wand cursor, page transitions
css/site.css          Home-page sections
css/mock.css          Device mockups (phone, tablet, laptop, monitor) + 3D scenes
css/screens.css       UI kit for the six concept projects (real HTML/CSS screens)
css/case.css          Case-study page
js/i18n.js            Language/theme bootstrap + all home-page strings (AR/EN)
js/magic.js           Shared chrome, particles, wand, sound, page transitions
js/intro.js           The intro sequence (skippable, hard 10 s cap, once per session)
js/ui-core.js, screens-a.js, screens-b.js   Interface screens + prototype state
js/mockups.js         Device/scene builders (fixed-size screens scaled to fit)
js/data-a.js, data-b.js   All project content, [English, Arabic] pairs
js/demos.js           Live demos (focus timer, Hibr ink picker, hesitation instrument)
js/site.js, js/case.js    Home / case-study renderers
assets/               Real images (webp), CV, original SVG art

Projects
--------
Six self-initiated concept projects, each labelled as such:
  Sidra (AI study companion) · Mizan (SaaS dashboard) · Tawazun (mobile app)
  Tamahhul (experimental HCI) · Hibr (brand identity) · Masar (smart-city / social impact)
Plus the five existing works, kept as they were:
  Balady redesign · UQU Dine · Glass Music Player · Artathon 1 · Artathon 5

Honesty rules baked into the content
------------------------------------
- Concept projects are never presented as client work.
- Research sections list PROPOSED methods and say that no research was conducted.
- Personas are labelled hypothetical. No fabricated users, clients, awards or results.
- Personal facts come only from the CV.

Experience notes
----------------
- Intro: skip button / Esc / Enter, hard cap of 10 s, plays once per browser session.
- Sound is OFF by default, never autoplays, toggle in the header (or press S).
- Wand cursor only on fine pointers; touch keeps native behaviour.
- prefers-reduced-motion: intro, wand, particles and transitions are disabled.
- Language and theme persist in localStorage (keys: lang, theme, sound).

Editing content
---------------
Text for the home page: js/i18n.js. Project content: js/data-a.js and js/data-b.js
(each value is an [English, Arabic] pair). Add a project by adding an object there.
