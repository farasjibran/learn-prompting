import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Learn Prompting — Kuasai Seni Menulis Prompt AI",
  description:
    "Belajar menulis prompt AI yang efektif dari dasar hingga advanced. Optimasi token, teknik prompting, dan template siap pakai.",
  openGraph: {
    type: "website",
    url: "https://learn-prompting-id.netlify.app",
    title: "Learn Prompting — Kuasai Seni Menulis Prompt AI",
    description:
      "Belajar menulis prompt AI yang efektif dari dasar hingga advanced.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Learn Prompting",
      },
    ],
  },
  alternates: {
    canonical: "https://learn-prompting-id.netlify.app",
  },
};

interface FeatureCardProps {
  readonly emoji: string;
  readonly title: string;
  readonly description: string;
  readonly tintClass: string;
}

interface LearningPathCardProps {
  readonly title: string;
  readonly moduleCount: number;
  readonly description: string;
  readonly tag: string;
  readonly href: string;
}

function FeatureCard({
  emoji,
  title,
  description,
  tintClass,
}: FeatureCardProps): React.JSX.Element {
  return (
    <div className={`rounded-lg p-xxl ${tintClass}`}>
      <div className="mb-lg text-[48px] leading-none">{emoji}</div>
      <h3 className="mb-sm text-heading-4 text-charcoal">{title}</h3>
      <p className="text-body-md text-charcoal">{description}</p>
    </div>
  );
}

function LearningPathCard({
  title,
  moduleCount,
  description,
  tag,
  href,
}: LearningPathCardProps): React.JSX.Element {
  return (
    <Link href={href}>
      <div className="flex flex-col gap-md rounded-lg border border-hairline bg-canvas p-xl shadow-subtle transition-shadow hover:shadow-card">
        <div className="flex items-center justify-between">
          <span className="rounded-sm bg-card-tint-lavender px-xs py-xxs text-caption-bold text-brand-purple-800">
            {tag}
          </span>
          <span className="text-body-sm text-steel">{moduleCount} modul</span>
        </div>
        <h3 className="text-heading-4 text-charcoal">{title}</h3>
        <p className="text-body-sm text-slate">{description}</p>
        <span className="mt-sm text-body-sm-medium text-primary">
          Mulai belajar →
        </span>
      </div>
    </Link>
  );
}

const FEATURE_CARDS: readonly FeatureCardProps[] = [
  {
    emoji: "🎯",
    title: "Struktur Prompt",
    description:
      "Pelajari framework context → instruction → format → constraints untuk prompt yang konsisten.",
    tintClass: "bg-card-tint-peach",
  },
  {
    emoji: "🪙",
    title: "Optimasi Token",
    description:
      "Kurangi biaya API hingga 60% tanpa mengorbankan kualitas output AI.",
    tintClass: "bg-card-tint-mint",
  },
  {
    emoji: "🧠",
    title: "Teknik Advanced",
    description:
      "Chain-of-thought, reasoning trees, dan multi-step workflows untuk power user.",
    tintClass: "bg-card-tint-lavender",
  },
  {
    emoji: "📋",
    title: "Template Siap Pakai",
    description:
      "Copy-paste prompt templates yang sudah teroptimasi untuk berbagai use case.",
    tintClass: "bg-card-tint-sky",
  },
];

const LEARNING_PATHS: readonly LearningPathCardProps[] = [
  {
    title: "Fundamentals",
    moduleCount: 4,
    description: "Dasar-dasar prompting yang baik dan benar.",
    tag: "Pemula",
    href: "/fundamentals",
  },
  {
    title: "Token Optimization",
    moduleCount: 4,
    description: "Teknik mengurangi token input tanpa kehilangan kualitas.",
    tag: "Optimasi",
    href: "/token-optimization",
  },
  {
    title: "Advanced Techniques",
    moduleCount: 3,
    description: "Power techniques untuk AI enthusiast dan developer.",
    tag: "Advanced",
    href: "/advanced",
  },
];

function HeroDot({ className }: { className: string }): React.JSX.Element {
  return (
    <div
      aria-hidden="true"
      className={`absolute rounded-full opacity-30 ${className}`}
    />
  );
}

