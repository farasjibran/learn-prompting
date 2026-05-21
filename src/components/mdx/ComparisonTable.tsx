interface ComparisonRow {
  readonly technique: string;
  readonly when: string;
  readonly tokens: "low" | "medium" | "high";
  readonly quality: "low" | "medium" | "high";
  readonly complexity: "low" | "medium" | "high";
}

interface ComparisonTableProps {
  readonly techniques: readonly ComparisonRow[];
  readonly caption?: string;
}

const LEVEL_CONFIGS = {
  low: { label: "Low", class: "text-brand-green" },
  medium: { label: "Medium", class: "text-amber-600" },
  high: { label: "High", class: "text-brand-orange" },
};

export function ComparisonTable({ techniques, caption }: ComparisonTableProps) {
  return (
    <div className="my-5 overflow-x-auto rounded-sm border border-hairline bg-surface md:my-6">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-hairline bg-surface-soft">
            <th className="px-4 py-3 text-body-sm font-semibold text-ink md:text-body-md">
              Technique
            </th>
            <th className="px-4 py-3 text-body-sm font-semibold text-ink md:text-body-md">
              When to Use
            </th>
            <th className="px-4 py-3 text-body-sm font-semibold text-ink md:text-body-md">
              Token Cost
            </th>
            <th className="px-4 py-3 text-body-sm font-semibold text-ink md:text-body-md">
              Quality
            </th>
            <th className="px-4 py-3 text-body-sm font-semibold text-ink md:text-body-md">
              Complexity
            </th>
          </tr>
        </thead>
        <tbody>
          {techniques.map((row, index) => (
            <tr
              key={row.technique}
              className={`border-b border-hairline-soft ${
                index % 2 === 0 ? "bg-canvas" : "bg-surface"
              }`}
            >
              <td className="px-4 py-3 text-body-sm font-medium text-ink md:text-body-md">
                {row.technique}
              </td>
              <td className="px-4 py-3 text-body-sm text-charcoal md:text-body-md">
                {row.when}
              </td>
              <td className="px-4 py-3 text-body-sm md:text-body-md">
                <span className={`font-medium ${LEVEL_CONFIGS[row.tokens].class}`}>
                  {LEVEL_CONFIGS[row.tokens].label}
                </span>
              </td>
              <td className="px-4 py-3 text-body-sm md:text-body-md">
                <span className={`font-medium ${LEVEL_CONFIGS[row.quality].class}`}>
                  {LEVEL_CONFIGS[row.quality].label}
                </span>
              </td>
              <td className="px-4 py-3 text-body-sm md:text-body-md">
                <span className={`font-medium ${LEVEL_CONFIGS[row.complexity].class}`}>
                  {LEVEL_CONFIGS[row.complexity].label}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {caption && (
        <div className="border-t border-hairline-soft bg-surface-soft px-4 py-2 text-caption text-slate md:text-body-sm">
          {caption}
        </div>
      )}
    </div>
  );
}
