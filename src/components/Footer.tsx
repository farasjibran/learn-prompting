import Link from "next/link";

interface FooterLink {
  readonly href: string;
  readonly label: string;
}

interface FooterSection {
  readonly title: string;
  readonly links: readonly FooterLink[];
}

const FOOTER_SECTIONS: readonly FooterSection[] = [
  {
    title: "Belajar",
    links: [
      { href: "/fundamentals", label: "Fundamentals" },
      { href: "/token-optimization", label: "Token Optimization" },
      { href: "/advanced", label: "Advanced Techniques" },
      { href: "/practical-applications", label: "Practical Applications" },
      { href: "/integration", label: "Integration" },
      { href: "/claude-learn", label: "Learn Claude" },
    ],
  },
  {
    title: "Resources",
    links: [{ href: "/templates", label: "Templates" }],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
];

/**
 * Renders the Learn Prompting footer link grid.
 * @returns Footer region with responsive navigation columns.
 */
export function Footer(): React.JSX.Element {
  return (
    <footer className="border-t border-hairline bg-canvas px-md py-section md:px-xxl">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-xl md:grid-cols-2 lg:grid-cols-4">
          {FOOTER_SECTIONS.map((footerSection) => (
            <section
              aria-labelledby={getFooterSectionId(footerSection.title)}
              className="border-b border-hairline pb-lg md:border-b-0 md:pb-0 last:border-0"
              key={footerSection.title}
            >
              <h2
                className="mb-md text-body-sm-medium text-ink"
                id={getFooterSectionId(footerSection.title)}
              >
                {footerSection.title}
              </h2>
              <ul className="flex flex-col gap-sm">
                {footerSection.links.map((footerLink) => (
                  <li key={footerLink.href}>
                    <Link
                      className="bg-transparent text-body-sm text-steel transition-colors hover:text-charcoal"
                      href={footerLink.href}
                    >
                      {footerLink.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-xxl border-t border-hairline pt-lg">
          <p className="text-body-sm text-steel">
            © 2026 Learn Prompting. Built with ❤️ for AI learners.
          </p>
        </div>
      </div>
    </footer>
  );
}

function getFooterSectionId(title: string): string {
  return `footer-${title.toLowerCase().replaceAll(" ", "-")}`;
}
