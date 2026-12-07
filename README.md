# Personal Portfolio Website

A modern, responsive multi-page portfolio built with plain HTML, CSS, and JavaScript. No build step — just open `index.html` or deploy the folder to any static host.

## Pages

| File | Content |
|---|---|
| `index.html` | Home — hero, intro, CTAs, social links |
| `about.html` | About Me — bio + profile photo (`imgs/profile.jpeg`) |
| `skills.html` | Skills — categorized skill cards |
| `projects.html` | Projects — grid of project cards with GitHub links + "See More" button |
| `contact.html` | Contact — info, WhatsApp/GitHub links, contact form |

## Features

- Light / dark theme toggle (persisted in `localStorage`, respects `prefers-color-scheme`)
- Mobile hamburger navigation
- Active page highlighting in the navbar
- Scroll-reveal animations on page load
- Glowing animated "See More" button on the Projects page
- Contact form sends via EmailJS
- Accessible: semantic HTML, ARIA labels, focus styles, `prefers-reduced-motion` support

## Images

Place these files in the `imgs/` folder (create it if needed):

| File | Used for |
|---|---|
| `imgs/profile.jpeg` | About Me photo |
| `imgs/project-qr-suite.jpeg` | QR Code Generator & Scanner Suite card |
| `imgs/project-task-board.jpeg` | Smart Task Board card |
| `imgs/project-password-vault.jpeg` | Secure Password Generator Vault card |

Any common image format works (jpg/png/webp/jpeg). Until the files exist, the project thumbnails show the accent gradient and the profile area will be blank.

## Contact form (EmailJS)

The form on `contact.html` sends messages via [EmailJS](https://www.emailjs.com) directly to `osama.frontend.dev@gmail.com`. The credentials are configured in `EMAILJS_CONFIG` at the top of the contact-form section in `js/main.js` (service ID, template ID, public key).

## Run locally

```bash
# Option 1: open directly
xdg-open index.html

# Option 2: serve locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

## After deploying

Replace `YOUR_DOMAIN.com` with your real domain/URL in the Open Graph tags inside each HTML file's `<head>` (search for `YOUR_DOMAIN`). This enables nice preview cards when your links are shared on WhatsApp, social media, etc.

## Deploy

Works on any static host: GitHub Pages, Netlify, Vercel, Cloudflare Pages — just upload the folder.
# portfolio
