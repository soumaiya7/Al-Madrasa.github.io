# Al-Madrasa Website

A colorful, responsive school website for Al-Madrasa, built with plain HTML, CSS, and JavaScript. The site includes English and Arabic pages and introduces the school, its learning programs, activities, admissions, and contact information.

## Features

- English and Arabic pages with a language switcher
- Responsive navigation with a mobile menu
- School information, programs, activities, gallery, news, admissions, and contact sections
- Scroll animations powered by GSAP
- Search and social sharing metadata

## Preview locally

No build step or package installation is required. You can open `Al-Madrasa.html` in a browser, or serve the project folder locally for more reliable navigation:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000/Al-Madrasa.html](http://localhost:8000/Al-Madrasa.html). The Arabic page is at `/ar/Al-Madrasa.html`.

## Project structure

```text
.
├── Al-Madrasa.html       # English home page
├── ar/
│   └── Al-Madrasa.html   # Arabic home page
├── css/
│   └── style.css         # Site styles and responsive layout
└── js/
    └── main.js           # Navigation and page interactions
```

## Dependencies

The site uses [GSAP](https://gsap.com/) and [Font Awesome](https://fontawesome.com/) from Cloudflare's CDN, plus [Google Fonts](https://fonts.google.com/). An internet connection is needed for those external assets. Some page imagery is also loaded from Unsplash.

## Deploy

This is a static website. It can be hosted on GitHub Pages or any static web host. For GitHub Pages, publish the repository root so both language pages and the `css/` and `js/` folders are served together.
