# Learn Prompting Indonesia 🇮🇩

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Build Status](https://github.com/farasjibran/learn-prompting/actions/workflows/ci.yml/badge.svg)](https://github.com/farasjibran/learn-prompting/actions)
[![Netlify Status](https://api.netlify.com/api/v1/badges/751226d9-7531-4f04-bff4-c9d60c07cfeb/deploy-status)](https://learn-prompting-id.netlify.app)

Platform edukasi prompt engineering interaktif dalam Bahasa Indonesia. Covers fundamentals, token optimization, advanced techniques, practical workflows, API integration, and Claude-focused learning paths. Built with Next.js 15, React 19, MDX, and Tailwind CSS 4.

## What This Teaches

| Module | Lessons | Topics |
|--------|---------|--------|
| **Fundamentals** | 6 | What is prompting, context setting, instruction clarity, output formatting, common mistakes, response debugging |
| **Token Optimization** | 4 | System vs user prompt separation, few-shot compression, context window management, template reuse |
| **Advanced** | 4 | Chain-of-thought, reasoning trees, multi-step workflows, prompt testing and evaluation |
| **Practical Applications** | 1 | Coding assistant prompt patterns for tools like Copilot, Cursor, and ChatGPT |
| **Integration** | 1 | AI API usage, error handling, cost optimization, and production best practices |
| **Claude Learn** | 8 | Claude basics, setup, prompting patterns, projects, skills, Claude Code, API basics, advanced best practices |

The platform also includes a blog and reusable prompt templates. Lessons use interactive before/after examples, token savings metrics, callouts, and comparison tables.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Runtime UI**: React 19
- **Language**: TypeScript 5 (strict)
- **Styling**: Tailwind CSS 4
- **Content**: MDX with remark-gfm and Shiki syntax highlighting
- **Search**: Fuse.js client-side fuzzy search
- **SEO**: Metadata API, Open Graph data, sitemap generation, article JSON-LD
- **Design**: Notion-inspired design system with deep navy hero, blue primary CTA, pastel cards, and Inter-based typography

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```text
├── src/app/                         # Next.js App Router pages
│   ├── [category]/[slug]/           # Dynamic MDX lesson pages
│   ├── fundamentals/                # Fundamentals module index
│   ├── token-optimization/          # Token Optimization module index
│   ├── advanced/                    # Advanced module index
│   ├── practical-applications/      # Practical Applications module index
│   ├── integration/                 # Integration module index
│   ├── claude-learn/                # Claude Learn index and lesson route
│   ├── blog/                        # Blog index and post route
│   ├── templates/                   # Prompt template gallery
│   ├── about/ contact/ privacy/ terms/
│   └── sitemap.ts                   # Static + lesson sitemap
├── src/components/                  # Reusable UI components
│   ├── Navbar.tsx                   # Navigation, learn dropdown, search
│   ├── Footer.tsx
│   ├── Layout.tsx
│   └── mdx/                         # MDX components
├── src/lib/                         # Content loaders, search, templates, utils
├── src/styles/globals.css           # Tailwind 4 theme tokens
├── content/                         # MDX and template content
│   ├── fundamentals/
│   ├── token-optimization/
│   ├── advanced/
│   ├── practical-applications/
│   ├── integration/
│   ├── claude-learn/
│   ├── blog/
│   └── templates/
├── public/                          # Static assets
├── DESIGN.md                        # Design system tokens and guidelines
└── PRD_*.md                         # Product requirements documents
```

## Adding Content

Lessons live in `content/<module>/` as `.mdx` files. Filename convention: `NN-topic-slug.mdx`, where `NN` determines lesson order.

Required lesson frontmatter:

```mdx
---
title: "Lesson title"
description: "Short lesson description"
category: "fundamentals"
order: 1
readingTime: 5
relatedModules: []
---
```

Claude Learn lessons also support optional fields used by its learning-path UI: `level`, `time`, `tags`, `format`, `summary`, and `cta`.

Blog posts live in `content/blog/*.mdx` and use `title`, `description`, `date`, `tags`, `author`, and `readingTime` frontmatter.

Prompt templates live in `content/templates/templates-data.ts`.

## MDX Components

Custom MDX components available:

- `<BeforeAfter>` — side-by-side bad vs good prompt comparison
- `<TokenChart>` — visual token usage breakdown
- `<Callout>` — tip, warning, best-practice, and common-mistake blocks
- `<ComparisonTable>` — structured comparison table for lesson content

Standard MDX elements (`h2`, `h3`, `p`, lists, tables, code, blockquote) are styled globally through `src/mdx-components.tsx`.

## Routes

- `/` — Homepage
- `/fundamentals` — Fundamentals index
- `/token-optimization` — Token Optimization index
- `/advanced` — Advanced index
- `/practical-applications` — Practical Applications index
- `/integration` — Integration index
- `/claude-learn` — Claude Learn index
- `/claude-learn/[slug]` — Claude Learn lesson detail
- `/[category]/[slug]` — Generic lesson detail
- `/blog` — Blog index with tag filter
- `/blog/[slug]` — Blog post detail
- `/templates` — Reusable prompt templates
- `/about` — Project overview
- `/contact` — Contact form
- `/terms` — Terms of service
- `/privacy` — Privacy policy

## Design System

See [DESIGN.md](./DESIGN.md) for the complete design system. Active Tailwind theme tokens are defined in `src/styles/globals.css`, including:

- Deep navy hero (`#0f1a3d`)
- Blue primary CTA (`#2e68fb`)
- Pastel card tints (peach, rose, mint, lavender, sky, yellow)
- Inter-based sans font and JetBrains Mono-based code font
- 8px button radius and 12px card radius

## Build & Deploy

```bash
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint check
```

Canonical production URL: `https://learn-prompting-id.netlify.app`.

## Contributing

Lihat [CONTRIBUTING.md](./CONTRIBUTING.md) untuk panduan lengkap kontribusi.

## License

MIT © [Learn Prompting Indonesia Contributors](./LICENSE)

## Code of Conduct

Proyek ini mengadopsi [Contributor Covenant](./CODE_OF_CONDUCT.md).