/**
 * Renders the Learn Prompting homepage.
 * @returns Hero band, feature cards, learning path overview, and CTA banner.
 */
export default function Home(): React.JSX.Element {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <Navbar />

      <section className="relative overflow-hidden bg-brand-navy px-md py-section text-center md:px-xl md:py-hero">
        <HeroDot className="hidden md:block left-[8%] top-[15%] size-4 bg-brand-pink" />
        <HeroDot className="hidden md:block right-[12%] top-[20%] size-3 bg-brand-orange" />
        <HeroDot className="hidden md:block left-[20%] bottom-[25%] size-5 bg-brand-purple" />
        <HeroDot className="hidden md:block right-[18%] bottom-[30%] size-3 bg-brand-teal" />
        <HeroDot className="hidden md:block left-[35%] top-[10%] size-2 bg-brand-green" />
        <HeroDot className="hidden md:block right-[30%] bottom-[15%] size-4 bg-brand-yellow" />
        <HeroDot className="hidden md:block left-[5%] bottom-[10%] size-3 bg-brand-pink" />
        <HeroDot className="hidden md:block right-[6%] top-[35%] size-2 bg-brand-teal" />

        <div className="relative mx-auto max-w-[800px] px-md md:px-0">
          <h1 className="text-display-lg text-on-dark md:text-hero-display">
            Kuasai Seni Menulis Prompt AI
          </h1>
          <p className="mx-auto mt-lg max-w-[600px] text-heading-4 text-on-dark-muted md:mt-xl md:text-subtitle">
            Belajar menulis prompt yang efektif, optimasi token, dan dapatkan
            output AI yang lebih baik — dari pemula hingga advanced.
          </p>
          <div className="mt-lg flex flex-col gap-sm px-lg sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-md sm:px-0 md:mt-xl">
            <Link
              className="rounded-md bg-primary px-lg py-sm text-button-md text-on-primary transition-colors hover:bg-primary-pressed"
              href="/fundamentals"
            >
              Mulai Belajar
            </Link>
            <Link
              className="rounded-md border border-on-dark-muted bg-transparent px-lg py-sm text-button-md text-on-dark transition-colors hover:bg-on-dark/10"
              href="/templates"
            >
              Lihat Templates
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-canvas px-md py-section md:px-xl md:py-section-lg">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="mb-lg text-center text-heading-3 text-charcoal md:mb-lg md:text-heading-2">
            Kenapa Harus Belajar Prompting?
          </h2>
          <div className="grid grid-cols-1 gap-lg md:grid-cols-2 lg:grid-cols-4">
            {FEATURE_CARDS.map((card) => (
              <FeatureCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface px-md py-section md:px-xl md:py-section-lg">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="mb-sm text-center text-heading-3 text-charcoal md:mb-sm md:text-heading-2">
            Learning Path
          </h2>
          <p className="mx-auto mb-xl max-w-[600px] text-center text-body-md text-slate">
            Kurikulum terstruktur dari fundamental hingga advanced techniques.
          </p>
          <div className="grid grid-cols-1 gap-lg md:grid-cols-2 lg:grid-cols-3">
            {LEARNING_PATHS.map((path) => (
              <LearningPathCard key={path.title} {...path} />
            ))}
          </div>
          <div className="mt-xl text-center">
            <Link
              className="text-body-sm-medium text-link-blue transition-colors hover:text-link-blue-pressed"
              href="/fundamentals"
            >
              Lihat Semua Modul →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-card-tint-yellow-bold px-md py-section md:px-xl md:py-section-lg">
        <div className="mx-auto max-w-[800px] text-center">
          <h2 className="text-heading-3 text-charcoal md:text-heading-2">
            Siap Mulai?
          </h2>
          <p className="mx-auto mt-lg max-w-[500px] text-body-md text-charcoal">
            Belajar prompting sekarang dan tingkatkan produktivitas AI kamu.
            Hemat token, hemat biaya, hasil lebih baik.
          </p>
          <Link
            className="mt-xl inline-block rounded-md bg-ink-deep px-lg py-sm text-button-md text-on-dark transition-colors hover:bg-brand-navy"
            href="/fundamentals"
          >
            Mulai Belajar
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
