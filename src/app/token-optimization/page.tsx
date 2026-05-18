import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getAllModules } from "@/lib/mdx";
import type { Module } from "@/lib/types";

function getModulesByCategory(cat: string): Module[] {
  return getAllModules()
    .filter((m) => m.category === cat)
    .sort((a, b) => a.order - b.order);
}

function getSlug(module: Module): string {
  const parts = module.slug.split("/");
  return parts[parts.length - 1] ?? module.slug;
}

export default function TokenOptimizationIndex(): React.JSX.Element {
  const modules = getModulesByCategory("token-optimization");

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />
      <section className="bg-canvas px-md py-section md:px-xl md:py-section-lg">
        <div className="mx-auto max-w-[1280px]">
          <h1 className="text-heading-2 text-charcoal md:text-heading-1">Token Optimization</h1>
          <p className="mt-lg max-w-[600px] text-body-md text-slate">
            Teknik mengurangi token input tanpa mengorbankan kualitas output.
            Hemat biaya API hingga 60%.
          </p>
          <div className="mt-xl grid grid-cols-1 gap-lg md:grid-cols-2">
            {modules.map((mod) => (
              <Link href={`/${mod.category}/${getSlug(mod)}`} key={mod.id}>
                <div className="flex flex-col gap-sm rounded-lg border border-hairline bg-canvas p-xl shadow-subtle transition-shadow hover:shadow-card">
                  <div className="flex items-center gap-sm">
                    <span className="rounded-sm bg-card-tint-mint px-xs py-xxs text-caption-bold text-brand-green">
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
