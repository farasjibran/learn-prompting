# Learn Prompting — Claude Code Configuration

## Tech Stack
- **Backend**: Tidak ada backend/API server khusus; project statis berbasis Next.js.
- **Frontend**: Next.js 15 App Router, React 19, TypeScript 5 strict.
- **UI Library**: Tidak pakai DaisyUI; styling via Tailwind CSS 4 theme tokens.
- **Database**: Tidak ada database.
- **Container**: Tidak ada Docker/Docker Compose.
- **Package Manager**: npm (`package-lock.json`).
- **Deployment target**: static/Node-capable Next.js host; canonical URL `https://learn-prompting-id.netlify.app`.

## Core Libraries
Key dependencies yang mempengaruhi arsitektur:
- **next** `^15.5.18` (resolved `15.5.21`) — App Router, metadata, sitemap, static rendering.
- **react / react-dom** `^19.2.6` — UI runtime dan client components.
- **@next/mdx** `^15.5.18` — MDX page extension integration.
- **@mdx-js/mdx / @mdx-js/react** `^3.1.1` — runtime MDX evaluation for lesson content.
- **remark-gfm** `^4.0.1` — GitHub-flavored Markdown in MDX.
- **shiki** `^4.0.2` — syntax highlighting for code examples.
- **fuse.js** `^7.3.0` — client-side fuzzy search in Navbar.
- **@next/third-parties** `^16.2.6` — Google Analytics integration in root layout.
- **tailwindcss / @tailwindcss/postcss** `^4` — design tokens and utility styling.
- **npm overrides** — force patched transitive `postcss` and `sharp` versions for security audit cleanliness.

## Perintah Penting
```bash
npm install       # Install dependencies
npm run dev       # Start local dev server
npm run build     # Production build
npm run start     # Start production server after build
npm run lint      # ESLint check
```

## Struktur Direktori
```text
content/                    # MDX lessons, blog posts, prompt templates
content/fundamentals/       # 6 beginner lessons
content/token-optimization/ # 4 token optimization lessons
content/advanced/           # 4 advanced prompting lessons
content/practical-applications/ # Practical prompting use cases
content/integration/        # API integration lessons
content/claude-learn/       # Claude-specific learning path lessons
content/blog/               # Blog MDX posts
content/templates/          # Prompt template data
.github/                    # GitHub issue templates, PR template, CI workflow
docs/devlogs/               # Cumulative development logs per branch
public/                     # Static assets, favicon, OG image, robots.txt
src/app/                    # Next.js App Router pages and sitemap
src/components/             # Shared UI and MDX components
src/lib/                    # Content loaders, search, types, utilities
src/styles/                 # Tailwind CSS 4 global theme tokens
LICENSE / CONTRIBUTING.md / SECURITY.md / CODE_OF_CONDUCT.md # Open-source governance docs
```

## Module Map

**Hub modules** (hati-hati saat modifikasi — banyak modul tergantung):
- `src/lib/mdx.ts` ← lesson route, module index pages, sitemap, Claude Learn loader.
- `src/lib/types.ts` ← MDX loader, blog loader, search types, route components.
- `src/components/Navbar.tsx` ← all public pages and lesson pages.
- `src/components/Footer.tsx` ← all public pages and lesson pages.
- `src/components/mdx/MdxContent.tsx` ← generic lesson route and Claude Learn lesson route.

### `src/app/` — route layer and page composition
Maps URL routes to page components, metadata, sitemap, and static params. Depends: `src/components/`, `src/lib/`, `content/`.
- **routes**: `/`, `/fundamentals`, `/token-optimization`, `/advanced`, `/practical-applications`, `/integration`, `/claude-learn`, `/claude-learn/[slug]`, `/[category]/[slug]`, `/blog`, `/blog/[slug]`, `/templates`, `/about`, `/contact`, `/privacy`, `/terms`.
- **key files**: `layout.tsx`, `page.tsx`, `sitemap.ts`, `not-found.tsx`, `[category]/[slug]/page.tsx`, `claude-learn/[slug]/page.tsx`, `blog/[slug]/page.tsx`.
- **flow**: page route → shared `Navbar`/`Footer` → content loader in `src/lib` → MDX render via `MdxContent` when needed.

### `src/components/` — shared UI components
Provides site chrome and reusable MDX widgets. Depends: Tailwind theme tokens, `next/link`, client search state.
- **site chrome**: `Navbar`, `Footer`, `Layout`.
- **MDX components**: `BeforeAfter`, `TokenChart`, `Callout`, `ComparisonTable`, `HighlightedCode`, `CopyButton`, `MdxContent`.
- **flow**: MDX content imports custom components through `src/mdx-components.tsx`; pages reuse chrome directly.

### `src/lib/` — content loaders and domain utilities
Loads filesystem content, parses frontmatter, sorts lessons/posts, builds Claude Learn filters, exposes shared types. Depends: Node fs/path on server-side modules and content files.
- **content loaders**: `mdx.ts`, `blog.ts`, `claude-learn.ts`, `templates.ts`.
- **types/config**: `types.ts`, `claude-learn.types.ts`.
- **utilities**: `search.ts`, `token-estimation.ts`.
- **flow**: route/page calls loader → loader reads `content/` → route renders cards or MDX.

