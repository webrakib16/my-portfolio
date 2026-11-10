# Akib Rakib — Personal Portfolio

Single-page portfolio for **Akib Rakib**, Full Stack Developer. Built with Next.js 16 (App Router), React 19, Tailwind CSS v4, and TypeScript (strict). Dark neon-purple theme with scroll-reveal animations.

## Features

- **Single page, section-composed** — `src/app/page.tsx` renders the sections in order: Hero → About → Projects → Tech Stack → Education → Contact, with a fixed Navbar and a site-wide Footer.
- **Content-driven** — all copy, links, image paths, and resume data live in one file: `src/data/portfolio.ts`. Update your info there; no need to touch components.
- **Contact form without a backend** — the Get in Touch form composes a `mailto:` link with the visitor's message, topic, and reply address.
- **Scroll-reveal animations** — a reusable `<Reveal />` wrapper (IntersectionObserver-based) fades sections in with optional staggered `delay`.
- **Resume everywhere** — floating resume button (responsive: vertical tab on mobile, bottom-right pill on desktop), plus links in the navbar.
- **React Compiler enabled** — components stay plain; no manual `useMemo` / `useCallback` / `React.memo`.

## Tech Stack

| Layer      | Tools                                                        |
| ---------- | ------------------------------------------------------------ |
| Framework  | Next.js 16 (App Router, Turbopack dev & build)               |
| UI         | React 19, Tailwind CSS v4 (CSS-first `@theme`), lucide-react |
| Language   | TypeScript (strict), React Compiler (`babel-plugin-react-compiler`) |
| Linting    | ESLint 9 (flat config), `eslint-config-next`                 |

## Getting Started

```bash
# install dependencies
npm install

# start the dev server at http://localhost:3000
npm run dev

# production build + start
npm run build
npm run start
```

### Scripts

| Command            | What it does                              |
| ------------------ | ----------------------------------------- |
| `npm run dev`      | Dev server (Turbopack) at localhost:3000  |
| `npm run build`    | Production build (Turbopack)              |
| `npm run start`    | Serve the production build                |
| `npm run lint`     | ESLint                                    |
| `npx tsc --noEmit` | Type check (there is no `typecheck` script) |

There is no test suite or CI; `npm run build` is the only full verification.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout: fonts, metadata, Footer, ResumeFab
│   ├── page.tsx          # Section composition (the whole page order)
│   └── globals.css       # Tailwind v4 @theme tokens (no tailwind.config)
├── components/
│   ├── Navbar.tsx        # Fixed navbar with scroll state + mobile menu
│   ├── Banner.tsx        # Hero with neon ring, cutout image, glows
│   ├── About.tsx         # Bio + core skills
│   ├── Projects.tsx      # Project cards with screenshots + links
│   ├── TechStack.tsx     # Skill category cards (id="skills")
│   ├── Education.tsx     # Timeline cards
│   ├── Contact.tsx       # Get in Touch: info cards + mailto form (id="contact")
│   ├── Footer.tsx        # Brand, socials, email, bottom bar
│   ├── ResumeFab.tsx     # Floating resume button
│   ├── Reveal.tsx        # Scroll fade-in wrapper (className + delay props)
│   └── icons.tsx         # Hand-rolled brand SVGs (lucide no longer ships them)
└── data/
    └── portfolio.ts      # ⭐ Single source of truth for all content
```

Static assets (hero cutout, resume PDF, project screenshots) live in `public/`.

## Editing Content

Everything user-facing comes from `src/data/portfolio.ts`:

- `profile` — name, role, email, phone, location, avatar, banner image, resume path
- `socials` / `contact` — GitHub, LinkedIn, Facebook; contact status + form topics
- `skills`, `projects`, `education`, `languages` — section content

Change the data, and the components pick it up — that's the whole workflow.

## Design Conventions

- **Purple accent palette** is hardcoded hex (not theme tokens): `#8b6ce6`, `#a678f0`, `#b18cff`, `#c9b8ff`.
- **Fonts** (`src/app/layout.tsx`): Manrope is the default sans; Playfair Display italic is reserved for the hero name.
- Tailwind v4 is CSS-first — theme tokens are in `globals.css` (`@theme inline`), there is no `tailwind.config` file.
- Because the React Compiler is enabled, don't add `useMemo` / `useCallback` / `React.memo`.
- Path alias `@/*` maps to `src/*`.

## Deployment

Deploy on [Vercel](https://vercel.com) — zero config for Next.js. Push to a Git repo, import it, done.

## Contact

- **Email:** web.rakib16@gmail.com
- **GitHub:** [webrakib16](https://github.com/webrakib16)
- **LinkedIn:** [webrakib16](https://www.linkedin.com/in/webrakib16/)
