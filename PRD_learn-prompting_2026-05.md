# Product Requirements Document (PRD)

> **Document Status**: Draft  
> **Last Updated**: 2026-05-15  
> **Owner**: Product Team  
> **Contributors**: Engineering, Design, Content

---

## 1. Executive Summary

### 1.1 Problem Statement

**Current State**:  
AI tools (ChatGPT, Claude, Gemini, dll.) telah diadopsi secara luas oleh developer, profesional, dan pengguna umum. Namun, sebagian besar pengguna tidak tahu cara menulis prompt yang efektif. Mereka cenderung:
- Menulis prompt yang terlalu panjang dan bertele-tele (bloated context)
- Tidak memahami struktur prompting yang baik (context → instruction → format → constraints)
- Mengirimkan input token yang sangat besar, membuang resource dan meningkatkan biaya API
- Tidak tahu teknik-teknik optimasi seperti system prompt separation, few-shot examples yang efisien, atau output format specification

**Pain Points**:
- **Token waste**: Rata-rata pengguna mengirim 3-5x lebih banyak token input daripada yang diperlukan untuk hasil yang sama
- **Output inconsistency**: Prompt yang buruk menghasilkan output yang tidak konsisten, memaksa user untuk retry berulang kali
- **Knowledge gap**: Tidak ada sumber belajar terpusat yang mengajarkan prompting secara sistematis — dari dasar hingga advanced token optimization
- **Cost inefficiency**: Pengguna API-based tools membayar lebih mahal karena token input yang tidak teroptimasi

**Impact**:  
- Pengguna individual membuang $10-50/bulan untuk token yang tidak perlu
- Tim engineering mengalami penurunan produktivitas karena iterasi prompt yang tidak efisien
- Adopsi AI tools terhambat oleh frustrasi terhadap output yang tidak konsisten

### 1.2 Proposed Solution

Membangun **Learn Prompting** — website edukasi interaktif yang mengajarkan pengguna cara menulis prompt yang baik dan benar, dengan fokus khusus pada teknik meminimalkan token input tanpa mengorbankan kualitas output.

Website ini akan menyajikan materi pembelajaran terstruktur mulai dari fundamental prompting (context setting, instruction clarity, output formatting) hingga advanced token optimization techniques (system vs user prompt separation, few-shot compression, context window management, template reuse). Setiap modul dilengkapi dengan contoh interaktif before/after yang menunjukkan perbandingan prompt buruk vs prompt teroptimasi beserta metrik token savings-nya.

Design system mengikuti pola Notion-inspired yang sudah disediakan: centered hero layout dengan deep navy band, purple primary CTA, pastel feature cards, dan Notion-Sans typography untuk pengalaman membaca yang editorial dan nyaman.

### 1.3 Success Metrics

| Metric | Baseline | Target | Timeline |
|--------|----------|--------|----------|
| Monthly active learners | 0 | 1,000 MAU | 3 months post-launch |
| Avg token reduction (user-reported) | N/A | 40% average savings | 3 months post-launch |
| Course completion rate | N/A | 35% | 6 months post-launch |
| Return visitor rate | N/A | 25% | 3 months post-launch |
| Avg time on site | N/A | 8+ minutes | 3 months post-launch |

---

## 2. Context & Background

### 2.1 Business Context

**Strategic Alignment**:  
AI literacy menjadi skill fundamental di 2026. Website ini memposisikan brand sebagai thought leader di bidang AI prompting education, membangun audience yang dapat dimonetisasi melalui premium content, community, atau SaaS tooling di masa depan.

**Market Opportunity**:  
- 500M+ pengguna AI tools global (2026), mayoritas tanpa pelatihan formal prompting
- Market AI education tools tumbuh 35% YoY
- Kompetitor fokus pada tooling (prompt managers, libraries) — bukan education-first approach
- Timing tepat: AI fatigue mulai muncul, pengguna mencari cara menggunakan tools dengan lebih efisien

**Business Impact**:
- Revenue: $0 di Phase 1 (free content untuk build audience). Monetisasi potensial di Phase 2 (premium courses, API prompt optimizer tool)
- Cost: Low — static site + minimal backend. Estimasi hosting <$50/bulan
- User Growth: Organic SEO-driven dari keyword "how to write better prompts", "reduce AI token cost", "prompt engineering tutorial"
- Brand: Positioning sebagai authority di AI prompting education

### 2.2 User Research

