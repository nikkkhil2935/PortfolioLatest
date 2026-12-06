# Nikhil Patil — Portfolio

Personal portfolio, project showcase and technical blog built with Next.js App Router, React, TypeScript, Tailwind CSS and MDX.

## Local development

Node 22 and pnpm are recommended.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build` before deployment.

## Content

- Profile, skills, work and projects: `src/data/resume.tsx`
- Project pages: `src/app/work/[slug]/page.tsx`
- Blog: `content/*.mdx`
- Printable résumé: `/resume` (browser Print / Save as PDF)
- SEO: sitemap, robots, page metadata and structured data

## Deployment and security

Confirm the production domain and Vercel repository before merging. The quality workflow runs lint, type checking, unit tests, production build, browser smoke checks, axe, Lighthouse and a dependency audit. Dependabot is configured for dependency and Actions updates. The existing Next.js lockfile requires an urgent verified upgrade: run `pnpm up next@16.5.0 eslint-config-next@16.5.0`, review and commit the regenerated lockfile, then rerun all checks. Do not deploy an unpatched release. CSP currently restricts framing, forms, base URL and plugins; tighten script/style directives only after testing framework-generated assets.

Project metrics, external links, client permissions and résumé accuracy should be checked before publishing. No traffic tracking is enabled by default.

Original template attribution and license: see LICENSE.
