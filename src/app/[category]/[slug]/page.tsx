import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { MdxContent } from "@/components/mdx/MdxContent";
import { getAllModules, getModuleBySlug, getTableOfContents } from "@/lib/mdx";
import type { Module, TableOfContentsItem } from "@/lib/types";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ModulePageProps {
  readonly params: Promise<{
    readonly category: string;
    readonly slug: string;
  }>;
}

interface ModuleNavigation {
  readonly previousModule?: Module;
  readonly nextModule?: Module;
}

export function generateStaticParams() {
  return getAllModules().map((lesson) => ({
    category: lesson.category,
    slug: lesson.slug,
  }));
}

export async function generateMetadata({
  params,
}: ModulePageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const learningModule = getModuleBySlug(category, slug);

  if (learningModule === undefined) {
    return {};
  }

  const canonicalUrl = `https://learn-prompting-id.netlify.app/${category}/${slug}`;

  return {
    title: `${learningModule.title} — Learn Prompting`,
    description: learningModule.description,
    openGraph: {
      type: "article",
      title: learningModule.title,
      description: learningModule.description,
      url: canonicalUrl,
      publishedTime: "",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: learningModule.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: learningModule.title,
      description: learningModule.description,
      images: ["/og-image.png"],
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { category, slug } = await params;
  const learningModule = getModuleBySlug(category, slug);

  if (learningModule === undefined) {
    notFound();
  }

  const tableOfContents = getTableOfContents(learningModule.content);
  const navigation = getModuleNavigation(learningModule.id);
  const relatedModules = getRelatedModules(learningModule.relatedModules);

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: learningModule.title,
            description: learningModule.description,
            url: `https://learn-prompting-id.netlify.app/${category}/${slug}`,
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
              "@id": `https://learn-prompting-id.netlify.app/${category}/${slug}`,
            },
          }),
        }}
      />
      <main className="flex-1">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-md py-8 md:gap-8 md:px-8 md:py-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:py-16">
          <TableOfContents category={category} items={tableOfContents} />
          <article className="min-w-0 w-full max-w-3xl mx-auto">
            <nav className="mb-4">
              <Link
                className="inline-flex items-center gap-1 text-body-sm text-steel transition-colors hover:text-charcoal"
                href={`/${category}`}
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
                {formatCategory(learningModule.category)}
              </Link>
            </nav>
            <header className="mb-8 border-b border-hairline pb-6 md:mb-10 md:pb-8">
              <p className="mb-3 text-body-sm uppercase tracking-[0.18em] text-steel md:mb-4">
                {formatCategory(learningModule.category)} ·{" "}
                {learningModule.readingTime} menit baca
              </p>
              <h1 className="break-words text-heading-2 text-ink md:text-heading-1">
                {learningModule.title}
              </h1>
              <p className="mt-4 break-words text-body-md leading-7 text-slate md:mt-5 md:text-body-lg md:leading-8">
                {learningModule.description}
              </p>
            </header>
            <MdxContent content={learningModule.content} />
            <RelatedTopics modules={relatedModules} />
            <PrevNextNavigation navigation={navigation} />
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function TableOfContents({
  category,
  items,
}: {
  readonly category: string;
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
            href={`/${category}`}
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
          href={`/${category}`}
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

function RelatedTopics({ modules }: { readonly modules: readonly Module[] }) {
  if (modules.length === 0) {
    return null;
  }

  return (
    <section className="mt-14 border-t border-hairline pt-8">
      <h2 className="text-heading-3 text-ink">Related Topics</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {modules.map((module) => (
          <Link
            key={module.id}
            href={`/${module.category}/${module.slug}`}
            className="rounded-sm border border-hairline bg-surface-soft p-4 transition-colors hover:bg-surface"
          >
            <p className="text-body-md font-semibold text-ink">
              {module.title}
            </p>
            <p className="mt-2 text-body-sm leading-6 text-slate">
              {module.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function PrevNextNavigation({
  navigation,
}: {
  readonly navigation: ModuleNavigation;
}) {
  return (
    <nav className="mt-12 grid gap-4 border-t border-hairline pt-8 sm:grid-cols-2">
      <ModuleNavLink label="Sebelumnya" module={navigation.previousModule} />
      <ModuleNavLink
        label="Berikutnya"
        module={navigation.nextModule}
        align="right"
      />
    </nav>
  );
}

function ModuleNavLink({
  label,
  module,
  align = "left",
}: {
  readonly label: string;
  readonly module?: Module;
  readonly align?: "left" | "right";
}) {
  if (module === undefined) {
    return <div />;
  }

  return (
    <Link
      href={`/${module.category}/${module.slug}`}
      className={`rounded-sm border border-hairline p-4 transition-colors hover:bg-surface ${align === "right" ? "text-right" : ""}`}
    >
      <span className="text-body-sm text-steel">{label}</span>
      <p className="mt-1 text-body-md font-semibold text-ink">{module.title}</p>
    </Link>
  );
}

function getModuleNavigation(currentId: string): ModuleNavigation {
  const modules = getAllModules();
  const currentIndex = modules.findIndex((module) => module.id === currentId);

  if (currentIndex === -1) {
    return {};
  }

  return {
    previousModule: modules[currentIndex - 1],
    nextModule: modules[currentIndex + 1],
  };
}

function getRelatedModules(relatedModuleIds: readonly string[]): Module[] {
  const modulesById = new Map(
    getAllModules().map((learningModule) => [
      learningModule.id,
      learningModule,
    ]),
  );

  return relatedModuleIds.reduce<Module[]>((relatedModules, moduleId) => {
    const relatedModule = modulesById.get(moduleId);

    if (relatedModule === undefined) {
      return relatedModules;
    }

    return [...relatedModules, relatedModule];
  }, []);
}

function formatCategory(category: string): string {
  return category.replace(/-/g, " ");
}