**User Segments**:
1. **AI Beginners (40%)**
   - Size: Pengguna baru AI tools (<6 bulan pengalaman)
   - Characteristics: Non-technical, menggunakan ChatGPT/Claude untuk tugas sehari-hari
   - Pain points: Tidak tahu kenapa output AI sering tidak sesuai harapan, prompt terlalu panjang dan tidak terstruktur

2. **Developers & Engineers (35%)**
   - Size: Professional yang mengintegrasikan AI ke dalam workflow/produk
   - Characteristics: Technical, menggunakan API-based models, concern dengan cost dan latency
   - Pain points: Token cost yang membengkak, prompt engineering untuk production, context window management

3. **Content Creators & Marketers (15%)**
   - Size: Profesional yang menggunakan AI untuk content generation
   - Characteristics: Semi-technical, fokus pada output quality dan consistency
   - Pain points: Output tidak konsisten, perlu banyak retry, tidak tahu cara specify format dengan benar

4. **AI Enthusiasts & Students (10%)**
   - Size: Pengguna yang ingin mendalami AI prompting secara akademis/hobi
   - Characteristics: Technical curiosity, suka eksplorasi teknik-teknik baru
   - Pain points: Mencari sumber belajar yang komprehensif dan ter-update

**Research Findings**:
- 73% pengguna AI tidak pernah membaca dokumentasi prompting resmi dari provider
- Rata-rata prompt pertama pengguna mengandung 60% informasi yang tidak relevan untuk task yang diminta
- Token optimization bisa mengurangi biaya API hingga 60% tanpa menurunkan kualitas output
- Pengguna lebih mudah belajar melalui contoh before/after daripada teori abstrak

### 2.3 Competitive Analysis

| Competitor | Solution | Strengths | Weaknesses | Our Differentiation |
|------------|----------|-----------|------------|---------------------|
| LearnPrompting.org | Free online course | Comprehensive, well-structured | Dated content (2023), no token optimization focus, text-heavy | Modern design, interactive examples, token optimization as core theme |
| PromptingGuide.ai | Prompt engineering guide | Good examples, covers many models | No interactive elements, no cost/token focus | Interactive before/after demos, token savings calculator, hands-on practice |
| OpenAI Cookbook | Technical recipes | Authoritative, code examples | Developer-only, not beginner-friendly, no structured learning path | Beginner-to-advanced progression, visual design, non-technical audience friendly |
| Anthropic Docs | Model documentation | Accurate, up-to-date | Reference docs, not educational, assumes technical knowledge | Educational-first approach, progressive learning, visual comparisons |
| YouTube tutorials | Video content | Engaging, visual | Hard to search/reference, inconsistent quality, no structured curriculum | Searchable, referenceable, structured curriculum, consistent quality |

---

## 3. Goals & Non-Goals

### 3.1 Goals

**Primary Goals**:
1. Menyediakan kurikulum prompting terstruktur dari beginner hingga advanced dengan 8+ modul pembelajaran lengkap
2. Mengajarkan teknik token optimization yang terbukti mengurangi input token minimal 30% tanpa mengorbankan output quality
3. Menyediakan interactive before/after examples untuk setiap konsep dengan real-time token count comparison
4. Mencapai 1,000 monthly active learners dalam 3 bulan post-launch

**Secondary Goals**:
1. Membangun community discussion section di setiap halaman modul
2. Menyediakan downloadable prompt templates yang bisa langsung digunakan
3. SEO ranking di top 5 untuk keyword "learn prompting", "prompt engineering tutorial", "reduce AI token cost"

### 3.2 Non-Goals

1. **AI Chat Interface**: Website ini BUKAN AI chat tool. Tidak ada model AI yang di-host atau diintegrasikan untuk live prompting
2. **User Authentication (Phase 1)**: Tidak ada login/register di launch pertama. Semua konten gratis dan accessible tanpa akun
3. **Multi-language (Phase 1)**: Launch pertama hanya dalam Bahasa Indonesia. Internationalization masuk roadmap future
4. **Prompt Marketplace**: Bukan tempat jual-beli prompt. Fokus murni pada education
5. **Real-time Token API Integration**: Token count ditampilkan sebagai estimasi edukatif, bukan real-time API call ke model provider

**Future Considerations**:  
- Premium courses dengan sertifikat (Phase 2)
- Community forum dengan user profiles (Phase 2)
- Prompt optimizer tool (SaaS) (Phase 3)
- Multi-language support (Phase 3)
- Mobile app (Phase 4)

