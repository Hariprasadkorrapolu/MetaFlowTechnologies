# MetaFlow Technologies — Internship & Skill Development Platform

**Tagline:** The Complete Project Ecosystem  
**Domain:** prakzo.online  
**Stack:** React + Vite + Tailwind CSS v4 + Lucide Icons

## Pages (5)

1. **Home** — Hero with logo pattern, About preview, Internship highlights, Why Choose Us, 6-step How It Works, Final CTA.
2. **About Us** — Company introduction, Vision, Mission, Core Focus Areas.
3. **Internships** — All 9 domains (Software Development, Web Development, Full Stack Development, Machine Learning, Data Science, Generative AI, Software Testing, Cybersecurity, Android Development) redirecting to one common Google Form.
4. **FAQs** — Expandable accordion with all 12 required questions.
5. **Contact Us** — Validated contact form, official contact details, and social links.

## Configuration

Update `src/config/site.js` to plug in your:
- `googleFormUrl` — Single common Google Form URL used by all Apply Now buttons.
- `contactFormEndpoint` — Optional Formspree / Google Apps Script / server endpoint (leave empty for safe `mailto:` fallback).
- `contact` — Official email, phone, location, and support hours.
- `socials` — LinkedIn, Instagram, and GitHub links.

## Development

```bash
npm install
npm run dev
npm run build
```
