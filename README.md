# Muhammad Zain Khan · Personal Portfolio

"Blueprint to Reality": a responsive personal portfolio built with plain **HTML, CSS and JavaScript**.
Each featured project is drawn as a glowing wireframe blueprint that assembles into a solid 3D model as you scroll.

## How to run
No install or build step. Double-click `index.html` to open it in Chrome, Edge or Firefox.

## Sections
- **Home**: introduction, animated typed tagline, call-to-action buttons
- **About me**: animated portrait (blueprint drawing that scans into the photo), bio, animated stats and **Education**
- **Skills**: grouped skill list (click a group to highlight it)
- **Projects**: 6 featured projects with scroll-driven 3D models, plus a filterable "More projects" grid
- **Contact**: validated contact form that delivers messages to muhammadzainkhan009@gmail.com (via FormSubmit, no server needed; works on the live website after a one-time activation), plus email, LinkedIn and GitHub links

## Interactive elements
Sticky navigation with active-section highlighting, mobile hamburger menu, scroll progress bar,
reveal-on-scroll animations, count-up stats, 3D models that react to the mouse, blueprint crosshair cursor,
project category filter, skill group highlighting, live form validation, a back-to-top button,
a tilting portrait you can click to rebuild, and a footer with a live Islamabad clock and hover-fill name.

## Files
```
index.html          page structure
css/style.css       all styling and responsive layout (breakpoint 860px)
js/data.js          all text content: projects, skills, links (edit here)
js/main.js          rendering and interactions
js/scene.js         3D blueprint scene (WebGL)
img/                portrait photo (background removed) and its blueprint line drawing
js/lib/three.min.js Three.js r149 library (MIT licence, see three-LICENSE.txt)
```

## UI/UX notes
- One consistent theme: blueprint paper, cyan drafting lines, one orange accent for actions
- Readable contrast, 16px+ body text, 44px touch targets, visible keyboard focus
- Respects "reduced motion" settings; the page still works if WebGL is unavailable