---

## 4. User Stories & Use Cases

### 4.1 Primary User Stories

1. **Story 1: Belajar Prompting dari Nol**
   - **User**: AI Beginner (non-technical)
   - **Goal**: Memahami dasar-dasar menulis prompt yang baik untuk tugas sehari-hari
   - **Benefit**: Mendapatkan output AI yang lebih akurat dan konsisten tanpa trial-error berjam-jam
   - **Acceptance Criteria**:
     - [ ] User bisa mengakses modul "Fundamentals" dari homepage dalam 1 klik
     - [ ] Setiap modul menampilkan progress indicator (selesai/belum)
     - [ ] User bisa memahami konsep melalui contoh before/after yang jelas
     - [ ] User bisa melihat estimasi token savings dari teknik yang dipelajari

2. **Story 2: Optimasi Token untuk Developer**
   - **User**: Developer/Engineer
   - **Goal**: Mempelajari teknik mengurangi token input untuk production AI integration
   - **Benefit**: Mengurangi biaya API dan latency tanpa menurunkan kualitas output
   - **Acceptance Criteria**:
     - [ ] User bisa mengakses modul "Token Optimization" langsung dari navigation
     - [ ] Setiap teknik dilengkapi dengan angka token savings konkret (before vs after)
     - [ ] User bisa download prompt template yang sudah teroptimasi
     - [ ] Contoh kode tersedia untuk setiap teknik (Python, JavaScript)

3. **Story 3: Referensi Cepat Saat Bekerja**
   - **User**: Content Creator / Marketer
   - **Goal**: Mencari teknik spesifik untuk masalah prompting yang sedang dihadapi
   - **Benefit**: Solusi cepat tanpa harus membaca seluruh kurikulum
   - **Acceptance Criteria**:
     - [ ] User bisa search konten website dari navigation bar
     - [ ] Setiap halaman memiliki table of contents yang bisa diklik
     - [ ] User bisa bookmark halaman untuk referensi nanti (browser bookmark)
     - [ ] Related topics ditampilkan di akhir setiap halaman

4. **Story 4: Eksplorasi Teknik Advanced**
   - **User**: AI Enthusiast / Student
   - **Goal**: Mendalami teknik-teknik prompting advanced dan token optimization
   - **Benefit**: Pemahaman mendalam yang bisa diaplikasikan ke berbagai use case
   - **Acceptance Criteria**:
     - [ ] User bisa mengakses modul "Advanced Techniques" setelah menyelesaikan fundamentals
     - [ ] Setiap teknik advanced dilengkapi dengan use case nyata
     - [ ] User bisa membandingkan efektivitas berbagai teknik melalui data visual

### 4.2 User Flows

**Flow 1: First-time Visitor → Learning**
```
1. User lands on Homepage
2. User sees hero section with value proposition + "Mulai Belajar" CTA
3. User clicks "Mulai Belajar" → navigates to Fundamentals module
4. User reads module content with interactive before/after examples
5. User sees token savings comparison (visual bar chart)
6. User clicks "Next Module" → continues learning journey
7. User reaches end of module → sees related topics + next recommended module
```

**Flow 2: Returning Visitor → Specific Topic**
```
1. User lands on Homepage (returning)
2. User uses search bar or navigation to find specific topic
3. User lands on target module page
4. User reads content, uses table of contents to jump to relevant section
5. User downloads prompt template (if available)
6. User bookmarks page for future reference
```

**Flow 3: Deep Dive → Token Optimization**
```
1. User navigates to "Token Optimization" section from main nav
2. User sees overview of all token optimization techniques
3. User clicks specific technique (e.g., "System Prompt Separation")
4. User reads detailed explanation with before/after examples
5. User sees token count comparison (e.g., "Before: 2,400 tokens → After: 800 tokens")
6. User copies optimized prompt template
7. User explores related techniques
```

### 4.3 Edge Cases & Error Scenarios

| Scenario | Expected Behavior | Priority |
|----------|-------------------|----------|
| User mengakses URL modul yang tidak ada | Show 404 page dengan link ke homepage dan daftar semua modul | P0 |
| Search tidak menemukan hasil | Show "No results found" dengan saran keyword alternatif dan link ke semua modul | P1 |
| User dengan JavaScript disabled | Konten tetap readable sebagai static HTML, interactive elements gracefully degraded | P1 |
| Mobile user dengan koneksi lambat | Page load < 3s, images lazy-loaded, no heavy animations | P0 |
| User copy-paste prompt template | Template ter-copy dengan formatting yang benar, siap digunakan | P0 |