### `content/` — educational content source
Source of truth for lessons, Claude Learn lessons, blog posts, and prompt templates. Depends: frontmatter contracts in `src/lib/types.ts` and template type in `content/templates/templates-data.ts`.
- **lesson categories**: `fundamentals`, `token-optimization`, `advanced`, `practical-applications`, `integration`, `claude-learn`.
- **blog**: `content/blog/*.mdx`.
- **templates**: `content/templates/templates-data.ts`.
- **flow**: author MDX/frontmatter → loader validates/parses → static route renders.

### `src/styles/` — design system implementation
Defines Tailwind CSS 4 theme tokens and global base styles. Depends: imported once by `src/app/layout.tsx`.
- **styles**: `globals.css`.
- **flow**: Tailwind theme tokens → utility classes across pages/components.

### `public/` — static assets
Stores favicon, Open Graph images, robots.txt, and default SVG assets. Used by metadata, sitemap/SEO, and static references.
- **assets**: `favicon.svg`, `og-image.png`, `og-image.svg`, `robots.txt`, default SVGs.

## Database Conventions
- **ID strategy**: Tidak ada database/model persistence.
- **Timestamps**: Tidak ada database timestamps.
- **Soft delete**: Tidak ada.
- **Audit fields**: Tidak ada.
- **Naming**: File content pakai kebab-case dengan prefix urutan `NN-topic-slug.mdx`; TypeScript code pakai camelCase/PascalCase sesuai standar.

## API Patterns
Belum ada API layer. Project tidak memiliki `src/app/api/*/route.ts` dan tidak ada backend framework.

## Template & Layout
- **Root layout**: `src/app/layout.tsx` — imports `src/styles/globals.css`, defines site metadata, viewport, favicon, Open Graph/Twitter metadata, canonical URL, and Google Analytics integration.
- **Lesson layout pattern**: `src/app/[category]/[slug]/page.tsx` — shared `Navbar`, table of contents, MDX article, related topics, prev/next navigation, JSON-LD Article.
- **Claude lesson layout pattern**: `src/app/claude-learn/[slug]/page.tsx` — shared `Navbar`, table of contents, MDX article, learning-path navigation, JSON-LD Article.
- **Common blocks**: `Navbar`, `Footer`, hero sections, module cards, tag/filter controls, MDX article body.

## Base Classes & Utilities
Tidak ada custom base classes atau middleware — gunakan default Next.js App Router patterns.
Utilities yang harus di-reuse:
- `src/lib/mdx.ts` — module loading, frontmatter parsing, TOC generation, heading slugification.
- `src/lib/blog.ts` — blog loading, tag extraction, post filtering.
- `src/lib/claude-learn.ts` — Claude Learn filtering and path navigation.
- `src/lib/templates.ts` — prompt template category filtering.
- `src/lib/search.ts` — Fuse.js search wrapper/types.
- `src/lib/token-estimation.ts` — token estimation utility.

## Shared UI Components
Komponen reusable yang sudah ada:
- `src/components/Navbar.tsx` — top navigation, Learn dropdown, client-side Fuse search.
- `src/components/Footer.tsx` — shared footer.
- `src/components/Layout.tsx` — shared marketing chrome wrapper.
- `src/components/mdx/MdxContent.tsx` — trusted local MDX evaluator with GFM and shared component mapping.
- `src/components/mdx/BeforeAfter.tsx` — before/after prompt comparison with token badges and copy actions.
- `src/components/mdx/TokenChart.tsx` — token savings chart.
- `src/components/mdx/Callout.tsx` — tip/warning/best-practice/common-mistake callouts.
- `src/components/mdx/ComparisonTable.tsx` — structured technique comparison table.
- `src/components/mdx/HighlightedCode.tsx` — Shiki-highlighted code renderer.
- `src/components/mdx/CopyButton.tsx` — clipboard button for code snippets.

