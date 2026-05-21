import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getAllBlogPosts, getBlogTags } from "@/lib/blog";
import type { BlogPost } from "@/lib/types";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog — Learn Prompting",
  description:
    "Panduan praktis, strategi, dan eksperimen prompt engineering untuk membangun workflow AI yang lebih efektif.",
  openGraph: {
    type: "website",
    url: "https://learn-prompting-id.netlify.app/blog",
    title: "Blog — Learn Prompting",
    description:
      "Panduan praktis, strategi, dan eksperimen prompt engineering.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Blog — Learn Prompting",
      },
    ],
  },
  alternates: {
    canonical: "https://learn-prompting-id.netlify.app/blog",
  },
};

interface BlogIndexProps {
  readonly searchParams?: Promise<{
    readonly tag?: string;
  }>;
}

export default async function BlogIndex({
  searchParams,
}: BlogIndexProps): Promise<React.JSX.Element> {
  const selectedTag = (await searchParams)?.tag;
  const posts = getVisibleBlogPosts(selectedTag);
  const tags = getBlogTags();

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />

      <main className="flex-1 bg-canvas px-md py-section md:px-xl md:py-section-lg">
        <div className="mx-auto max-w-[1280px]">
          <header>
            <p className="mb-sm text-body-sm uppercase tracking-[0.18em] text-steel">
              Blog
            </p>
            <h1 className="text-heading-2 text-charcoal md:text-heading-1">
              Artikel terbaru
            </h1>
            <p className="mt-lg max-w-[600px] text-body-md text-slate">
              Panduan praktis, strategi, dan eksperimen prompt engineering untuk
              membangun workflow AI yang lebih efektif.
            </p>
          </header>

          <TagFilter selectedTag={selectedTag} tags={tags} />

          <section className="mt-xl grid grid-cols-1 gap-lg md:grid-cols-2">
            {posts.map((post, index) => (
              <BlogPostCard index={index} key={post.id} post={post} />
            ))}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function getVisibleBlogPosts(selectedTag: string | undefined): BlogPost[] {
  const posts = getAllBlogPosts().sort(comparePostsByNewestDate);

  if (selectedTag === undefined) {
    return posts;
  }

  return posts.filter((post) => post.tags.includes(selectedTag));
}

function comparePostsByNewestDate(a: BlogPost, b: BlogPost): number {
  return new Date(b.date).getTime() - new Date(a.date).getTime();
}

function TagFilter({
  selectedTag,
  tags,
}: {
  readonly selectedTag?: string;
  readonly tags: readonly string[];
}): React.JSX.Element {
  return (
    <section className="mt-xl rounded-lg border border-hairline bg-card-tint-lavender p-lg">
      <h2 className="text-heading-4 text-charcoal">Filter tag</h2>
      <div className="mt-md flex flex-wrap gap-sm">
        <Link
          className={getTagClassName(selectedTag === undefined)}
          href="/blog"
        >
          Semua
        </Link>
        {tags.map((tag) => (
          <Link
            className={getTagClassName(selectedTag === tag)}
            href={`/blog?tag=${encodeURIComponent(tag)}`}
            key={tag}
          >
            {tag}
          </Link>
        ))}
      </div>
    </section>
  );
}

function BlogPostCard({
  index,
  post,
}: {
  readonly index: number;
  readonly post: BlogPost;
}): React.JSX.Element {
  return (
    <Link href={`/blog/${post.slug}`}>
      <article className="flex h-full flex-col gap-sm rounded-lg border border-hairline bg-canvas p-xl shadow-subtle transition-shadow hover:shadow-card">
        <div className="flex flex-wrap items-center gap-sm">
          <time
            className={`${getTintClassName(index)} rounded-sm px-xs py-xxs text-caption-bold text-primary`}
            dateTime={post.date}
          >
            {formatDate(post.date)}
          </time>
          <span className="text-body-sm text-steel">
            {post.readingTime} menit baca
          </span>
        </div>

        <div className="flex flex-wrap gap-xs">
          {post.tags.map((tag) => (
            <span
              className="rounded-sm border border-hairline px-xs py-xxs text-caption-bold text-steel"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>

        <h2 className="text-heading-3 text-charcoal">{post.title}</h2>
        <p className="text-body-sm text-slate">{post.description}</p>
      </article>
    </Link>
  );
}

function getTagClassName(isActive: boolean): string {
  const baseClassName =
    "rounded-sm border px-sm py-xs text-body-sm transition-colors";

  if (isActive) {
    return `${baseClassName} border-hairline bg-canvas text-charcoal`;
  }

  return `${baseClassName} border-hairline text-steel hover:text-charcoal`;
}

function getTintClassName(index: number): string {
  const tintClassNames = [
    "bg-card-tint-peach",
    "bg-card-tint-mint",
    "bg-card-tint-lavender",
  ];

  return tintClassNames[index % tintClassNames.length] ?? "bg-card-tint-peach";
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}