---

## 5. Functional Requirements

### 5.1 Core Features

#### Feature 1: Homepage
**Description**: Landing page yang menyampaikan value proposition dan mengarahkan user ke modul pembelajaran.

**Requirements**:
- **FR-1.1**: Hero section dengan headline, subtitle, dan CTA "Mulai Belajar"
  - Priority: P0
  - Rationale: First impression, conversion point utama
  - Design: `{hero-band-dark}` dengan `{colors.brand-navy}` background, centered headline `{typography.hero-display}`, `{button-primary}` purple CTA + `{button-secondary-on-dark}`

- **FR-1.2**: Feature cards section menampilkan 3-4 value proposition utama
  - Priority: P0
  - Rationale: Menjelaskan apa yang user akan pelajari
  - Design: `{card-feature-peach}`, `{card-feature-mint}`, `{card-feature-lavender}`, `{card-feature-sky}` dalam grid layout

- **FR-1.3**: "Learning Path" section menampilkan kurikulum overview
  - Priority: P0
  - Rationale: User bisa melihat keseluruhan journey pembelajaran
  - Design: Horizontal scrollable cards atau grid dengan modul name, description, dan estimated reading time

- **FR-1.4**: Footer dengan navigation links dan social media
  - Priority: P1
  - Rationale: Standard website navigation
  - Design: `{footer-region}` dengan 4-column link grid

#### Feature 2: Modul Pembelajaran
**Description**: Halaman konten untuk setiap modul pembelajaran dengan struktur yang konsisten.

**Requirements**:
- **FR-2.1**: Setiap modul memiliki struktur: Title → Introduction → Concepts → Examples → Summary
  - Priority: P0
  - Rationale: Konsistensi pengalaman belajar

- **FR-2.2**: Table of Contents (sticky sidebar di desktop, collapsible di mobile)
  - Priority: P0
  - Rationale: Navigasi cepat dalam modul yang panjang
  - Design: `{typography.body-sm}`, `{colors.steel}` text, active state `{colors.ink}`

- **FR-2.3**: Interactive before/after code blocks
  - Priority: P0
  - Rationale: Inti dari pembelajaran — user melihat perbandingan langsung
  - Design: Two-column layout (Before | After) dengan token count badge di atas masing-masing
  - Before: `{colors.card-tint-rose}` background, token count dalam `{badge-orange}`
  - After: `{colors.card-tint-mint}` background, token count dalam `{badge-tag-green}`
  - Copy button di setiap code block

- **FR-2.4**: Token savings visualization
  - Priority: P0
  - Rationale: User perlu melihat impact secara visual
  - Design: Horizontal bar chart showing before vs after token count, dengan percentage reduction badge

- **FR-2.5**: Navigation antar modul (Previous / Next)
  - Priority: P0
  - Rationale: Seamless learning journey

- **FR-2.6**: "Related Topics" section di akhir modul
  - Priority: P1
  - Rationale: Discovery konten terkait

#### Feature 3: Search & Navigation
**Description**: Sistem navigasi dan search untuk menemukan konten dengan cepat.

**Requirements**:
- **FR-3.1**: Top navigation sticky dengan logo, menu links, dan search bar
  - Priority: P0
  - Design: `{colors.canvas}` background, height 64px, `{colors.hairline}` bottom border
  - Links: "Fundamentals", "Token Optimization", "Advanced", "Templates"
  - Search: `{search-pill}` component, 44px height

- **FR-3.2**: Client-side search dengan fuzzy matching
  - Priority: P0
  - Rationale: User bisa menemukan topik spesifik tanpa browsing seluruh situs
  - Results ditampilkan dalam dropdown dengan title, module name, dan highlighted match

- **FR-3.3**: Mobile hamburger menu
  - Priority: P0
  - Rationale: Responsive navigation untuk mobile
  - Trigger: Below 1024px breakpoint

#### Feature 4: Prompt Templates Library
**Description**: Koleksi prompt templates yang bisa di-download dan langsung digunakan.

**Requirements**:
- **FR-4.1**: Template cards dengan preview, category tag, dan copy button
  - Priority: P1
  - Design: `{card-template}` component dengan `{badge-tag-purple}` category tags

