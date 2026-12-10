# Portfolio Project

## Overview
A professional developer portfolio showing my resume, skills, projects,
education and contact details. Built in two phases:

- **Phase 1 (current): frontend only.** Static React site. No backend, no API calls.
- **Phase 2 (later): backend.** Java + PostgreSQL. Do NOT scaffold, stub or mock
  any backend code until I say Phase 2 has started.

## Tech Stack (Phase 1)
React, TypeScript (strict), Vite, Tailwind CSS, ESLint, Prettier.
Check package.json for exact versions before writing code. If Tailwind is v4,
use the Vite plugin and CSS-based config, not a v3-style tailwind.config.js.

## Project Structure
- src/components/  reusable UI
- src/sections/    page sections (Hero, About, Projects, Skills, Contact)
- src/data/        ALL personal content as typed objects
- Components render data from src/data/. Never hardcode personal content in JSX.
- Keep data shapes simple and typed, so they can later be swapped for API
  responses without rewriting components.

## Content Rules
- Never invent personal info, experience, achievements, links or metrics.
- If a fact isn't in src/data/ or given by me, insert a marked placeholder
  ("TODO: add description") and tell me.

## Code Conventions
- Function components, named exports, PascalCase filenames.
- Type props with interfaces. No `any`; use `unknown` plus narrowing.
- Tailwind utility classes only. No inline styles or extra CSS files unless needed.
- Semantic HTML (header, nav, main, section, footer).
- Follow the existing ESLint and Prettier config. Don't change it without asking.

## Accessibility, SEO, Responsive
- Responsive on mobile, tablet and desktop.
- Keyboard navigable, visible focus states, alt text, AA contrast.
- Respect prefers-reduced-motion.
- Title, meta description and Open Graph tags in index.html.

## Commands
- Dev: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint` / `npm run lint:fix`
- Format: `npm run format` / `npm run format:check`
- Typecheck: `npx tsc -b --noEmit`

## Working Rules
1. Inspect the existing code before changing anything.
2. For anything bigger than a small fix, explain the approach and wait for my OK.
3. Work in small steps I can verify one at a time.
4. Don't rewrite working code or touch unrelated files.
5. Ask before adding a dependency or changing the stack.
6. A task is done only when lint, typecheck and build pass. Say what you ran.
7. Never commit or push without my permission.
8. Never run destructive commands (rm -rf, git reset --hard, force push) without asking.
9. Don't read or edit .env files.
10. No contact-form backend yet. Use a mailto: link.

## Deployment
Target: <Vercel / Netlify / GitHub Pages>. Tell me if a choice affects config.
