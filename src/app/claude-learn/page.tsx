import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getClaudeLearnLessons } from "@/lib/claude-learn";
import type { ClaudeLearnLesson } from "@/lib/claude-learn";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Learn Claude — Master Claude AI",
    description:
      "Panduan terstruktur untuk menguasai Claude AI. Dari pemula hingga advanced: prompting patterns, workflow tim, integrasi API, dan best practices.",
    openGraph: {
      type: "website",
      title: "Learn Claude — Master Claude AI",
      description:
        "Panduan terstruktur untuk menguasai Claude AI. Dari pemula hingga advanced.",
      url: "https://learn-prompting-id.netlify.app/claude-learn",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Learn Claude",
        },
      ],
    },
  };
}

function getLessonSlug(lesson: ClaudeLearnLesson): string {
  const parts = lesson.slug.split("/");
  return parts[parts.length - 1] ?? lesson.slug;
}

export default async function ClaudeLearnPage(): Promise<React.JSX.Element> {
  const lessons = getClaudeLearnLessons();

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />

      <section className="bg-canvas px-md py-section md:px-xl md:py-section-lg">
        <div className="mx-auto max-w-[1280px]">
          <h1 className="text-heading-2 text-charcoal md:text-heading-1">
            Learn Claude
          </h1>
          <p className="mt-lg max-w-[600px] text-body-md text-slate">
            Panduan terstruktur untuk menguasai Claude — dari pemula hingga
            advanced. Pelajari prompting patterns, workflow tim, integrasi API,
            dan best practices.
          </p>

          <div className="mt-xl grid grid-cols-1 gap-lg md:grid-cols-2">
            {lessons.map((lesson) => (
              <Link href={`/claude-learn/${getLessonSlug(lesson)}`} key={lesson.id}>
                <div className="flex flex-col gap-sm rounded-lg border border-hairline bg-canvas p-xl shadow-subtle transition-shadow hover:shadow-card">
                  <div className="flex items-center gap-sm">
                    <span className="rounded-sm bg-card-tint-blue px-xs py-xxs text-caption-bold text-brand-blue-deep">
                      {String(lesson.order).padStart(2, "0")}
                    </span>
                    <span className="text-body-sm text-steel">
                      {lesson.readingTime} menit baca
                    </span>
                  </div>
                  <h2 className="text-heading-3 text-charcoal">
                    {lesson.title}
                  </h2>
                  <p className="text-body-sm text-slate">
                    {lesson.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
