<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# my-portfolio

Single-page personal portfolio. Next.js 16 (App Router) + React 19 + Tailwind v4 + TypeScript strict. Turbopack for dev and build.

## Commands

- `npm run dev` — dev server at http://localhost:3000
- `npm run lint` — runs bare `eslint` (ESLint 9 flat config)
- `npx tsc --noEmit` — typecheck. There is **no typecheck script**; run this + lint before finishing.
- No test suite and no CI exist. `npm run build` is the only full verification.

## Architecture

- One page: `src/app/page.tsx` composes sections in order (Navbar → Banner → About → Education → …). New sections go there.
- **All copy, links, and image paths live in `src/data/portfolio.ts`** — edit content there, not in components (its docblock says the same).
- Path alias `@/*` → `src/*`.

## Conventions & quirks

- Tailwind v4 is CSS-first: theme tokens are in `src/app/globals.css` (`@theme inline`). There is no `tailwind.config` file.
- React Compiler is enabled (`reactCompiler: true` in `next.config.ts`) — don't add `useMemo`/`useCallback`/`React.memo`.
- The purple accent palette is hardcoded hex in components, not tokens: `#8b6ce6`, `#a678f0`, `#b18cff`, `#c9b8ff`. Reuse these when styling; avoid the reference-site orange.
- `src/components/Reveal.tsx` is the scroll fade-in wrapper used by every section; it accepts `className` and `delay` (ms).
- lucide-react no longer ships brand icons — GitHub/LinkedIn/Facebook SVGs are hand-rolled in `src/components/icons.tsx`.
- Fonts (`src/app/layout.tsx`): Manrope is the default sans (`--font-manrope`); Playfair Display italic (`--font-playfair`) is only for the hero name. Keep navbar/body text Manrope.
- Images in `public/assets/`: banner uses `profile.bannerImage` (`Hero-cutout.png`, a background-removed cutout of `Hero.png`), avatar uses `profile.avatar`. The resume is `Rakib's Resume.pdf.pdf` (double extension + spaces/apostrophe) — `profile.resumeUrl` references it exactly; keep them in sync.
- `next dev` re-adds the `nextjs-agent-rules` block at the top of this file; leave it intact.
- README.md documents the project (rewritten from the original stale create-next-app boilerplate).

Linkedin Profile : https://www.linkedin.com/in/webrakib16/
Github Profile : https://github.com/webrakib16



0 . Heading 

Akib Rakib
web.rakib16@gmail.com
+8801753354825
Rajshahi,Bangladesh
GitHub Link: https://github.com/webrakib16
LinkedIn Link : https://www.linkedin.com/in/webrakib16/




2. Skills

- Programming Languages : JavaScript(ES6+),TypeScript
- Frontend :  React js,Next js,Tailwind CSS ,Responsive design,Shad/cn Ui,Hero Ui
- Backend: Node.js, Express.js, RESTful APIs,CRUD Operations,
- Authentication & Security: Better Auth, Google OAuth, Authentication & Authorization, JWT
- Database: MongoDB, MongoDB Atlas
- Tools & Technologies: Git, GitHub, VS Code
- Deployment & Hosting: Vercel, Netlify
- Soft Skills: Problem-Solving, Adaptability, Teamwork, Communication, Leadership, Critical Thinking

3. Projects 

Title : Unitevia - Social Development & Community Events Platform

Description : A community-driven platform to create, discover, join, and manage social development events across multiple categories.

Live Link : https://unitevia.vercel.app
Client GitHub : https://github.com/webrakib16/unitevia
Server GitHub : https://github.com/webrakib16/unitevia-server

Title :BazarDor - Market Price Tracking Platform 

Description : A market price tracking platform to explore, compare, and manage everyday products through category-based browsing, smart search, and secure authentication.

Live Link : https://bazar-dor-h51v.vercel.app/
Client GitHub :  https://github.com/webrakib16/bazar-dor


Title : FitLog - Workout Library & Planning App

Description : A workout planning platform to explore exercises, create personalized fitness plans, save favorites, and track daily progress through API integration.


Live Link : https://b14-a6-next-fitlog.vercel.app
Client GitHub : https://github.com/webrakib16/b14-a6-next-fitlog

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
