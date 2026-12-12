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
* Full refactor from Ruby(Jekyll) to Python(Pelican)
* I "handcraft" my own templates using CSS, HTML5, and Bootstrap
  * Thinking about rewriting the entire application in React? or Flask?
* The template inspiration I credit to a fellow computer scientist

# Hosting
* Live at https://joegxu.com (domain on GoDaddy, DNS pointed at GitHub Pages)
* Every push to the default branch builds with Pelican and deploys via `.github/workflows/pages.yml`
* History: github.io page -> AWS EC2 (LAMP, xuguanzhou.io) -> GitHub Pages (joegxu.com)

# Dev Notes (Testing)
* ```python3 -m pip install -r requirements.txt```
* ```pelican content -s pelicanconf.py -t ./themes/xuguanzhou/```
* ```pelican --listen```

# Deploy Notes
* Push to the default branch; GitHub Actions does the rest
