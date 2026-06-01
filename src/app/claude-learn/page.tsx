import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getClaudeLearnLessons, getFilterOptions } from "@/lib/claude-learn";
import type { Metadata } from "next";
import ClaudeLearnClient from "./page.client";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Claude Learn — Master Claude AI",
    description:
      "Panduan terstruktur untuk menguasai Claude AI. Dari pemula hingga advanced: prompting patterns, workflow tim, integrasi API, dan best practices.",
    openGraph: {
      type: "website",
      title: "Claude Learn — Master Claude AI",
      description:
        "Panduan terstruktur untuk menguasai Claude AI. Dari pemula hingga advanced.",
      url: "https://learn-prompting-id.netlify.app/claude-learn",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Claude Learn",
        },
      ],
    },
  };
}

export default async function ClaudeLearnPage() {
  const initialLessons = getClaudeLearnLessons();
  const filterOptions = getFilterOptions();

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />
      <ClaudeLearnClient
        initialLessons={initialLessons}
        levels={filterOptions.levels}
        formats={filterOptions.formats}
        topics={filterOptions.topics}
      />
      <Footer />
    </div>
  );
}
