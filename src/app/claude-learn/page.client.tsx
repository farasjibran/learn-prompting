"use client";

import {
  LEARNING_PATHS,
  type ClaudeLearnLesson,
} from "@/lib/claude-learn.types";
import Link from "next/link";
import { useState, useMemo } from "react";

interface FilterOptions {
  level?: string;
  topic?: string;
  format?: string;
}

interface ClaudeLearnClientProps {
  readonly initialLessons: ClaudeLearnLesson[];
  readonly levels: readonly string[];
  readonly formats: readonly string[];
  readonly topics: readonly string[];
}

function getLevelBadgeColor(level: string): string {
  switch (level) {
    case "Beginner":
      return "bg-card-tint-green text-brand-green-deep";
    case "Intermediate":
      return "bg-card-tint-blue text-brand-blue-deep";
    case "Advanced":
      return "bg-card-tint-peach text-brand-orange-deep";
    default:
      return "bg-surface-soft text-steel";
  }
}

function getFormatIcon(format: string): string {
  switch (format) {
    case "guide":
      return "📖";
    case "template":
      return "📋";
    case "example":
      return "💡";
    default:
      return "📄";
  }
}

function LessonCard({ lesson }: { readonly lesson: ClaudeLearnLesson }) {
  return (
    <Link href={`/claude-learn/${lesson.slug}`}>
      <div className="flex h-full flex-col gap-sm rounded-lg border border-hairline bg-canvas p-xl shadow-subtle transition-shadow hover:shadow-card">
        <div className="flex items-center gap-sm">
          <span
            className={`rounded-sm px-xs py-xxs text-caption-bold ${getLevelBadgeColor(lesson.level)}`}
          >
            {lesson.level}
          </span>
          <span className="text-body-sm text-steel">{lesson.time}</span>
          <span className="text-body-sm text-steel">
            {getFormatIcon(lesson.format)} {lesson.format}
          </span>
        </div>
        <h3 className="text-heading-3 text-charcoal">{lesson.title}</h3>
        <p className="flex-1 text-body-sm text-slate">{lesson.summary}</p>
        <div className="flex flex-wrap gap-xs">
          {lesson.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-sm bg-surface-soft px-xs py-xxs text-caption text-steel"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-xs text-body-sm-medium text-brand-purple">{lesson.cta} →</div>
      </div>
    </Link>
  );
}

function LearningPathCard({
  path,
  lessons,
}: {
  readonly path: (typeof LEARNING_PATHS)[number];
  readonly lessons: ClaudeLearnLesson[];
}) {
  return (
    <div className="flex flex-col gap-md rounded-lg border border-hairline bg-canvas p-xl shadow-subtle">
      <div className="flex items-center gap-sm">
        <span className="text-heading-4">{path.icon}</span>
        <div>
          <h3 className="text-heading-3 text-charcoal">{path.title}</h3>
          <span
            className={`inline-block rounded-sm px-xs py-xxs text-caption-bold ${getLevelBadgeColor(path.level)}`}
          >
            {path.level}
          </span>
        </div>
      </div>
      <p className="text-body-sm text-slate">{path.description}</p>
      <div className="flex flex-col gap-xs">
        {path.lessonSlugs.map((slug) => {
          const lesson = lessons.find((l) => l.slug === slug);
          if (!lesson) return null;
          return (
            <Link
              key={slug}
              href={`/claude-learn/${lesson.slug}`}
              className="flex items-center gap-sm rounded-sm px-sm py-xs transition-colors hover:bg-surface"
            >
              <span className="text-body-sm text-steel">{lesson.time}</span>
              <span className="text-body-sm-medium text-charcoal">{lesson.title}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function ClaudeLearnClient({
  initialLessons,
  levels,
  formats,
  topics,
}: ClaudeLearnClientProps) {
  const [activeFilters, setActiveFilters] = useState<FilterOptions>({});

  const filteredLessons = useMemo(() => {
    let lessons = initialLessons;

    if (activeFilters.level) {
      lessons = lessons.filter((l) => l.level === activeFilters.level);
    }

    if (activeFilters.topic) {
      lessons = lessons.filter((l) =>
        l.tags.some((tag) => tag.toLowerCase().includes(activeFilters.topic!.toLowerCase())),
      );
    }

    if (activeFilters.format) {
      lessons = lessons.filter((l) => l.format === activeFilters.format);
    }

    return lessons;
  }, [activeFilters, initialLessons]);

  function handleFilterChange(key: keyof FilterOptions, value: string | undefined) {
    setActiveFilters((prev) => ({ ...prev, [key]: value }));
  }

  function clearFilters() {
    setActiveFilters({});
  }

  const hasActiveFilters = Object.values(activeFilters).some((v) => v !== undefined);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-canvas px-md py-section md:px-xl md:py-section-lg">
        <div className="mx-auto max-w-[1280px]">
          <div className="max-w-[700px]">
            <span className="text-heading-4 text-brand-purple">🤖 Claude Learn</span>
            <h1 className="mt-sm text-display-lg text-charcoal">
              Master Claude AI
            </h1>
            <p className="mt-lg text-body-md text-slate">
              Panduan terstruktur untuk menguasai Claude — dari pemula hingga advanced.
              Pelajari prompting patterns, workflow tim, integrasi API, dan best practices.
            </p>
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="bg-surface-soft px-md py-section md:px-xl md:py-section-lg">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="text-heading-2 text-charcoal">Learning Paths</h2>
          <p className="mt-sm text-body-md text-slate">
            Pilih jalur belajar sesuai level dan tujuan Anda.
          </p>

          <div className="mt-xl grid grid-cols-1 gap-lg md:grid-cols-2">
            {LEARNING_PATHS.map((path) => (
              <LearningPathCard key={path.id} path={path} lessons={initialLessons} />
            ))}
          </div>
        </div>
      </section>

      {/* All Lessons with Filters */}
      <section className="bg-canvas px-md py-section md:px-xl md:py-section-lg">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col gap-md md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-heading-2 text-charcoal">All Lessons</h2>
              <p className="mt-sm text-body-md text-slate">
                {filteredLessons.length} lesson{filteredLessons.length !== 1 ? "s" : ""} available
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-sm">
              {/* Level Filter */}
              <div className="flex flex-col gap-xs">
                <label className="text-caption-bold text-steel">Level</label>
                <select
                  value={activeFilters.level ?? ""}
                  onChange={(e) =>
                    handleFilterChange("level", e.target.value || undefined)
                  }
                  className="rounded-sm border border-hairline bg-surface px-sm py-xs text-body-sm text-charcoal focus:border-primary focus:outline-none"
                >
                  <option value="">All Levels</option>
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>

              {/* Format Filter */}
              <div className="flex flex-col gap-xs">
                <label className="text-caption-bold text-steel">Format</label>
                <select
                  value={activeFilters.format ?? ""}
                  onChange={(e) =>
                    handleFilterChange("format", e.target.value || undefined)
                  }
                  className="rounded-sm border border-hairline bg-surface px-sm py-xs text-body-sm text-charcoal focus:border-primary focus:outline-none"
                >
                  <option value="">All Formats</option>
                  {formats.map((format) => (
                    <option key={format} value={format}>
                      {format}
                    </option>
                  ))}
                </select>
              </div>

              {/* Topic Filter */}
              <div className="flex flex-col gap-xs">
                <label className="text-caption-bold text-steel">Topic</label>
                <select
                  value={activeFilters.topic ?? ""}
                  onChange={(e) =>
                    handleFilterChange("topic", e.target.value || undefined)
                  }
                  className="rounded-sm border border-hairline bg-surface px-sm py-xs text-body-sm text-charcoal focus:border-primary focus:outline-none"
                >
                  <option value="">All Topics</option>
                  {topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <div className="flex items-end">
                  <button
                    onClick={clearFilters}
                    className="rounded-sm border border-hairline bg-surface px-sm py-xs text-body-sm text-steel transition-colors hover:border-hairline-strong hover:text-charcoal"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Lesson Grid */}
          <div className="mt-xl grid grid-cols-1 gap-lg md:grid-cols-2 lg:grid-cols-3">
            {filteredLessons.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>

          {filteredLessons.length === 0 && (
            <div className="mt-xl py-xl text-center">
              <p className="text-body-md text-steel">
                No lessons match your filters. Try adjusting your criteria.
              </p>
              <button
                onClick={clearFilters}
                className="mt-md text-body-sm-medium text-brand-purple hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
