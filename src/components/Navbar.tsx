"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect, useMemo } from "react";
import Fuse from "fuse.js";
import type { SearchDocument } from "@/lib/search";

interface NavigationLink {
  readonly href: string;
  readonly label: string;
}

interface DropdownSection {
  readonly label: string;
  readonly items: readonly NavigationLink[];
}

const LEARNING_CATEGORIES: readonly NavigationLink[] = [
  { href: "/fundamentals", label: "Fundamentals" },
  { href: "/token-optimization", label: "Token Optimization" },
  { href: "/advanced", label: "Advanced" },
  { href: "/practical-applications", label: "Practical Applications" },
  { href: "/integration", label: "Integration" },
  { href: "/claude-learn", label: "Learn Claude" },
];

const NAVIGATION_LINKS: readonly (NavigationLink | DropdownSection)[] = [
  { label: "Learn", items: LEARNING_CATEGORIES },
  { href: "/templates", label: "Templates" },
  { href: "/blog", label: "Blog" },
];

const SEARCH_INDEX: readonly SearchDocument[] = [
  { title: "Apa itu Prompting?", slug: "/fundamentals/01-what-is-prompting", excerpt: "Dasar-dasar menulis prompt AI yang efektif" },
  { title: "Context Setting", slug: "/fundamentals/02-context-setting", excerpt: "Memberikan konteks yang tepat untuk hasil yang lebih baik" },
  { title: "Instruction Clarity", slug: "/fundamentals/03-instruction-clarity", excerpt: "Instruksi yang jelas mengurangi output yang ambigu" },
  { title: "Output Formatting", slug: "/fundamentals/04-output-formatting", excerpt: "Spesifikasi format output untuk konsistensi" },
  { title: "Kesalahan Umum dalam Prompting", slug: "/fundamentals/05-common-mistakes", excerpt: "10 kesalahan paling sering dilakukan pemula" },
  { title: "Debugging Bad Responses", slug: "/fundamentals/06-debugging-responses", excerpt: "Teknik sistematis untuk mendiagnosis output AI yang tidak sesuai" },
  { title: "System vs User Prompt", slug: "/token-optimization/01-system-vs-user-prompt", excerpt: "Pisahkan instruksi sistem dari input pengguna" },
  { title: "Few-Shot Compression", slug: "/token-optimization/02-few-shot-compression", excerpt: "Kompresi contoh few-shot untuk hemat token" },
  { title: "Context Window Management", slug: "/token-optimization/03-context-window-management", excerpt: "Kelola batas konteks model AI secara efektif" },
  { title: "Template Reuse", slug: "/token-optimization/04-template-reuse", excerpt: "Gunakan template prompt untuk efisiensi" },
  { title: "Chain of Thought", slug: "/advanced/01-chain-of-thought", excerpt: "Teknik reasoning step-by-step untuk problem kompleks" },
  { title: "Reasoning Trees", slug: "/advanced/02-reasoning-trees", excerpt: "Struktur pohon logika untuk analisis mendalam" },
  { title: "Multi-Step Workflows", slug: "/advanced/03-multi-step-workflows", excerpt: "Workflow prompting multi-langkah" },
  { title: "Prompt Testing & Evaluation", slug: "/advanced/04-prompt-testing", excerpt: "Metode sistematis untuk menguji dan mengukur kualitas prompt" },
  { title: "Coding Assistant Prompts", slug: "/practical-applications/01-coding-assistant-prompts", excerpt: "Prompt patterns untuk GitHub Copilot, Cursor, ChatGPT" },
  { title: "API Integration Basics", slug: "/integration/01-api-integration-basics", excerpt: "Menggunakan OpenAI dan Anthropic API dengan prompt engineering" },
  { title: "RTK: Kompresi Output Terminal AI", slug: "/blog/rtk-token-compression", excerpt: "Cara mengurangi output terminal AI hingga 90%" },
  { title: "DCP: Dynamic Context Pruning", slug: "/blog/dcp-dynamic-context-pruning", excerpt: "Teknik pruning konteks dinamis untuk efisiensi token" },
  { title: "Caveman Mode", slug: "/blog/caveman-mode", excerpt: "Ultra-compressed communication mode untuk hemat token" },
];

