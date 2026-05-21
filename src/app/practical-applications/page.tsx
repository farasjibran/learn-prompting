import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getAllModules } from "@/lib/mdx";
import type { Module } from "@/lib/types";

function getPracticalApplicationsModules(): Module[] {
  return getAllModules()
    .filter((m) => m.category === "practical-applications")
    .sort((a, b) => a.order - b.order);
}

export default function PracticalApplicationsIndex(): React.JSX.Element {
  const modules = getPracticalApplicationsModules();

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />

      <section className="bg-canvas px-md py-section md:px-xl md:py-section-lg">
        <div className="mx-auto max-w-[1280px]">
          <h1 className="text-heading-2 text-charcoal md:text-heading-1">Practical Applications</h1>
          <p className="mt-lg max-w-[600px] text-body-md text-slate">
            Terapkan prompt engineering untuk use case nyata: coding assistants, 
            content creation, data analysis, dan automation.
          </p>

          <div className="mt-xl grid grid-cols-1 gap-lg md:grid-cols-2">
            {modules.map((lesson) => (
              <Link
                href={`/${lesson.category}/${lesson.slug.split("/")[1] ?? lesson.slug}`}
                key={lesson.id}
              >
                <div className="flex flex-col gap-sm rounded-lg border border-hairline bg-canvas p-xl shadow-subtle transition-shadow hover:shadow-card">
                  <div className="flex items-center gap-sm">
                    <span className="rounded-sm bg-card-tint-mint px-xs py-xxs text-caption-bold text-brand-green">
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
