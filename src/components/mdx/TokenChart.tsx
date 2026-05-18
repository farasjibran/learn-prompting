interface TokenChartProps {
  readonly beforeTokens: number;
  readonly afterTokens: number;
}

/**
 * Visualizes token reduction using CSS-only horizontal bars.
 * @param props - Component props.
 * @returns Token savings chart.
 */
export function TokenChart({
  beforeTokens,
  afterTokens,
}: TokenChartProps) {
  const beforeWidth = getBarWidth(beforeTokens, beforeTokens);
  const afterWidth = getBarWidth(afterTokens, beforeTokens);
  const reductionPercentage = getReductionPercentage(
    beforeTokens,
    afterTokens,
  );

  return (
    <section className="my-5 rounded-sm border border-hairline bg-surface-soft p-4 md:my-8 md:p-5">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-heading-4 text-ink">Penghematan Token</h3>
        <span className="w-fit rounded-xs border border-brand-green/30 bg-brand-green/15 px-3 py-1 text-body-sm font-semibold text-brand-green">
          ↓ {reductionPercentage}%
        </span>
      </div>
      <div className="space-y-4">
        <TokenBar
          label="Before"
          tokens={beforeTokens}
          width={beforeWidth}
          className="bg-slate"
        />
        <TokenBar
          label="After"
          tokens={afterTokens}
          width={afterWidth}
          className="bg-semantic-success"
        />
      </div>
    </section>
  );
}

interface TokenBarProps {
  readonly label: string;
  readonly tokens: number;
  readonly width: number;
  readonly className: string;
}

function TokenBar({
  label,
  tokens,
  width,
  className,
}: TokenBarProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-body-sm text-charcoal">
        <span>{label}</span>
        <span>{tokens} tokens</span>
      </div>
      <div className="h-4 overflow-hidden rounded-xs bg-hairline-soft">
        <div
          className={`${className} h-full rounded-xs transition-all`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

function getBarWidth(tokens: number, maxTokens: number): number {
  if (maxTokens <= 0) {
    return 0;
  }

  return Math.max(6, Math.min(100, (tokens / maxTokens) * 100));
}

function getReductionPercentage(
  beforeTokens: number,
  afterTokens: number,
): number {
  if (beforeTokens <= 0) {
    return 0;
  }

  return Math.max(
    0,
    Math.round(((beforeTokens - afterTokens) / beforeTokens) * 100),
  );
}
