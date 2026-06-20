<div align="center">

# Interno

<p align="center">Built by <a href="https://skovalev.com">Sergey Kovalev</a></p>

**Interior design studio website** — portfolio, services, articles, pricing, and contact form.

<br />

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=000000" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Sass-1.100-CC6699?style=for-the-badge&logo=sass&logoColor=white" alt="Sass" />
  <img src="https://img.shields.io/badge/ESLint-9-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint" />
  <img src="https://img.shields.io/badge/Prettier-3-F7B93E?style=for-the-badge&logo=prettier&logoColor=000000" alt="Prettier" />
  <img src="https://img.shields.io/badge/Vercel-deploy-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

</div>

---

## About

A multi-page marketing site with no CMS. Content lives in the repo; pages are statically generated where possible.

| | |
|---|---|
| **Routes** | 8 paths + dynamic slugs for projects, services, and articles |
| **Styling** | SCSS modules, fluid typography, responsive from mobile to desktop |
| **Forms** | Client-side validation; submission via an external provider (Formspree, Web3Forms, etc.) |
| **SEO** | metadata, `sitemap.xml`, `robots.txt` |

---

## Pages

| Route | Content |
|-------|---------|
| `/` | Hero, work stages, projects, testimonials, articles, CTA |
| `/about` | Studio intro, team, contact form |
| `/services` | Services grid |
| `/services/[slug]` | Single service |
| `/projects` | Portfolio with category filter |
| `/projects/[slug]` | Single project |
| `/pricing` | Pricing plans |
| `/articles/[slug]` | Article (linked from the homepage) |

---

## Stack

```
Next.js 16 (App Router) · React 19 · TypeScript · SCSS Modules
ESLint · Prettier · pnpm
```

**`src/` layout**

```
src/
├── app/           # routes, layout, sitemap, robots, 404
├── views/         # page composition from sections
├── sections/      # page blocks (Hero, Gallery, Contact…)
├── components/    # shared UI
├── data/          # projects, services, articles, pricing
└── config/        # SEO and site copy
```

---

## Quick start

**Requirements:** Node.js 20+, [pnpm](https://pnpm.io/)

```bash
git clone https://github.com/sergeykovalev3/Interno.git
cd interno
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Production build |
| `pnpm start` | Run production server |
| `pnpm lint` | Run ESLint |
| `pnpm format` | Format with Prettier |
| `pnpm format:check` | Check Prettier formatting |

---

## Environment variables

Create `.env.local` in the project root:

```env
# Public site URL (sitemap, Open Graph)
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Form endpoint (Formspree, Web3Forms, etc.)
CONTACT_FORM_ACTION=https://formspree.io/f/xxxxxxxx
```

On Vercel, `NEXT_PUBLIC_SITE_URL` falls back to the deployment URL if omitted.

---

## Deploy

Built for [Vercel](https://vercel.com):

1. Import the repository
2. Framework preset: **Next.js**
3. Add the env variables above
4. Deploy

---

## Fonts

Loaded via `next/font`:

- **Jost** — body text  
- **DM Serif Display** — headings  

---

<div align="center">

<br />

**Interno** · interior design studio

Designed by Sergey

</div>