- **FR-4.2**: Filter by category (Writing, Coding, Analysis, Token Optimization, dll)
  - Priority: P1
  - Design: `{pill-tab}` + `{pill-tab-active}` filter bar

- **FR-4.3**: One-click copy to clipboard
  - Priority: P0
  - Rationale: Frictionless template usage

### 5.2 User Interface Requirements

**Design Principles**:
- **Editorial readability**: Typography dan spacing dioptimalkan untuk reading experience panjang
- **Visual hierarchy**: Purple CTA sebagai dominant signal, pastel cards untuk content grouping
- **Progressive disclosure**: Informasi ditampilkan bertahap, tidak overwhelming
- **Interactive learning**: Before/after comparisons dan token visualizations sebagai core UX pattern

**Key Screens/Components**:

1. **Homepage**
   - Purpose: Value proposition + learning path overview
   - Elements: `{hero-band-dark}`, `{workspace-mockup-card}` (showing prompt example), feature cards grid, learning path cards, `{footer-region}`
   - Interactions: CTA click → navigate to first module, feature card hover → subtle elevation
   - Design: Centered hero layout per DESIGN.md

2. **Module Page**
   - Purpose: Content delivery untuk satu topik pembelajaran
   - Elements: Sticky TOC sidebar, module title `{typography.heading-1}`, content sections with `{typography.body-md}`, before/after code blocks, token savings chart, prev/next navigation
   - Interactions: TOC click → smooth scroll to section, code block copy button, prev/next navigation
   - Design: Two-column layout (TOC + content) di desktop, single column di mobile

3. **Templates Page**
   - Purpose: Browse dan copy prompt templates
   - Elements: `{pill-tab}` filter bar, `{card-template}` grid, search bar
   - Interactions: Filter click → update grid, copy button → clipboard + toast notification
   - Design: Grid layout responsive 3-col → 2-col → 1-col

4. **404 Page**
   - Purpose: Graceful error handling
   - Elements: Friendly message, link to homepage, link to all modules
   - Design: `{card-base}` centered layout

**Responsive Behavior** (per DESIGN.md breakpoints):
- Desktop (≥1280px): Full layout, two-column module pages, 3-col template grid
- Tablet (768-1023px): 2-column feature grids, TOC becomes collapsible sidebar, 2-col template grid
- Mobile large (480-767px): Single column, hamburger menu, stacked before/after blocks
- Mobile small (<480px): Single column, reduced hero typography (36px), full-width cards

### 5.3 Data Requirements

**Data Models**:
```
Entity: Module
Fields:
  - id: string (slug, e.g., "fundamentals/context-setting")
  - title: string (required)
  - description: string (required)
  - category: enum (fundamentals, token-optimization, advanced)
  - order: number (display order within category)
  - readingTime: number (minutes, estimated)
  - content: markdown (full module content)
  - relatedModules: string[] (array of module slugs)

Entity: Template
Fields:
  - id: string (slug)
  - title: string (required)
  - category: string (tag)
  - prompt: string (required, the actual prompt template)
  - description: string (usage instructions)
  - tokenCount: number (estimated input tokens)
  - relatedModule: string (module slug)
```

**Data Sources**:
- Content stored as Markdown/MDX files in repository (contentlayer or similar)
- No external API dependencies for content delivery
- Token counts calculated using tiktoken estimation (client-side or build-time)

**Data Validation**:
- All module content must have before/after examples
- Token counts must be present for all optimization examples
- Template prompts must be tested and verified before publishing

---

## 6. Non-Functional Requirements

### 6.1 Performance
- **Page Load**: < 2s for initial load (Lighthouse Performance score ≥ 90)
- **First Contentful Paint**: < 1.2s
- **Time to Interactive**: < 3s
- **Throughput**: Static site, handles 10,000+ concurrent visitors via CDN
- **Search Response**: < 200ms for client-side search

### 6.2 Scalability
- **User Growth**: Static architecture scales infinitely via CDN (Vercel/Netlify/Cloudflare)
- **Data Volume**: Markdown-based content, negligible storage growth
- **Infrastructure**: Serverless/edge-first, no database required for Phase 1

### 6.3 Security
- **Authentication**: None required (Phase 1 — all content public)
- **Data Encryption**: HTTPS enforced via hosting provider
- **Content Security**: CSP headers to prevent XSS, no inline scripts
- **Audit Logging**: None required (Phase 1)

