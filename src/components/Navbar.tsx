"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import Fuse from "fuse.js";
import type { SearchDocument, SearchResult } from "@/lib/search";

interface NavigationLink {
  readonly href: string;
  readonly label: string;
}

const NAVIGATION_LINKS: readonly NavigationLink[] = [
  { href: "/fundamentals", label: "Fundamentals" },
  { href: "/token-optimization", label: "Token Optimization" },
  { href: "/advanced", label: "Advanced" },
  { href: "/templates", label: "Templates" },
  { href: "/blog", label: "Blog" },
];

const SEARCH_INDEX: readonly SearchDocument[] = [
  { title: "Apa itu Prompting?", slug: "/fundamentals/what-is-prompting", excerpt: "Dasar-dasar menulis prompt AI yang efektif" },
  { title: "Context Setting", slug: "/fundamentals/context-setting", excerpt: "Memberikan konteks yang tepat untuk hasil yang lebih baik" },
  { title: "Instruction Clarity", slug: "/fundamentals/instruction-clarity", excerpt: "Instruksi yang jelas mengurangi output yang ambigu" },
  { title: "Output Formatting", slug: "/fundamentals/output-formatting", excerpt: "Spesifikasi format output untuk konsistensi" },
  { title: "System vs User Prompt", slug: "/token-optimization/system-vs-user-prompt", excerpt: "Pisahkan instruksi sistem dari input pengguna" },
  { title: "Few-Shot Compression", slug: "/token-optimization/few-shot-compression", excerpt: "Kompresi contoh few-shot untuk hemat token" },
  { title: "Context Window Management", slug: "/token-optimization/context-window-management", excerpt: "Kelola batas konteks model AI secara efektif" },
  { title: "Template Reuse", slug: "/token-optimization/template-reuse", excerpt: "Gunakan template prompt untuk efisiensi" },
  { title: "Chain of Thought", slug: "/advanced/chain-of-thought", excerpt: "Teknik reasoning step-by-step untuk problem kompleks" },
  { title: "Reasoning Trees", slug: "/advanced/reasoning-trees", excerpt: "Struktur pohon logika untuk analisis mendalam" },
  { title: "Multi-Step Workflows", slug: "/advanced/multi-step-workflows", excerpt: "Workflow prompting multi-langkah" },
  { title: "RTK: Kompresi Output Terminal AI", slug: "/blog/rtk-token-compression", excerpt: "Cara mengurangi output terminal AI hingga 90% tanpa kehilangan konteks penting" },
];

const SEARCH_KEYS: readonly (keyof SearchDocument)[] = ["title", "excerpt"];

function getNavigationLinkClassName(): string {
  return "text-body-sm-medium text-charcoal transition-colors hover:text-ink";
}

function SearchDropdown(): React.JSX.Element {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<readonly SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const fuseRef = useRef<Fuse<SearchDocument> | null>(null);

  useEffect(() => {
    fuseRef.current = new Fuse(SEARCH_INDEX, {
      includeScore: true,
      keys: SEARCH_KEYS as string[],
      threshold: 0.35,
    });
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent): void {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (value: string): void => {
    setQuery(value);
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      setResults([]);
      setIsOpen(false);
      return;
    }
    const fuse = fuseRef.current;
    if (!fuse) return;
    const searchResults = fuse.search(trimmed).map((r) => ({
      item: r.item,
      score: r.score ?? 0,
    }));
    setResults(searchResults);
    setIsOpen(true);
  };

  const handleSelect = (): void => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <label className="flex h-11 w-64 items-center rounded-md border border-hairline bg-surface px-md shadow-subtle">
        <span className="sr-only">Search Learn Prompting</span>
        <input
          aria-label="Search Learn Prompting"
          className="w-full bg-transparent text-body-sm text-charcoal outline-hidden placeholder:text-steel"
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => {
            if (results.length > 0) setIsOpen(true);
          }}
          placeholder="Cari materi..."
          type="search"
          value={query}
        />
      </label>

      {isOpen && results.length > 0 && (
        <div className="absolute left-0 right-0 mt-xs rounded-lg border border-hairline bg-canvas p-sm shadow-modal z-50 max-h-80 overflow-y-auto">
          {results.slice(0, 5).map((result) => (
            <Link
              className="flex flex-col gap-xxs rounded-md px-md py-sm transition-colors hover:bg-surface"
              href={result.item.slug}
              key={result.item.slug}
              onClick={handleSelect}
            >
              <span className="text-body-sm-medium text-charcoal">{result.item.title}</span>
              <span className="text-body-sm text-steel">{result.item.excerpt}</span>
            </Link>
          ))}
        </div>
      )}

      {isOpen && results.length === 0 && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 mt-xs rounded-lg border border-hairline bg-canvas p-lg shadow-modal z-50">
          <p className="text-body-sm text-slate">Tidak ditemukan. Coba keyword lain.</p>
        </div>
      )}
    </div>
  );
}

export function Navbar(): React.JSX.Element {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMenuToggle = (): void => {
    setIsMobileMenuOpen((v) => !v);
  };

  const handleMenuClose = (): void => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-[1280px] items-center px-md md:px-xl"
      >
        <Link
          aria-label="Learn Prompting home"
          className="text-heading-5 font-semibold text-ink"
          href="/"
          onClick={handleMenuClose}
        >
          Learn Prompting
        </Link>

        <div className="ml-xxl hidden items-center gap-lg lg:flex">
          {NAVIGATION_LINKS.map((navigationLink) => (
            <Link
              className={getNavigationLinkClassName()}
              href={navigationLink.href}
              key={navigationLink.href}
            >
              {navigationLink.label}
            </Link>
          ))}
        </div>

        <div className="ml-auto hidden items-center gap-sm lg:flex">
          <SearchDropdown />
          <Link
            className="rounded-md bg-primary px-lg py-sm text-button-md text-on-primary transition-colors hover:bg-primary-pressed"
            href="/fundamentals"
          >
            Mulai Belajar
          </Link>
        </div>

        <button
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle mobile menu"
          className="ml-auto block rounded-md p-sm text-charcoal lg:hidden"
          onClick={handleMenuToggle}
          type="button"
        >
          <svg
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            {isMobileMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </svg>
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div className="border-t border-hairline bg-canvas px-md py-lg md:px-xl lg:hidden">
          <ul className="flex flex-col gap-md">
            {NAVIGATION_LINKS.map((navigationLink) => (
              <li key={navigationLink.href}>
                <Link
                  className="text-body-md-medium text-charcoal"
                  href={navigationLink.href}
                  onClick={handleMenuClose}
                >
                  {navigationLink.label}
                </Link>
              </li>
            ))}
            <li className="pt-sm">
              <Link
                className="rounded-md bg-primary px-lg py-sm text-button-md text-on-primary"
                href="/fundamentals"
                onClick={handleMenuClose}
              >
                Mulai Belajar
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
