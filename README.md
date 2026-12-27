# Xu Guanzhou's Website
* A personal website that to sharpen my "Full Stack" capabilities
* This website showcases some of my coding/design/engineering capabilities
* Built with an rotation of various technologies I've come across and wish to try
* More feature surely to come...

# About
This website contains the following:
* My resume
* A portfolio detailing some projects
* A blog containing my thoughts
* A way to contact me

# Front End
* React + TypeScript, built with Vite; every page is prerendered to static HTML and hydrated
* History: Ruby(Jekyll) -> Python(Pelican) -> React
* Styling is my own CSS on top of Bootstrap 3
* The template inspiration I credit to a fellow computer scientist

# Hosting
* Live at https://joegxu.com (domain on GoDaddy, DNS pointed at GitHub Pages)
* Every push to the default branch builds the site and deploys via `.github/workflows/pages.yml`
* History: github.io page -> AWS EC2 (LAMP, xuguanzhou.io) -> GitHub Pages (joegxu.com)

# Dev Notes
* ```npm install```
* ```npm run dev``` for a live-reloading dev server
* ```npm run typecheck && npm run build``` writes the finished site to `dist/`
* ```npm run preview``` serves `dist/`

# Where Things Live
* Blog posts: `content/posts/*.md` (add a file, the page, blog list, and feed follow)
* Portfolio projects: `content/project/*.md`
* Page components: `src/pages/`; URL list: `src/routes.tsx`
* Name, contact details, taglines: `src/site.ts`
* Images and fonts: `public/theme/`

# Deploy Notes
* Push to the default branch; GitHub Actions does the rest
