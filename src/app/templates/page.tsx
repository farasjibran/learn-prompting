"use client";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getCategories, getTemplatesByCategory } from "@/lib/templates";
import { PromptTemplate } from "content/templates/templates-data";
import { useState } from "react";

function CopyButton({ text }: { text: string }): React.JSX.Element {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      className="rounded-md border border-hairline bg-canvas px-md py-xs text-body-sm-medium text-charcoal transition-colors hover:bg-surface"
      onClick={handleCopy}
    >
      {copied ? "✓ Tersalin!" : "Salin"}
    </button>
  );
}

function TemplateCard({
  template,
}: {
  template: PromptTemplate;
}): React.JSX.Element {
  return (
    <div className="flex flex-col gap-md rounded-lg border border-hairline bg-canvas p-xl">
      <div className="flex items-center justify-between">
        <span className="rounded-sm bg-card-tint-lavender px-xs py-xxs text-caption-bold text-brand-purple-800">
          {template.category}
        </span>
        <span className="text-body-sm text-steel">
          ~{template.tokenCount} token
        </span>
      </div>
      <h3 className="text-heading-4 text-charcoal">{template.title}</h3>
      <p className="text-body-sm text-slate">{template.description}</p>
      <pre className="overflow-x-auto rounded-md bg-surface p-md text-body-sm text-charcoal">
        <code>{template.prompt}</code>
      </pre>
      <div className="mt-sm flex justify-end">
        <CopyButton text={template.prompt} />
      </div>
    </div>
  );
}

export default function TemplatesPage(): React.JSX.Element {
  const [activeCategory, setActiveCategory] = useState("all");
  const categories = getCategories();
  const filteredTemplates = getTemplatesByCategory(activeCategory);

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />

      <section className="bg-canvas px-md py-section md:px-xl md:py-section-lg">
        <div className="mx-auto max-w-[1280px]">
          <h1 className="text-heading-2 text-charcoal md:text-heading-1">
            Prompt Templates
          </h1>
          <p className="mt-lg max-w-[600px] text-body-md text-slate">
            Template prompt siap pakai yang sudah teroptimasi untuk berbagai use
            case. Klik &quot;Salin&quot; untuk langsung digunakan.
          </p>

          <div className="mt-xl flex flex-wrap gap-sm">
            <button
              className={`rounded-full border px-md py-xs text-body-sm-medium transition-colors ${
                activeCategory === "all"
                  ? "border-ink-deep bg-ink-deep text-on-dark"
                  : "border-hairline bg-transparent text-steel hover:text-charcoal"
              }`}
              onClick={() => setActiveCategory("all")}
            >
              Semua
            </button>
            {categories.map((category) => (
              <button
                className={`rounded-full border px-md py-xs text-body-sm-medium transition-colors ${
                  activeCategory === category
                    ? "border-ink-deep bg-ink-deep text-on-dark"
                    : "border-hairline bg-transparent text-steel hover:text-charcoal"
                }`}
                key={category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-xl grid grid-cols-1 gap-lg md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