### 6.4 Reliability & Availability
- **Uptime Target**: 99.9% (static site on CDN)
- **Disaster Recovery**: Git repository serves as backup; redeploy in < 5 minutes
- **Backup Strategy**: Git version control for all content
- **Monitoring**: Vercel/Netlify analytics + Lighthouse CI for performance regression

### 6.5 Accessibility
- **Standards**: WCAG 2.1 Level AA
- **Screen Reader**: Full support — semantic HTML, ARIA labels where needed
- **Keyboard Navigation**: All interactive elements keyboard-accessible
- **Color Contrast**: Minimum 4.5:1 for body text, 3:1 for large text
  - `{colors.ink}` on `{colors.canvas}`: 15.5:1 ✅
  - `{colors.on-dark}` on `{colors.brand-navy}`: 14.2:1 ✅
  - `{colors.steel}` on `{colors.canvas}`: 4.6:1 ✅
- **Focus States**: Visible focus rings on all interactive elements

### 6.6 Localization & Internationalization
- **Languages**: Bahasa Indonesia (Phase 1)
- **Timezone Handling**: N/A (no time-sensitive content)
- **Date/Time Formats**: N/A
- **Future**: i18n-ready architecture (content separated from code) untuk English expansion (Phase 3)

---

## 7. Technical Considerations

### 7.1 Architecture Overview

**System Components**:
- **Static Site Generator**: Next.js (App Router) — SSR/SSG hybrid, excellent DX, built-in routing
- **Content Layer**: MDX for module content with custom components (before/after blocks, token charts)
- **Search**: Client-side fuzzy search (Fuse.js) — no server required
- **Hosting**: Vercel — edge CDN, automatic HTTPS, preview deployments
- **Analytics**: Vercel Analytics or Plausible (privacy-friendly)

**Technology Stack**:
- Frontend: Next.js 15 (App Router), React 19, TypeScript
- Styling: Tailwind CSS 4.x (per DESIGN.md token mapping)
- Content: MDX v3, contentlayer or next-mdx-remote
- Search: Fuse.js (client-side)
- Syntax Highlighting: Shiki (build-time, no client JS)
- Deployment: Vercel
- Analytics: Plausible (lightweight, privacy-first)

### 7.2 Integration Points

| System | Integration Type | Data Flow | Frequency | Owner |
|--------|------------------|-----------|-----------|-------|
| Vercel Analytics | SDK import | Outbound (page views) | Real-time | Engineering |
| Plausible Analytics | Script tag | Outbound (events) | Real-time | Engineering |
| GitHub (Content) | Git push | Inbound (content updates) | On deploy | Content Team |

### 7.3 API Specifications

Tidak ada external API endpoints untuk Phase 1. Semua konten di-serve sebagai static pages.

**Build-time Data Processing**:
```
Input: Markdown/MDX files in /content/
Process: MDX compilation → token count estimation → static page generation
Output: Static HTML pages at /fundamentals/*, /token-optimization/*, /advanced/*
```

### 7.4 Database Schema Changes

Tidak ada database untuk Phase 1. Content stored as files:
```
/content/
  /fundamentals/
    01-what-is-prompting.mdx
    02-context-setting.mdx
    03-instruction-clarity.mdx
    04-output-formatting.mdx
  /token-optimization/
    01-system-vs-user-prompt.mdx
    02-few-shot-compression.mdx
    03-context-window-management.mdx
    04-template-reuse.mdx
  /advanced/
    01-chain-of-thought.mdx
    02-reasoning-trees.mdx
    03-multi-step-workflows.mdx
  /templates/
    templates.json (or individual .mdx files)
```

### 7.5 Third-Party Dependencies

| Service | Purpose | Cost | SLA | Risk Mitigation |
|---------|---------|------|-----|-----------------|
| Vercel | Hosting + CDN | Free tier → $20/mo (Pro) | 99.99% | Export static files, deploy elsewhere |
| Plausible | Analytics | $9/mo | 99.9% | Switch to Vercel Analytics or self-host |
| Shiki | Syntax highlighting | Free (npm) | N/A | Fallback to plain code blocks |
| Fuse.js | Client-side search | Free (npm) | N/A | Fallback to simple text filter |

---

## 8. Launch Plan

### 8.1 Rollout Strategy

**Phase 1: Internal Review** (Week 1-2)
- Audience: Internal team (3-5 people)
- Goals: Validate content accuracy, design consistency, navigation flow
- Success Criteria: All links work, no broken content, design matches DESIGN.md

