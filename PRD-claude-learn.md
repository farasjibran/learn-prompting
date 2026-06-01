# PRD: Claude Learn

**Product:** learn-prompting-next
**Feature:** Claude Learn
**Status:** Draft
**Owner:** Product / Content
**Last updated:** 2025-08-08

---

## 1. Overview

Claude Learn is a new learning hub inside `learn-prompting-next` that curates Claude-specific guidance, workflows, and prompt patterns into a structured learning path.

The feature is inspired by the content taxonomy surfaced on `claude101.com` and adapts it for this project’s existing MDX-driven learning site.

---

## 2. Problem Statement

The site currently teaches prompting broadly, but it does not offer a dedicated Claude learning track.

Users who want to:
- learn Claude from scratch
- improve team workflows in Claude
- use Claude Skills / Claude Code
- build with the Claude API

…must currently piece together knowledge from scattered pages.

This creates friction, weak discoverability, and lower content conversion.

---

## 3. Goals

### Primary goals
- Add a clear Claude-specific learning path.
- Improve discoverability of Claude-related lessons.
- Reuse the current MDX/content architecture with minimal platform changes.
- Create a landing page that funnels users into relevant lessons quickly.

### Secondary goals
- Increase template copy usage.
- Increase page depth / internal navigation.
- Create a foundation for future progress tracking and quizzes.

---

## 4. Non-Goals

- User accounts or authentication
- Database-backed progress tracking in MVP
- Real-time collaboration
- Paid subscription / gating
- Full LMS features

---

## 5. Target Users

### Persona 1: Beginner Claude user
Wants a simple entry point and a step-by-step path.

### Persona 2: Power user / builder
Wants practical guidance for Claude Code, API integration, and advanced workflows.

### Persona 3: Team lead / operator
Wants shared best practices for team usage, projects, and prompting consistency.

---

## 6. Product Principles

- **Content-first**: lessons should be MDX-driven and easy to update.
- **Fast to scan**: users should understand the path in under 10 seconds.
- **Actionable**: each lesson should point to a concrete next step.
- **Composable**: the feature should reuse existing page and card components where possible.
- **Extensible**: future modules should slot in without redesign.

---

## 7. MVP Scope

### 7.1 New page
Create a dedicated landing page:
- Route: `/claude-learn`

### 7.2 Navigation
Add `Claude Learn` to the main navigation.

### 7.3 Learning paths
The landing page should present a structured set of learning paths, such as:
- Start Here
- Work Better
- Build Better
- Team Scale

### 7.4 Lesson cards
Each lesson card should include:
- title
- level
- estimated time
- short summary
- tags
- CTA to open lesson

### 7.5 Content topics
Initial topics should include:
- Claude for beginners
- Claude Cowork / Projects
- Claude Skills
- Claude Code
- Avoid sycophancy
- Claude API basics

### 7.6 Filtering / discovery
Allow users to filter by:
- level
- topic
- format (guide, template, example)

---

## 8. User Stories

1. As a new user, I want a starting path so I know what to learn first.
2. As a builder, I want Claude Code and API content so I can apply Claude in real workflows.
3. As a team lead, I want team-oriented Claude guidance so I can standardize usage.
4. As a user, I want to quickly copy useful prompt templates.
5. As a returning learner, I want to jump into advanced topics without re-reading beginner material.

---

## 9. Functional Requirements

### 9.1 Landing page
The Claude Learn landing page must:
- display an intro hero section
- show learning paths or modules in a grid
- support filtering/sorting in a simple UI
- link to lesson content or templates
- be responsive on mobile and desktop

### 9.2 Content structure
Content should be stored as MDX and indexed in a consistent way.
Recommended structure:
- `content/claude-learn/*.mdx`
- each file includes frontmatter metadata
- content can be rendered with the existing MDX pipeline

### 9.3 Metadata fields
Recommended lesson metadata:
- `title`
- `slug`
- `summary`
- `level`
- `time`
- `tags`
- `cta`

### 9.4 Reuse existing patterns
The implementation should reuse existing site patterns where possible:
- card layouts
- MDX components
- typography / spacing tokens
- content loading utilities

---

## 10. Content Strategy

### Suggested learning sequence
1. Claude for Dummies / intro
2. Claude setup basics
3. Prompting patterns for Claude
4. Claude Cowork / Projects
5. Claude Skills
6. Claude Code
7. Claude API integration
8. Advanced best practices (e.g. avoid sycophancy)

### Content tone
- direct
- practical
- low jargon
- example-driven
- task-oriented

### Content reuse
Where possible, map Claude Learn lessons to existing Learn Prompting concepts to avoid duplication.

---

## 11. Information Architecture

### Proposed top-level sections
- Hero
- Learning paths
- Featured lessons
- Templates / quick wins
- Advanced topics

### Suggested taxonomy
- Beginner
- Intermediate
- Advanced
- Team
- Build
- API

---

## 12. UX Requirements

### Must have
- clear CTA on each card
- visible level / time indicator
- responsive grid
- fast page load
- no clutter above the fold

### Nice to have
- progress markers
- recommended next lesson
- bookmark/save state
- search within Claude Learn

---

## 13. Success Metrics

### Engagement
- page views for `/claude-learn`
- scroll depth
- time on page
- lesson click-through rate

### Utility
- template copy rate
- return visits
- reduced bounce rate from Claude-related content

### Content discovery
- number of internal clicks from Claude Learn to other lessons
- search usage for Claude topics

---

## 14. Technical Approach

### Current stack fit
The repo already uses:
- Next.js App Router
- MDX content files
- shared layout components
- static content rendering patterns

### Implementation approach
1. Add a Claude Learn route.
2. Add a content folder for Claude lessons.
3. Create a small metadata registry to power cards and filters.
4. Reuse existing page/card components where possible.
5. Update sitemap / metadata for discovery.

### Suggested files
- `src/app/claude-learn/page.tsx`
- `content/claude-learn/*.mdx`
- `src/lib/claude-learn.ts`
- `src/components/...` for reusable cards if needed

---

## 15. Dependencies

- Existing MDX pipeline
- Existing styling tokens / layout components
- Existing navigation and sitemap setup

---

## 16. Risks & Mitigations

### Risk: content overlap
**Mitigation:** define Claude Learn as the canonical Claude path and link back to broader learning modules.

### Risk: taxonomy sprawl
**Mitigation:** keep the initial topic set small and standardized.

### Risk: UI drift
**Mitigation:** reuse existing card and page patterns instead of introducing custom components.

### Risk: stale content
**Mitigation:** store content in MDX and review quarterly.

---

## 17. Milestones

### Phase 1: MVP
- create route
- add navigation item
- add 6–8 starter lessons
- verify responsive layout and indexing

### Phase 2: Expansion
- add search/filter improvements
- add related lesson recommendations
- add templates / examples section

### Phase 3: Learning system
- progress tracking
- quizzes/checkpoints
- personalization / recommendation logic

---

## 18. Acceptance Criteria

The feature is complete when:
- `/claude-learn` is live
- Claude Learn is reachable from navigation
- content cards render correctly
- lessons open properly
- page works on mobile and desktop
- build and lint pass
- sitemap/metadata include the new page

---

## 19. Open Questions

1. Should Claude Learn live as a standalone hub or inside an existing category page?
2. Should lessons be written as guides, templates, or both?
3. Should the initial launch include search/filter, or only a curated path?
4. Should Claude Learn cross-link to existing prompt templates automatically?

---

## 20. Recommended Next Step

Implement MVP as a static content hub first. This gives the best speed-to-value ratio and keeps the architecture aligned with the current MDX-based site.
