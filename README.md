# Muhammad Zain Khan · Personal Portfolio

A responsive, interactive personal portfolio in plain **HTML, CSS and JavaScript**. The visitor can change the jacket
in the hero portrait, and the whole site changes colour with it.

## How to run
No install or build step. Double-click `index.html` to open it in Chrome, Edge or Firefox.
The contact form can only send from the live website, not from a file on your computer.

## Sections
- **Home**: portrait in front of a giant name that stretches near the mouse, and the jacket picker
- **About**: portrait in several outfits, bio that lights up as you read, education and work
- **Process**: loose particles become a wireframe laptop, then a solid one, as you scroll (Three.js)
- **Projects**: six illustrated project cards that stack, a "Try to break this API" demo, and a filterable list
- **Skills**: a pile of skills with real physics; drag them, or pick a group to find it (Matter.js)
- **Contact**: validated form that delivers by email through Web3Forms, plus direct links
- **Footer**: live Islamabad clock and the portrait in the chosen outfit

## Files
```
index.html      page structure
css/style.css   styling and responsive layout (phone layout below 860px)
js/data.js      all project, skill, outfit and process text (edit here)
js/main.js      rendering, jacket picker, scroll motion, demo, filters
js/covers.js    SVG illustrations for the project cards
js/laptop.js    3D laptop
js/skills.js    skill physics
js/contact.js   form validation and sending
js/lib/         Three.js, Matter.js and Lenis (MIT licences included)
fonts/          Archivo variable font (Open Font License)
img/            the portrait with its background removed, in five outfits
```

## Accessibility
Works with a keyboard, has visible focus, and with "reduced motion" turned on the page is still and fully readable.