**Phase 2: Soft Launch** (Week 3-4)
- Audience: 20-50 beta users (friends, community members)
- Goals: Test real user behavior, gather feedback on content clarity
- Success Criteria: 70%+ completion rate for first module, positive feedback on before/after examples

**Phase 3: Public Launch** (Week 5)
- Audience: All users (announced via social media, communities)
- Goals: Drive initial traffic, establish SEO presence
- Success Criteria: 200+ unique visitors in first week, 0 critical bugs

### 8.2 Feature Flags

| Flag Name | Purpose | Default State | Rollout % |
|-----------|---------|---------------|-----------|
| `enable_search` | Client-side search functionality | on | 100% |
| `enable_templates` | Templates library page | on | 100% |
| `enable_analytics` | Analytics tracking | on | 100% |
| `enable_dark_mode` | Dark mode toggle | off | 0% (future) |

### 8.3 Monitoring & Alerting

**Key Metrics to Monitor**:
- Page load time (Lighthouse): Alert if LCP > 2.5s
- 404 error rate: Alert if > 5% of page views
- Search usage: Track % of sessions using search
- Module completion: Track scroll depth per module

**Dashboards**:
- Vercel Analytics Dashboard: Traffic, page views, top pages
- Lighthouse CI: Performance regression tracking per deploy

### 8.4 Rollback Plan

**Rollback Triggers**:
- Critical bug affecting content readability (broken layout, missing content)
- Performance regression (LCP > 4s)
- Build failure on production deploy

**Rollback Procedure**:
1. Identify last known good deployment from Vercel dashboard
2. Click "Promote to Production" on previous deployment
3. Verify fix within 5 minutes
4. Post-mortem on root cause

---

## 9. Timeline & Milestones

### 9.1 Project Phases

```
[Phase 1: Setup & Design]           Week 1-2
├─ Project scaffolding              Week 1
├─ Design system implementation     Week 1-2
└─ Component library                Week 2

[Phase 2: Content & Core Features]  Week 3-5
├─ Homepage development             Week 3
├─ Module page template             Week 3-4
├─ Before/after components          Week 4
├─ Token savings visualization      Week 4
├─ Content writing (8+ modules)     Week 3-5
└─ Templates library                Week 5

[Phase 3: Polish & Launch]          Week 6-7
├─ Search implementation            Week 6
├─ Responsive testing               Week 6
├─ Accessibility audit              Week 6
├─ Performance optimization         Week 6-7
├─ Content review & proofreading    Week 7
└─ Public launch                    Week 7
```

### 9.2 Key Milestones

| Milestone | Date | Owner | Status |
|-----------|------|-------|--------|
| PRD Approval | 2026-05-16 | Product Team | Not Started |
| Design System Complete | 2026-05-23 | Design/Eng | Not Started |
| Core Components Ready | 2026-05-30 | Engineering | Not Started |
| Content Draft Complete | 2026-06-06 | Content Team | Not Started |
| All Features Implemented | 2026-06-13 | Engineering | Not Started |
| QA & Accessibility Sign-off | 2026-06-20 | QA/Design | Not Started |
| Public Launch | 2026-06-27 | Product Team | Not Started |

### 9.3 Dependencies & Blockers

| Dependency | Owner | Due Date | Status | Risk |
|------------|-------|----------|--------|------|
| DESIGN.md token mapping to Tailwind | Engineering | Week 1 | Not Started | Low — well-documented design system |
| Content writing (8+ modules) | Content Team | Week 5 | Not Started | Medium — quality content takes time |
| Token count estimation logic | Engineering | Week 4 | Not Started | Medium — tiktoken accuracy varies by model |
| Vercel project setup | Engineering | Week 1 | Not Started | Low — straightforward |

---

## 10. Risks & Mitigation

| Risk | Likelihood | Impact | Mitigation Strategy | Owner |
|------|------------|--------|---------------------|-------|
| Content quality tidak memadai | Medium | High | Review cycle dengan AI practitioner, test examples pada multiple models | Content Team |
| Token count estimation tidak akurat | High | Medium | Label estimates sebagai "approximate", show range not exact number | Engineering |
| SEO tidak kompetitif di awal | High | Medium | Focus on long-tail keywords first, build content depth over time | Product |
| Design implementation tidak sesuai DESIGN.md | Medium | Medium | Design review di setiap milestone, lint Tailwind config against tokens | Design/Eng |
| User engagement rendah setelah visit pertama | Medium | High | Add interactive elements (copy templates, progress tracking), email newsletter signup | Product |
| AI tools berubah cepat, konten jadi outdated | High | High | Modular content structure, easy to update individual modules, quarterly content review | Content Team |

