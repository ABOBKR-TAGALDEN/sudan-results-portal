# Exam Results Portal (concept)

**Live: [portfolios.abobkrtagalden.com](https://portfolios.abobkrtagalden.com)**

> This is an unofficial design and front-end concept I built for my portfolio. It is not affiliated with, endorsed by or connected to any ministry or government body, and the results and student names in it are generated sample data.

A concept for a national secondary-school results portal: students look up their result by seat number, see a printable result card, and visitors can browse statistics, the top students, news and an inquiries page. The interface works in Arabic and English.

![Results portal home page](docs/screenshots/sudan-home.webp)

## Pages

| Page | What it does |
|---|---|
| `index.html` | Home with search and highlights |
| `search.html`, `result.html` | Look up a result and show the result card |
| `statistics.html` | Pass rates and charts |
| `top-students.html` | Top students list |
| `news.html`, `inquiries.html` | News and contact |

## How it's built

Static HTML with Tailwind CSS (configured in `assets/js/tailwind-config.js`) and plain JavaScript. `assets/js/result-generator.js` creates the sample results, and `assets/js/i18n.js` handles the Arabic/English switch. No build step: open `index.html` or serve the folder with any static server.

---

Built by **Abobkr Tagalden** (أبوبكر تاج الدين) · [abobkrtagalden.com](https://abobkrtagalden.com) · [LinkedIn](https://www.linkedin.com/in/abobkr-tagalden-11091438a)
