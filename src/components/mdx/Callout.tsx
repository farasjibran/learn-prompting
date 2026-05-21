import type { ReactNode } from "react";

interface CalloutProps {
  readonly type: "tip" | "warning" | "best-practice" | "common-mistake";
  readonly children: ReactNode;
}

interface CalloutConfig {
  readonly bgClass: string;
  readonly borderClass: string;
  readonly iconBgClass: string;
  readonly icon: string;
  readonly label: string;
}

const CALLOUT_CONFIGS: Record<CalloutProps["type"], CalloutConfig> = {
  tip: {
    bgClass: "bg-blue-50/50",
    borderClass: "border-blue-200/60",
    iconBgClass: "bg-blue-100",
    icon: "💡",
    label: "Tip",
  },
  warning: {
    bgClass: "bg-amber-50/50",
    borderClass: "border-amber-200/60",
    iconBgClass: "bg-amber-100",
    icon: "⚠️",
    label: "Warning",
  },
  "best-practice": {
    bgClass: "bg-emerald-50/50",
    borderClass: "border-emerald-200/60",
    iconBgClass: "bg-emerald-100",
    icon: "✓",
    label: "Best Practice",
  },
  "common-mistake": {
    bgClass: "bg-rose-50/50",
    borderClass: "border-rose-200/60",
    iconBgClass: "bg-rose-100",
    icon: "✗",
    label: "Common Mistake",
  },
};

export function Callout({ type, children }: CalloutProps) {
  const config = CALLOUT_CONFIGS[type];

  return (
    <aside
      className={`${config.bgClass} ${config.borderClass} my-4 rounded-sm border p-4 md:my-5 md:p-5`}
      role="note"
      aria-label={config.label}
    >
      <div className="flex gap-3 md:gap-4">
        <div
          className={`${config.iconBgClass} flex h-8 w-8 shrink-0 items-center justify-center rounded-xs text-lg md:h-9 md:w-9`}
          aria-hidden="true"
        >
          {config.icon}
        </div>
        <div className="flex-1 text-body-sm leading-7 text-charcoal md:text-body-md md:leading-8">
          <div className="mb-1 font-semibold text-ink md:mb-1.5">
            {config.label}
          </div>
          <div className="[&>p:first-child]:mt-0 [&>p:last-child]:mb-0">
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}
