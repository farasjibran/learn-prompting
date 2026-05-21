import type { MDXComponents } from "mdx/types";
import { BeforeAfter } from "./components/mdx/BeforeAfter";
import { Callout } from "./components/mdx/Callout";
import { ComparisonTable } from "./components/mdx/ComparisonTable";
import { TokenChart } from "./components/mdx/TokenChart";
import { slugifyHeading } from "./lib/mdx";

export function useMDXComponents(
  components: MDXComponents = {},
): MDXComponents {
  return {
    h2: ({ children }) => {
      const headingText = String(children);

      return (
        <h2
          id={slugifyHeading(headingText)}
          className="mt-10 scroll-mt-20 wrap-break-word text-heading-3 text-ink md:mt-12 md:scroll-mt-24 md:text-heading-2"
        >
          {children}
        </h2>
      );
    },
    h3: ({ children }) => {
      const headingText = String(children);

      return (
        <h3
          id={slugifyHeading(headingText)}
          className="mt-6 scroll-mt-20 wrap-break-word text-heading-4 text-ink md:mt-8 md:scroll-mt-24 md:text-heading-3"
        >
          {children}
        </h3>
      );
    },
    p: ({ children }) => (
      <p className="my-4 wrap-break-word text-body-sm leading-7 text-charcoal md:my-5 md:text-body-md md:leading-8">
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul className="my-4 list-disc space-y-2 pl-5 text-body-sm leading-7 text-charcoal md:my-5 md:pl-6 md:text-body-md md:leading-8">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="my-4 list-decimal space-y-2 pl-5 text-body-sm leading-7 text-charcoal md:my-5 md:pl-6 md:text-body-md md:leading-8">
        {children}
      </ol>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-ink">{children}</strong>
    ),
    a: ({ children, ...props }) => (
      <a
        className="wrap-break-word text-primary underline decoration-primary/40 underline-offset-2 transition-colors hover:text-primary-pressed"
        {...props}
      >
        {children}
      </a>
    ),
    code: ({ children }) => (
      <code className="rounded-xs bg-surface-soft px-1.5 py-0.5 font-mono text-body-sm text-ink">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <div className="my-5 overflow-x-auto rounded-md border border-hairline bg-surface p-4">
        <pre className="overflow-x-auto whitespace-pre text-body-sm leading-relaxed text-charcoal">
          {children}
        </pre>
      </div>
    ),
    table: ({ children }) => (
      <div className="my-5 overflow-x-auto rounded-md border border-hairline bg-surface">
        <table className="w-full border-collapse text-left text-body-sm text-charcoal">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-surface-soft">{children}</thead>
    ),
    tbody: ({ children }) => <tbody>{children}</tbody>,
    tr: ({ children }) => <tr>{children}</tr>,
    th: ({ children }) => (
      <th className="border-b-2 border-hairline bg-surface-soft px-4 py-3 font-semibold text-ink">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border-b border-hairline-soft px-4 py-3">{children}</td>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-5 border-l-4 border-primary pl-4 italic text-slate md:pl-5">
        {children}
      </blockquote>
    ),
    BeforeAfter,
    Callout,
    ComparisonTable,
    TokenChart,
    ...components,
  };
}
