import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { MdxContent } from "@/components/mdx/MdxContent";
import { getTableOfContents } from "@/lib/mdx";
import {
  getClaudeLessonBySlug,
  getClaudeLearnLessons,
  getPathNavigation,
  type ClaudeLearnLesson,
  type LearningPath,
} from "@/lib/claude-learn";
import type { Module, TableOfContentsItem } from "@/lib/types";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ClaudeLessonPageProps {
  readonly params: Promise<{
    readonly slug: string;
  }>;
}

interface PathNavigation {
  readonly path?: LearningPath;
  readonly previousLesson?: ClaudeLearnLesson;
  readonly nextLesson?: ClaudeLearnLesson;
}

export function generateStaticParams() {
  return getClaudeLearnLessons().map((lesson) => ({
    slug: lesson.slug,
  }));
}

export async function generateMetadata({
  params,
}: ClaudeLessonPageProps): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getClaudeLessonBySlug(slug);

  if (!lesson) {
    return {};
  }

  const canonicalUrl = `https://learn-prompting-id.netlify.app/claude-learn/${slug}`;

  return {
    title: `${lesson.title} — Claude Learn`,
    description: lesson.description,
    openGraph: {
      type: "article",
      title: lesson.title,
      description: lesson.description,
      url: canonicalUrl,
      publishedTime: "",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: lesson.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: lesson.title,
      description: lesson.description,
      images: ["/og-image.png"],
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

function getLevelBadgeColor(level: string): string {
  switch (level) {
    case "Beginner":
      return "bg-card-tint-green text-brand-green-deep";
    case "Intermediate":
      return "bg-card-tint-blue text-brand-blue-deep";
    case "Advanced":
      return "bg-card-tint-peach text-brand-orange-deep";
    default:
      return "bg-surface-soft text-steel";
  }
}

function getLessonNavigation(
  currentSlug: string,
): PathNavigation {
  const pathNav = getPathNavigation(currentSlug);
  const lessons = getClaudeLearnLessons();

  if (!pathNav.path || !pathNav.previousSlug || !pathNav.nextSlug) {
    return { path: pathNav.path };
  }

  const previousLesson = lessons.find((l) => l.slug === pathNav.previousSlug);
  const nextLesson = lessons.find((l) => l.slug === pathNav.nextSlug);

  return {
    path: pathNav.path,
    previousLesson,
    nextLesson,
  };
}

export default async function ClaudeLessonPage({
  params,
}: ClaudeLessonPageProps) {
  const { slug } = await params;
  const lesson = getClaudeLessonBySlug(slug);

  if (!lesson) {
    notFound();
  }

  const tableOfContents = getTableOfContents(lesson.content);
  const pathNavigation = getLessonNavigation(slug);

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: lesson.title,
            description: lesson.description,
            url: `https://learn-prompting-id.netlify.app/claude-learn/${slug}`,
            inLanguage: "id-ID",
            author: {
              "@type": "Organization",
              name: "Learn Prompting",
              url: "https://learn-prompting-id.netlify.app",
            },
            publisher: {
              "@type": "Organization",
              name: "Learn Prompting",
              url: "https://learn-prompting-id.netlify.app",
              logo: {
                "@type": "ImageObject",
                url: "https://learn-prompting-id.netlify.app/favicon.svg",
              },
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://learn-prompting-id.netlify.app/claude-learn/${slug}`,
            },
          }),
        }}
      />
      <main className="flex-1">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-md py-8 md:gap-8 md:px-8 md:py-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:py-16">
          <TableOfContents slug={slug} items={tableOfContents} />
          <article className="min-w-0 w-full max-w-3xl mx-auto">
            <nav className="mb-4">
              <Link
                className="inline-flex items-center gap-1 text-body-sm text-steel transition-colors hover:text-charcoal"
                href="/claude-learn"
              >
                <svg
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M15 19l-7-7 7-7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Claude Learn
              </Link>
            </nav>
            <header className="mb-8 border-b border-hairline pb-6 md:mb-10 md:pb-8">
              <div className="mb-3 flex items-center gap-sm">
                <span className="text-body-sm uppercase tracking-[0.18em] text-steel">
                  Claude Learn
                </span>
                <span
                  className={`rounded-sm px-xs py-xxs text-caption-bold ${getLevelBadgeColor(lesson.level)}`}
                >
                  {lesson.level}
                </span>
                <span className="text-body-sm text-steel">
                  · {lesson.time}
                </span>
              </div>
              <h1 className="break-words text-heading-2 text-ink md:text-heading-1">
                {lesson.title}
              </h1>
              <p className="mt-4 break-words text-body-md leading-7 text-slate md:mt-5 md:text-body-lg md:leading-8">
                {lesson.description}
              </p>
            </header>
            <MdxContent content={lesson.content} />
            <PathLessonNavigation navigation={pathNavigation} />
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function TableOfContents({
  slug,
  items,
}: {
  readonly slug: string;
  readonly items: readonly TableOfContentsItem[];
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <aside className="lg:sticky lg:top-8 lg:h-fit">
      <details className="rounded-sm border border-hairline bg-surface-soft p-4 lg:hidden">
        <summary className="cursor-pointer text-body-sm font-semibold text-ink">
          Daftar isi
        </summary>
        <div className="mt-4 border-b border-hairline pb-4">
          <Link
            className="inline-flex items-center gap-1 text-body-sm text-steel transition-colors hover:text-charcoal"
            href="/claude-learn"
          >
            <svg
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                d="M15 19l-7-7 7-7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Kembali
          </Link>
        </div>
        <TocList items={items} className="mt-4" />
      </details>
      <nav className="hidden rounded-sm border border-hairline bg-surface-soft p-4 lg:block">
        <Link
          className="mb-4 inline-flex items-center gap-1 text-body-sm text-steel transition-colors hover:text-charcoal"
          href="/claude-learn"
        >
          <svg
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              d="M15 19l-7-7 7-7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Kembali
        </Link>
        <div className="my-4 border-b border-hairline" />
        <p className="mb-4 text-body-sm font-semibold text-ink">Daftar isi</p>
        <TocList items={items} />
      </nav>
    </aside>
  );
}

