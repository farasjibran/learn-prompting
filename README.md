# Learn Prompting

Interactive educational platform teaching effective prompt engineering — from fundamentals to advanced token optimization. Built with Next.js 15, MDX, and Tailwind CSS 4.

## What This Teaches

| Module | Topics |
|--------|--------|
| **Fundamentals** | What is prompting, context setting, instruction clarity, output formatting |
| **Advanced** | Chain-of-thought, reasoning trees, multi-step workflows |
| **Token Optimization** | System vs user prompt separation, few-shot compression, context window management, template reuse |

Each module features interactive before/after examples with token savings metrics.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5 (strict)
- **Styling**: Tailwind CSS 4
- **Content**: MDX with Shiki syntax highlighting
- **Search**: Fuse.js (client-side fuzzy search)
- **Design**: Notion-inspired design system (deep navy hero, purple CTA, pastel cards, Inter-based typography)

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
├── src/app/              # Next.js App Router pages
│   ├── [category]/[slug] # Dynamic MDX lesson pages
│   ├── fundamentals/     # Fundamentals module index
│   ├── advanced/         # Advanced module index
│   └── token-optimization/
├── src/components/       # Reusable UI components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Layout.tsx
│   └── mdx/              # MDX custom components (BeforeAfter, TokenChart, etc.)
├── content/              # MDX lesson content organized by module
│   ├── fundamentals/
│   ├── advanced/
│   └── token-optimization/
├── DESIGN.md             # Design system tokens & guidelines
└── PRD_*.md              # Product requirements document
```

## Adding Content

Lessons live in `content/<module>/` as `.mdx` files. Filename convention: `NN-topic-slug.mdx` where `NN` determines lesson order.

Custom MDX components available:
- `<BeforeAfter>` — side-by-side bad vs good prompt comparison
- `<TokenChart>` — visual token usage breakdown
- `<HighlightedCode>` — syntax-highlighted code blocks with copy button

## Design System

See [DESIGN.md](./DESIGN.md) for full color palette, typography scale, and component guidelines. Notion-inspired aesthetic with:
- Deep navy hero band (`#000046`)
- Purple primary CTA (`#7459E4`)
- Pastel card tints (peach, rose, mint, lavender, sky, yellow)
- Inter font family, 8px button radius, 12px card radius

## Static Pages

- `/about` — Project overview
- `/contact` — Contact form
- `/terms` — Terms of service
- `/privacy` — Privacy policy
- `/templates` — Reusable prompt templates

## Build & Deploy

```bash
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint check
```

Deploy via Vercel (recommended) or any Node.js host.