const SEARCH_KEYS: readonly (keyof SearchDocument)[] = ["title", "excerpt"];

const fuseInstance = new Fuse(SEARCH_INDEX, {
  keys: SEARCH_KEYS as string[],
  threshold: 0.3,
  includeScore: true,
});

function getNavigationLinkClassName(): string {
  return "text-body-sm-medium text-charcoal transition-colors hover:text-ink";
}

function isDropdownSection(item: NavigationLink | DropdownSection): item is DropdownSection {
  return "items" in item;
}

function LearnDropdown(): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent): void {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  function handleMouseEnter(): void {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsOpen(true);
  }

  function handleMouseLeave(): void {
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 200);
  }

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${getNavigationLinkClassName()} flex items-center gap-1`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        Learn
        <svg
          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 w-56 rounded-sm border border-hairline bg-canvas shadow-lg">
          <nav className="py-2">
            {LEARNING_CATEGORIES.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="block px-4 py-2 text-body-sm text-charcoal transition-colors hover:bg-surface hover:text-ink"
                onClick={() => setIsOpen(false)}
              >
                {category.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}

function SearchDropdown(): React.JSX.Element {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent): void {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    if (query.trim().length === 0) {
      return [];
    }

    return fuseInstance
      .search(query)
      .slice(0, 5)
      .map((result) => result.item);
  }, [query]);

  function handleSearchClick(): void {
    setIsOpen(true);
    inputRef.current?.focus();
  }

  return (
    <div ref={searchRef} className="relative">
      <button
        onClick={handleSearchClick}
        className="flex items-center gap-2 rounded-sm border border-hairline bg-surface px-3 py-1.5 text-body-sm text-steel transition-colors hover:border-hairline-strong hover:text-charcoal"
        aria-label="Search"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <span className="hidden md:inline">Search...</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-sm border border-hairline bg-canvas shadow-lg">
          <div className="p-3">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lessons..."
              className="w-full rounded-sm border border-hairline bg-surface px-3 py-2 text-body-sm text-ink placeholder:text-steel focus:border-primary focus:outline-none"
            />
          </div>

          {results.length > 0 && (
            <nav className="border-t border-hairline">
              {results.map((result) => (
                <Link
                  key={result.slug}
                  href={result.slug}
                  className="block border-b border-hairline-soft px-4 py-3 transition-colors hover:bg-surface last:border-0"
                  onClick={() => {
                    setIsOpen(false);
                    setQuery("");
                  }}
                >
                  <div className="text-body-sm-medium text-ink">{result.title}</div>
                  <div className="mt-1 text-caption text-steel">{result.excerpt}</div>
                </Link>
              ))}
            </nav>
          )}

          {query.trim().length > 0 && results.length === 0 && (
            <div className="border-t border-hairline px-4 py-3 text-body-sm text-steel">
              No results found
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function BrandLogo(): React.JSX.Element {
  return (
    <Image
      src="/favicon.svg"
      alt="logo-image"
      aria-hidden="true"
      width={40}
      height={40}
      className="h-9 w-9 shrink-0 rounded-lg shadow-subtle md:h-10 md:w-10"
      priority
    />
  );
}

export function Navbar(): React.JSX.Element {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-md py-sm md:px-xxl md:py-md">
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          aria-label="Learn Prompting"
        >
          <BrandLogo />
          <span className="text-heading-5 font-bold md:text-heading-4">Learn Prompting</span>
        </Link>

        <div className="flex items-center gap-lg">
          <div className="hidden items-center gap-lg md:flex">
            {NAVIGATION_LINKS.map((item) =>
              isDropdownSection(item) ? (
                <LearnDropdown key={item.label} />
              ) : (
                <Link key={item.href} href={item.href} className={getNavigationLinkClassName()}>
                  {item.label}
                </Link>
              )
            )}
          </div>

          <SearchDropdown />
        </div>
      </nav>
    </header>
  );
}
