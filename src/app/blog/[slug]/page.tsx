import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { MdxContent as MdcContent } from "@/components/mdx/MdxContent";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { getTableOfContents } from "@/lib/mdx";
import type { BlogPost, TableOfContentsItem } from "@/lib/types";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface BlogPostPageProps {
  readonly params: Promise<{
    readonly slug: string;
  }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllBlogPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (post === undefined) {
    return {};
  }

  const canonicalUrl = `https://learn-prompting-id.netlify.app/blog/${slug}`;

  return {
    title: `${post.title} — Learn Prompting`,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: canonicalUrl,
      publishedTime: post.date,
      images: post.coverImage
        ? [
            {
              url: post.coverImage,
              width: 1200,
              height: 630,
              alt: post.title,
            },
          ]
        : [
            {
              url: "/og-image.png",
              width: 1200,
              height: 630,
              alt: post.title,
            },
          ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.coverImage || "/og-image.png"],
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function BlogPostPage({
  params,
}: BlogPostPageProps): Promise<React.JSX.Element> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (post === undefined) {
    notFound();
  }

  const tableOfContents = getTableOfContents(post.content);

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            url: `https://learn-prompting-id.netlify.app/blog/${slug}`,
            inLanguage: "id-ID",
            author: {
              "@type": "Person",
              name: post.author,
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
              "@id": `https://learn-prompting-id.netlify.app/blog/${slug}`,
            },
            ...(post.coverImage && {
              image: {
                "@type": "ImageObject",
                url: post.coverImage,
              },
            }),
          }),
        }}
      />
      <main className="flex-1">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-md py-8 md:gap-8 md:px-8 md:py-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:py-16">
          <TableOfContents items={tableOfContents} />
          <article className="min-w-0 w-full max-w-3xl mx-auto">
            <BlogBackLink />
            <BlogPostHeader post={post} />
            <MdcContent content={post.content} />
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function BlogBackLink(): React.JSX.Element {
  return (
    <nav className="mb-6">
      <Link
        className="inline-flex items-center gap-1 text-body-sm text-steel transition-colors hover:text-charcoal"
        href="/blog"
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
        Blog
      </Link>
    </nav>
  );
}

function BlogPostHeader({
  post,
}: {
  readonly post: BlogPost;
}): React.JSX.Element {
  return (
    <header className="mb-8 border-b border-hairline pb-6 md:mb-10 md:pb-8">
      <p className="mb-3 text-body-sm uppercase tracking-[0.18em] text-steel md:mb-4">
        {formatDate(post.date)} · {post.readingTime} menit baca · {post.author}
      </p>
      <div className="mb-4 flex flex-wrap gap-xs md:mb-5">
        {post.tags.map((tag) => (
          <span
            className="rounded-sm bg-card-tint-mint px-xs py-xxs text-caption-bold text-primary"
            key={tag}
          >
            {tag}
          </span>
        ))}
      </div>
      <h1 className="break-words text-heading-2 text-charcoal md:text-heading-1">
        {post.title}
      </h1>
      <p className="mt-4 break-words text-body-md leading-7 text-slate md:mt-5 md:text-body-lg md:leading-8">
        {post.description}
      </p>
    </header>
  );
}

function TableOfContents({
  items,
}: {
  readonly items: readonly TableOfContentsItem[];
}): React.JSX.Element | null {
  if (items.length === 0) {
    return null;
  }

  return (
    <aside className="lg:sticky lg:top-8 lg:h-fit">
      <details className="rounded-sm border border-hairline bg-card-tint-lavender p-4 lg:hidden">
        <summary className="cursor-pointer text-body-sm font-semibold text-charcoal">
          Daftar isi
        </summary>
        <div className="mt-4 border-b border-hairline pb-4">
          <TocBackLink />
        </div>
        <TocList className="mt-4" items={items} />
      </details>
      <nav className="hidden rounded-sm border border-hairline bg-card-tint-lavender p-4 lg:block">
        <TocBackLink />
        <div className="my-4 border-b border-hairline" />
        <p className="mb-4 text-body-sm font-semibold text-charcoal">
          Daftar isi
        </p>
        <TocList items={items} />
      </nav>
    </aside>
  );
}

function TocBackLink(): React.JSX.Element {
  return (
    <Link
      className="inline-flex items-center gap-1 text-body-sm text-steel transition-colors hover:text-charcoal"
      href="/blog"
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
  );
}

function TocList({
  className = "",
  items,
}: {
  readonly className?: string;
  readonly items: readonly TableOfContentsItem[];
}): React.JSX.Element {
  return (
    <ol className={`${className} space-y-2`}>
      {items.map((item) => (
        <li className={item.level === 3 ? "pl-4" : ""} key={item.id}>
          <a
            className="block text-body-sm text-steel transition-colors hover:text-charcoal"
            href={`#${item.id}`}
          >
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}
