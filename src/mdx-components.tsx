import type { MDXComponents } from "mdx/types";
import { BeforeAfter } from "./components/mdx/BeforeAfter";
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
          className="mt-12 scroll-mt-24 text-heading-2 text-ink"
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
          className="mt-8 scroll-mt-24 text-heading-3 text-ink"
        >
          {children}
        </h3>
      );
    },
    p: ({ children }) => (
      <p className="my-5 text-body-md leading-8 text-charcoal">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="my-5 list-disc space-y-2 pl-6 text-body-md leading-8 text-charcoal">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="my-5 list-decimal space-y-2 pl-6 text-body-md leading-8 text-charcoal">
        {children}
      </ol>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-ink">{children}</strong>
    ),
    BeforeAfter,
    TokenChart,
    ...components,
  };
}