function TocList({
  items,
  className = "",
}: {
  readonly items: readonly TableOfContentsItem[];
  readonly className?: string;
}) {
  return (
    <ol className={`${className} space-y-2`}>
      {items.map((item) => (
        <li key={item.id} className={item.level === 3 ? "pl-4" : ""}>
          <a
            href={`#${item.id}`}
            className="block text-body-sm text-steel transition-colors hover:text-ink"
          >
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

function PathLessonNavigation({
  navigation,
}: {
  readonly navigation: PathNavigation;
}) {
  if (!navigation.path) {
    return null;
  }

  return (
    <section className="mt-14 border-t border-hairline pt-8">
      <div className="mb-4 flex items-center gap-sm">
        <span className="text-heading-4">{navigation.path.icon}</span>
        <div>
          <h2 className="text-heading-3 text-ink">{navigation.path.title}</h2>
          <p className="text-body-sm text-slate">{navigation.path.description}</p>
        </div>
      </div>

      <nav className="mt-6 grid gap-4 sm:grid-cols-2">
        <LessonNavLink
          label="Sebelumnya"
          lesson={navigation.previousLesson}
        />
        <LessonNavLink
          label="Berikutnya"
          lesson={navigation.nextLesson}
          align="right"
        />
      </nav>
    </section>
  );
}

function LessonNavLink({
  label,
  lesson,
  align = "left",
}: {
  readonly label: string;
  readonly lesson?: ClaudeLearnLesson;
  readonly align?: "left" | "right";
}) {
  if (!lesson) {
    return <div />;
  }

  return (
    <Link
      href={`/claude-learn/${lesson.slug}`}
      className={`rounded-sm border border-hairline p-4 transition-colors hover:bg-surface ${align === "right" ? "text-right" : ""}`}
    >
      <span className="text-body-sm text-steel">{label}</span>
      <p className="mt-1 text-body-md font-semibold text-ink">{lesson.title}</p>
    </Link>
  );
}
