import { CopyButton } from "@/components/mdx/CopyButton";
import { HighlightedCode } from "@/components/mdx/HighlightedCode";

interface BeforeAfterProps {
  readonly beforeCode: string;
  readonly afterCode: string;
  readonly beforeTokens: number;
  readonly afterTokens: number;
  readonly language?: string;
}

interface CodeComparisonPanelProps {
  readonly title: string;
  readonly code: string;
  readonly tokens: number;
  readonly language: string;
  readonly tone: "before" | "after";
}

/**
 * Shows prompt/code before-after comparison with token badges.
 * @param props - Component props.
 * @returns Responsive comparison panel.
 */
export function BeforeAfter({
  beforeCode,
  afterCode,
  beforeTokens,
  afterTokens,
  language = "text",
}: BeforeAfterProps) {
  return (
    <section className="my-5 grid gap-3 md:my-8 md:gap-4 md:grid-cols-2">
      <CodeComparisonPanel
        title="Before"
        code={beforeCode}
        tokens={beforeTokens}
        language={language}
        tone="before"
      />
      <CodeComparisonPanel
        title="After"
        code={afterCode}
        tokens={afterTokens}
        language={language}
        tone="after"
      />
    </section>
  );
}

function CodeComparisonPanel({
  title,
  code,
  tokens,
  language,
  tone,
}: CodeComparisonPanelProps) {
  const panelToneClass = tone === "before"
    ? "bg-card-tint-rose"
    : "bg-card-tint-mint";
  const badgeToneClass = tone === "before"
    ? "border-brand-orange/30 bg-brand-orange/15 text-brand-brown"
    : "border-brand-green/30 bg-brand-green/15 text-brand-green";

  return (
    <article className={`${panelToneClass} rounded-sm border border-hairline p-3 md:p-4`}>
      <div className="mb-2 flex items-center justify-between gap-2 md:mb-3 md:gap-3">
        <div>
          <h3 className="text-heading-5 text-ink md:text-heading-4">{title}</h3>
          <span
            className={`${badgeToneClass} mt-1.5 inline-flex rounded-xs border px-2 py-0.5 text-caption-bold md:mt-2 md:px-2 md:py-1 md:text-body-sm`}
          >
            {tokens} tokens
          </span>
        </div>
        <CopyButton code={code} />
      </div>
      <div className="rounded-xs border border-hairline bg-canvas p-2.5 md:p-4">
        <HighlightedCode code={code} language={language} />
      </div>
    </article>
  );
}