**Contingency Plans**:
- **If content quality is insufficient**: Launch with 4 core modules instead of 8, add remaining modules post-launch
- **If token estimation is too inaccurate**: Remove exact token counts, show relative savings ("~60% reduction") instead
- **If launch timeline slips**: Prioritize Homepage + 2 core modules for soft launch, add remaining content incrementally

---

## 11. Open Questions

1. **Apakah perlu integrasi dengan AI API untuk live prompt testing?**
   - Context: Interactive "try it yourself" feature akan sangat engaging tapi menambah complexity dan cost
   - Owner: Product Team
   - Due: Week 2 (sebelum development dimulai)

2. **Berapa banyak modul yang harus ready di launch pertama?**
   - Context: Trade-off antara content depth dan speed to market
   - Owner: Content Team + Product
   - Due: Week 1

3. **Apakah perlu newsletter signup di Phase 1?**
   - Context: Building audience untuk future monetization vs keeping Phase 1 minimal
   - Owner: Product
   - Due: Week 2

4. **Model AI mana yang dijadikan baseline untuk token estimation?**
   - Context: Different models have different tokenizers (GPT-4 vs Claude vs Gemini)
   - Owner: Engineering
   - Due: Week 3

5. **Apakah perlu sitemap.xml dan robots.txt untuk SEO?**
   - Context: Standard SEO practice tapi perlu confirmed priority
   - Owner: Engineering
   - Due: Week 1

---

## 12. Appendix

### 12.1 Glossary

- **Prompt**: Instruksi atau pertanyaan yang diberikan ke AI model untuk menghasilkan output
- **Token**: Unit teks terkecil yang diproses AI model (kira-kira ¾ kata dalam bahasa Inggris)
- **Context Window**: Jumlah maksimum token yang bisa diproses AI model dalam satu request
- **System Prompt**: Instruksi awal yang mendefinisikan behavior AI, terpisah dari user input
- **Few-shot Prompting**: Teknik memberikan contoh input-output ke AI untuk memandu response format
- **Token Optimization**: Praktik mengurangi jumlah token input tanpa mengorbankan kualitas output
- **MDX**: Markdown dengan JSX components, digunakan untuk konten interaktif
- **SSG**: Static Site Generation — halaman di-generate di build time, di-serve sebagai static files

### 12.2 References

- **DESIGN.md**: `/Users/mac/Documents/projectan/learn-prompting/DESIGN.md` — Design system lengkap (Notion-inspired)
- **PRD Template**: `/Users/mac/Documents/templates/PRD/PRD_TEMPLATE.md` — Template yang digunakan
- **PRD Usage Guide**: `/Users/mac/Documents/templates/PRD/PRD_USAGE_GUIDE.md` — Panduan penggunaan template
- **LearnPrompting.org**: https://learnprompting.org — Kompetitor utama
- **PromptingGuide.ai**: https://www.promptingguide.ai — Kompetitor
- **OpenAI Tokenizer**: https://platform.openai.com/tokenizer — Reference untuk token estimation
- **tiktoken**: https://github.com/openai/tiktoken — Library untuk token counting

### 12.3 Change Log

| Date | Version | Author | Changes |
|------|---------|--------|---------|
| 2026-05-15 | 1.0 | Product Team | Initial draft |

---

## Review & Approval

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Product Manager | TBD | TBD | Pending |
| Engineering Lead | TBD | TBD | Pending |
| Design Lead | TBD | TBD | Pending |
| Content Lead | TBD | TBD | Pending |

---

**Notes**:
- PRD ini mengikuti template dari `/Users/mac/Documents/templates/PRD/PRD_TEMPLATE.md`
- Design system mengacu pada `/Users/mac/Documents/projectan/learn-prompting/DESIGN.md` (Notion-inspired)
- Semua komponen UI menggunakan token dari DESIGN.md: `{colors.*}`, `{typography.*}`, `{spacing.*}`, `{rounded.*}`
- Sections dapat disesuaikan berdasarkan kompleksitas project dan feedback stakeholder
- Document ini adalah single source of truth — update seiring keputusan dibuat
