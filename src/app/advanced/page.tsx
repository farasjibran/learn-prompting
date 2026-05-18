import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getAllModules } from "@/lib/mdx";
import type { Module } from "@/lib/types";

function getAdvancedModules(): Module[] {
  return getAllModules()
    .filter((m) => m.category === "advanced")
    .sort((a, b) => a.order - b.order);
}

function getSlug(m: Module): string {
  const parts = m.slug.split("/");
  return parts[parts.length - 1] ?? m.slug;
}

export default function AdvancedIndex(): React.JSX.Element {
  const modules = getAdvancedModules();

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />
      <section className="bg-canvas px-md py-section md:px-xl md:py-section-lg">
        <div className="mx-auto max-w-[1280px]">
          <h1 className="text-heading-2 text-charcoal md:text-heading-1">Advanced Techniques</h1>
          <p className="mt-lg max-w-[600px] text-body-md text-slate">
            Teknik prompting lanjutan untuk power user. Chain-of-thought,
            reasoning trees, dan multi-step workflow.
          </p>
          <div className="mt-xl grid grid-cols-1 gap-lg md:grid-cols-2">
            {modules.map((mod) => (
              <Link href={`/${mod.category}/${getSlug(mod)}`} key={mod.id}>
                <div className="flex flex-col gap-sm rounded-lg border border-hairline bg-canvas p-xl shadow-subtle transition-shadow hover:shadow-card">
                  <div className="flex items-center gap-sm">
                    <span className="rounded-sm bg-card-tint-lavender px-xs py-xxs text-caption-bold text-brand-purple-800">
                      {String(mod.order).padStart(2, "0")}
                    </span>
                    <span className="text-body-sm text-steel">
                      {mod.readingTime} menit
                    </span>
                  </div>
                  <h2 className="text-heading-3 text-charcoal">{mod.title}</h2>
                  <p className="text-body-sm text-slate">{mod.description}</p>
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