## Integration Points
Entry points untuk menghubungkan fitur baru:
- **Sidebar/navigation**: `src/components/Navbar.tsx` (`LEARNING_CATEGORIES`, `NAVIGATION_LINKS`, `SEARCH_INDEX`).
- **Homepage learning paths**: `src/app/page.tsx` (`LEARNING_PATHS`).
- **Module categories**: `src/lib/types.ts` (`MODULE_CATEGORIES`).
- **Generic lesson registration**: add `.mdx` file under `content/<category>/` with valid frontmatter; route handled by `src/app/[category]/[slug]/page.tsx`.
- **Claude Learn registration**: add `.mdx` file under `content/claude-learn/` with Claude fields; update `src/lib/claude-learn.types.ts` learning paths if needed.
- **Blog registration**: add `.mdx` file under `content/blog/`; route handled by `src/app/blog/[slug]/page.tsx`.
- **Prompt templates**: edit `content/templates/templates-data.ts`; UI reads through `src/lib/templates.ts` and `src/app/templates/page.tsx`.
- **MDX component mapping**: add component import/export in `src/mdx-components.tsx`.
- **Theme tokens**: edit `src/styles/globals.css`; keep `DESIGN.md` aligned.
- **SEO sitemap**: `src/app/sitemap.ts`.
- **Open-source governance**: root `LICENSE`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md`.
- **GitHub automation**: `.github/workflows/ci.yml`, `.github/ISSUE_TEMPLATE/*`, `.github/PULL_REQUEST_TEMPLATE.md`.

## Auth & Session
Auth belum dikonfigurasi. Tidak ada login, session, user model, auth backend, or permission system.

## Signals & Events
Tidak ada signals/events/observers.

## Release Config
Konfigurasi default untuk `/imp.release`. Diisi otomatis saat pertama kali menjalankan `/imp.release`.
- **release_remote**: <belum dikonfigurasi — jalankan `/imp.release`>
- **release_branch**: <belum dikonfigurasi — jalankan `/imp.release`>

## Workflow
Gunakan `/imp.dev <task>` untuk mengerjakan fitur. Workflow otomatis:
1. **Persiapan** — Cek branch, pull, jalankan test
2. **Analisis** — Cek Module Map, baca file terkait, analisis dampak
3. **Plan** — Masuk plan mode, buat implementation plan, tunggu approval user
4. **Eksekusi** — Implementasi sesuai plan yang disetujui
5. **Quality Check** — Code review + refactor
6. **Verifikasi** — Test, commit, ringkasan

## Aturan Umum (WAJIB diikuti setiap saat)

### Reuse First
- Sebelum menulis kode baru, **cek Module Map dan Shared UI Components** di atas.
- **DILARANG membuat komponen UI atau fungsi baru jika sudah ada yang serupa** — gunakan yang existing.
- Jika perlu modifikasi, extend yang existing daripada buat baru.
- Untuk halaman baru, reuse `Navbar`, `Footer`, card patterns, MDX components, dan token warna dari `src/styles/globals.css`.

### Plan Before Code (WAJIB — tanpa pengecualian)
- **DILARANG KERAS menulis/mengedit kode implementasi SEBELUM user menyetujui plan**.
- **SEMUA perubahan kode WAJIB masuk plan mode** — sekecil apapun perubahannya, termasuk fix 1 file.
- Alur WAJIB: analisis → plan → tunggu user approve → baru implementasi.
- Ini berlaku untuk SEMUA prompt: `/imp.*` commands, prompt ad-hoc, maupun instruksi langsung dari user.
- **Satu-satunya pengecualian**: prompt yang TIDAK mengubah kode (pertanyaan, review, analisis read-only).

### Development Log (WAJIB — setiap prompt yang mengubah kode)
**PENTING: Aturan ini berlaku untuk SEMUA prompt — termasuk prompt ad-hoc di luar command `/imp.*`.**
Setiap kali selesai mengerjakan prompt yang mengubah kode, WAJIB:
1. Load skill `sop-devlog`
2. Update file `docs/devlogs/<YYYYMMDD>-<nama_branch>.md`
3. Commit devlog bersama kode perubahan

Skip HANYA untuk: fix typo, rename variabel, formatting saja.

### Update CLAUDE.md (WAJIB — setiap prompt yang mengubah kode)
**PENTING: Aturan ini berlaku untuk SEMUA prompt — termasuk prompt ad-hoc di luar command `/imp.*`.**
Setiap kali selesai mengerjakan prompt yang mengubah kode, cek apakah CLAUDE.md perlu di-update. Update incremental via `Edit`, jangan full regenerate.

Update section terkait jika ada perubahan:
- Module/route/content loader baru → update **Module Map** dan **Integration Points**.
- Shared component baru → update **Shared UI Components**.
- Dependency baru → update **Tech Stack** dan **Core Libraries**.
- Folder/struktur baru → update **Struktur Direktori**.
- Layout/SEO/theme berubah → update **Template & Layout**, **Integration Points**, atau **Design** terkait.
- API/auth/database ditambahkan → update **API Patterns**, **Auth & Session**, atau **Database Conventions**.

Skip HANYA untuk: bug fix tanpa ubah struktur, tambah test, rename variabel, fix typo, formatting.

### Aturan Kode
Lihat skill `coding-standards` untuk aturan lengkap. Highlights:
- TypeScript strict, hindari `any`, gunakan tipe eksplisit untuk public interfaces.
- Next.js 15 App Router: `params`/`searchParams` adalah Promise di route components.
- Reuse Server Components by default; pakai `"use client"` hanya untuk interaksi browser/state.
- Gunakan `next/link` untuk navigasi internal.
- Jangan hardcode secrets; gunakan environment variables.
- Conventional commits, 1 task = 1 commit.
- **DILARANG** menambahkan `Co-Authored-By` pada semua commit — tanpa pengecualian.
- Bahasa Indonesia untuk komunikasi, English untuk kode.

## Agent & Skill yang Tersedia

### Agents
Tidak ada project-local `.claude/agents/*.md` terdeteksi.

### Skills
Tidak ada project-local `.claude/skills/*/SKILL.md` terdeteksi. Gunakan skill global/pi yang tersedia di environment agent bila relevan.

### Commands
Tidak ada project-local `.claude/commands/` terdeteksi.
